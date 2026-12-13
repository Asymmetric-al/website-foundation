import { getPayload } from "payload";
import { cache } from "react";

import { defaultLocale, siteLocales } from "../i18n/locales";
import type { SiteLocale } from "../i18n/locales";
import { canIndexSite } from "../lib/site";
import type { Page } from "../payload-types";
import config from "../payload.config";
import {
  isCmsTranslationStale as isFreshnessStale,
  isNonEmptyString,
  isPageSlug,
  readAllLocaleString,
} from "./page-slug";

export { computeCmsEnglishHash } from "./page-slug";

export interface PublishedCmsPageEntry {
  slug: string;
  locale: SiteLocale;
  title: string;
  summary: string;
  updatedAt: string;
  isFixture: boolean;
}

export const isCmsTranslationStale = (
  page: Pick<Page, "englishSourceHash" | "syncedEnglishHash">
): boolean => isFreshnessStale(page);

export const getPublicPage = cache(
  async (
    slug: string,
    locale: SiteLocale = defaultLocale
  ): Promise<Page | null> => {
    if (!isPageSlug(slug)) {
      return null;
    }

    const payload = await getPayload({ config });

    const { docs } = await payload.find({
      collection: "pages",
      depth: 0,
      draft: false,
      fallbackLocale: false,
      limit: 1,
      locale,
      overrideAccess: false,
      where: { slug: { equals: slug }, _status: { equals: "published" } },
    });

    const page = docs.at(0);

    if (
      page === undefined ||
      !isNonEmptyString(page.title?.trim()) ||
      (page.isFixture && canIndexSite())
    ) {
      return null;
    }

    return page;
  }
);

export const getPreviewPage = async (
  slug: string,
  requestHeaders: Headers,
  locale: SiteLocale = defaultLocale
): Promise<Page | null> => {
  if (!isPageSlug(slug)) {
    return null;
  }

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: requestHeaders });

  if (user?.collection !== "users") {
    return null;
  }

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: true,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: false,
    user,
    where: { slug: { equals: slug } },
  });

  return docs[0] ?? null;
};

export const getRelatedReading = async (
  { id, relatedReading }: Page,
  locale: SiteLocale = defaultLocale
): Promise<Page | null> => {
  // Never trust a populated preview relationship or forward the editor session.
  if (!Number.isSafeInteger(relatedReading) || relatedReading === id) {
    return null;
  }

  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    fallbackLocale: false,
    limit: 1,
    locale,
    overrideAccess: false,
    where: {
      id: { equals: relatedReading },
      _status: { equals: "published" },
      isFixture: { equals: false },
    },
  });

  const page = docs.at(0);

  return page && isPageSlug(page.slug) && isNonEmptyString(page.title?.trim())
    ? page
    : null;
};

export const getPagePublishedLocales = cache(
  async (slug: string): Promise<SiteLocale[]> => {
    if (!isPageSlug(slug)) {
      return [];
    }

    const payload = await getPayload({ config });
    const indexableOnly = canIndexSite();

    const { docs } = await payload.find({
      collection: "pages",
      depth: 0,
      draft: false,
      fallbackLocale: false,
      limit: 1,
      locale: "all",
      overrideAccess: true,
      where: indexableOnly
        ? {
            and: [{ slug: { equals: slug } }, { isFixture: { equals: false } }],
          }
        : { slug: { equals: slug } },
    });

    const doc = docs.at(0);

    if (doc === undefined || (doc.isFixture && indexableOnly)) {
      return [];
    }

    return siteLocales.filter((locale) => {
      const status = readAllLocaleString(doc, "_status", locale);
      const title = readAllLocaleString(doc, "title", locale);

      return status === "published" && isNonEmptyString(title?.trim());
    });
  }
);

export const listPublicPagesByLocale = async (): Promise<
  PublishedCmsPageEntry[]
> => {
  const payload = await getPayload({ config });
  const indexableOnly = canIndexSite();

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    fallbackLocale: false,
    locale: "all",
    overrideAccess: true,
    pagination: false,
    sort: "slug",
    where: indexableOnly ? { isFixture: { equals: false } } : {},
  });

  const entries: PublishedCmsPageEntry[] = [];

  for (const doc of docs) {
    if (!isPageSlug(doc.slug) || (doc.isFixture && indexableOnly)) {
      continue;
    }

    for (const locale of siteLocales) {
      const status = readAllLocaleString(doc, "_status", locale);
      const title = readAllLocaleString(doc, "title", locale)?.trim() ?? "";

      if (status !== "published" || title === "") {
        continue;
      }

      const summary = readAllLocaleString(doc, "summary", locale)?.trim() ?? "";

      entries.push({
        slug: doc.slug,
        locale,
        title,
        summary,
        updatedAt: doc.updatedAt,
        isFixture: doc.isFixture,
      });
    }
  }

  return entries;
};

export const listPublishedCmsSlugsForLocale = async (
  locale: SiteLocale
): Promise<Set<string>> => {
  const payload = await getPayload({ config });
  const indexableOnly = canIndexSite();

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    fallbackLocale: false,
    locale,
    overrideAccess: false,
    pagination: false,
    select: { isFixture: true, slug: true, title: true },
    sort: "slug",
    where: indexableOnly
      ? { _status: { equals: "published" }, isFixture: { equals: false } }
      : { _status: { equals: "published" } },
  });

  return new Set(
    docs.flatMap((doc) =>
      isPageSlug(doc.slug) &&
      isNonEmptyString(doc.title?.trim()) &&
      !(doc.isFixture && indexableOnly)
        ? [doc.slug]
        : []
    )
  );
};

export const listPublicPages = async (): Promise<
  Pick<Page, "isFixture" | "slug">[]
> => {
  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    fallbackLocale: false,
    locale: defaultLocale,
    overrideAccess: false,
    pagination: false,
    select: { isFixture: true, slug: true },
    sort: "slug",
    where: { _status: { equals: "published" }, isFixture: { equals: false } },
  });

  return docs;
};
