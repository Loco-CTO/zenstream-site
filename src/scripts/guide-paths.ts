import { getCollection, render } from "astro:content";
import { locales, defaultLocale } from "../i18n/config";
export async function guideIndex(lang: string) {
  const entries = await getCollection("guides");
  const byId = new Map(entries.map((d) => [d.id, d]));
  for (const { id } of entries) {
    const [language, slug, ...rest] = id.split("/");
    if (
      !locales.some((l) => l === language) ||
      rest.length ||
      !byId.has(defaultLocale + "/" + slug)
    )
      throw new Error("Invalid guide locale or missing English source: " + id);
  }
  const docs = entries
    .filter((d) => d.id.startsWith(defaultLocale + "/"))
    .map((source) => {
      const id = source.id.slice(defaultLocale.length + 1);
      const { group, order } = source.data;
      if (id !== "overview" && (!group || !order))
        throw new Error("Missing group or order: " + source.id);
      const entry = byId.get(lang + "/" + id) ?? source;
      return {
        id,
        entry,
        data: { ...entry.data, group, order },
        language: entry.id.split("/")[0]!,
      };
    })
    .sort((a, b) => a.data.order - b.data.order);
  const order = [...new Set(docs.map((d) => d.data.group))];
  docs.sort(
    (a, b) => order.indexOf(a.data.group) - order.indexOf(b.data.group),
  );
  const index = await Promise.all(
    docs.map(async (doc) => {
      const heads = (await render(doc.entry)).headings.filter(
        (h) => h.depth === 2,
      );
      const parts = doc.entry.body?.split(/^## /m).slice(1) ?? [];
      return {
        id: doc.id,
        entryId: doc.entry.id,
        language: doc.language,
        intro: doc.entry.body?.split(/^## /m)[0] ?? "",
        ...doc.data,
        sections: heads.map((h, i) => [
          h.slug,
          h.text,
          parts[i]?.toLowerCase() ?? "",
        ]),
      };
    }),
  );
  return index;
}
export async function guidePaths(lang = "en") {
  const all = await guideIndex(lang);
  const overview = all.find((d) => d.id === "overview");
  if (!overview) throw new Error("Missing English overview");
  const index = all.filter((d) => d !== overview);
  return [undefined, ...index.map((d) => d.id)].map((guide) => ({
    params: { guide },
    props: { index, overview },
  }));
}
