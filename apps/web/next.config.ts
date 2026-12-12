import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

import { redirects } from "./src/lib/redirects.ts";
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

    return await Promise.resolve([...redirects, ...rules]);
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

const payloadConfig = withPayload(config);

export default {
  ...payloadConfig,
  async headers() {
    const rules = (await payloadConfig.headers?.()) ?? [];

    // Payload requests the editor theme as a critical hint. Browsers retry a first visit to supply it.
    return rules.map((rule) => {
      const themeOnly = rule.headers.every(
        ({ value }) => value === "Sec-CH-Prefers-Color-Scheme"
      );

      return rule.source === "/:path*" && themeOnly
        ? { ...rule, source: "/admin/:path*" }
        : rule;
    });
  },
} satisfies NextConfig;
