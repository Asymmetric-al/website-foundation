import type { MetadataRoute } from "next";

import { listPublicPages } from "@/cms/pages";
import { stories } from "@/lib/company";
import { getCanonicalPageUrl } from "@/lib/page-metadata";
import { regionPath, regionalNotes } from "@/lib/regions";
import { canIndexSite, getSiteOrigin } from "@/lib/site";
import { trips, tripPath } from "@/lib/trips";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteOrigin();

  if (!canIndexSite() || origin === null) {
    return [];
  }

  let pages: Awaited<ReturnType<typeof listPublicPages>> = [];

  try {
    pages = await listPublicPages();
  } catch (error: unknown) {
    console.error("Failed to list CMS pages for sitemap:", error);
  }

  const routes = [
    "/",
    "/trips",
    "/plan",
    "/credentials",
    "/policies",
    ...stories.map((story) => `/discover/${story.slug}`),
    ...trips.map(tripPath),
    ...regionalNotes.map((note) => regionPath(note.name)),
  ];

  const articles = pages.flatMap((page) => {
    const url = getCanonicalPageUrl(page);

    return url === null ? [] : [{ url }];
  });

  return [
    ...routes.map((path) => ({ url: new URL(path, origin).href })),
    ...articles,
  ];
}
