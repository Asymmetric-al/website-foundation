import { stripLocalePrefix, toLocalePath } from "../../i18n/locales.ts";
import type { SiteLocale } from "../../i18n/locales.ts";

const preservedQueryKeys = new Set([
  "region",
  "activity",
  "duration",
  "q",
  "view",
  "trip",
  "trips",
  "shortlist",
  "purpose",
  "topic",
  "idea",
]);

export interface SwitchLocaleHrefInput {
  pathname: string;
  searchParams?: URLSearchParams | string;
  hash?: string;
  targetLocale: SiteLocale;
  availableLocales?: readonly SiteLocale[];
}

export const isLocaleAvailable = (
  locale: SiteLocale,
  availableLocales?: readonly SiteLocale[]
): boolean =>
  availableLocales === undefined || availableLocales.includes(locale);

const filterSearchParams = (
  input: URLSearchParams | string | undefined
): string => {
  if (input === undefined || input === "") {
    return "";
  }

  const raw =
    input instanceof URLSearchParams
      ? input
      : new URLSearchParams(input.startsWith("?") ? input.slice(1) : input);

  const filtered = new URLSearchParams();

  for (const [key, value] of raw.entries()) {
    if (preservedQueryKeys.has(key)) {
      filtered.append(key, value);
    }
  }

  return filtered.size > 0 ? `?${filtered.toString()}` : "";
};

const normalizeHash = (hash: string | undefined): string => {
  const trimmed = hash?.trim() ?? "";

  if (trimmed === "" || trimmed === "#") {
    return "";
  }

  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
};

export interface SwitchLocaleTarget {
  href: string;
  locale: SiteLocale;
  available: boolean;
}

export const buildSwitchLocaleTarget = ({
  pathname,
  searchParams,
  hash,
  targetLocale,
  availableLocales,
}: SwitchLocaleHrefInput): SwitchLocaleTarget => {
  const available = isLocaleAvailable(targetLocale, availableLocales);

  if (!available) {
    return {
      href: "/",
      locale: targetLocale,
      available: false,
    };
  }

  const { pathname: unprefixedPath } = stripLocalePrefix(pathname);
  const query = filterSearchParams(searchParams);
  const fragment = normalizeHash(hash);

  return {
    href: `${unprefixedPath}${query}${fragment}`,
    locale: targetLocale,
    available: true,
  };
};

export const buildSwitchLocaleHref = (input: SwitchLocaleHrefInput): string => {
  const target = buildSwitchLocaleTarget(input);

  return toLocalePath(target.href, target.locale);
};
