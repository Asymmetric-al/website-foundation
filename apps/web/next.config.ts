import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { redirects } from "./src/lib/redirects.ts";
import { canIndexSite } from "./src/lib/site.ts";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const privateRoutes = [
  "/admin/:path*",
  "/api/:path*",
  "/preview/:path*",
  "/:locale/preview/:path*",
  "/search-index.json",
  "/search-index/:path*",
];

const noIndex = { key: "X-Robots-Tag", value: "noindex, nofollow" };
const privateCache = { key: "Cache-Control", value: "private, no-store" };

const isDev = process.env.NODE_ENV === "development";

const buildCsp = ({
  admin = false,
  upgradeInsecure = false,
}: {
  admin?: boolean;
  upgradeInsecure?: boolean;
}) =>
  [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    admin
      ? "img-src 'self' blob: data: https://www.gravatar.com"
      : "img-src 'self' blob: data:",
    admin ? "font-src 'self' data:" : "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(upgradeInsecure ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

const baseSecurityHeaders = (indexable: boolean) => [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  ...(indexable
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
      ]
    : []),
];

const config: NextConfig = {
  poweredByHeader: false,
  // Next.js 16.5.1 normalizes 127.0.0.1 -> localhost in NextURL while keeping
  // --hostname 127.0.0.1 on initUrl, causing an external proxy redirect loop
  // on as-needed locale rewrites without this flag.
  skipProxyUrlNormalize: true,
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
    const indexable = canIndexSite();
    const sharedHeaders = baseSecurityHeaders(indexable);

    const securityRules = [
      {
        source: "/((?!admin(?:/|$)).*)",
        headers: [
          ...sharedHeaders,
          {
            key: "Content-Security-Policy",
            value: buildCsp({ upgradeInsecure: indexable }),
          },
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          ...sharedHeaders,
          {
            key: "Content-Security-Policy",
            value: buildCsp({ admin: true, upgradeInsecure: indexable }),
          },
        ],
      },
    ];

    const privateHeaders = privateRoutes.map((source) => ({
      source,
      headers:
        source === "/search-index.json" || source === "/search-index/:path*"
          ? [noIndex]
          : [noIndex, privateCache],
    }));

    const rules = indexable
      ? [...securityRules, ...privateHeaders]
      : [
          ...securityRules,
          { source: "/:path*", headers: [noIndex] },
          ...privateHeaders,
        ];

    return await Promise.resolve(rules);
  },
};

const payloadConfig = withPayload(withNextIntl(config));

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
