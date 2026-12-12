import type { MetadataRoute } from "next";

import { listPublicPages } from "@/cms/pages";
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

  const pages = await listPublicPages();

  const routes = [
    "/",
    "/trips",
    "/plan",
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
