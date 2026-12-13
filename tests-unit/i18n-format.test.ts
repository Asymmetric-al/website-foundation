import assert from "node:assert/strict";
import { test } from "node:test";

import {
  formatElevationValue,
  formatList,
  formatWholeNumber,
  getPluralCategory,
} from "../apps/web/src/i18n/format.ts";

await test("formatWholeNumber formats per locale and forces Western digits for Arabic", () => {
  assert.equal(formatWholeNumber(5545, "en"), "5,545");
  assert.equal(formatWholeNumber(8848.86, "en"), "8,849");
  assert.equal(formatWholeNumber(5545, "de"), "5.545");
  assert.equal(formatWholeNumber(5545, "zh"), "5,545");

  const arNumber = formatWholeNumber(5545, "ar");
  assert.match(arNumber, /5.*545/u);
  assert.doesNotMatch(arNumber, /[٠-٩]/u);
});

await test("getPluralCategory covers CLDR plural systems for en, zh, ru, and ar", () => {
  assert.equal(getPluralCategory(1, "en"), "one");
  assert.equal(getPluralCategory(2, "en"), "other");

  assert.equal(getPluralCategory(1, "zh"), "other");
  assert.equal(getPluralCategory(5, "zh"), "other");

  assert.equal(getPluralCategory(1, "ru"), "one");
  assert.equal(getPluralCategory(2, "ru"), "few");
  assert.equal(getPluralCategory(5, "ru"), "many");
  assert.equal(getPluralCategory(21, "ru"), "one");

  assert.equal(getPluralCategory(0, "ar"), "zero");
  assert.equal(getPluralCategory(1, "ar"), "one");
  assert.equal(getPluralCategory(2, "ar"), "two");
  assert.equal(getPluralCategory(5, "ar"), "few");
  assert.equal(getPluralCategory(11, "ar"), "many");
  assert.equal(getPluralCategory(100, "ar"), "other");
});

await test("formatElevationValue and formatList use locale formatting without English leaks", () => {
  const exactEn = formatElevationValue({
    feature: "Kala Patthar",
    metres: 5545,
    approximate: false,
    locale: "en",
    exactTemplate: (m) => `${m} m`,
    aboutTemplate: (m) => `about ${m} m`,
  });

  assert.equal(exactEn, "Kala Patthar · 5,545 m");

  const approxAr = formatElevationValue({
    feature: "تشوغو لا",
    metres: 4280,
    approximate: true,
    locale: "ar",
    exactTemplate: (m) => `${m} م`,
    aboutTemplate: (m) => `حوالي ${m} م`,
  });

  assert.ok(approxAr.includes("حوالي"));
  assert.ok(approxAr.includes("4,280") || approxAr.includes("4280"));
  assert.doesNotMatch(approxAr, /[٠-٩]/u);

  const listDe = formatList(["Everest Base Camp", "Gokyo Lakes"], "de");
  assert.equal(listDe, "Everest Base Camp und Gokyo Lakes");
});
