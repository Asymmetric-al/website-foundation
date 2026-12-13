import { getLocaleConfig } from "./locales.ts";
import type { SiteLocale } from "./locales.ts";

const numberFormatters = new Map<SiteLocale, Intl.NumberFormat>();
const listFormatters = new Map<SiteLocale, Intl.ListFormat>();
const pluralFormatters = new Map<SiteLocale, Intl.PluralRules>();

const getNumberFormatter = (locale: SiteLocale): Intl.NumberFormat => {
  const cached = numberFormatters.get(locale);

  if (cached !== undefined) {
    return cached;
  }

  const formatter = new Intl.NumberFormat(
    getLocaleConfig(locale).numberLocale,
    {
      maximumFractionDigits: 0,
    }
  );

  numberFormatters.set(locale, formatter);

  return formatter;
};

const getListFormatter = (locale: SiteLocale): Intl.ListFormat => {
  const cached = listFormatters.get(locale);

  if (cached !== undefined) {
    return cached;
  }

  const formatter = new Intl.ListFormat(getLocaleConfig(locale).bcp47, {
    style: "long",
    type: "conjunction",
  });

  listFormatters.set(locale, formatter);

  return formatter;
};

const getPluralRules = (locale: SiteLocale): Intl.PluralRules => {
  const cached = pluralFormatters.get(locale);

  if (cached !== undefined) {
    return cached;
  }

  const rules = new Intl.PluralRules(getLocaleConfig(locale).bcp47);

  pluralFormatters.set(locale, rules);

  return rules;
};

export const formatWholeNumber = (value: number, locale: SiteLocale): string =>
  getNumberFormatter(locale).format(value);

export const formatList = (
  items: readonly string[],
  locale: SiteLocale
): string => getListFormatter(locale).format(items);

export const getPluralCategory = (
  count: number,
  locale: SiteLocale
): Intl.LDMLPluralRule => getPluralRules(locale).select(count);

export interface ElevationFormatOptions {
  feature: string;
  metres: number;
  approximate: boolean;
  locale: SiteLocale;
  exactTemplate: (formattedMetres: string) => string;
  aboutTemplate: (formattedMetres: string) => string;
}

export const formatElevationValue = ({
  feature,
  metres,
  approximate,
  locale,
  exactTemplate,
  aboutTemplate,
}: ElevationFormatOptions): string => {
  const formattedMetres = formatWholeNumber(metres, locale);

  const height = approximate
    ? aboutTemplate(formattedMetres)
    : exactTemplate(formattedMetres);

  return `${feature} · ${height}`;
};
