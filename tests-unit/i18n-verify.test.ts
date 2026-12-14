import assert from "node:assert/strict";
import test from "node:test";

import {
  computeContentHash,
  extractPlaceholders,
  planTranslationImport,
  validateLocaleBundle,
} from "../scripts/i18n/verify-lib.ts";
import type {
  LocaleManifest,
  TranslationBundle,
} from "../scripts/i18n/verify-lib.ts";
import { parseManifestLock } from "../scripts/i18n/verify.ts";

const sampleGlossary = {
  protectedAcronyms: ["NMA", "TAAN", "USD", "RHC", "NPT"],
  forbiddenClaims: ["guaranteed summit", "100% summit", "IFMGA certified"],
};

const baseEnBundle: TranslationBundle = {
  messages: {
    Common: {
      dayCount: "{count, plural, one {# day} other {# days}}",
      elevationAbout: "about {metres} m",
      greet: "Hello {name}",
    },
    Policies: {
      deposit: "Pay 20% deposit in USD under NMA rules (established 1989).",
      note: "Contact our Boudha office during Kathmandu business hours (NPT) for written quotes.",
    },
  },
  content: {
    trips: {
      "mera-peak": {
        name: "Mera Peak",
        summary: "Glaciated 6,470 m climb in Nepal with RHC roots.",
      },
    },
  },
};

await test("extractPlaceholders finds named placeholders across nested ICU plurals", () => {
  const vars = extractPlaceholders(
    "{count, plural, one {View # trip in {region}} other {View # trips in {region}}}"
  );

  assert.deepEqual([...vars].toSorted(), ["count", "region"]);
});

await test("validateLocaleBundle passes a complete, compliant German bundle", () => {
  const deBundle: TranslationBundle = {
    messages: {
      Common: {
        dayCount: "{count, plural, one {# Tag} other {# Tage}}",
        elevationAbout: "ca. {metres} m",
        greet: "Hallo {name}",
      },
      Policies: {
        deposit:
          "Zahlen Sie 20% Anzahlung in USD nach NMA-Regeln (gegründet 1989).",
        note: "Kontaktieren Sie unser Büro in Boudha während der Geschäftszeiten in Kathmandu (NPT) für schriftliche Angebote.",
      },
    },
    content: {
      trips: {
        "mera-peak": {
          name: "Mera Peak",
          summary: "Vergletscherter Aufstieg auf 6.470 m in Nepal mit RHC.",
        },
      },
    },
  };

  const issues = validateLocaleBundle({
    locale: "de",
    en: baseEnBundle,
    target: deBundle,
    glossary: sampleGlossary,
  });

  assert.deepEqual(issues, []);
});

await test("validateLocaleBundle catches missing keys, placeholder mismatches, and extra keys", () => {
  const brokenDe: TranslationBundle = {
    messages: {
      Common: {
        dayCount: "{count, plural, one {# Tag} other {# Tage}}",
        elevationAbout: "ca. {meters} m",
        extraKey: "Überflüssig",
      },
      Policies: {
        deposit: "Zahlen Sie 20% Anzahlung in USD nach NMA-Regeln (1989).",
        note: "Kontaktieren Sie unser Büro in Boudha während der Geschäftszeiten in Kathmandu (NPT).",
      },
    },
    content: {
      trips: {
        "mera-peak": {
          name: "Mera Peak",
          summary: "Vergletscherter Aufstieg auf 6.470 m in Nepal mit RHC.",
        },
      },
    },
  };

  const issues = validateLocaleBundle({
    locale: "de",
    en: baseEnBundle,
    target: brokenDe,
    glossary: sampleGlossary,
  });

  const codes = new Set(issues.map((issue) => issue.code));

  assert.ok(codes.has("missing-key"));
  assert.ok(codes.has("extra-key"));
  assert.ok(codes.has("placeholder-mismatch"));
});

await test("validateLocaleBundle enforces full CLDR plural categories for Russian and Arabic", () => {
  const incompleteRu: TranslationBundle = {
    messages: {
      Common: {
        dayCount: "{count, plural, one {# день} other {# дней}}",
        elevationAbout: "около {metres} м",
        greet: "Здравствуйте, {name}",
      },
      Policies: {
        deposit: "Внесите депозит 20% в USD по правилам NMA (с 1989 года).",
        note: "Свяжитесь с нашим офисом в Боудхе в рабочие часы Катманду (NPT).",
      },
    },
    content: {
      trips: {
        "mera-peak": {
          name: "Мера-Пик",
          summary: "Ледниковое восхождение на 6 470 м в Непале (RHC).",
        },
      },
    },
  };

  const ruIssues = validateLocaleBundle({
    locale: "ru",
    en: baseEnBundle,
    target: incompleteRu,
    glossary: sampleGlossary,
  });

  assert.ok(ruIssues.some((issue) => issue.code === "missing-plural-category"));

  const incompleteAr: TranslationBundle = {
    messages: {
      Common: {
        dayCount: "{count, plural, one {يوم واحد} other {# يوم}}",
        elevationAbout: "حوالي {metres} م",
        greet: "مرحباً {name}",
      },
      Policies: {
        deposit: "ادفع وديعة 20% بعملة USD وفق قواعد NMA منذ 1989.",
        note: "تواصل مع مكتبنا في بودها خلال ساعات العمل في كاتماندو (NPT).",
      },
    },
    content: {
      trips: {
        "mera-peak": {
          name: "قمة ميرا",
          summary: "تسلق جليدي بارتفاع 6,470 م في نيبال مع RHC.",
        },
      },
    },
  };

  const arIssues = validateLocaleBundle({
    locale: "ar",
    en: baseEnBundle,
    target: incompleteAr,
    glossary: sampleGlossary,
  });

  assert.ok(arIssues.some((issue) => issue.code === "missing-plural-category"));
});

