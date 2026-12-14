import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { isSiteLocale } from "../../apps/web/src/i18n/locales.ts";
import type { SiteLocale } from "../../apps/web/src/i18n/locales.ts";
import type { TranslationObject } from "./verify-lib.ts";
import {
  computeEntryHashes,
  loadLocaleBundle,
  loadManifest,
} from "./verify.ts";

interface ExportedPendingBundle {
  locale: SiteLocale;
  sourceHashes: Record<string, string>;
  messages: TranslationObject;
  content: TranslationObject;
}

const args = process.argv.slice(2);
let localeArg: SiteLocale | null = null;
let outPath: string | null = null;

for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];

  if (arg === "--locale") {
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

    localeArg = candidate;
    index += 1;
  } else if (arg === "--out") {
    const candidate = args[index + 1];

    if (candidate === undefined || candidate.startsWith("--")) {
      process.stderr.write("Flag --out requires a file path.\n");
      process.exit(1);
    }

    outPath = candidate;
    index += 1;
  } else {
    process.stderr.write(`Unknown argument "${arg ?? ""}".\n`);
    process.exit(1);
  }
}

if (localeArg === null) {
  process.stderr.write(
    "Usage: node scripts/i18n/export-pending.ts --locale <non-en-locale> [--out path.json]\n"
  );
  process.exit(1);
}

const enBundle = loadLocaleBundle("en");
const enHashes = computeEntryHashes(enBundle);
const manifest = loadManifest();

const pending: ExportedPendingBundle = {
  locale: localeArg,
  sourceHashes: {},
  messages: {},
  content: {},
};

let pendingCount = 0;

for (const [entryKey, enHash] of enHashes) {
  const state = manifest.entries[entryKey]?.locales[localeArg];

  const needsWork =
    state === undefined ||
    state.syncedEnHash !== enHash ||
    state.reviewStatus === "untranslated-scaffold";

  if (!needsWork || state?.lock === "human-locked") {
    continue;
  }

  const [kind, name] = entryKey.split(":");

  if (kind === "messages" && name !== undefined && name in enBundle.messages) {
    pending.messages[name] = enBundle.messages[name];
    pending.sourceHashes[entryKey] = enHash;
    pendingCount += 1;
  } else if (
    kind === "content" &&
    name !== undefined &&
    name in enBundle.content
  ) {
    pending.content[name] = enBundle.content[name];
    pending.sourceHashes[entryKey] = enHash;
    pendingCount += 1;
  }
}

const json = `${JSON.stringify(pending, null, 2)}\n`;

if (outPath === null) {
  process.stdout.write(json);
} else {
  mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  writeFileSync(path.resolve(outPath), json, "utf-8");
  process.stdout.write(
    `Exported ${pendingCount} pending entries for ${localeArg} to ${outPath}.\n`
  );
}
