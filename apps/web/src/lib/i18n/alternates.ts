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

export const buildAlternates = (
  unprefixedPath: string,
  locale: SiteLocale,
  origin: string,
  availableLocales: readonly SiteLocale[] = siteLocales
): LocalizedAlternates => {
  const canonical = new URL(toLocalePath(unprefixedPath, locale), origin).href;
  const languages: Record<string, string> = {};

  for (const candidate of availableLocales) {
    const config = getLocaleConfig(candidate);

    languages[config.hreflang] = new URL(
      toLocalePath(unprefixedPath, candidate),
      origin
    ).href;
  }

  if (availableLocales.includes("en")) {
    languages["x-default"] = new URL(
      toLocalePath(unprefixedPath, "en"),
      origin
    ).href;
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
