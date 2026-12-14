import { createHash } from "node:crypto";

import type { SiteLocale } from "../../apps/web/src/i18n/locales.ts";

export type TranslationLeaf = boolean | null | number | string;

export type TranslationNode =
  | TranslationLeaf
  | TranslationNode[]
  | { [key: string]: TranslationNode };

export interface TranslationObject {
  [key: string]: TranslationNode;
}

export interface TranslationBundle {
  messages: TranslationObject;
  content: TranslationObject;
}

export interface GlossaryPolicy {
  protectedAcronyms: readonly string[];
  forbiddenClaims: readonly string[];
}

export type ValidationIssueCode =
  | "eastern-arabic-digits"
  | "extra-key"
  | "forbidden-claim"
  | "invalid-icu-syntax"
  | "missing-acronym"
  | "missing-key"
  | "missing-plural-category"
  | "number-mismatch"
  | "placeholder-mismatch"
  | "rich-tag-mismatch"
  | "type-mismatch"
  | "untranslated-english";

export interface ValidationIssue {
  locale: SiteLocale;
  path: string;
  code: ValidationIssueCode;
  detail: string;
}

export type ReviewStatus =
  | "human-reviewed"
  | "pending-human-review"
  | "untranslated-scaffold";

export type TranslationLock = "auto" | "human-locked";

export interface LocaleManifestEntryState {
  syncedEnHash: string;
  reviewStatus: ReviewStatus;
  lock: TranslationLock;
}

export interface ManifestEntry {
  enHash: string;
  locales: Partial<Record<SiteLocale, LocaleManifestEntryState>>;
}

export interface LocaleManifest {
  version: number;
  entries: { [entryKey: string]: ManifestEntry };
}

export interface ImportDecision {
  action: "skip-locked" | "skip-stale-source" | "update";
  stale: boolean;
  nextSyncedEnHash: string;
  nextReviewStatus: ReviewStatus;
  nextLock: TranslationLock;
}

const requiredPluralCategories: Record<SiteLocale, readonly string[]> = {
  en: ["one", "other"],
  zh: ["other"],
  de: ["one", "other"],
  fr: ["one", "other"],
  es: ["one", "other"],
  da: ["one", "other"],
  sv: ["one", "other"],
  fi: ["one", "other"],
  pt: ["one", "other"],
  ru: ["one", "few", "many", "other"],
  ar: ["zero", "one", "two", "few", "many", "other"],
};

const easternArabicDigitPattern = /[\u0660-\u0669\u06F0-\u06F9]/u;
const richTagPattern = /<\/?(?<tag>em|strong)>/gu;

const numberTokenPattern =
  /(?<prefix>\$)?(?<num>\d+(?:[.,\u00A0\u202F ]\d{3})*)(?<suffix>%|\s?(?:m|USD|km)\b)?/gu;

const urlOrContactPattern =
  /^(?:https?:\/\/|mailto:|tel:|\+977|info@|\/[a-z0-9/_-]+)$/iu;

export const computeContentHash = (value: string): string =>
  createHash("sha256").update(value, "utf-8").digest("hex").slice(0, 16);

interface IcuParseResult {
  valid: boolean;
  placeholders: Set<string>;
  pluralBlocks: { variable: string; categories: Set<string> }[];
}

const findMatchingBrace = (text: string, openIndex: number): number => {
  let depth = 0;

  for (let index = openIndex; index < text.length; index += 1) {
    const ch = text[index];

    if (ch === "{") {
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;

      if (depth === 0) {
        return index;
      }
    }
  }

  return -1;
};

const parsePluralOptions = (
  body: string,
  placeholders: Set<string>,
  pluralBlocks: { variable: string; categories: Set<string> }[]
): Set<string> | null => {
  const categories = new Set<string>();
  let cursor = 0;

  while (cursor < body.length) {
    while (cursor < body.length && /\s/u.test(body[cursor] ?? "")) {
      cursor += 1;
    }

    if (cursor >= body.length) {
      break;
    }

    const openBrace = body.indexOf("{", cursor);

    if (openBrace === -1) {
      return null;
    }

    const selector = body.slice(cursor, openBrace).trim();

    if (selector === "") {
      return null;
    }

    const closeBrace = findMatchingBrace(body, openBrace);

    if (closeBrace === -1) {
      return null;
    }

    categories.add(selector);

    const inner = body.slice(openBrace + 1, closeBrace);

    if (!scanIcuText(inner, placeholders, pluralBlocks)) {
      return null;
    }

    cursor = closeBrace + 1;
  }

  return categories;
};

