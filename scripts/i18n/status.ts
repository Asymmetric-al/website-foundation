import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { isSiteLocale, siteLocales } from "../../apps/web/src/i18n/locales.ts";
import type { SiteLocale } from "../../apps/web/src/i18n/locales.ts";
import { validateLocaleBundle } from "./verify-lib.ts";
import type { LocaleManifest, ReviewStatus } from "./verify-lib.ts";
import {
  computeEntryHashes,
  loadGlossary,
  loadLocaleBundle,
  loadManifest,
  manifestPath,
} from "./verify.ts";

const args = process.argv.slice(2);
let syncManifest = false;
let initScaffold = false;
let filterLocale: SiteLocale | null = null;

for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];

  if (arg === "--sync-manifest") {
    syncManifest = true;
  } else if (arg === "--init-scaffold") {
    initScaffold = true;
  } else if (arg === "--locale") {
    const candidate = args[index + 1];

    if (
      candidate === undefined ||
      !isSiteLocale(candidate) ||
      candidate === "en"
    ) {
      process.stderr.write(
        `Invalid --locale "${candidate ?? ""}". Pass a non-English site locale.\n`
      );
      process.exit(1);
    }

    filterLocale = candidate;
    index += 1;
  } else {
    process.stderr.write(`Unknown argument "${arg ?? ""}".\n`);
    process.exit(1);
  }
}

const enBundle = loadLocaleBundle("en");
const enHashes = computeEntryHashes(enBundle);
const glossary = loadGlossary();
const manifest: LocaleManifest = loadManifest();

const targetLocales = siteLocales.filter(
  (locale) =>
    locale !== "en" && (filterLocale === null || locale === filterLocale)
);

if (syncManifest || initScaffold) {
  for (const [entryKey, enHash] of enHashes) {
    const existing = manifest.entries[entryKey] ?? { enHash, locales: {} };
    existing.enHash = enHash;
    manifest.entries[entryKey] = existing;
  }

  for (const locale of targetLocales) {
    const bundle = loadLocaleBundle(locale);

    const issues = validateLocaleBundle({
      locale,
      en: enBundle,
      target: bundle,
      glossary,
    });

    const issuePrefixes = new Set(
      issues.map((issue) => {
        const [root, section] = issue.path.split(".");

        return `${root}:${section ?? ""}`;
      })
    );

    for (const [entryKey, enHash] of enHashes) {
      const entry = manifest.entries[entryKey];
      const current = entry.locales[locale];

      if (current?.lock === "human-locked") {
        continue;
      }

      if (initScaffold) {
        entry.locales[locale] = {
          syncedEnHash: enHash,
          reviewStatus: "untranslated-scaffold",
          lock: "auto",
        };
      } else if (!issuePrefixes.has(entryKey)) {
        const nextStatus: ReviewStatus =
          current?.reviewStatus === "human-reviewed" &&
          current.syncedEnHash === enHash
            ? "human-reviewed"
            : "pending-human-review";

        entry.locales[locale] = {
          syncedEnHash: enHash,
          reviewStatus: nextStatus,
          lock: "auto",
        };
      }
    }
  }

  mkdirSync(path.dirname(manifestPath), { recursive: true });
  writeFileSync(
    manifestPath,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf-8"
  );
}

for (const locale of targetLocales) {
  let pendingReview = 0;
  let humanReviewed = 0;
  let humanLocked = 0;
  let stale = 0;
  let scaffold = 0;
  let missing = 0;

  for (const [entryKey, enHash] of enHashes) {
    const state = manifest.entries[entryKey]?.locales[locale];

    if (state === undefined) {
      missing += 1;
    } else {
      if (state.syncedEnHash !== enHash) {
        stale += 1;
      }

      if (state.reviewStatus === "human-reviewed") {
        humanReviewed += 1;
      } else if (state.reviewStatus === "untranslated-scaffold") {
        scaffold += 1;
      } else {
        pendingReview += 1;
      }

      if (state.lock === "human-locked") {
        humanLocked += 1;
      }
    }
  }

  process.stdout.write(
    `${locale.padEnd(4)} total=${enHashes.size} pending-human-review=${pendingReview} human-reviewed=${humanReviewed} locked=${humanLocked} stale=${stale} scaffold=${scaffold} missing=${missing}\n`
  );
}
