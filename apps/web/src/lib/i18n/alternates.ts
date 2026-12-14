import {
  getLocaleConfig,
  siteLocales,
  toLocalePath,
} from "../../i18n/locales.ts";
import type { SiteLocale } from "../../i18n/locales.ts";

export interface LocalizedAlternates {
  canonical: string;
  languages: Record<string, string>;
}

export const planningBriefPath = (locale: SiteLocale): string =>
  locale === "en" ? "/planning-brief.pdf" : `/planning-brief-${locale}.pdf`;

export const socialShareImagePath = (locale: SiteLocale): string =>
  locale === "en" ? "/frontier-share.png" : `/frontier-share-${locale}.png`;

export const toAbsoluteCanonicalUrl = (
  localizedPath: string,
  origin: string
): string => {
  const url = new URL(localizedPath, origin);

  return url.pathname === "/" && url.search === "" && url.hash === ""
    ? url.origin
    : url.href;
};

export const buildAlternates = (
  unprefixedPath: string,
  locale: SiteLocale,
  origin: string,
  availableLocales: readonly SiteLocale[] = siteLocales
): LocalizedAlternates => {
  const canonical = toAbsoluteCanonicalUrl(
    toLocalePath(unprefixedPath, locale),
    origin
  );

  const languages: Record<string, string> = {};

  for (const candidate of availableLocales) {
    const config = getLocaleConfig(candidate);

    languages[config.hreflang] = toAbsoluteCanonicalUrl(
      toLocalePath(unprefixedPath, candidate),
      origin
    );
  }

  if (availableLocales.includes("en")) {
    languages["x-default"] = toAbsoluteCanonicalUrl(
      toLocalePath(unprefixedPath, "en"),
      origin
    );
  }

  return { canonical, languages };
};

export interface OgLocaleMetadata {
  locale: string;
  alternateLocale: string[];
}

export const getOgLocales = (
  locale: SiteLocale,
  availableLocales: readonly SiteLocale[] = siteLocales
): OgLocaleMetadata => ({
  locale: getLocaleConfig(locale).ogLocale,
  alternateLocale: availableLocales.flatMap((candidate) =>
    candidate === locale ? [] : [getLocaleConfig(candidate).ogLocale]
  ),
});
