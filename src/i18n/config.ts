export const languages = { en: "English", ja: "日本語" } as const;
export type Locale = keyof typeof languages;
export const locales = Object.keys(languages) as Locale[];
export const defaultLocale: Locale = "en";
export const routing = {
  locales,
  defaultLocale,
  routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
};
export function locale(value?: string): Locale {
  return value === "ja" ? "ja" : defaultLocale;
}
export function basePath(path: string) {
  return path.replace(/^\/ja(?=\/|$)/, "") || "/";
}
export function translated(path: string) {
  return /^\/(?:(?:download|docs)(?:\/.*)?|)$/.test(basePath(path));
}
export function localPath(path: string, lang?: string) {
  const base = basePath(path);
  return locale(lang) === "ja" && translated(base.split(/[?#]/)[0]!)
    ? "/ja" + base
    : base;
}
