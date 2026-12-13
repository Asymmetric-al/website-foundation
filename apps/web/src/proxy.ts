import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";

import { routing } from "./i18n/routing";

const intlProxy = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const response = intlProxy(request);
  const location = response.headers.get("location");

  // Defense-in-depth under skipProxyUrlNormalize: strip internal _rsc query
  // params if an explicit default-locale prefix redirect (/en/...) runs.
  if (location !== null && location.includes("_rsc=")) {
    const parsed = new URL(location, request.url);
    parsed.searchParams.delete("_rsc");
    response.headers.set(
      "location",
      `${parsed.pathname}${parsed.search}${parsed.hash}`
    );
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!admin(?:/|$)|api(?:/|$)|_next(?:/|$)|_vercel(?:/|$)|.*\\..*).*)",
  ],
};
