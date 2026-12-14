export const siteLocales = [
  "en",
  "zh",
  "de",
  "fr",
  "es",
  "da",
  "sv",
  "fi",
  "pt",
  "ru",
  "ar",
] as const;

export type SiteLocale = (typeof siteLocales)[number];

export const defaultLocale: SiteLocale = "en";

export interface LocaleConfig {
  code: SiteLocale;
  nativeLabel: string;
  englishName: string;
  bcp47: string;
  hreflang: string;
  ogLocale: string;
  numberLocale: string;
  dir: "ltr" | "rtl";
}

export const localeConfigs: Record<SiteLocale, LocaleConfig> = {
  en: {
    code: "en",
    nativeLabel: "English",
    englishName: "English",
    bcp47: "en",
    hreflang: "en",
    ogLocale: "en_GB",
    numberLocale: "en-GB",
    dir: "ltr",
  },
  zh: {
    code: "zh",
    nativeLabel: "简体中文",
    englishName: "Chinese (Simplified)",
    bcp47: "zh-Hans",
    hreflang: "zh-Hans",
    ogLocale: "zh_CN",
    numberLocale: "zh-Hans",
    dir: "ltr",
  },
  de: {
    code: "de",
    nativeLabel: "Deutsch",
    englishName: "German",
    bcp47: "de",
    hreflang: "de",
    ogLocale: "de_DE",
    numberLocale: "de-DE",
    dir: "ltr",
  },
  fr: {
    code: "fr",
    nativeLabel: "Français",
    englishName: "French",
    bcp47: "fr",
    hreflang: "fr",
    ogLocale: "fr_FR",
    numberLocale: "fr-FR",
    dir: "ltr",
  },
  es: {
    code: "es",
    nativeLabel: "Español",
    englishName: "Spanish",
    bcp47: "es",
    hreflang: "es",
    ogLocale: "es_ES",
    numberLocale: "es",
    dir: "ltr",
  },
  da: {
    code: "da",
    nativeLabel: "Dansk",
    englishName: "Danish",
    bcp47: "da",
    hreflang: "da",
    ogLocale: "da_DK",
    numberLocale: "da-DK",
    dir: "ltr",
  },
  sv: {
    code: "sv",
    nativeLabel: "Svenska",
    englishName: "Swedish",
    bcp47: "sv",
    hreflang: "sv",
    ogLocale: "sv_SE",
    numberLocale: "sv-SE",
    dir: "ltr",
  },
  fi: {
    code: "fi",
    nativeLabel: "Suomi",
    englishName: "Finnish",
    bcp47: "fi",
    hreflang: "fi",
    ogLocale: "fi_FI",
    numberLocale: "fi-FI",
    dir: "ltr",
  },
  pt: {
    code: "pt",
    nativeLabel: "Português",
    englishName: "Portuguese",
    bcp47: "pt-BR",
    hreflang: "pt",
    ogLocale: "pt_BR",
    numberLocale: "pt-BR",
    dir: "ltr",
  },
  ru: {
    code: "ru",
    nativeLabel: "Русский",
    englishName: "Russian",
    bcp47: "ru",
    hreflang: "ru",
    ogLocale: "ru_RU",
    numberLocale: "ru-RU",
    dir: "ltr",
  },
  ar: {
    code: "ar",
    nativeLabel: "العربية",
    englishName: "Arabic",
    bcp47: "ar",
    hreflang: "ar",
    ogLocale: "ar_AR",
    numberLocale: "ar-u-nu-latn",
    dir: "rtl",
  },
};

const localeSet = new Set<string>(siteLocales);

export const isSiteLocale = (value: unknown): value is SiteLocale =>
  typeof value === "string" && localeSet.has(value);

export const getLocaleConfig = (locale: SiteLocale): LocaleConfig =>
  localeConfigs[locale];

export interface PathParts {
  pathname: string;
  suffix: string;
}

export interface StrippedLocalePath {
  locale: SiteLocale;
  pathname: string;
}

const splitPathSuffix = (path: string): PathParts => {
  const match = /^(?<pathname>[^?#]*)(?<suffix>.*)$/u.exec(path);

  if (match?.groups === undefined) {
    return { pathname: path, suffix: "" };
  }

  const pathname = match.groups.pathname || "/";
  const suffix = match.groups.suffix || "";

  return { pathname, suffix };
};

export const stripLocalePrefix = (inputPath: string): StrippedLocalePath => {
  const { pathname } = splitPathSuffix(inputPath);
  const prefixed = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const normalized = prefixed.replace(/^\/+/u, "/");
  const [, firstSegment, ...restSegments] = normalized.split("/");

  if (isSiteLocale(firstSegment)) {
    const remainder = `/${restSegments.join("/")}`;

    const cleanRemainder =
      remainder === "/" ? "/" : remainder.replace(/\/+$/u, "") || "/";

    return {
      locale: firstSegment,
      pathname: cleanRemainder,
    };
  }

  const cleanPath =
    normalized === "/" ? "/" : normalized.replace(/\/+$/u, "") || "/";

  return {
    locale: defaultLocale,
    pathname: cleanPath,
  };
};

export const toLocalePath = (inputPath: string, locale: SiteLocale): string => {
  const { suffix } = splitPathSuffix(inputPath);
  const { pathname } = stripLocalePrefix(inputPath);

  if (locale === defaultLocale) {
    return `${pathname}${suffix}`;
  }

  const prefixed = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  return `${prefixed}${suffix}`;
};
