import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

import { SiteNavigation, Wordmark } from "@/components/site-navigation";
import { contact } from "@/lib/contact";
import {
  getReviewMetadataBase,
  noIndexMetadata,
  socialImage,
} from "@/lib/page-metadata";
import { canIndexSite, getSiteOrigin } from "@/lib/site";

import "./site.css";

const dmSans = localFont({
  src: "../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--font-frontier",
});

export const generateMetadata = async (): Promise<Metadata> => {
  const siteOrigin = getSiteOrigin();

  let metadataBase = siteOrigin === null ? null : new URL(siteOrigin);

  if (metadataBase === null) {
    const requestHeaders = await headers();
    metadataBase = getReviewMetadataBase(requestHeaders.get("host"));
  }

  return {
    title: {
      default: "Frontier Treks",
      template: "%s | Frontier Treks",
    },
    description:
      "Explore Nepal’s trekking routes, climbing peaks and Himalayan expeditions with Frontier Treks in Kathmandu.",
    metadataBase,
    robots: canIndexSite() ? { index: true, follow: true } : noIndexMetadata,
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
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteNavigation />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="site-width">
            <div className="footer-columns">
              <div>
                <Wordmark />
                <p>
                  Frontier Treks &amp; Expedition Pvt. Ltd.
                  <br />
                  {contact.address}
                </p>
              </div>
              <nav aria-label="Explore">
                <Link href="/trips">All trips</Link>
                <Link href="/#regions">Regional field guides</Link>
                <Link href="/saved">Saved trips</Link>
                <Link href="/pages/travel-guide">Travel guide</Link>
                <Link href="/pages/about">About us</Link>
                <Link href="/discover/team">Our team</Link>
                <Link href="/discover/community">Community work</Link>
                <Link href="/discover/beyond-nepal">Beyond Nepal</Link>
              </nav>
              <div>
                <Link className="footer-plan" href="/plan">
                  Plan a trip ↗
                </Link>
                <Link href="/discover/planning-notes">Custom itineraries</Link>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
                  {contact.phone}
                </a>
              </div>
            </div>
            <div className="fine-print">
              <span>© Frontier Treks</span>
              <Link href="/discover/partnerships">Business partnerships ↗</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
