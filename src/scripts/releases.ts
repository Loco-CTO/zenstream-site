export const web = "https://github.com/Loco-CTO/zenstream";
export const server = web + "-orchestrator";
export const repos = {
  android: web + "-mobile",
  desktop: web + "-desktop",
  server,
};
export type Project = keyof typeof repos;
type Asset = { name: string; size: number; browser_download_url: string };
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
