import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { TripGrid } from "@/components/trip-card";
import { TripFinder } from "@/components/trip-finder";
import { TripHero } from "@/components/trip-hero";
import { routeMetadata } from "@/lib/page-metadata";
import { trips } from "@/lib/trips";

export const metadata = routeMetadata(
  "/",
  "Frontier Treks | Himalayan treks & expeditions",
  "Find a trek, peak climb or expedition in Nepal. Explore routes from the Annapurna foothills to Everest and plan a trip with the Frontier Treks team in Kathmandu."
);

export default function HomePage() {
  return (
    <>
      <TripHero slides={[trips[0], trips[1], trips[2], trips[5]]} />
      <div className="site-width finder-home">
        <TripFinder />
      </div>
      <section className="site-width featured">
        <div className="section-heading">
          <h2>Featured trips</h2>
          <Link href="/trips" className="text-link">
            View all trips <ArrowRight size={18} />
          </Link>
        </div>
        <TripGrid items={trips.slice(1, 4)} />
      </section>
      <section className="base-story site-width">
        <div className="story-image">
          <Image
            src="/images/boudha.webp"
            alt="The white dome and prayer flags of Boudhanath in Kathmandu"
            fill
            sizes="(max-width: 720px) 92vw, 50vw"
          />
        </div>
        <div>
          <div className="eyebrow">Our home in Nepal</div>
          <h2>Meet us in Kathmandu</h2>
          <p>
            Our office is in Boudha, across the valley from the first foothills.
            Tell us how far you like to walk, what you’d like to see and who’s
            coming along. We’ll help you find a route that fits.
          </p>
          <Link className="text-link" href="/pages/about">
            About Frontier Treks <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="guide-promo">
        <div className="site-width">
          <h2>Before you set out</h2>
          <Link className="cta" href="/pages/travel-guide">
            Read the travel guide <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