const parseIcuExpression = (
  content: string,
  placeholders: Set<string>,
  pluralBlocks: { variable: string; categories: Set<string> }[]
): boolean => {
  if (content === "") {
    return false;
  }

  const firstComma = content.indexOf(",");

  if (firstComma === -1) {
    placeholders.add(content);

    return true;
  }

  const variable = content.slice(0, firstComma).trim();
  const rest = content.slice(firstComma + 1).trim();
  const secondComma = rest.indexOf(",");

  const kind = (secondComma === -1 ? rest : rest.slice(0, secondComma)).trim();

  placeholders.add(variable);

  if (kind !== "plural" && kind !== "selectordinal") {
    return true;
  }

  if (secondComma === -1) {
    return false;
  }

  const pluralBody = rest.slice(secondComma + 1).trim();
  const categories = parsePluralOptions(pluralBody, placeholders, pluralBlocks);

  if (categories === null || categories.size === 0) {
    return false;
  }

  pluralBlocks.push({ variable, categories });

  return true;
};

const scanIcuText = (
  text: string,
  placeholders: Set<string>,
  pluralBlocks: { variable: string; categories: Set<string> }[]
): boolean => {
  let cursor = 0;

  while (cursor < text.length) {
    const ch = text[cursor];

    if (ch === "}") {
      return false;
    }

    if (ch === "{") {
      const closeIndex = findMatchingBrace(text, cursor);

      if (closeIndex === -1) {
        return false;
      }

      const content = text.slice(cursor + 1, closeIndex).trim();

      if (!parseIcuExpression(content, placeholders, pluralBlocks)) {
        return false;
      }

      cursor = closeIndex + 1;
    } else {
      cursor += 1;
    }
  }

  return true;
};

export const parseIcuMessage = (text: string): IcuParseResult => {
  const placeholders = new Set<string>();
  const pluralBlocks: { variable: string; categories: Set<string> }[] = [];
  const valid = scanIcuText(text, placeholders, pluralBlocks);

  return { valid, placeholders, pluralBlocks };
};

export const extractPlaceholders = (text: string): Set<string> =>
  parseIcuMessage(text).placeholders;

const extractRichTags = (text: string): string[] =>
  [...text.matchAll(richTagPattern)].map(([tag]) => tag).toSorted();

const extractProtectedNumbers = (text: string): string[] => {
  const found: string[] = [];

  for (const match of text.matchAll(numberTokenPattern)) {
    const rawNum = match.groups?.num ?? "";
    const prefix = match.groups?.prefix ?? "";
    const suffix = match.groups?.suffix ?? "";
    const digitsOnly = rawNum.replaceAll(/[.,\u00A0\u202F ]/gu, "");
    const numeric = Math.trunc(Number(digitsOnly));

    if (
      Number.isNaN(numeric) ||
      digitsOnly.length === 0 ||
      (numeric < 20 && prefix === "" && suffix === "")
    ) {
      continue;
    }

    found.push(digitsOnly);
  }

  return found;
};

const hasAcronym = (text: string, acronym: string): boolean => {
  const escaped = acronym.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  const pattern = new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, "u");

  return pattern.test(text);
};

export const isStringNode = (
  value: TranslationNode | undefined
): value is string => typeof value === "string";

export const isPlainTranslationObject = (
  value: TranslationNode | undefined
): value is TranslationObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const validateIcuAndTags = ({
  locale,
  path,
  enValue,
  targetValue,
  issues,
}: {
  locale: SiteLocale;
  path: string;
  enValue: string;
  targetValue: string;
  issues: ValidationIssue[];
}) => {
  const enIcu = parseIcuMessage(enValue);
  const targetIcu = parseIcuMessage(targetValue);

  if (!targetIcu.valid) {
    issues.push({
      locale,
      path,
      code: "invalid-icu-syntax",
      detail: "Unbalanced braces or invalid ICU MessageFormat syntax.",
    });

    return;
  }

  const enVars = [...enIcu.placeholders].toSorted();
  const targetVars = [...targetIcu.placeholders].toSorted();

  if (enVars.join(",") !== targetVars.join(",")) {
    issues.push({
      locale,
      path,
      code: "placeholder-mismatch",
      detail: `Expected placeholders [${enVars.join(", ")}] but found [${targetVars.join(", ")}].`,
    });
  }

  const enTags = extractRichTags(enValue);
  const targetTags = extractRichTags(targetValue);

  if (enTags.join(",") !== targetTags.join(",")) {
    issues.push({
      locale,
      path,
      code: "rich-tag-mismatch",
      detail: `Expected rich tags [${enTags.join(", ")}] but found [${targetTags.join(", ")}].`,
    });
  }

  if (enIcu.pluralBlocks.length === 0) {
    return;
  }

  const required = requiredPluralCategories[locale];

  for (const block of targetIcu.pluralBlocks) {
    for (const category of required) {
      if (!block.categories.has(category)) {
        issues.push({
          locale,
          path,
          code: "missing-plural-category",
          detail: `Plural block "${block.variable}" for locale "${locale}" is missing CLDR category "${category}".`,
        });
      }
    }
  }

  if (targetIcu.pluralBlocks.length < enIcu.pluralBlocks.length) {
    issues.push({
      locale,
      path,
      code: "missing-plural-category",
      detail: "Missing ICU plural block present in English source.",
    });
  }
};

