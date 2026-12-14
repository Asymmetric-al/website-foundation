import assert from "node:assert/strict";
import test from "node:test";

import {
  buildAlternates,
  getOgLocales,
  planningBriefPath,
  socialShareImagePath,
} from "../apps/web/src/lib/i18n/alternates.ts";

const origin = "https://frontiertreks.example";

await test("buildAlternates emits canonical, zh-Hans, un-regioned pt, all 11 locales, and x-default", () => {
  const result = buildAlternates("/trips/everest-base-camp", "de", origin);

  assert.equal(result.canonical, `${origin}/de/trips/everest-base-camp`);
  assert.equal(result.languages.en, `${origin}/trips/everest-base-camp`);
  assert.equal(
    result.languages["zh-Hans"],
    `${origin}/zh/trips/everest-base-camp`
  );
  assert.equal(result.languages.pt, `${origin}/pt/trips/everest-base-camp`);
  assert.equal(result.languages.ar, `${origin}/ar/trips/everest-base-camp`);
  assert.equal(
    result.languages["x-default"],
    `${origin}/trips/everest-base-camp`
  );
  assert.equal(Object.keys(result.languages).length, 12);

  const home = buildAlternates("/", "en", origin);
  assert.equal(home.canonical, origin);
  assert.equal(home.languages.en, origin);
  assert.equal(home.languages["x-default"], origin);
  assert.equal(home.languages.ar, `${origin}/ar`);
});

await test("buildAlternates omits unpublished locales and omits x-default when English is absent", () => {
  const subset = buildAlternates("/pages/about", "de", origin, ["en", "de"]);

  assert.deepEqual(Object.keys(subset.languages).toSorted(), [
    "de",
    "en",
    "x-default",
  ]);

  const noEnglish = buildAlternates("/pages/only-de", "de", origin, ["de"]);

  assert.deepEqual(Object.keys(noEnglish.languages), ["de"]);
  assert.equal(noEnglish.languages["x-default"], undefined);
});

await test("getOgLocales, planningBriefPath, and socialShareImagePath map locale assets cleanly", () => {
  const ptOg = getOgLocales("pt", ["en", "pt", "zh"]);

  assert.equal(ptOg.locale, "pt_BR");
  assert.deepEqual(ptOg.alternateLocale, ["en_GB", "zh_CN"]);
  assert.equal(planningBriefPath("en"), "/planning-brief.pdf");
  assert.equal(planningBriefPath("ar"), "/planning-brief-ar.pdf");
  assert.equal(socialShareImagePath("en"), "/frontier-share.png");
  assert.equal(socialShareImagePath("zh"), "/frontier-share-zh.png");
});
