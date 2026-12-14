import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { isSiteLocale, siteLocales } from "../../apps/web/src/i18n/locales.ts";
import type { SiteLocale } from "../../apps/web/src/i18n/locales.ts";
import {
  computeContentHash,
  isPlainTranslationObject,
  isStringNode,
  validateLocaleBundle,
} from "./verify-lib.ts";
import type {
  GlossaryPolicy,
  LocaleManifest,
  LocaleManifestEntryState,
  ManifestEntry,
  ReviewStatus,
  TranslationBundle,
  TranslationLock,
  TranslationNode,
  TranslationObject,
  ValidationIssue,
} from "./verify-lib.ts";

export const contentDomains = [
  "trips",
  "regions",
  "company",
  "credentials",
  "policies",
  "search",
  "cms",
  "collateral",
] as const;

const repoRoot = path.resolve(import.meta.dirname, "..", "..");

export const messagesRoot = path.join(repoRoot, "apps", "web", "messages");

export const contentRoot = path.join(
  repoRoot,
  "apps",
  "web",
  "src",
  "i18n",
  "content"
);

export const manifestPath = path.join(repoRoot, "i18n", "manifest.json");
export const glossaryPath = path.join(repoRoot, "i18n", "glossary.json");

const isTranslationNode = (value: unknown): value is TranslationNode => {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return true;
  }

  if (Array.isArray(value)) {
    return value.every(isTranslationNode);
  }

  if (typeof value === "object") {
    return Object.values(value).every(isTranslationNode);
  }

  return false;
};

export const readJsonNode = (filePath: string): TranslationNode => {
  const parsed: unknown = JSON.parse(readFileSync(filePath, "utf-8"));

  if (!isTranslationNode(parsed)) {
    throw new TypeError(`Invalid JSON structure in ${filePath}`);
  }

  return parsed;
};

export const readJsonObject = (filePath: string): TranslationObject => {
  const node = readJsonNode(filePath);

  if (!isPlainTranslationObject(node)) {
    throw new TypeError(`Expected JSON object in ${filePath}`);
  }

  return node;
};

const toStringList = (node: TranslationNode | undefined): string[] => {
  if (!Array.isArray(node)) {
    return [];
  }

  return node.filter(isStringNode);
};

export const loadGlossary = (): GlossaryPolicy => {
  const raw = readJsonObject(glossaryPath);

  return {
    protectedAcronyms: toStringList(raw.protectedAcronyms),
    forbiddenClaims: toStringList(raw.forbiddenClaims),
  };
};

const parseReviewStatus = (value: string | undefined): ReviewStatus => {
  if (value === "human-reviewed" || value === "untranslated-scaffold") {
    return value;
  }

  return "pending-human-review";
};

export const parseManifestLock = (
  value: string | undefined
): TranslationLock => {
  if (value === undefined || value === "auto") {
    return "auto";
  }

  if (value === "human-locked") {
    return "human-locked";
  }

  throw new Error(
    `Invalid manifest lock value "${value}". Expected "auto" or "human-locked".`
  );
};

const parseManifestLocaleState = (
  node: TranslationNode | undefined
): LocaleManifestEntryState | null => {
  if (!isPlainTranslationObject(node)) {
    return null;
  }

  const syncedEnHash = isStringNode(node.syncedEnHash) ? node.syncedEnHash : "";

  const reviewRaw = isStringNode(node.reviewStatus)
    ? node.reviewStatus
    : undefined;

  const lockRaw = isStringNode(node.lock) ? node.lock : undefined;

  return {
    syncedEnHash,
    reviewStatus: parseReviewStatus(reviewRaw),
    lock: parseManifestLock(lockRaw),
  };
};

export const loadManifest = (): LocaleManifest => {
  if (!existsSync(manifestPath)) {
    return { version: 1, entries: {} };
  }

  const raw = readJsonObject(manifestPath);
  const rawEntries = raw.entries;
  const entries: { [entryKey: string]: ManifestEntry } = {};

  if (isPlainTranslationObject(rawEntries)) {
    for (const [entryKey, rawEntry] of Object.entries(rawEntries)) {
      if (!isPlainTranslationObject(rawEntry)) {
        continue;
      }

      const enHash = isStringNode(rawEntry.enHash) ? rawEntry.enHash : "";
      const locales: Partial<Record<SiteLocale, LocaleManifestEntryState>> = {};

      if (isPlainTranslationObject(rawEntry.locales)) {
        for (const [loc, rawState] of Object.entries(rawEntry.locales)) {
          if (!isSiteLocale(loc)) {
            continue;
          }

          const state = parseManifestLocaleState(rawState);

          if (state !== null) {
            locales[loc] = state;
          }
        }
      }

      entries[entryKey] = { enHash, locales };
    }
  }

  return { version: 1, entries };
};

