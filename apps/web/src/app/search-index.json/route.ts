import { listPublishedCmsSlugsForLocale } from "@/cms/pages";
import { buildSearchGroupsForLocale } from "@/lib/search-index";

export const dynamic = "force-dynamic";

export const GET = async () => {
  let publishedSlugs: Set<string>;

  try {
    publishedSlugs = await listPublishedCmsSlugsForLocale("en");
  } catch (error: unknown) {
    console.error(
      "Failed to list published CMS slugs for search index:",
      error
    );
    publishedSlugs = new Set<string>();
  }

  const groups = await buildSearchGroupsForLocale("en", publishedSlugs);

  return Response.json(groups, {
    headers: {
      "Cache-Control": "public, max-age=60, s-maxage=300",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
};
