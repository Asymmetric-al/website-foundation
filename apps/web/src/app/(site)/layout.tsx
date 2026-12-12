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
import { regionalNotes, regionPath } from "@/lib/regions";
import { canIndexSite, getSiteOrigin } from "@/lib/site";
import { trips, tripPath, photoPath } from "@/lib/trips";

import "./site.css";
import "./field-guide.css";
import "./journeys.css";
import "./transitions.css";

const searchGroups = [
  {
    title: "Trips",
    items: trips.map((trip) => ({
      name: trip.name,
      href: tripPath(trip),
      note: `${trip.region} · ${trip.days}${trip.days === 1 ? " day" : " days"}`,
      image: photoPath(trip.image),
      aliases: [
        trip.region,
        trip.activity,
        trip.landmark,
        trip.source.replaceAll("-", " "),
        ...(trip.slug === "everest-base-camp" ? ["EBC"] : []),
        ...(trip.slug === "annapurna-base-camp" ? ["ABC"] : []),
      ],
    })),
  },
  {
    title: "Regions",
    items: regionalNotes.map((note) => ({
      name: note.name,
      href: regionPath(note.name),
      note: note.headline,
      image: photoPath(note.image),
      aliases: [note.headline],
    })),
  },
  {
    title: "Travel and team",
    items: [
      [
        "Travel guide",
        "/pages/travel-guide",
        "Planning and preparation",
        "map",
      ],
      [
        "About Frontier Treks",
        "/pages/about",
        "Our story in Kathmandu",
        "boudha",
      ],
      ["Our team", "/discover/team", "Meet the guides", "walking"],
      [
        "Community work",
        "/discover/community",
        "Faith and local projects",
        "valley",
      ],
      [
        "Partnerships",
        "/discover/partnerships",
        "For agencies and groups",
        "ridge",
      ],
      [
        "Beyond Nepal",
        "/discover/beyond-nepal",
        "Tibet, China and Pakistan",
        "plateau",
      ],
      [
        "Homestays and tours",
        "/discover/planning-notes",
        "Build a custom trip",
        "mustang",
      ],
    ].map(([name, href, note, image]) => ({
      name,
      href,
      note,
      image: photoPath(image),
      aliases: [note],
    })),
  },
];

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
    <html
      lang="en"
      className={[dmSans.variable, newsreader.variable].join(" ")}
    >
      <MotionBody>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteNavigation search={<RouteSearch groups={searchGroups} />} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="site-width footer-invite">
            <h2>
              Where will you <em>go next?</em>
            </h2>
            <Link
              className="cta"
              transitionTypes={["nav-forward"]}
              href="/plan?purpose=custom"
            >
              Design a custom trip <span aria-hidden="true">↗</span>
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
                <Link href="/#regions">Regional field guides</Link>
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
                  transitionTypes={["nav-forward"]}
                  className="footer-plan"
                  href="/plan"
                >
                  Plan a trip ↗
                </Link>
                <Link
                  transitionTypes={["reading"]}
                  href="/discover/planning-notes"
                >
                  Custom itineraries
                </Link>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
                  {contact.phone}
                </a>
              </div>
            </div>
            <div className="fine-print">
              <span>© Frontier Treks</span>
              <Link transitionTypes={["reading"]} href="/discover/partnerships">
                Business partnerships ↗
              </Link>
            </div>
          </div>
        </footer>
        <SavedFeedback />
      </MotionBody>
    </html>
  );
}
