import type { Metadata } from "next";

import { siteLocales, toLocalePath } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import type { Page } from "@/payload-types";

import {
  buildAlternates,
  getOgLocales,
  socialShareImagePath,
} from "./i18n/alternates";
import { canIndexSite, getSiteOrigin } from "./site";

export const pagePath = (slug: string) => `/pages/${encodeURIComponent(slug)}`;

export const noIndexMetadata = { index: false, follow: false };

export const socialImage = {
  url: "/frontier-share.png",
  width: 1200,
  height: 630,
  alt: "Frontier Treks",
};

export const getSocialImage = (
  locale: SiteLocale = "en",
  alt = "Frontier Treks"
) => ({
  url: socialShareImagePath(locale),
  width: 1200,
  height: 630,
  alt,
});

const loopbackHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::[0-9]{1,5})?$/u;

export const getReviewMetadataBase = (host: string | null) => {
  if (host === null || !loopbackHost.test(host)) {
    return null;
  }

  return URL.parse(`http://${host}`);
};

export const getCanonicalPageUrl = (
  page: Pick<Page, "isFixture" | "slug">,
  locale: SiteLocale = "en"
) => {
  const origin = getSiteOrigin();

  if (origin === null || !canIndexSite() || page.isFixture) {
    return null;
  }

  return new URL(toLocalePath(pagePath(page.slug), locale), origin).href;
};

const formatPageTitle = (value: string): Metadata["title"] =>
  value.includes("Frontier Treks") ? { absolute: value } : value;

export const getPageMetadata = (
  page: Page,
  hasMetadataBase: boolean,
  locale: SiteLocale = "en",
  availableLocales: readonly SiteLocale[] = siteLocales,
  socialAlt = "Frontier Treks"
): Metadata => {
  const title = page.seo?.title?.trim() ?? "";
  const description = page.seo?.description?.trim() ?? "";
  const origin = canIndexSite() ? getSiteOrigin() : null;
  const isIndexable = origin !== null && !page.isFixture;
  const resolvedTitle = title === "" ? page.title : title;
  const resolvedDescription = description === "" ? page.summary : description;
  const image = getSocialImage(locale, socialAlt);
  const ogLocales = getOgLocales(locale, availableLocales);

  const alternates = isIndexable
    ? buildAlternates(pagePath(page.slug), locale, origin, availableLocales)
    : undefined;

  return {
    title: formatPageTitle(resolvedTitle),
    description: resolvedDescription,
    robots: isIndexable ? { index: true, follow: true } : noIndexMetadata,
    alternates,
    openGraph: {
      type: "website",
      title: resolvedTitle,
      description: resolvedDescription,
      url: alternates?.canonical,
      locale: ogLocales.locale,
      alternateLocale: ogLocales.alternateLocale,
      images: hasMetadataBase ? [image] : [],
    },
    twitter: hasMetadataBase
      ? { card: "summary_large_image", images: [image] }
      : { card: "summary" },
  };
};

export const routeMetadata = (
  path: string,
  title: string,
  description: string,
  hasMetadataBase?: boolean,
  locale: SiteLocale = "en",
  availableLocales: readonly SiteLocale[] = siteLocales,
  socialAlt = "Frontier Treks"
): Metadata => {
  const origin = canIndexSite() ? getSiteOrigin() : null;
  const includeImage = hasMetadataBase ?? origin !== null;
  const image = getSocialImage(locale, socialAlt);
  const ogLocales = getOgLocales(locale, availableLocales);

  const alternates =
    origin === null
      ? undefined
      : buildAlternates(path, locale, origin, availableLocales);

  return {
    title: formatPageTitle(title),
    description,
    openGraph: {
      title,
      description,
      images: includeImage ? [image] : undefined,
      type: "website",
      locale: ogLocales.locale,
      alternateLocale: ogLocales.alternateLocale,
      url: alternates?.canonical,
    },
    twitter: includeImage
      ? {
          card: "summary_large_image",
          title,
          description,
          images: [image],
        }
      : {
          card: "summary",
          title,
          description,
        },
    alternates,
  };
};
