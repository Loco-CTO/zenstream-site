import { defineConfig } from "astro/config";
import { routing } from "./src/i18n/config.ts";

import { URL } from "node:url";
import process from "node:process";
const origin = process.env.SITE_URL || "https://zenstream.dev";
export default defineConfig({
  output: "static",
  i18n: routing,
  site: new URL(origin).origin,
});