await test("validateLocaleBundle rejects Eastern Arabic digits, dropped facts, forbidden claims, and copied English", () => {
  const badAr: TranslationBundle = {
    messages: {
      Common: {
        dayCount:
          "{count, plural, zero {٠ أيام} one {يوم واحد} two {يومان} few {# أيام} many {# يوماً} other {# يوم}}",
        elevationAbout: "حوالي {metres} م",
        greet: "مرحباً {name}",
      },
      Policies: {
        deposit: "ادفع وديعة 30% للرحلة.",
        note: "Contact our Boudha office during Kathmandu business hours (NPT) for written quotes.",
      },
    },
    content: {
      trips: {
        "mera-peak": {
          name: "قمة ميرا",
          summary: "100% summit guaranteed summit 6,470 m RHC",
        },
      },
    },
  };

  const issues = validateLocaleBundle({
    locale: "ar",
    en: baseEnBundle,
    target: badAr,
    glossary: sampleGlossary,
  });

  const codes = new Set(issues.map((issue) => issue.code));

  assert.ok(codes.has("eastern-arabic-digits"));
  assert.ok(codes.has("missing-acronym"));
  assert.ok(codes.has("number-mismatch"));
  assert.ok(codes.has("untranslated-english"));
  assert.ok(codes.has("forbidden-claim"));
});

await test("planTranslationImport preserves human-locked entries and detects stale English source hashes", () => {
  const oldHash = computeContentHash("old English copy");
  const newHash = computeContentHash("updated English copy");

  const manifest: LocaleManifest = {
    version: 1,
    entries: {
      "messages:Layout.planATrip": {
        enHash: oldHash,
        locales: {
          de: {
            syncedEnHash: oldHash,
            reviewStatus: "human-reviewed",
            lock: "human-locked",
          },
          fr: {
            syncedEnHash: oldHash,
            reviewStatus: "pending-human-review",
            lock: "auto",
          },
        },
      },
    },
  };

  const dePlan = planTranslationImport({
    manifest,
    entryKey: "messages:Layout.planATrip",
    locale: "de",
    currentEnHash: newHash,
    force: false,
  });

  assert.equal(dePlan.action, "skip-locked");
  assert.equal(dePlan.stale, true);

  const frMissingHashPlan = planTranslationImport({
    manifest,
    entryKey: "messages:Layout.planATrip",
    locale: "fr",
    currentEnHash: newHash,
    force: false,
  });

  assert.equal(frMissingHashPlan.action, "skip-stale-source");
  assert.equal(frMissingHashPlan.stale, true);
  assert.equal(frMissingHashPlan.nextSyncedEnHash, oldHash);

  const frStaleBatchPlan = planTranslationImport({
    manifest,
    entryKey: "messages:Layout.planATrip",
    locale: "fr",
    currentEnHash: newHash,
    batchEnHash: oldHash,
    force: false,
  });

  assert.equal(frStaleBatchPlan.action, "skip-stale-source");
  assert.equal(frStaleBatchPlan.stale, true);
  assert.equal(frStaleBatchPlan.nextSyncedEnHash, oldHash);

  const frForcedStalePlan = planTranslationImport({
    manifest,
    entryKey: "messages:Layout.planATrip",
    locale: "fr",
    currentEnHash: newHash,
    batchEnHash: oldHash,
    force: true,
  });

  assert.equal(frForcedStalePlan.action, "update");
  assert.equal(frForcedStalePlan.stale, true);
  assert.equal(frForcedStalePlan.nextSyncedEnHash, oldHash);

  const frFreshPlan = planTranslationImport({
    manifest,
    entryKey: "messages:Layout.planATrip",
    locale: "fr",
    currentEnHash: newHash,
    batchEnHash: newHash,
    force: false,
  });

  assert.equal(frFreshPlan.action, "update");
  assert.equal(frFreshPlan.stale, false);
  assert.equal(frFreshPlan.nextSyncedEnHash, newHash);
  assert.equal(frFreshPlan.nextReviewStatus, "pending-human-review");
  assert.equal(frFreshPlan.nextLock, "auto");
});

await test("parseManifestLock accepts valid lock states and rejects typos like 'human'", () => {
  assert.equal(parseManifestLock(undefined), "auto");
  assert.equal(parseManifestLock("auto"), "auto");
  assert.equal(parseManifestLock("human-locked"), "human-locked");
  assert.throws(
    () => parseManifestLock("human"),
    /Invalid manifest lock value "human"/u
  );
});
