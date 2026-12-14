import { listPublishedCmsSlugsForLocale } from "@/cms/pages";
import type { SiteLocale } from "@/i18n/locales";
import { buildSearchGroupsForLocale } from "@/lib/search-index";

export const buildSearchIndexResponse = async (
  locale: SiteLocale
): Promise<Response> => {
  let publishedSlugs: Set<string>;
  let cmsLookupFailed = false;

  try {
    publishedSlugs = await listPublishedCmsSlugsForLocale(locale);
  } catch (error: unknown) {
    console.error(
      "Failed to list published CMS slugs for search index:",
      error
    );
    publishedSlugs = new Set<string>();
    cmsLookupFailed = true;
  }

  const groups = await buildSearchGroupsForLocale(locale, publishedSlugs);

  return Response.json(groups, {
    headers: {
      "Cache-Control": cmsLookupFailed
        ? "no-store"
        : "public, max-age=60, s-maxage=300",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
};