export const loadLocaleBundle = (locale: SiteLocale): TranslationBundle => {
  const messagePath = path.join(messagesRoot, `${locale}.json`);
  const messages = existsSync(messagePath) ? readJsonObject(messagePath) : {};
  const content: TranslationObject = {};

  for (const domain of contentDomains) {
    const domainPath = path.join(contentRoot, locale, `${domain}.json`);

    if (existsSync(domainPath)) {
      content[domain] = readJsonNode(domainPath);
    }
  }

  return { messages, content };
};

export const computeEntryHashes = (
  bundle: TranslationBundle
): Map<string, string> => {
  const hashes = new Map<string, string>();

  for (const [namespace, value] of Object.entries(bundle.messages)) {
    hashes.set(
      `messages:${namespace}`,
      computeContentHash(JSON.stringify(value))
    );
  }

  for (const domain of contentDomains) {
    const value = bundle.content[domain];

    if (value !== undefined) {
      hashes.set(
        `content:${domain}`,
        computeContentHash(JSON.stringify(value))
      );
    }
  }

  return hashes;
};

const parseCliArgs = (args: string[]) => {
  let targetLocale: SiteLocale | null = null;
  let allowStaleManifest = false;

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--locale") {
      const candidate = args[index + 1];

      if (candidate === undefined || !isSiteLocale(candidate)) {
        process.stderr.write(`Unknown locale "${candidate ?? ""}".\n`);
        process.exit(1);
      }

      targetLocale = candidate;
      index += 1;
    } else if (arg === "--allow-stale-manifest") {
      allowStaleManifest = true;
    } else {
      process.stderr.write(`Unknown argument "${arg ?? ""}".\n`);
      process.exit(1);
    }
  }

  return { targetLocale, allowStaleManifest };
};

const checkManifestForLocale = (
  locale: SiteLocale,
  enHashes: Map<string, string>,
  manifest: LocaleManifest
): string[] => {
  const errors: string[] = [];

  for (const [entryKey, currentHash] of enHashes) {
    const state = manifest.entries[entryKey]?.locales[locale];

    if (state === undefined) {
      errors.push(`[${locale}] ${entryKey}: missing manifest entry.`);
    } else if (state.reviewStatus === "untranslated-scaffold") {
      errors.push(
        `[${locale}] ${entryKey}: still marked untranslated-scaffold.`
      );
    } else if (state.syncedEnHash !== currentHash) {
      errors.push(
        `[${locale}] ${entryKey}: stale translation (synced ${state.syncedEnHash} !== current ${currentHash}).`
      );
    }
  }

  return errors;
};

const runCli = () => {
  const { targetLocale, allowStaleManifest } = parseCliArgs(
    process.argv.slice(2)
  );

  const enBundle = loadLocaleBundle("en");
  const glossary = loadGlossary();
  const manifest = loadManifest();
  const enHashes = computeEntryHashes(enBundle);

  const localesToCheck: readonly SiteLocale[] =
    targetLocale === null
      ? siteLocales.filter((locale) => locale !== "en")
      : [targetLocale];

  const allIssues: ValidationIssue[] = [];
  const manifestErrors: string[] = [];

  for (const locale of localesToCheck) {
    const bundle = loadLocaleBundle(locale);

    allIssues.push(
      ...validateLocaleBundle({
        locale,
        en: enBundle,
        target: bundle,
        glossary,
      })
    );

    if (locale !== "en" && !allowStaleManifest) {
      manifestErrors.push(
        ...checkManifestForLocale(locale, enHashes, manifest)
      );
    }
  }

  if (allIssues.length === 0 && manifestErrors.length === 0) {
    process.stdout.write(
      `i18n:verify passed for ${localesToCheck.join(", ")} (0 issues).\n`
    );

    return;
  }

  const previewLimit = 80;

  for (const issue of allIssues.slice(0, previewLimit)) {
    process.stderr.write(
      `[${issue.locale}] (${issue.code}) ${issue.path}: ${issue.detail}\n`
    );
  }

  if (allIssues.length > previewLimit) {
    process.stderr.write(
      `... and ${allIssues.length - previewLimit} more validation issues.\n`
    );
  }

  for (const error of manifestErrors.slice(0, 40)) {
    process.stderr.write(`${error}\n`);
  }

  if (manifestErrors.length > 40) {
    process.stderr.write(
      `... and ${manifestErrors.length - 40} more manifest errors.\n`
    );
  }

  process.stderr.write(
    `i18n:verify failed: ${allIssues.length} content/message issue(s), ${manifestErrors.length} manifest issue(s).\n`
  );
  process.exit(1);
};

if (
  process.argv[1] !== undefined &&
  path.resolve(import.meta.filename).toLowerCase() ===
    path.resolve(process.argv[1]).toLowerCase()
) {
  runCli();
}
