import { releaseCatalog } from "../src/scripts/releases.ts";
import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import {
  validateManifest,
  describe,
  formats,
  repos,
  web,
} from "../src/scripts/releases.ts";

test("canonical release payload and latest tags", () => {
  const data = JSON.parse(
    readFileSync(new URL("../src/data/releases.json", import.meta.url), "utf8"),
  );
  validateManifest(data);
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

test("reject stale pointers, duplicates, cross-tag binaries and corrupt digests", () => {
  const data = JSON.parse(
    readFileSync(new URL("../src/data/releases.json", import.meta.url), "utf8"),
  );
  for (const mutate of [
    (g) => (g.latest = "v999.0.0"),
    (g) => g.releases.push(g.releases[0]),
    (g) => (g.releases[0].assets[0].sha256 = "invalid"),
    (g) => (g.releases[0].assets[0].browser_download_url += ".exe"),
    (g) => (g.releases[0].tag_name = "v1.2"),
    (g) => g.candidates.push(g.releases.pop()),
  ]) {
    const copy = JSON.parse(JSON.stringify(data));
    mutate(copy.projects["zenstream-mobile"]);
    assert.throws(() => validateManifest(copy));
  }
});

test("a staged first Desktop release never borrows an older installer", () => {
  const data = JSON.parse(
    readFileSync(new URL("../src/data/releases.json", import.meta.url), "utf8"),
  );
  const group = data.projects["zenstream-desktop"];
  const name = "ZenStream-Setup-1.13.0-x64.exe";
  const tag = "v1.13.0";
  group.latest = tag;
  group.candidates = [];
  group.releases = [
    {
      tag_name: tag,
      published_at: "2026-01-01T00:00:00Z",
      body: "",
      assets: [
        {
          name,
          size: 123,
          browser_download_url:
            repos.desktop + "/releases/download/" + tag + "/" + name,
        },
      ],
    },
  ];
  const desktop = () =>
    releaseCatalog(data).components.find((c) => c.id === "desktop").versions[0];
  assert.equal(desktop().artifacts[0].architecture, "x64");
  assert.equal(
    desktop().notes,
    "https://zenstream.dev/download/desktop/#v1.13.0",
  );
  group.releases[0].assets = [];
  assert.deepEqual(desktop().artifacts, []);
});
