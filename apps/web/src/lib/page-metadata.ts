import type { Metadata } from "next";

import type { Page } from "@/payload-types";

import { canIndexSite, getSiteOrigin } from "./site";

export const pagePath = (slug: string) => `/pages/${encodeURIComponent(slug)}`;

export const noIndexMetadata = { index: false, follow: false };

export const socialImage = {
  url: "/frontier-share.png",
  width: 1200,
  height: 630,
  alt: "Frontier Treks",
};

const loopbackHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::[0-9]{1,5})?$/u;

export const getReviewMetadataBase = (host: string | null) => {
  if (host === null || !loopbackHost.test(host)) {
    return null;
  }

  return URL.parse(`http://${host}`);
};

export const getCanonicalPageUrl = (page: Page) => {
  const origin = getSiteOrigin();

  if (origin === null || !canIndexSite() || page.isFixture) {
    return null;
  }

  return new URL(pagePath(page.slug), origin).href;
};

export const getPageMetadata = (
  page: Page,
  hasMetadataBase: boolean
): Metadata => {
  const title = page.seo?.title?.trim() ?? "";
  const description = page.seo?.description?.trim() ?? "";
  const canonical = getCanonicalPageUrl(page);
  const resolvedTitle = title === "" ? page.title : title;
  const resolvedDescription = description === "" ? page.summary : description;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    robots:
      canonical === null ? noIndexMetadata : { index: true, follow: true },
    alternates: canonical === null ? undefined : { canonical },
    openGraph: {
      type: "website",
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonical ?? undefined,
      images: hasMetadataBase ? [socialImage] : [],
    },
    twitter: hasMetadataBase
      ? { card: "summary_large_image", images: [socialImage] }
      : { card: "summary" },
  };
};

export const routeMetadata = (
  path: string,
  title: string,
  description: string
): Metadata => {
  const origin = canIndexSite() ? getSiteOrigin() : null;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [socialImage],
      type: "website",
      url: origin === null ? undefined : new URL(path, origin),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
    alternates:
      origin === null ? undefined : { canonical: new URL(path, origin) },
  };
};
