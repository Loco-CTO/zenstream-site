import { en, type Messages } from "./en";
import { ja } from "./ja";
import { locale, type Locale } from "./config";
export { localPath, basePath } from "./config";
const dictionaries: Record<Locale, Messages> = { en, ja };
export function messages(language?: string): Messages {
  return dictionaries[locale(language)] ?? en;
}
export const nameIn = (pattern: string, value: string) =>
  pattern.replace("{name}", () => value);
export const countIn = (pattern: string, value: number) =>
  pattern.replace("{n}", String(value));

export function groupLabel(group: string, lang: string) {
  const t = messages(lang);
  const groups: Record<string, string> = {
    [en.guideAdmin]: t.guideAdmin,
    [en.guidePlayers]: t.guidePlayers,
    [en.guideReference]: t.guideReference,
    [en.guideUsage]: t.guideUsage,
    [en.guideInstall]: t.guideInstall,
    [en.guideIntegrations]: t.guideIntegrations,
    [en.guideLibrary]: t.guideLibrary,
    [en.guideSupport]: t.guideSupport,
  };
  return groups[group] ?? group;
}
