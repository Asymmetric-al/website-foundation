import assert from "node:assert/strict";
import { test } from "node:test";

import { buildSwitchLocaleHref } from "../apps/web/src/lib/i18n/switch-url.ts";
import { createLocaleSearchCache } from "../apps/web/src/lib/search-cache.ts";
import { buildSearchGroupsForLocale } from "../apps/web/src/lib/search-index.ts";
import type { SearchGroup } from "../apps/web/src/lib/search-index.ts";
import {
  matchSearchItem,
  matchSearchText,
  normalizeSearchText,
} from "../apps/web/src/lib/search-matcher.ts";

await test("normalizeSearchText folds Latin diacritics, German eszett, Nordic letters, Russian yo, and Arabic forms", () => {
  assert.equal(normalizeSearchText("Straße"), "strasse");
  assert.equal(normalizeSearchText("Überblick Café"), "uberblick cafe");
  assert.equal(
    normalizeSearchText("København Ærø Ålborg"),
    "kobenhavn aero alborg"
  );
  assert.equal(normalizeSearchText("Ёлка и восхождение"), "елка и восхождение");
  assert.equal(normalizeSearchText("إيفرست"), normalizeSearchText("ايفرست"));
  assert.equal(normalizeSearchText("مَخَيَّم القَاعِدَة"), "مخيم القاعده");
  assert.equal(normalizeSearchText("أعلى ٥٥٤٥"), "اعلي 5545");
});

await test("matchSearchItem handles diacritics, Arabic without hamza/tashkeel, Russian yo, CJK substrings, and EBC/ABC aliases", () => {
  assert.equal(matchSearchItem("Strasse", "Königsstraße"), true);
  assert.equal(matchSearchItem("ايفرست", "معسكر قاعدة إيفرست"), true);
  assert.equal(matchSearchItem("елка", "Ёлка"), true);
  assert.equal(matchSearchItem("珠峰", "珠峰大本营徒步"), true);
  assert.equal(
    matchSearchItem("EBC", "معسكر قاعدة إيفرست", ["Everest Base Camp"]),
    true
  );
  assert.equal(
    matchSearchItem("ABC", "Annapurna Sanctuary", ["Annapurna Base Camp"]),
    true
  );
  assert.equal(matchSearchText("gokyo", ["Gokyo Lakes Trek"]), true);
  assert.equal(matchSearchText("patagonia", ["Everest Base Camp"]), false);
});

await test("createLocaleSearchCache caches per locale and ignores delayed stale responses after locale switch", async () => {
  const enGroups: SearchGroup[] = [
    {
      title: "Trips",
      items: [
        {
          href: "/trips/everest-base-camp",
          name: "Everest Base Camp",
          note: "Everest · 15 days",
          image: "/images/khumbu.webp",
          aliases: ["EBC"],
        },
      ],
    },
  ];

  const arGroups: SearchGroup[] = [
    {
      title: "الرحلات",
      items: [
        {
          href: "/trips/everest-base-camp",
          name: "معسكر قاعدة إيفرست",
          note: "إيفرست",
          image: "/images/khumbu.webp",
          aliases: ["EBC"],
        },
      ],
    },
  ];

  const deferredEn = Promise.withResolvers<SearchGroup[]>();
  let fetchCount = 0;

  const cache = createLocaleSearchCache(async (locale) => {
    fetchCount += 1;

    if (locale === "en") {
      return await deferredEn.promise;
    }

    return arGroups;
  });

  const pendingEn = cache.load("en");
  const arResult = await cache.load("ar");

  assert.deepEqual(arResult, arGroups);
  assert.deepEqual(cache.getCached("ar"), arGroups);

  // Delayed EN response arrives after switching to AR — must be discarded as stale.
  deferredEn.resolve(enGroups);
  const lateEnResult = await pendingEn;

  assert.equal(lateEnResult, null);
  assert.equal(cache.getCached("en"), null);
  assert.deepEqual(cache.getCached("ar"), arGroups);

  // Subsequent load for cached AR hits cache without re-fetching.
  const cachedAr = await cache.load("ar");
  assert.deepEqual(cachedAr, arGroups);
  assert.equal(fetchCount, 2);
});

await test("buildSearchGroupsForLocale preserves canonical aliases and omits unpublished CMS slugs", async () => {
  const deGroups = await buildSearchGroupsForLocale(
    "de",
    new Set(["travel-guide"])
  );

  assert.equal(deGroups.length, 3);
  const [tripsGroup, , editorialGroup] = deGroups;

  const ebc = tripsGroup?.items.find(
    (item) => item.href === "/trips/everest-base-camp"
  );

  assert.ok(ebc, "Expected Everest Base Camp entry in German search index");
  assert.equal(ebc.aliases.includes("EBC"), true);
  assert.equal(ebc.aliases.includes("Everest Base Camp"), true);

  assert.equal(
    editorialGroup?.items.some((item) => item.href === "/pages/travel-guide"),
    true
  );
  assert.equal(
    editorialGroup?.items.some((item) => item.href === "/pages/about"),
    false
  );
});

await test("buildSwitchLocaleHref preserves canonical query params and hash, strips _rsc, and falls back to home for unavailable CMS locales", () => {
  assert.equal(
    buildSwitchLocaleHref({
      pathname: "/trips",
      searchParams: "region=everest&view=list&_rsc=abc123&junk=1",
      hash: "#trekking",
      targetLocale: "de",
    }),
    "/de/trips?region=everest&view=list#trekking"
  );

  assert.equal(
    buildSwitchLocaleHref({
      pathname: "/ar/trips/everest-base-camp",
      searchParams: "",
      hash: "#costs",
      targetLocale: "en",
    }),
    "/trips/everest-base-camp#costs"
  );

  assert.equal(
    buildSwitchLocaleHref({
      pathname: "/pages/about",
      searchParams: "q=test",
      hash: "#team",
      targetLocale: "ar",
      availableLocales: ["en", "de"],
    }),
    "/ar"
  );

  assert.equal(
    buildSwitchLocaleHref({
      pathname: "/de/pages/about",
      targetLocale: "en",
      availableLocales: ["en", "de"],
    }),
    "/pages/about"
  );
});