const validateFactsAndText = ({
  locale,
  path,
  enValue,
  targetValue,
  glossary,
  issues,
}: {
  locale: SiteLocale;
  path: string;
  enValue: string;
  targetValue: string;
  glossary: GlossaryPolicy;
  issues: ValidationIssue[];
}) => {
  if (easternArabicDigitPattern.test(targetValue)) {
    issues.push({
      locale,
      path,
      code: "eastern-arabic-digits",
      detail: "Contains Eastern Arabic digits (use Western 0-9 digits).",
    });
  }

  const lowerTarget = targetValue.toLowerCase();

  for (const claim of glossary.forbiddenClaims) {
    if (lowerTarget.includes(claim.toLowerCase())) {
      issues.push({
        locale,
        path,
        code: "forbidden-claim",
        detail: `Contains forbidden unverified claim "${claim}".`,
      });
    }
  }

  if (
    locale !== "en" &&
    enValue.trim().length >= 28 &&
    targetValue.trim() === enValue.trim() &&
    !urlOrContactPattern.test(enValue.trim())
  ) {
    issues.push({
      locale,
      path,
      code: "untranslated-english",
      detail: "String is identical to English source.",
    });
  }

  for (const acronym of glossary.protectedAcronyms) {
    if (hasAcronym(enValue, acronym) && !hasAcronym(targetValue, acronym)) {
      issues.push({
        locale,
        path,
        code: "missing-acronym",
        detail: `Missing protected acronym "${acronym}" present in English source.`,
      });
    }
  }

  const enNumbers = extractProtectedNumbers(enValue);
  const targetNumbers = new Set(extractProtectedNumbers(targetValue));

  for (const num of enNumbers) {
    if (!targetNumbers.has(num)) {
      issues.push({
        locale,
        path,
        code: "number-mismatch",
        detail: `Protected numeric fact "${num}" missing or altered.`,
      });
    }
  }
};

const validateLeafString = ({
  locale,
  path,
  enValue,
  targetValue,
  isMessage,
  glossary,
  issues,
}: {
  locale: SiteLocale;
  path: string;
  enValue: string;
  targetValue: string;
  isMessage: boolean;
  glossary: GlossaryPolicy;
  issues: ValidationIssue[];
}) => {
  if (targetValue.trim() === "" && enValue.trim() !== "") {
    issues.push({
      locale,
      path,
      code: "missing-key",
      detail: "Translated string is empty.",
    });

    return;
  }

  validateFactsAndText({
    locale,
    path,
    enValue,
    targetValue,
    glossary,
    issues,
  });

  if (isMessage) {
    validateIcuAndTags({ locale, path, enValue, targetValue, issues });
  }
};

const compareArrays = ({
  locale,
  path,
  enNode,
  targetNode,
  isMessage,
  glossary,
  issues,
}: {
  locale: SiteLocale;
  path: string;
  enNode: TranslationNode[];
  targetNode: TranslationNode;
  isMessage: boolean;
  glossary: GlossaryPolicy;
  issues: ValidationIssue[];
}) => {
  if (!Array.isArray(targetNode)) {
    issues.push({
      locale,
      path,
      code: "type-mismatch",
      detail: "Expected array value.",
    });

    return;
  }

  const allowFlexibleArray =
    path.endsWith(".aliases") || path.includes(".regionExtraAliases.");

  if (!allowFlexibleArray && targetNode.length !== enNode.length) {
    issues.push({
      locale,
      path,
      code: "missing-key",
      detail: `Expected array length ${enNode.length} but got ${targetNode.length}.`,
    });
  }

  const compareLen = allowFlexibleArray
    ? Math.min(enNode.length, targetNode.length)
    : Math.max(enNode.length, targetNode.length);

  for (let index = 0; index < compareLen; index += 1) {
    if (index >= enNode.length) {
      issues.push({
        locale,
        path: `${path}[${index}]`,
        code: "extra-key",
        detail: "Unexpected extra array item.",
      });
    } else {
      compareNodes({
        locale,
        path: `${path}[${index}]`,
        enNode: enNode[index],
        targetNode: targetNode[index],
        isMessage,
        glossary,
        issues,
      });
    }
  }
};

