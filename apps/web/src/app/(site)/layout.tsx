import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

import { MotionBody } from "@/components/motion-input";
import { RouteSearch } from "@/components/route-search";
import { SavedFeedback } from "@/components/saved-trips";
import { SiteNavigation, Wordmark } from "@/components/site-navigation";
import { contact } from "@/lib/contact";
import {
  getReviewMetadataBase,
  noIndexMetadata,
  socialImage,
} from "@/lib/page-metadata";
import { canIndexSite, getSiteOrigin } from "@/lib/site";

import "./site.css";
import "./field-guide.css";
import "./journeys.css";
import "./transitions.css";

const dmSans = localFont({
  src: "../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--font-frontier",
});

const newsreader = localFont({
  src: "../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2",
  weight: "200 800",
  style: "italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-field",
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
      "Guided treks, peak climbs and Himalayan expeditions planned directly with our team in Boudha, Kathmandu.",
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
    <html
      lang="en"
      className={[dmSans.variable, newsreader.variable].join(" ")}
    >
      <MotionBody>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteNavigation search={<RouteSearch />} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="site-width footer-invite">
            <div className="footer-invite-copy">
              <h2>
                Ready to plan your <em>Himalayan</em> journey?
              </h2>
              <p>
                Classic treks, 6,000 m climbs, expeditions or custom group
                itineraries—planned directly with our office in Boudha,
                Kathmandu.
              </p>
            </div>
            <Link
              className="cta"
              transitionTypes={["nav-forward"]}
              href="/plan"
            >
              Plan a trip <span aria-hidden="true">↗</span>
            </Link>
          </div>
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
                <Link transitionTypes={["reading"]} href="/trips">
                  All trips
                </Link>
                <Link transitionTypes={["reading"]} href="/#regions">
                  Regional field guides
                </Link>
                <Link href="/saved">Saved trips</Link>
                <Link transitionTypes={["reading"]} href="/pages/travel-guide">
                  Travel guide
                </Link>
                <Link transitionTypes={["reading"]} href="/pages/about">
                  About us
                </Link>
                <Link transitionTypes={["reading"]} href="/discover/team">
                  Our team
                </Link>
                <Link transitionTypes={["reading"]} href="/credentials">
                  Credentials &amp; licences
                </Link>
                <Link transitionTypes={["reading"]} href="/policies">
                  Pricing &amp; policies
                </Link>
                <Link transitionTypes={["reading"]} href="/discover/community">
                  Community work
                </Link>
                <Link
                  transitionTypes={["reading"]}
                  href="/discover/beyond-nepal"
                >
                  Beyond Nepal
                </Link>
              </nav>
              <div>
                <Link
                  transitionTypes={["reading"]}
                  href="/discover/planning-notes"
                >
                  Custom itineraries
                </Link>
                <a href="/planning-brief.pdf" download>
                  Group planning sheet (PDF)
                </a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
                  {contact.phone}
                </a>
              </div>
            </div>
            <div className="fine-print">
              <span>© Frontier Treks</span>
              <Link transitionTypes={["reading"]} href="/discover/partnerships">
                Travel partnerships ↗
              </Link>
            </div>
          </div>
        </footer>
        <SavedFeedback />
      </MotionBody>
    </html>
  );
}
