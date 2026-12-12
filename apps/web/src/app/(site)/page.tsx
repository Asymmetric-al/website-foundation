import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PageSchema } from "@/components/page-schema";
import { TripGrid } from "@/components/trip-card";
import { TripFinder } from "@/components/trip-finder";
import { TripHero } from "@/components/trip-hero";
import { routeMetadata } from "@/lib/page-metadata";
import { regionPath, regionalNotes } from "@/lib/regions";
import { trips, photoPath } from "@/lib/trips";

export const metadata = routeMetadata(
  "/",
  "Frontier Treks | Himalayan treks & expeditions",
  "Find a trek, peak climb or expedition in Nepal. Explore routes from the Annapurna foothills to Everest and plan a trip with the Frontier Treks team in Kathmandu."
);

export default function HomePage() {
  return (
    <>
      <PageSchema
        name="Frontier Treks"
        description="Trekking, peak climbing and expeditions in Nepal with a team based in Boudha, Kathmandu."
        path="/"
      />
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
      <section id="regions" className="regions-band">
        <div className="site-width">
          <div className="regions-title">
            <div>
              <span className="eyebrow">Nepal field guide</span>
              <h2>Which valley calls to you?</h2>
            </div>
            <p>
              Follow a glacier, cross a pass or take time among the villages.
              Explore five regions with our Kathmandu team.
            </p>
          </div>
          <div className="region-shelf">
            {regionalNotes.map((note) => (
              <Link href={regionPath(note.name)} key={note.name}>
                <Image
                  src={photoPath(note.image)}
                  alt=""
                  fill
                  sizes="(max-width:680px) 90vw, 23vw"
                />
                <span>
                  {note.name}
                  <ArrowUpRight size={20} />
                </span>
              </Link>
            ))}
          </div>
        </div>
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
            In Boudha, we plan the walk around the people coming along. A family
            looking for time in Ghandruk and a team bound for a summit need
            different days on the trail. Talk with us about village stays,
            walking pace and climbing experience.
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
