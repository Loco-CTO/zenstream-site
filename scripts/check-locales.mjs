import { en } from "../src/i18n/en.ts";
import { ja } from "../src/i18n/ja.ts";
import {
  languages,
  locales,
  defaultLocale,
  routing,
  localPath,
  translated,
} from "../src/i18n/config.ts";
import assert from "node:assert/strict";
import console from "node:console";

const dictionaries = { en, ja };
assert.deepEqual(languages, { en: "English", ja: "日本語" });
assert.deepEqual(locales, Object.keys(dictionaries));
assert.equal(defaultLocale, "en");
assert.equal(routing.routing.prefixDefaultLocale, false);
assert.equal(routing.routing.redirectToDefaultLocale, false);
const slots = (text) => text.match(/\{\w+\}/g)?.sort() ?? [];
for (const [locale, dict] of Object.entries(dictionaries)) {
  assert.deepEqual(
    Object.keys(dict).sort(),
    Object.keys(en).sort(),
    locale + " keys",
  );
  for (const [key, value] of Object.entries(dict)) {
    assert.ok(typeof value === "string" && value.trim(), locale + "." + key);
    assert.deepEqual(
      slots(value),
      slots(en[key]),
      locale + "." + key + " placeholders",
    );
  }
  assert.equal(
    localPath("/docs", locale),
    locale === "ja" ? "/ja/docs" : "/docs",
  );
  assert.equal(
    localPath("/download/android", locale),
    locale === "en" ? "/download/android" : "/ja/download/android",
  );
}
assert.equal(translated("/docs"), true);
console.log(
  "Validated",
  Object.keys(en).length,
  "messages in",
  locales.join(", "),
);
