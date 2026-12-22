import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import console from "node:console";
import process from "node:process";
import { locales, defaultLocale } from "../src/i18n/config.ts";
const root = "src/content/guides/";
const read = (path) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");
let checked = 0,
  stale = 0;
for (const lang of locales.filter((l) => l !== defaultLocale)) {
  for (const file of readdirSync(root + lang).filter((name) =>
    name.endsWith(".md"),
  )) {
    const path = root + lang + "/" + file;
    const source = root + defaultLocale + "/" + file;
    if (!existsSync(source))
      throw new Error("Missing English source for " + path);
    const expected = createHash("sha256").update(read(source)).digest("hex");
    const meta = read(path).split(/^---\s*$/m)[1] ?? "";
    const revision = meta.match(
      /^sourceHash: *["']?([a-f0-9]{64})["']? *$/m,
    )?.[1];
    checked++;
    if (revision === expected) continue;
    stale++;
    const level = revision ? "warning" : "error";
    if (!revision) process.exitCode = 1;
    console.warn(
      "::" +
        level +
        " file=" +
        path +
        "::Review against " +
        source +
        " then set sourceHash: " +
        expected,
    );
  }
}
console.log(
  "Checked " +
    checked +
    " translations, " +
    stale +
    " need review. Missing translations use English.",
);
