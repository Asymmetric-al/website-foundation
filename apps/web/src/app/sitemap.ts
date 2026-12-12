import type { MetadataRoute } from "next";

import { listPublicPages } from "@/cms/pages";
import { getCanonicalPageUrl } from "@/lib/page-metadata";
import { canIndexSite } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!canIndexSite()) {
    return [];
  }

  const pages = await listPublicPages();

  return pages.flatMap((page) => {
    const url = getCanonicalPageUrl(page);

    return url === null ? [] : [{ url }];
  });
}
