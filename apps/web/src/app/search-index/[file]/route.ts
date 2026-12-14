import { isSiteLocale } from "@/i18n/locales";

import { buildSearchIndexResponse } from "../response";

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

  return await buildSearchIndexResponse(rawLocale);
};