const compareNodes = ({
  locale,
  path,
  enNode,
  targetNode,
  isMessage,
  glossary,
  issues,
}: {
  locale: SiteLocale;
  path: string;
  enNode: TranslationNode;
  targetNode: TranslationNode | undefined;
  isMessage: boolean;
  glossary: GlossaryPolicy;
  issues: ValidationIssue[];
}) => {
  if (targetNode === undefined) {
    issues.push({
      locale,
      path,
      code: "missing-key",
      detail: "Key is missing from target locale.",
    });

    return;
  }

  if (isStringNode(enNode)) {
    if (!isStringNode(targetNode)) {
      issues.push({
        locale,
        path,
        code: "type-mismatch",
        detail: "Expected string value.",
      });

      return;
    }

    validateLeafString({
      locale,
      path,
      enValue: enNode,
      targetValue: targetNode,
      isMessage,
      glossary,
      issues,
    });

    return;
  }

  if (Array.isArray(enNode)) {
    compareArrays({
      locale,
      path,
      enNode,
      targetNode,
      isMessage,
      glossary,
      issues,
    });

    return;
  }

  if (isPlainTranslationObject(enNode)) {
    if (!isPlainTranslationObject(targetNode)) {
      issues.push({
        locale,
        path,
        code: "type-mismatch",
        detail: "Expected object value.",
      });

      return;
    }

    for (const [key, childEn] of Object.entries(enNode)) {
      compareNodes({
        locale,
        path: `${path}.${key}`,
        enNode: childEn,
        targetNode: targetNode[key],
        isMessage,
        glossary,
        issues,
      });
    }

    for (const key of Object.keys(targetNode)) {
      if (!(key in enNode)) {
        issues.push({
          locale,
          path: `${path}.${key}`,
          code: "extra-key",
          detail: "Extra key not present in English source.",
        });
      }
    }
  }
};

export const validateLocaleBundle = ({
  locale,
  en,
  target,
  glossary,
}: {
  locale: SiteLocale;
  en: TranslationBundle;
  target: TranslationBundle;
  glossary: GlossaryPolicy;
}): ValidationIssue[] => {
  const issues: ValidationIssue[] = [];

  compareNodes({
    locale,
    path: "messages",
    enNode: en.messages,
    targetNode: target.messages,
    isMessage: true,
    glossary,
    issues,
  });

  compareNodes({
    locale,
    path: "content",
    enNode: en.content,
    targetNode: target.content,
    isMessage: false,
    glossary,
    issues,
  });

  return issues;
};

export const planTranslationImport = ({
  manifest,
  entryKey,
  locale,
  currentEnHash,
  batchEnHash,
  force,
}: {
  manifest: LocaleManifest;
  entryKey: string;
  locale: SiteLocale;
  currentEnHash: string;
  batchEnHash?: string;
  force: boolean;
}): ImportDecision => {
  const entry = manifest.entries[entryKey];
  const localeState = entry?.locales[locale];

  const stale =
    localeState === undefined || localeState.syncedEnHash !== currentEnHash;

  if (localeState?.lock === "human-locked" && !force) {
    return {
      action: "skip-locked",
      stale,
      nextSyncedEnHash: localeState.syncedEnHash,
      nextReviewStatus: localeState.reviewStatus,
      nextLock: "human-locked",
    };
  }

  const batchMatchesCurrent =
    batchEnHash !== undefined && batchEnHash === currentEnHash;

  if (!batchMatchesCurrent && !force) {
    return {
      action: "skip-stale-source",
      stale: true,
      nextSyncedEnHash: localeState?.syncedEnHash ?? batchEnHash ?? "",
      nextReviewStatus: localeState?.reviewStatus ?? "pending-human-review",
      nextLock: localeState?.lock ?? "auto",
    };
  }

  return {
    action: "update",
    stale: !batchMatchesCurrent,
    nextSyncedEnHash: batchMatchesCurrent
      ? currentEnHash
      : (batchEnHash ?? localeState?.syncedEnHash ?? ""),
    nextReviewStatus: "pending-human-review",
    nextLock: "auto",
  };
};
