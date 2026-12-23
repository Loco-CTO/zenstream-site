import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { describe, formats, repos, web } from "../src/scripts/releases.ts";

test("canonical release payload and latest tags", () => {
  const data = JSON.parse(
    readFileSync(new URL("../src/data/releases.json", import.meta.url), "utf8"),
  );
  assert.equal(data.schema, 1);
  for (const repo of [web, ...Object.values(repos)]) {
    const { latest, releases, candidates } =
      data.projects[repo.split("/").pop()];
    assert.equal(
      releases.filter((r) => r.tag_name === latest).length,
      latest ? 1 : 0,
    );
    assert.ok(latest || !releases.length);
    for (const r of [...releases, ...candidates]) {
      assert.equal(typeof r.body, "string");
      assert.equal(describe(r, repo).assets.length, r.assets.length);
      for (const file of r.assets) {
        assert.ok(
          file.browser_download_url.startsWith(
            repo + "/releases/download/" + encodeURIComponent(r.tag_name) + "/",
          ),
        );
      }
    }
  }
});

test("current and historical installers remain distinct", () => {
  for (const name of [
    "ZenStream-Setup-1.13.0-x64.exe",
    "ZenStream-Setup-1.13.0-rc.1-x64.exe",
    "zenstream-desktop-1.12.0.msi",
  ])
    assert.ok(formats.desktop.test(name));
  for (const name of [
    "ZenStream-Setup-1.13.0-x64.exe.blockmap",
    "ZenStream-Orchestrator-Setup-1.13.0-x64.exe",
    "latest.yml",
  ])
    assert.ok(!formats.desktop.test(name));
  assert.ok(formats.android.test("zenstream-mobile-v1.13.0.apk"));
  assert.ok(
    formats.portable.test("ZenStream-Orchestrator-Portable-1.13.0-x64.exe"),
  );
});
