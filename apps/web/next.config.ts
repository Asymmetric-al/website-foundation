import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

import { canIndexSite } from "./src/lib/site.ts";

const privateRoutes = ["/admin/:path*", "/api/:path*", "/preview/:path*"];
const noIndex = { key: "X-Robots-Tag", value: "noindex, nofollow" };
const privateCache = { key: "Cache-Control", value: "private, no-store" };

const config: NextConfig = {
  experimental: { useTypeScriptCli: true },
  poweredByHeader: false,
  async redirects() {
    const rules = canIndexSite()
      ? []
      : [
          {
            source: "/sample",
            destination: "/pages/foundation",
            permanent: true,
          },
        ];

    return await Promise.resolve(rules);
  },
  async headers() {
    const privateHeaders = privateRoutes.map((source) => ({
      source,
      headers: [noIndex, privateCache],
    }));

    const rules = canIndexSite()
      ? privateHeaders
      : [{ source: "/:path*", headers: [noIndex] }, ...privateHeaders];

    return await Promise.resolve(rules);
  },
};

export default withPayload(config);
