import { defaultLocale, isSiteLocale, toLocalePath } from "../i18n/locales.ts";
import type { SiteLocale } from "../i18n/locales.ts";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

export const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value !== "";

export type LocalizedStringMap = Partial<Record<SiteLocale, string | null>>;

export type AllLocaleFieldValue =
  | LocalizedStringMap
  | string
  | null
  | undefined;

export interface AllLocalePageLike {
  id: number;
  slug: string;
  isFixture: boolean;
  updatedAt: string;
  englishSourceHash?: string | null;
  title?: AllLocaleFieldValue;
  summary?: AllLocaleFieldValue;
  _status?: AllLocaleFieldValue;
}

const isNullableString = (value: unknown): value is string | null | undefined =>
  value === undefined || value === null || typeof value === "string";

export const isLocalizedStringMap = (
  value: AllLocaleFieldValue
): value is LocalizedStringMap =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  Object.values(value).every((entry) => isNullableString(entry));

export const readAllLocaleString = (
  doc: AllLocalePageLike,
  field: "_status" | "summary" | "title",
  locale: SiteLocale
): string | null => {
  const rawValue = doc[field];

  if (!isLocalizedStringMap(rawValue)) {
    return null;
  }

  const localized = rawValue[locale];

  return isNonEmptyString(localized) ? localized : null;
};

export const isPageSlug = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 100 && slugPattern.test(value);

// Payload's slugify hook receives unvalidated input from field or title values.
// oxlint-disable-next-line anti-slop/no-unknown-parameters
export const slugifyPageSlug = (value: unknown): string => {
  if (!isNonEmptyString(value)) {
    return "";
  }

  return value
    .normalize("NFKD")
    .replaceAll(/[\u0300-\u036F]/gu, "")
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, "-")
    .replaceAll(/^-+|-+$/gu, "")
    .slice(0, 100)
    .replaceAll(/-+$/gu, "");
};

export const getPagePreviewPath = (
  // Payload's editor data can contain any field type before validation.
  // oxlint-disable-next-line anti-slop/no-unknown-parameters
  slug: unknown,
  locale?: string | null
): string | null => {
  if (!isPageSlug(slug)) {
    return null;
  }

  const resolvedLocale = isSiteLocale(locale) ? locale : defaultLocale;

  return toLocalePath(`/preview/${slug}`, resolvedLocale);
};

export interface CmsRichTextNodeLike {
  readonly type: string;
  readonly text?: string;
  readonly direction?: "ltr" | "rtl" | null;
  readonly children?: readonly CmsRichTextNodeLike[];
}

export interface CmsRichTextBodyLike {
  readonly root: {
    readonly type: string;
    readonly direction?: "ltr" | "rtl" | null;
    readonly children: readonly CmsRichTextNodeLike[];
  };
}

