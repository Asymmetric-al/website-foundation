import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { noIndexMetadata, socialImage } from "@/lib/page-metadata";
import { canIndexSite, getSiteOrigin } from "@/lib/site";

import "./site.css";

const siteOrigin = getSiteOrigin();

export const metadata: Metadata = {
  title: { default: "Website foundation", template: "%s | Website foundation" },
  description: "Local review of the website content and publishing foundation.",
  metadataBase: new URL(siteOrigin ?? "http://127.0.0.1:3000"),
  robots: noIndexMetadata,
  openGraph: { images: [socialImage] },
  twitter: { card: "summary_large_image", images: [socialImage] },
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
