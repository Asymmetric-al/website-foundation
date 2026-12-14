import assert from "node:assert/strict";
import { test } from "node:test";

import {
  defaultLocale,
  getLocaleConfig,
  isSiteLocale,
  siteLocales,
  stripLocalePrefix,
  toLocalePath,
} from "../apps/web/src/i18n/locales.ts";

await test("siteLocales defines English default plus the 10 required languages with verified script and SEO tags", () => {
  assert.equal(defaultLocale, "en");
  assert.deepEqual(siteLocales, [
    "en",
    "zh",
    "de",
    "fr",
    "es",
    "da",
    "sv",
    "fi",
    "pt",
    "ru",
    "ar",
  ]);

  assert.equal(isSiteLocale("en"), true);
  assert.equal(isSiteLocale("ar"), true);
  assert.equal(isSiteLocale("zh-Hans"), false);
  assert.equal(isSiteLocale("xx"), false);
  assert.equal(isSiteLocale(undefined), false);

  const zh = getLocaleConfig("zh");
  assert.equal(zh.bcp47, "zh-Hans");
  assert.equal(zh.hreflang, "zh-Hans");
  assert.equal(zh.ogLocale, "zh_CN");
  assert.equal(zh.dir, "ltr");

  const pt = getLocaleConfig("pt");
  assert.equal(pt.bcp47, "pt-BR");
  assert.equal(pt.hreflang, "pt");
  assert.equal(pt.ogLocale, "pt_BR");
  assert.equal(pt.dir, "ltr");

  const ar = getLocaleConfig("ar");
  assert.equal(ar.bcp47, "ar");
  assert.equal(ar.hreflang, "ar");
  assert.equal(ar.dir, "rtl");
  assert.equal(ar.numberLocale, "ar-u-nu-latn");
});

await test("toLocalePath and stripLocalePrefix enforce English unprefixed URLs and localized prefixes", () => {
  assert.equal(toLocalePath("/", "en"), "/");
  assert.equal(
    toLocalePath("/trips/everest-base-camp", "en"),
    "/trips/everest-base-camp"
  );
  assert.equal(toLocalePath("/", "ar"), "/ar");
  assert.equal(
    toLocalePath("/trips/everest-base-camp", "de"),
    "/de/trips/everest-base-camp"
  );
  assert.equal(
    toLocalePath("/de/trips/everest-base-camp", "zh"),
    "/zh/trips/everest-base-camp"
  );
  assert.equal(
    toLocalePath("/ar/trips?region=everest#top", "en"),
    "/trips?region=everest#top"
  );

  assert.deepEqual(stripLocalePrefix("/"), { locale: "en", pathname: "/" });
  assert.deepEqual(stripLocalePrefix("/trips"), {
    locale: "en",
    pathname: "/trips",
  });
  assert.deepEqual(stripLocalePrefix("/ar"), { locale: "ar", pathname: "/" });
  assert.deepEqual(stripLocalePrefix("/de/trips/poon-hill"), {
    locale: "de",
    pathname: "/trips/poon-hill",
  });
  assert.deepEqual(stripLocalePrefix("/en/trips"), {
    locale: "en",
    pathname: "/trips",
  });
  assert.deepEqual(stripLocalePrefix("/xx/trips"), {
    locale: "en",
    pathname: "/xx/trips",
  });
});
