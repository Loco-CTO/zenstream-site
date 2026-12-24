export const web = "https://github.com/Loco-CTO/zenstream";
export const server = web + "-orchestrator";
export const repos = {
  android: web + "-mobile",
  desktop: web + "-desktop",
  server,
};
export type Project = keyof typeof repos;
type Asset = {
  sha256?: string | null;
  name: string;
  size: number;
  browser_download_url: string;
};
export type Release = {
  body: string;
  tag_name: string;
  published_at: string;
  assets: Asset[];
};
export function describe(data: Release, repo: string, lang = "en") {
  const assets = data.assets.filter(
    (a) =>
      a.browser_download_url.startsWith(repo + "/releases/download/") &&
      a.size > 0,
  );
  const date = new Intl.DateTimeFormat(lang === "ja" ? "ja-JP" : "en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(data.published_at));
  return { assets, version: data.tag_name, date };
}
export type Manifest = {
  schema: number;
  projects: Record<
    string,
    { latest: string | null; releases: Release[]; candidates: Release[] }
  >;
};
export const formats = {
  android: /^zenstream-mobile-.*\.apk$/i,
  desktop:
    /^(?:zenstream-desktop-.*\.(?:exe|msi)|ZenStream-Setup-\d+\.\d+\.\d+(?:-rc\.\d+)?-x64\.exe)$/i,
  installer: /^ZenStream-Orchestrator-Setup-.*-x64\.exe$/i,
  portable: /^ZenStream-Orchestrator-Portable-.*-x64\.exe$/i,
};
export type Format = keyof typeof formats;
export function fileInfo(
  project: Project,
  format: Format,
  release: ReturnType<typeof describe> | null,
  t: import("../i18n/en").Messages,
) {
  const file = release?.assets.find((a) => formats[format].test(a.name));
  if (!file || !release)
    return {
      href: repos[project] + "/releases",
      label: "View releases",
      meta: release ? t.noInstaller : t.noStable,
    };
  return {
    href: file.browser_download_url,
    label: "Download " + file.name.split(".").pop()!.toUpperCase(),
    meta: [
      release.version,
      release.date,
      (file.size / 1e6).toFixed(1) + " MB",
    ].join("  ·  "),
  };
}

// Validate the same snapshot at ingestion and when building the static site.
export function validateManifest(data: Manifest) {
  if (data.schema !== 1 || Object.keys(data.projects).length !== 4)
    throw Error("Unexpected release schema");
  for (const repo of [web, ...Object.values(repos)]) {
    const group = data.projects[repo.split("/").pop()!];
    const seen = new Set<string>();
    for (const list of [group.releases, group.candidates]) {
      for (const r of list) {
        const tag = r.tag_name;
        const rc = /-rc[.-]?\d+$/i.test(tag);
        if (
          !/^v?(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-rc[.-]?\d+|-hotfix\.\d+)?$/i.test(
            tag,
          ) ||
          rc !== (list === group.candidates) ||
          seen.has(tag) ||
          typeof r.published_at !== "string" ||
          !/^\d{4}-\d{2}-\d{2}T/.test(r.published_at) ||
          !Number.isFinite(Date.parse(r.published_at)) ||
          typeof r.body !== "string"
        )
          throw Error("Invalid release " + repo + " " + tag);
        seen.add(tag);
        const names = new Set<string>();
        for (const a of r.assets) {
          const version = a.name.match(
            /\d+\.\d+\.\d+(?:-rc[.-]?\d+|-hotfix\.\d+)?/i,
          )?.[0];
          const historical =
            repo === server &&
            tag === "v1.12.0-rc.1" &&
            /^ZenStream-Orchestrator-(Setup|Portable)-1\.12\.0-x64\.exe$/.test(
              a.name,
            );
          if (
            typeof a.name !== "string" ||
            !a.name ||
            a.name === "." ||
            a.name === ".." ||
            /[/\\]/.test(a.name) ||
            names.has(a.name) ||
            !Number.isSafeInteger(a.size) ||
            a.size <= 0 ||
            a.browser_download_url !==
              repo +
                "/releases/download/" +
                encodeURIComponent(tag) +
                "/" +
                encodeURIComponent(a.name) ||
            (a.sha256 != null && !/^[a-f0-9]{64}$/i.test(a.sha256)) ||
            (version && version !== tag.replace(/^v/, "") && !historical)
          )
            throw Error("Invalid asset " + tag + " " + a.name);
          names.add(a.name);
        }
      }
    }
    if (
      group.releases.length
        ? !group.releases.some((r) => r.tag_name === group.latest)
        : group.latest !== null
    )
      throw Error("Invalid stable pointer " + repo);
  }
  return data;
}

export function releaseCatalog(input: Manifest) {
  const data = validateManifest(input);
  const products = {
    web,
    android: repos.android,
    desktop: repos.desktop,
    installer: server,
    portable: server,
    docker: server,
  };
  const components = Object.entries(products).map(([id, repo]) => {
    const group = data.projects[repo.split("/").pop()!];
    const versions = [...group.releases, ...group.candidates].map((r) => {
      const assets = r.assets.filter((a) =>
        id === "docker"
          ? a.name === "compose.server.yaml"
          : id === "web"
            ? a.name === "release-manifest.json"
            : formats[id as Format].test(a.name),
      );
      const windows = ["desktop", "installer", "portable"].includes(id);
      return {
        tag: r.tag_name,
        channel: group.candidates.includes(r) ? "rc" : "stable",
        published: r.published_at,
        notes: "https://zenstream.dev/download/" + id + "/#" + r.tag_name,
        artifacts: assets.map((a) => ({
          name: a.name,
          url: a.browser_download_url,
          bytes: a.size,
          sha256: a.sha256 ?? null,
          platform: windows
            ? "windows"
            : id === "docker"
              ? "linux"
              : id === "android"
                ? "android"
                : "web",
          architecture:
            windows && /-x64\.exe$/i.test(a.name)
              ? "x64"
              : id === "docker"
                ? "amd64"
                : null,
        })),
        checksums:
          r.assets.find((a) => a.name === "SHA256SUMS.txt")
            ?.browser_download_url ?? null,
        minimumServer: null,
        minimumClient: null,
      };
    });
    return { id, repo, stable: group.latest, versions };
  });
  return { schema: 1, components };
}
