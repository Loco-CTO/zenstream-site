import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { parse } from "parse5";
import console from "node:console";
import process from "node:process";
import { URL } from "node:url";
import {
  basePath,
  locales,
  translated,
  localPath,
} from "../src/i18n/config.ts";

const dist = resolve("dist");
const read = (path) => readFileSync(join(dist, path), "utf8");
const pages = new Map(),
  publicRoutes = new Set(),
  errors = new Set();
const check = (condition, message) => {
  if (!condition) errors.add(message);
};
const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]),
);
const origin = urls[0].origin;
const routeFor = (path) =>
  path.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}
for (const path of readdirSync(dist, { recursive: true }).filter((p) =>
  p.endsWith(".html"),
)) {
  const slug = routeFor("/" + path.split(sep).join("/"));
  const nodes = Array.from(elements(parse(read(path))), (node) => ({
    tag: node.tagName,
    ...Object.fromEntries(node.attrs.map((a) => [a.name, a.value])),
  }));
  pages.set(slug, {
    nodes,
    ids: new Set(nodes.flatMap((n) => [n.id, n["data-tag"]]).filter(Boolean)),
  });
  if (slug === "/404.html" || slug.startsWith("/mockups/")) {
    check(
      nodes.some((n) => n.name === "robots" && n.content?.includes("noindex")),
      slug + " should be noindex",
    );
    continue;
  }
  publicRoutes.add(slug);
  if (slug.startsWith("/ja/"))
    for (const node of nodes) {
      if (
        node.tag === "a" &&
        node["data-language"] !== "en" &&
        node.href?.startsWith("/") &&
        !node.href.startsWith("/ja/") &&
        translated(node.href.split(/[?#]/)[0])
      )
        check(false, slug + " points to English " + node.href);
    }
  check(
    nodes.some((n) => n.id === "languages") === translated(slug),
    slug + " language menu visibility",
  );
  const lang = slug === "/ja" || slug.startsWith("/ja/") ? "ja" : "en";
  check(
    nodes.some((n) => n.tag === "html" && n.lang === lang),
    slug + " invalid html language",
  );
  if (translated(slug))
    for (const alternate of [...locales, "x-default"]) {
      if (alternate !== "x-default") {
        check(
          nodes.some(
            (n) =>
              n["data-language"] === alternate &&
              routeFor(n.href) === routeFor(localPath(slug, alternate)),
          ),
          slug + " incorrect language switch for " + alternate,
        );
      }
      check(
        nodes.some(
          (n) =>
            n.rel === "alternate" &&
            n.hreflang === alternate &&
            n.href === origin + localPath(slug, alternate),
        ),
        slug + " missing alternate " + alternate,
      );
    }
  check(
    nodes.some(
      (n) => n.rel === "canonical" && n.href === origin + localPath(slug, lang),
    ),
    slug + " canonical URL",
  );
  for (const key of ["description", "og:title", "og:description", "og:image"]) {
    check(
      nodes.some(
        (n) => (n.name === key || n.property === key) && n.content?.trim(),
      ),
      slug + " missing " + key,
    );
  }
  const base = basePath(slug);
  if (base === "/docs" || base.startsWith("/docs/")) {
    check(
      nodes.some(
        (n) => n.tag === "time" && /^\d{4}-\d{2}-\d{2}$/.test(n.datetime),
      ),
      slug + " missing guide date",
    );
    const file = base === "/docs" ? "overview.md" : base.slice(6) + ".md";
    const root = "src/content/guides/";
    const language = existsSync(root + lang + "/" + file) ? lang : "en";
    const md = root + language + "/" + file;
    check(
      nodes.some(
        (n) =>
          (n.tag === "article" || n.class === "quick") && n.lang === language,
      ),
      slug + " incorrect article language",
    );
    check(
      existsSync(md) &&
        nodes.some(
          (n) =>
            n.href ===
            "https://github.com/Loco-CTO/zenstream-site/edit/main/" + md,
        ),
      slug + " missing Markdown source or edit link",
    );
  }
}
function validate(from, link) {
  if (!link || /^(mailto|tel|data|blob):/.test(link)) return;
  let url, path, hash;
  try {
    url = new URL(link, origin + from);
    path = decodeURIComponent(url.pathname);
    hash = decodeURIComponent(url.hash.slice(1));
  } catch {
    errors.add(from + " invalid URL " + link);
    return;
  }
  if (url.origin !== origin) return;
  const target = pages.get(routeFor(path));
  if (target) {
    check(!hash || target.ids.has(hash), from + " missing anchor " + link);
    return;
  }
  const file = resolve(dist, "." + path);
  check(
    !relative(dist, file).startsWith("..") && existsSync(file),
    from + " broken link " + link,
  );
}
for (const [slug, { nodes }] of pages)
  for (const node of nodes) {
    for (const attr of ["href", "src", "poster"])
      if (node[attr]) validate(slug, node[attr]);
    if (node.property === "og:image") validate(slug, node.content);
  }
const index = ["search-index.json", "ja/search-index.json"].flatMap((file) =>
  JSON.parse(read(file)),
);
for (const { url } of index) validate("/search-index.json", url);
for (const route of publicRoutes) {
  check(
    urls.some((u) => routeFor(u.pathname) === route),
    "Missing sitemap entry " + route,
  );
  check(
    index.some((item) => routeFor(item.url) === route),
    "Missing search entry " + route,
  );
}
for (const url of urls)
  check(
    publicRoutes.has(routeFor(url.pathname)),
    "Unexpected sitemap URL " + url,
  );
for (const file of readdirSync("src/content/guides/en").filter((f) =>
  f.endsWith(".md"),
))
  for (const lang of locales) {
    const path = localPath(
      file === "overview.md" ? "/docs" : "/docs/" + file.slice(0, -3),
      lang,
    );
    check(publicRoutes.has(path), "Missing guide " + path);
  }
for (const line of read("_redirects").trim().split(/\r?\n/)) {
  const [from, to, status] = line.split(/\s+/);
  check(
    !publicRoutes.has(from) && publicRoutes.has(to) && status === "301",
    "Invalid redirect " + line,
  );
}
check(
  read("_headers").includes("X-Content-Type-Options: nosniff"),
  "Missing Pages security headers",
);
check(pages.has("/404.html"), "Missing 404 page");
if (errors.size) {
  console.error([...errors].join("\n"));
  process.exitCode = 1;
} else
  console.log(
    "Verified",
    pages.size,
    "pages and",
    index.length,
    "search targets.",
  );
