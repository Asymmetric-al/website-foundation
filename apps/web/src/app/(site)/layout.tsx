import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  getReviewMetadataBase,
  noIndexMetadata,
  socialImage,
} from "@/lib/page-metadata";
import { canIndexSite, getSiteOrigin } from "@/lib/site";

import "./site.css";

export const generateMetadata = async (): Promise<Metadata> => {
  const siteOrigin = getSiteOrigin();

  let metadataBase = siteOrigin === null ? null : new URL(siteOrigin);

  if (metadataBase === null) {
    const requestHeaders = await headers();
    metadataBase = getReviewMetadataBase(requestHeaders.get("host"));
  }

  return {
    title: {
      default: "Website foundation",
      template: "%s | Website foundation",
    },
    description:
      "Local review of the website content and publishing foundation.",
    metadataBase,
    robots: noIndexMetadata,
    openGraph: metadataBase === null ? undefined : { images: [socialImage] },
    twitter:
      metadataBase === null
        ? undefined
        : { card: "summary_large_image", images: [socialImage] },
  };
};

export default function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const review = !canIndexSite();

  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {review && (
          <header className="site-header">
            <div className="site-width header-inner">
              <Link className="wordmark" href="/">
                Website foundation
              </Link>
              <nav aria-label="Review navigation">
                <Link href="/pages/foundation">Sample page</Link>
              </nav>
            </div>
          </header>
        )}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        {review && (
          <footer className="site-width site-footer">
            <p>Local development content</p>
            <Link href="/admin" prefetch={false}>
              CMS editor
            </Link>
          </footer>
        )}
      </body>
    </html>
  );
}
