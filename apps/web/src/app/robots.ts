import type { MetadataRoute } from "next";

import { canIndexSite, getSiteOrigin } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const origin = canIndexSite() ? getSiteOrigin() : null;

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: origin === null ? undefined : `${origin}/sitemap.xml`,
  };
}
