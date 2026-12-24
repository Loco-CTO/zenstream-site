import { execFileSync } from "node:child_process";
import console from "node:console";
import process from "node:process";
import { URL } from "node:url";
import { readFileSync, writeFileSync } from "node:fs";

function api(path, ...flags) {
  return JSON.parse(
    execFileSync("gh", ["api", path, ...flags], {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    }),
  );
}

import { validateManifest } from "../src/scripts/releases.ts";
const projects = {};
for (const name of [
  "zenstream",
  "zenstream-mobile",
  "zenstream-desktop",
  "zenstream-orchestrator",
]) {
  const repo = "Loco-CTO/" + name;
  const path = "repos/" + repo + "/releases";
  const pages = api(path + "?per_page=100", "--paginate", "--slurp");
  const candidate = /-rc[.-]?\d+$/i;
  const published = pages
    .flat()
    .filter(
      (r) =>
        !r.draft &&
        r.published_at &&
        (!r.prerelease || candidate.test(r.tag_name)),
    )
    .map((r) => ({
      tag_name: r.tag_name,
      published_at: r.published_at,
      body: r.body ?? "",
      assets: r.assets
        .filter((a) => a.state === "uploaded" && a.size > 0)
        .map((a) => {
          if (
            !a.browser_download_url.startsWith(
              "https://github.com/" +
                repo +
                "/releases/download/" +
                encodeURIComponent(r.tag_name) +
                "/",
            )
          )
            throw Error("Unexpected asset URL for " + repo);
          if (a.digest && !/^sha256:[a-f0-9]{64}$/i.test(a.digest))
            throw Error("Unexpected digest");
          return {
            name: a.name,
            size: a.size,
            browser_download_url: a.browser_download_url,
            sha256: a.digest?.match(/^sha256:([a-f0-9]{64})$/i)?.[1] ?? null,
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name, "en")),
    }))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
  const releases = published.filter((r) => !candidate.test(r.tag_name));
  const candidates = published.filter((r) => candidate.test(r.tag_name));
  const latest = releases.length ? api(path + "/latest").tag_name : null;
  if (latest && !releases.some((r) => r.tag_name === latest))
    throw Error("Release list changed during sync for " + repo);
  projects[name] = { latest, releases, candidates };
  console.log(name, releases.length, latest);
}
// Only write after every project was fetched successfully.
const target = new URL("../src/data/releases.json", import.meta.url);
const next =
  JSON.stringify(validateManifest({ schema: 1, projects }), null, 2) + "\n";
if (process.argv.includes("--check")) {
  if (readFileSync(target, "utf8").replaceAll("\r\n", "\n") !== next)
    throw Error("Stale release manifest. Run node scripts/sync-releases.mjs.");
} else {
  writeFileSync(target, next);
}
