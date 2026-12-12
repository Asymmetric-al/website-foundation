import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import { PageTurn, SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { RelatedTrips } from "@/components/trip-card";
import { routeMetadata } from "@/lib/page-metadata";
import { regionPath, locationName } from "@/lib/regions";
import { findTrip, photoPath, planPath, tripPath, trips } from "@/lib/trips";

interface TripProps {
  params: Promise<{ slug: string }>;
}

const readTrip = async ({ params }: TripProps) => {
  const { slug } = await params;
  const trip = findTrip(slug);

  if (!trip) {
    notFound();
  }

  return trip;
};

export const generateMetadata = async (props: TripProps) => {
  const trip = await readTrip(props);

  return routeMetadata(tripPath(trip), trip.name, trip.summary);
};

export default async function TripPage(props: TripProps) {
  const trip = await readTrip(props);

  const related = trips
    .filter(
      (candidate) =>
        candidate.slug !== trip.slug &&
        (candidate.region === trip.region ||
          candidate.activity === trip.activity)
    )
    .toSorted(
      (a, b) =>
        Number(b.region === trip.region) - Number(a.region === trip.region)
    );

  return (
    <PageTurn key={trip.slug}>
      <article className="site-width detail">
        <PageSchema
          path={tripPath(trip)}
          name={trip.name}
          description={trip.summary}
        />
        <Link
          className="text-link"
          transitionTypes={["nav-back", `trip-${trip.slug}`]}
          href="/trips"
        >
          <ArrowLeft size={17} /> All trips
        </Link>
        <div className="detail-intro">
          <div>
            <Link
              className="place"
              transitionTypes={["nav-back"]}
              href={regionPath(trip.region)}
            >
              <MapPin size={16} />
              {locationName(trip.region)} <ArrowUpRight size={15} />
            </Link>
            <h1>{trip.name}</h1>
            <RouteFacts trip={trip} />
            <p>{trip.summary}</p>
            <div className="detail-actions">
              <Link
                className="cta"
                transitionTypes={["nav-forward"]}
                href={planPath(trip)}
              >
                Enquire about this trip <ArrowUpRight size={19} />
              </Link>
              <SaveTrip slug={trip.slug} name={trip.name} />
            </div>
          </div>
          <SharedLandscape name={`trip-${trip.slug}`}>
            <div className="detail-photo">
              <Image
                src={photoPath(trip.image)}
                className={`scene-${trip.image}`}
                fill
                sizes={
                  trip.image === "khumbu"
                    ? "1200px"
                    : "(max-width: 960px) 92vw, 50vw"
                }
                alt=""
                preload
              />
              <LandscapeViewer title={trip.name} src={photoPath(trip.image)} />
            </div>
          </SharedLandscape>
        </div>
        <nav className="trail-index" aria-label="On this trip">
          <a href="#route">Route highlights</a>
          <a href="#preparation">Preparation</a>
          <a href="#costs">Costs</a>
          <a href="#related">More trips</a>
        </nav>
        <div className="itinerary">
          <section>
            <h2 id="route">Along the route</h2>
            <ol>
              {trip.stages.map(([place, description]) => (
                <li key={place}>
                  <h3>{place}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
            <div className="trip-terms">
              <h2 id="preparation">Before you go</h2>
              <p>{trip.preparation}</p>
              {trip.caveat !== undefined && (
                <p className="trip-caveat">{trip.caveat}</p>
              )}
              <h2 id="costs">What to check in your quote</h2>
              <p>
                These are examples from the published itinerary. Confirm the
                full list and price for your departure.
              </p>
              <div className="cost-pair">
                {[
                  { label: "Listed inclusions", items: trip.includes },
                  { label: "Usually extra", items: trip.excludes },
                ].map(({ label, items }) => (
                  <div key={label}>
                    <h3>{label}</h3>
                    {items.length ? (
                      <ul>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>
                        {trip.activity === "Helicopter tour"
                          ? "Ask which stops and meals the fare covers."
                          : "Ask for an itemised quote."}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
          <aside>
            <div className="eyebrow">{trip.activity}</div>
            <h2>Planning your trip</h2>
            <dl className="plan-facts">
              <div>
                <dt>Region</dt>
                <dd>{locationName(trip.region)}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>On request</dd>
              </div>
            </dl>
            <p>
              {trip.activity === "Helicopter tour"
                ? "Check the flight plan with the operator before booking."
                : "Grades are broad comparisons. Ask for the longest day, sleeping heights and rest days for your group."}
            </p>
            <Link
              className="route-question"
              transitionTypes={["nav-forward"]}
              href={planPath(trip)}
            >
              <span>
                Ask the team <ArrowUpRight size={17} />
              </span>
              {trip.question}
            </Link>
            <a
              className="text-link"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${trip.landmark}, ${locationName(trip.region)}`)}`}
            >
              Find {trip.landmark} on Google Maps <ArrowUpRight size={18} />
            </a>
            <Link
              className="text-link"
              transitionTypes={["nav-back"]}
              href={regionPath(trip.region)}
            >
              {trip.region} field guide <ArrowUpRight size={18} />
            </Link>
            <Link
              className="text-link"
              transitionTypes={["reading"]}
              href="/pages/travel-guide"
            >
              Travel guide <ArrowUpRight size={18} />
            </Link>
          </aside>
        </div>
        <section>
          <h2 id="related">More to explore</h2>
          <RelatedTrips items={related.slice(0, 3)} />
        </section>
      </article>
    </PageTurn>
  );
}
