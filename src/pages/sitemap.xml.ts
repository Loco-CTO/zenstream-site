import type { APIRoute } from "astro";
import { siteIndex } from "../scripts/site-index";
import { locales } from "../i18n/config";
export const GET: APIRoute = async ({ site, url }) => {
  const entries = (await Promise.all(locales.map((lang) => siteIndex(lang))))
    .flat()
    .filter(
      (item, i, items) =>
        items.findIndex((other) => other.url === item.url) === i,
    )
    .filter((item) => !item.url.includes("#"))
    .map(
      (item) =>
        "<url><loc>" +
        new URL(item.url, site ?? url).href.replaceAll("&", "&amp;") +
        "</loc></url>",
    );
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      entries.join("\n") +
      "\n</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
