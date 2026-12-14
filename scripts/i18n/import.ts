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
let force = false;

for (let index = 0; index < args.length; index += 1) {
  const arg = args[index];

  if (arg === "--force") {
    force = true;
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

    localeArg = candidate;
    index += 1;
  } else if (arg === "--in") {
    const candidate = args[index + 1];

    if (candidate === undefined || candidate.startsWith("--")) {
      process.stderr.write("Flag --in requires a file path.\n");
      process.exit(1);
    }

    inPath = candidate;
    index += 1;
  } else {
    process.stderr.write(`Unknown argument "${arg ?? ""}".\n`);
    process.exit(1);
  }
}

if (localeArg === null || inPath === null) {
  process.stderr.write(
    "Usage: node scripts/i18n/import.ts --locale <non-en-locale> --in <bundle.json> [--force]\n"
  );
  process.exit(1);
}

const rawPayload = readJsonObject(path.resolve(inPath));

if (
  rawPayload.locale !== undefined &&
  (!isStringNode(rawPayload.locale) || rawPayload.locale !== localeArg)
) {
  process.stderr.write(
    `Import aborted: bundle locale ${JSON.stringify(rawPayload.locale)} does not match --locale "${localeArg}".\n`
  );
  process.exit(1);
}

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
const unknownEntries: string[] = [];

const nextMessages: TranslationObject = { ...currentBundle.messages };
const nextContent: TranslationObject = { ...currentBundle.content };

const applyPayloadEntries = (
  prefix: "content" | "messages",
  payloadEntries: TranslationObject,
  target: TranslationObject
): void => {
  for (const [key, value] of Object.entries(payloadEntries)) {
    const entryKey = `${prefix}:${key}`;
    const currentEnHash = enHashes.get(entryKey);

    if (currentEnHash === undefined) {
      unknownEntries.push(entryKey);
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

    target[key] = value;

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
};

applyPayloadEntries("messages", payloadMessages, nextMessages);

applyPayloadEntries("content", payloadContent, nextContent);

if (unknownEntries.length > 0) {
  process.stderr.write(
    `Import aborted: unknown entry key(s) in bundle (${unknownEntries.join(", ")}).\n`
  );
  process.exit(1);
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