export interface CmsEnglishSource {
  title?: string | null;
  summary?: string | null;
  illustrationAlt?: string | null;
  body?: CmsRichTextBodyLike | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface CmsTranslationFreshnessFields {
  englishSourceHash?: string | null;
  syncedEnglishHash?: string | null;
}

type CanonicalJsonValue =
  | boolean
  | null
  | number
  | string
  | CanonicalJsonValue[]
  | { [key: string]: CanonicalJsonValue };

const isCanonicalObject = (
  value: CanonicalJsonValue
): value is { [key: string]: CanonicalJsonValue } =>
  value !== null && !Array.isArray(value) && typeof value === "object";

const isCanonicalJsonValue = (value: unknown): value is CanonicalJsonValue => {
  if (
    value === null ||
    typeof value === "boolean" ||
    typeof value === "number" ||
    typeof value === "string"
  ) {
    return true;
  }

  if (Array.isArray(value)) {
    return value.every((item) => isCanonicalJsonValue(item));
  }

  if (typeof value === "object") {
    return Object.values(value).every((item) => isCanonicalJsonValue(item));
  }

  return false;
};

const sortJsonValue = (value: CanonicalJsonValue): CanonicalJsonValue => {
  if (Array.isArray(value)) {
    return value.map((item) => sortJsonValue(item));
  }

  if (!isCanonicalObject(value)) {
    return value;
  }

  const sorted: { [key: string]: CanonicalJsonValue } = {};

  for (const key of Object.keys(value).toSorted()) {
    sorted[key] = sortJsonValue(value[key]);
  }

  return sorted;
};

const normalizeOptionalText = (value: string | null | undefined): string =>
  (value ?? "").trim();

const parseBodyToCanonical = (
  body: CmsRichTextBodyLike | null | undefined
): CanonicalJsonValue => {
  if (body === undefined || body === null) {
    return null;
  }

  const serialized = JSON.stringify(body);
  const parsed: unknown = JSON.parse(serialized);

  return isCanonicalJsonValue(parsed) ? sortJsonValue(parsed) : null;
};

export const canonicalizeCmsEnglishSource = (
  source: CmsEnglishSource
): string =>
  JSON.stringify({
    body: parseBodyToCanonical(source.body),
    illustrationAlt: normalizeOptionalText(source.illustrationAlt),
    seoDescription: normalizeOptionalText(source.seoDescription),
    seoTitle: normalizeOptionalText(source.seoTitle),
    summary: normalizeOptionalText(source.summary),
    title: normalizeOptionalText(source.title),
  });

export const computeCmsEnglishHash = async (
  source: CmsEnglishSource
): Promise<string> => {
  const bytes = new TextEncoder().encode(canonicalizeCmsEnglishSource(source));
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
};

export const isCmsTranslationStale = (
  page: CmsTranslationFreshnessFields
): boolean => {
  const sourceHash = normalizeOptionalText(page.englishSourceHash);

  if (sourceHash === "") {
    return false;
  }

  const syncedHash = normalizeOptionalText(page.syncedEnglishHash);

  return syncedHash === "" || syncedHash !== sourceHash;
};

type PrimitiveQueryValue = boolean | null | number | string | undefined;

const draftTruthyValues = new Set<PrimitiveQueryValue>([true, "true", "1", 1]);

const flattenDisabledValues = new Set<PrimitiveQueryValue>([
  false,
  "false",
  "0",
  0,
]);

const fallbackDisabledValues = new Set<PrimitiveQueryValue>([
  undefined,
  null,
  false,
  "",
  "false",
  "none",
  "null",
]);

const isStringValue = (value: PrimitiveQueryValue): value is string =>
  typeof value === "string";

const isPrimitiveQueryValue = (value: unknown): value is PrimitiveQueryValue =>
  value === undefined ||
  value === null ||
  typeof value === "boolean" ||
  typeof value === "number" ||
  typeof value === "string";

const isBlockedLocaleValue = (value: PrimitiveQueryValue): boolean => {
  if (value === undefined || value === null) {
    return false;
  }

  if (!isStringValue(value)) {
    return true;
  }

  const normalized = value.trim().toLowerCase();

  return (
    normalized === "" ||
    normalized === "all" ||
    normalized === "*" ||
    !isSiteLocale(normalized)
  );
};

const hasLocaleQualifiedPath = (rawPath: string): boolean => {
  const cleaned = rawPath.trim().replace(/^-+/u, "");
  const segments = cleaned.split(/\.|__/u);

  if (segments.length < 2) {
    return false;
  }

  return segments.slice(1).some((segment) => {
    const normalized = segment.trim().toLowerCase();

    return (
      normalized === "all" || normalized === "*" || isSiteLocale(normalized)
    );
  });
};

type WhereQueryNode =
  | PrimitiveQueryValue
  | readonly WhereQueryNode[]
  | { readonly [key: string]: WhereQueryNode };

const isWhereRecord = (
  value: WhereQueryNode
): value is { readonly [key: string]: WhereQueryNode } =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isWhereArray = (
  value: WhereQueryNode
): value is readonly WhereQueryNode[] => Array.isArray(value);

const isWhereQueryNode = (value: unknown): value is WhereQueryNode =>
  isPrimitiveQueryValue(value) ||
  Array.isArray(value) ||
  (typeof value === "object" && value !== null);

const isWhereString = (value: WhereQueryNode): value is string =>
  typeof value === "string";

const isBlockedSortNode = (value: WhereQueryNode): boolean => {
  if (value === undefined || value === null) {
    return false;
  }

  if (isWhereString(value)) {
    return value.split(",").some((part) => hasLocaleQualifiedPath(part.trim()));
  }

  if (isWhereArray(value)) {
    return value.some((item) => isBlockedSortNode(item));
  }

  return true;
};

const maxWhereDepth = 12;

const isBlockedWhereNode = (value: WhereQueryNode, depth: number): boolean => {
  if (depth > maxWhereDepth) {
    return true;
  }

  if (value === undefined || value === null) {
    return false;
  }

  if (isWhereString(value)) {
    const trimmed = value.trim();

    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        const parsed: unknown = JSON.parse(trimmed);

        return isWhereQueryNode(parsed)
          ? isBlockedWhereNode(parsed, depth + 1)
          : true;
      } catch {
        return hasLocaleQualifiedPath(trimmed);
      }
    }

    return false;
  }

  if (isWhereArray(value)) {
    return value.some((item) => isBlockedWhereNode(item, depth + 1));
  }

  if (!isWhereRecord(value)) {
    return false;
  }

  for (const [key, child] of Object.entries(value)) {
    if (hasLocaleQualifiedPath(key)) {
      return true;
    }

    if (isBlockedWhereNode(child, depth + 1)) {
      return true;
    }
  }

  return false;
};

const isBlockedSortEntry = (entry: { value: unknown }): boolean =>
  isWhereQueryNode(entry.value) ? isBlockedSortNode(entry.value) : true;

