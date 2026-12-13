import { searchGroups } from "@/lib/search-index";

export const dynamic = "force-static";

export const GET = () =>
  Response.json(searchGroups, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
