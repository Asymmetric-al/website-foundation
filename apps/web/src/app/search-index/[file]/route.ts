import { listPublishedCmsSlugsForLocale } from "@/cms/pages";
import { isSiteLocale } from "@/i18n/locales";
import { buildSearchGroupsForLocale } from "@/lib/search-index";

export const dynamic = "force-dynamic";

export const GET = async (
  _request: Request,
  context: { params: Promise<{ file: string }> }
) => {
  const { file } = await context.params;

  if (!file.endsWith(".json")) {
    return new Response("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    });
  }

  const rawLocale = file.slice(0, -".json".length);

  if (!isSiteLocale(rawLocale)) {
    return new Response("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    });
  }

  let publishedSlugs: Set<string>;

  try {
    publishedSlugs = await listPublishedCmsSlugsForLocale(rawLocale);
  } catch (error: unknown) {
    console.error(
      "Failed to list published CMS slugs for search index:",
      error
    );
    publishedSlugs = new Set<string>();
  }

  const groups = await buildSearchGroupsForLocale(rawLocale, publishedSlugs);

  return Response.json(groups, {
    headers: {
      "Cache-Control": "public, max-age=60, s-maxage=300",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
};