const isBlockedWhereEntry = (entry: {
  value: unknown;
  depth: number;
}): boolean =>
  isWhereQueryNode(entry.value)
    ? isBlockedWhereNode(entry.value, entry.depth)
    : true;

const bracketTokenPattern = /\[(?<token>[^\]]+)\]/gu;

const isBlockedBracketWhereKey = (key: string): boolean => {
  if (!key.startsWith("where[")) {
    return false;
  }

  for (const match of key.matchAll(bracketTokenPattern)) {
    const token = match.groups?.token ?? "";

    if (hasLocaleQualifiedPath(token)) {
      return true;
    }
  }

  return false;
};

const isDraftRequested = (value: PrimitiveQueryValue): boolean => {
  if (draftTruthyValues.has(value)) {
    return true;
  }

  return (
    isStringValue(value) && draftTruthyValues.has(value.trim().toLowerCase())
  );
};

const isFlattenDisabled = (value: PrimitiveQueryValue): boolean => {
  if (flattenDisabledValues.has(value)) {
    return true;
  }

  return (
    isStringValue(value) &&
    flattenDisabledValues.has(value.trim().toLowerCase())
  );
};

const isFallbackRequested = (value: PrimitiveQueryValue): boolean => {
  if (fallbackDisabledValues.has(value)) {
    return false;
  }

  if (
    isStringValue(value) &&
    fallbackDisabledValues.has(value.trim().toLowerCase())
  ) {
    return false;
  }

  return true;
};

export interface AnonymousReadParamBag {
  draft?: unknown;
  locale?: unknown;
  flattenLocales?: unknown;
  fallbackLocale?: unknown;
  "fallback-locale"?: unknown;
  where?: unknown;
  sort?: unknown;
}

export interface AnonymousReadCheckInput {
  locale?: string | null;
  fallbackLocale?: boolean | string | readonly string[] | null;
  query?: AnonymousReadParamBag | null;
  searchParams?: URLSearchParams | null;
  data?: AnonymousReadParamBag | null;
}

const isParamBagBlocked = (bag: AnonymousReadParamBag | null | undefined) => {
  if (bag === undefined || bag === null) {
    return false;
  }

  if (
    !isPrimitiveQueryValue(bag.locale) ||
    !isPrimitiveQueryValue(bag.fallbackLocale) ||
    !isPrimitiveQueryValue(bag["fallback-locale"])
  ) {
    return true;
  }

  const draftBlocked = isPrimitiveQueryValue(bag.draft)
    ? isDraftRequested(bag.draft)
    : !Array.isArray(bag.draft) ||
      bag.draft.some(
        (item) => !isPrimitiveQueryValue(item) || isDraftRequested(item)
      );

  const flattenBlocked = isPrimitiveQueryValue(bag.flattenLocales)
    ? isFlattenDisabled(bag.flattenLocales)
    : !Array.isArray(bag.flattenLocales) ||
      bag.flattenLocales.some(
        (item) => !isPrimitiveQueryValue(item) || isFlattenDisabled(item)
      );

  return (
    draftBlocked ||
    flattenBlocked ||
    isBlockedLocaleValue(bag.locale) ||
    isFallbackRequested(bag.fallbackLocale) ||
    isFallbackRequested(bag["fallback-locale"]) ||
    isBlockedSortEntry({ value: bag.sort }) ||
    isBlockedWhereEntry({ value: bag.where, depth: 0 })
  );
};

const isSearchParamsBlocked = (
  searchParams: URLSearchParams | null | undefined
) => {
  if (searchParams === undefined || searchParams === null) {
    return false;
  }

  for (const [key, value] of searchParams.entries()) {
    if (isBlockedBracketWhereKey(key)) {
      return true;
    }

    if (key === "sort" && isBlockedSortEntry({ value })) {
      return true;
    }

    if (key === "where" && isBlockedWhereEntry({ value, depth: 0 })) {
      return true;
    }
  }

  return (
    searchParams.getAll("draft").some((value) => isDraftRequested(value)) ||
    searchParams
      .getAll("locale")
      .some((value) => isBlockedLocaleValue(value)) ||
    searchParams
      .getAll("flattenLocales")
      .some((value) => isFlattenDisabled(value)) ||
    searchParams
      .getAll("fallbackLocale")
      .some((value) => isFallbackRequested(value)) ||
    searchParams
      .getAll("fallback-locale")
      .some((value) => isFallbackRequested(value))
  );
};

export const isAnonymousReadBlocked = (
  input: AnonymousReadCheckInput
): boolean => {
  const fallbackBlocked = isPrimitiveQueryValue(input.fallbackLocale)
    ? isFallbackRequested(input.fallbackLocale)
    : true;

  return (
    isBlockedLocaleValue(input.locale) ||
    fallbackBlocked ||
    isParamBagBlocked(input.query) ||
    isParamBagBlocked(input.data) ||
    isSearchParamsBlocked(input.searchParams)
  );
};
