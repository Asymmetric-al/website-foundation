import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { isSiteLocale } from "../../apps/web/src/i18n/locales.ts";
import type { SiteLocale } from "../../apps/web/src/i18n/locales.ts";
import {
  isPlainTranslationObject,
  isStringNode,
  planTranslationImport,
  validateLocaleBundle,
} from "./verify-lib.ts";
import type { TranslationObject } from "./verify-lib.ts";
import {
  computeEntryHashes,
  contentRoot,
  loadGlossary,
  loadLocaleBundle,
  loadManifest,
  manifestPath,
  messagesRoot,
  readJsonObject,
} from "./verify.ts";

const args = process.argv.slice(2);
let localeArg: SiteLocale | null = null;
let inPath: string | null = null;
const force = args.includes("--force");

for (let index = 0; index < args.length; index += 1) {
  if (args[index] === "--locale") {
    const candidate = args[index + 1];

    if (candidate !== undefined && isSiteLocale(candidate)) {
      localeArg = candidate;
      index += 1;
    }
  } else if (args[index] === "--in") {
    inPath = args[index + 1] ?? null;
    index += 1;
  }
}

if (localeArg === null || localeArg === "en" || inPath === null) {
  process.stderr.write(
    "Usage: node scripts/i18n/import.ts --locale <non-en-locale> --in <bundle.json> [--force]\n"
  );
  process.exit(1);
}

const rawPayload = readJsonObject(path.resolve(inPath));

const payloadMessages: TranslationObject = isPlainTranslationObject(
  rawPayload.messages
)
  ? rawPayload.messages
  : {};

const payloadContent: TranslationObject = isPlainTranslationObject(
  rawPayload.content
)
  ? rawPayload.content
  : {};

const payloadSourceHashes: TranslationObject = isPlainTranslationObject(
  rawPayload.sourceHashes
)
  ? rawPayload.sourceHashes
  : {};

const readBatchEnHash = (entryKey: string): string | undefined => {
  const candidate = payloadSourceHashes[entryKey];

  return isStringNode(candidate) && candidate.trim() !== ""
    ? candidate.trim()
    : undefined;
};

const enBundle = loadLocaleBundle("en");
const enHashes = computeEntryHashes(enBundle);
const glossary = loadGlossary();
const manifest = loadManifest();
const currentBundle = loadLocaleBundle(localeArg);

let updated = 0;
let skippedLocked = 0;
const staleRejected: string[] = [];

const nextMessages: TranslationObject = { ...currentBundle.messages };
const nextContent: TranslationObject = { ...currentBundle.content };

for (const [namespace, value] of Object.entries(payloadMessages)) {
  const entryKey = `messages:${namespace}`;
  const currentEnHash = enHashes.get(entryKey);

  if (currentEnHash === undefined) {
    continue;
  }

  const decision = planTranslationImport({
    manifest,
    entryKey,
    locale: localeArg,
    currentEnHash,
    batchEnHash: readBatchEnHash(entryKey),
    force,
  });

  if (decision.action === "skip-locked") {
    skippedLocked += 1;
    continue;
  }

  if (decision.action === "skip-stale-source") {
    staleRejected.push(entryKey);
    continue;
  }

  nextMessages[namespace] = value;

  const entry = manifest.entries[entryKey] ?? {
    enHash: currentEnHash,
    locales: {},
  };

  entry.enHash = currentEnHash;
  entry.locales[localeArg] = {
    syncedEnHash: decision.nextSyncedEnHash,
    reviewStatus: decision.nextReviewStatus,
    lock: decision.nextLock,
  };
  manifest.entries[entryKey] = entry;
  updated += 1;
}

for (const [domain, value] of Object.entries(payloadContent)) {
  const entryKey = `content:${domain}`;
  const currentEnHash = enHashes.get(entryKey);

  if (currentEnHash === undefined) {
    continue;
  }

  const decision = planTranslationImport({
    manifest,
    entryKey,
    locale: localeArg,
    currentEnHash,
    batchEnHash: readBatchEnHash(entryKey),
    force,
  });

  if (decision.action === "skip-locked") {
    skippedLocked += 1;
    continue;
  }

  if (decision.action === "skip-stale-source") {
    staleRejected.push(entryKey);
    continue;
  }

  nextContent[domain] = value;

  const entry = manifest.entries[entryKey] ?? {
    enHash: currentEnHash,
    locales: {},
  };

  entry.enHash = currentEnHash;
  entry.locales[localeArg] = {
    syncedEnHash: decision.nextSyncedEnHash,
    reviewStatus: decision.nextReviewStatus,
    lock: decision.nextLock,
  };
  manifest.entries[entryKey] = entry;
  updated += 1;
}

if (staleRejected.length > 0) {
  process.stderr.write(
    `Import aborted: ${staleRejected.length} entry/entries have missing or outdated sourceHashes (${staleRejected.join(", ")}). Re-export with bun run i18n:export-pending or pass --force to import while retaining stale status.\n`
  );
  process.exit(1);
}

const issues = validateLocaleBundle({
  locale: localeArg,
  en: enBundle,
  target: { messages: nextMessages, content: nextContent },
  glossary,
});

if (issues.length > 0) {
  for (const issue of issues.slice(0, 40)) {
    process.stderr.write(
      `[${issue.locale}] (${issue.code}) ${issue.path}: ${issue.detail}\n`
    );
  }

  process.stderr.write(
    `Import aborted: ${issues.length} validation issue(s) found.\n`
  );
  process.exit(1);
}

mkdirSync(messagesRoot, { recursive: true });

writeFileSync(
  path.join(messagesRoot, `${localeArg}.json`),
  `${JSON.stringify(nextMessages, null, 2)}\n`,
  "utf-8"
);

const localeContentDir = path.join(contentRoot, localeArg);

mkdirSync(localeContentDir, { recursive: true });

for (const [domain, value] of Object.entries(nextContent)) {
  writeFileSync(
    path.join(localeContentDir, `${domain}.json`),
    `${JSON.stringify(value, null, 2)}\n`,
    "utf-8"
  );
}

mkdirSync(path.dirname(manifestPath), { recursive: true });

writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf-8");

process.stdout.write(
  `Imported ${updated} entries for ${localeArg} (skipped ${skippedLocked} human-locked).\n`
);
