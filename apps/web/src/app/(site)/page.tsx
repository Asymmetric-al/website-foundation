import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { JourneyPrints } from "@/components/journey-prints";
import { PageSchema } from "@/components/page-schema";
import {
  PageTurn,
  RegionCaption,
  SharedLandscape,
} from "@/components/page-turn";
import { RegionIndex } from "@/components/region-index";
import { TripFinder } from "@/components/trip-finder";
import { TripHero } from "@/components/trip-hero";
import { routeMetadata } from "@/lib/page-metadata";
import { regionPath, regionalNotes, regionAnchor } from "@/lib/regions";
import { trips, photoPath } from "@/lib/trips";

export const metadata = routeMetadata(
  "/",
  "Frontier Treks | Himalayan treks & expeditions",
  "Find a trek, peak climb or expedition in Nepal. Explore routes from the Annapurna foothills to Everest and plan a trip with the Frontier Treks team in Kathmandu."
);

export default function HomePage() {
  const features = [
    "everest-base-camp",
    "annapurna-base-camp",
    "mera-peak",
    "upper-mustang",
  ].flatMap((slug) => trips.filter((trip) => trip.slug === slug));

  return (
    <PageTurn>
      <div className="home">
        <PageSchema
          name="Frontier Treks"
          description="Trekking, peak climbing and expeditions in Nepal with a team based in Boudha, Kathmandu."
          path="/"
        />
        <TripHero slides={features} />
        <div className="site-width finder-home">
          <TripFinder />
        </div>
        <section className="site-width featured">
          <div className="section-heading">
            <h2>
              Three ways into the <em>Himalayas</em>
            </h2>
            <Link
              transitionTypes={["nav-forward"]}
              href="/trips"
              className="text-link"
            >
              View all trips <ArrowRight size={18} />
            </Link>
          </div>
          <JourneyPrints />
        </section>
        <RegionIndex>
          <div className="site-width">
            <div className="regions-title">
              <div>
                <h2>
                  Choose your <em>region</em>
                </h2>
              </div>
              <p>
                From the stone steps of Ghorepani to the ice of the Baltoro
                Glacier, see where each trail leads and compare trips in the
                area.
              </p>
            </div>
            <div className="region-shelf">
              {regionalNotes.slice(0, 5).map((note) => (
                <SharedLandscape key={note.name} name={`region-${note.name}`}>
                  <Link
                    id={regionAnchor(note.name)}
                    transitionTypes={["nav-forward", `region-${note.name}`]}
                    href={regionPath(note.name)}
                  >
                    <Image
                      src={photoPath(note.image)}
                      alt=""
                      fill
                      sizes="(max-width:900px) 85vw, 43vw"
                    />
                    <span className="panel-spine" aria-hidden="true">
                      {note.name}
                    </span>
                    <RegionCaption region={note.name}>
                      <span>
                        <span className="panel-label">
                          {note.name}
                          <ArrowUpRight size={20} />
                        </span>
                        <span className="panel-caption">{note.headline}</span>
                      </span>
                    </RegionCaption>
                  </Link>
                </SharedLandscape>
              ))}
            </div>
            <div className="more-places">
              {regionalNotes.slice(5).map((note) => (
                <Link
                  key={note.name}
                  id={regionAnchor(note.name)}
                  transitionTypes={["nav-forward"]}
                  href={regionPath(note.name)}
                >
                  {note.name}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
              <Link transitionTypes={["reading"]} href="/discover/beyond-nepal">
                Beyond Nepal <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </RegionIndex>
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
            <h2>
              Meet us in <em>Kathmandu</em>
            </h2>
            <p>
              If you had an extra day, would you spend it in Ghandruk or use it
              to break up a long walk? Talk to our team in Boudha about your
              group’s pace, climbing experience and the places you’d like to
              stay.
            </p>
            <p>
              Our founder, Phurpu AB, first climbed Island Peak in 1989. In
              Bhotkhola, he has helped families with schooling and training. We
              call that connection between guiding and service “Business As
              Mission”.
            </p>
            <Link
              transitionTypes={["reading"]}
              className="text-link"
              href="/pages/about"
            >
              About Frontier Treks <ArrowUpRight size={18} />
            </Link>
            <div className="article-links">
              <Link transitionTypes={["reading"]} href="/discover/team">
                Our team
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/community">
                Faith and community work
              </Link>
              <Link transitionTypes={["reading"]} href="/discover/partnerships">
                Partner with us
              </Link>
            </div>
          </div>
        </section>
        <section className="guide-promo">
          <div className="site-width">
            <h2>
              Before you <em>set out</em>
            </h2>
            <Link
              transitionTypes={["reading"]}
              className="cta"
              href="/pages/travel-guide"
            >
              Read the travel guide <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
