import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";

const root = "src/content/guides/";
function history() {
  const dates = new Map<string, string>();
  try {
    const log = execFileSync(
      "git",
      ["log", "--format=@%cI", "--name-only", "--", root],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    );
    let date = "";
    for (const line of log.split(/\r?\n/)) {
      if (line.startsWith("@")) date = line.slice(1);
      else if (line.startsWith(root) && !dates.has(line)) dates.set(line, date);
    }
  } catch {
    console.warn("Git history unavailable. Using guide file dates.");
  }
  return dates;
}
const dates = history();
export function guideDate(id: string) {
  const path = root + id + ".md";
  return new Date(dates.get(path) ?? statSync(path).mtime)
    .toISOString()
    .slice(0, 10);
}
