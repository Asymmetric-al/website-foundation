import type { MetadataRoute } from "next";

import { listPublicPagesByLocale } from "@/cms/pages";
import { siteLocales } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { stories } from "@/lib/company";
import { buildAlternates } from "@/lib/i18n/alternates";
import { pagePath } from "@/lib/page-metadata";
import { regionPath, regionalNotes } from "@/lib/regions";
import { canIndexSite, getSiteOrigin } from "@/lib/site";
import { tripPath, trips } from "@/lib/trips";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteOrigin();

  if (!canIndexSite() || origin === null) {
    return [];
  }

  let cmsRows: Awaited<ReturnType<typeof listPublicPagesByLocale>> = [];

  try {
    cmsRows = await listPublicPagesByLocale();
  } catch (error: unknown) {
    console.error("Failed to list localized CMS pages for sitemap:", error);
  }

  const staticPaths = [
    "/",
    "/trips",
    "/plan",
    "/credentials",
    "/policies",
    ...stories.map((story) => `/discover/${story.slug}`),
    ...trips.map(tripPath),
    ...regionalNotes.map((note) => regionPath(note.id)),
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((path) =>
    siteLocales.map((locale) => {
      const alternates = buildAlternates(path, locale, origin, siteLocales);

      return {
        url: alternates.canonical,
        alternates: { languages: alternates.languages },
      };
    })
  );

  const publishedBySlug = new Map<
    string,
    { locales: SiteLocale[]; updatedByLocale: Map<SiteLocale, string> }
  >();

  for (const row of cmsRows) {
    if (row.isFixture) {
      continue;
    }

    let bucket = publishedBySlug.get(row.slug);

    if (bucket === undefined) {
      bucket = {
        locales: [],
        updatedByLocale: new Map<SiteLocale, string>(),
      };
      publishedBySlug.set(row.slug, bucket);
    }

    if (!bucket.locales.includes(row.locale)) {
      bucket.locales.push(row.locale);
    }

    if (row.updatedAt !== "") {
      bucket.updatedByLocale.set(row.locale, row.updatedAt);
    }
  }

  const cmsEntries: MetadataRoute.Sitemap = [];

  for (const [slug, bucket] of publishedBySlug.entries()) {
    const orderedLocales = siteLocales.filter((loc) =>
      bucket.locales.includes(loc)
    );

    const path = pagePath(slug);

    for (const locale of orderedLocales) {
      const alternates = buildAlternates(path, locale, origin, orderedLocales);
      const lastModified = bucket.updatedByLocale.get(locale);

      if (lastModified !== undefined && lastModified !== "") {
        cmsEntries.push({
          url: alternates.canonical,
          lastModified,
          alternates: { languages: alternates.languages },
        });
      } else {
        cmsEntries.push({
          url: alternates.canonical,
          alternates: { languages: alternates.languages },
        });
      }
    }
  }

  return [...staticEntries, ...cmsEntries];
}
