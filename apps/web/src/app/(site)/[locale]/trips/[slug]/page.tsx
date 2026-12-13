import { ArrowLeft, ArrowUpRight, FileDown, MapPin } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import { PageTurn, SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { RelatedTrips } from "@/components/trip-card";
import { Link } from "@/i18n/navigation";
import { routeMetadata } from "@/lib/page-metadata";
import { regionPath, locationName } from "@/lib/regions";
import { findTrip, photoPath, planPath, tripPath, trips } from "@/lib/trips";
import type { Trip } from "@/lib/trips";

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

const pricingGuidance = (trip: Trip) => {
  if (trip.activityId === "helicopter-tour") {
    return "Ask us to confirm current charter or seat-sharing availability, passenger weight limits, weather windows and whether the flight lands or circles for sightseeing.";
  }

  if (trip.activityId === "peak-climbing") {
    return "Peak quotes depend on group size, NMA climbing permit season, Sherpa-to-climber ratio and any technical gear you hire in Kathmandu. Ask us for the day-by-day altitude profile and longest summit day.";
  }

  if (trip.activityId === "expedition") {
    return "Expedition quotes vary between Base Camp services only and full guided climbs with high-altitude Sherpa support, royalty fees and camp logistics. Ask us for a line-by-line scope for your team.";
  }

  return "Broad grades never tell the whole story. Ask us for the longest walking day, sleeping elevations and how our Kathmandu team builds in acclimatisation and weather buffer days.";
};

const emptyListFallback = (trip: Trip) => {
  if (trip.activityId === "helicopter-tour") {
    return "Ask us to confirm which landings, park fees and transfers the flight quote covers.";
  }

  return "Ask our Kathmandu team for a full line-by-line quote for your dates and group size.";
};

export const generateStaticParams = () => trips.map(({ slug }) => ({ slug }));

export const generateMetadata = async (
  props: TripProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [trip, { metadataBase }] = await Promise.all([readTrip(props), parent]);

  return routeMetadata(
    tripPath(trip),
    trip.name,
    trip.summary,
    metadataBase !== null
  );
};

export default async function TripPage(props: TripProps) {
  const trip = await readTrip(props);

  const variantOrder = new Map(
    (trip.variants ?? []).map((slug, index) => [slug, index])
  );

  const related = trips
    .filter((candidate) => candidate.slug !== trip.slug)
    .toSorted((a, b) => {
      const aVariant = variantOrder.get(a.slug) ?? 999;
      const bVariant = variantOrder.get(b.slug) ?? 999;

      if (aVariant !== bVariant) {
        return aVariant - bVariant;
      }

      const aScore =
        (a.activityId === trip.activityId ? 4 : 0) +
        (a.regionId === trip.regionId ? 2 : 0);

      const bScore =
        (b.activityId === trip.activityId ? 4 : 0) +
        (b.regionId === trip.regionId ? 2 : 0);

      if (aScore !== bScore) {
        return bScore - aScore;
      }

      return Math.abs(a.days - trip.days) - Math.abs(b.days - trip.days);
    });

  return (
    <PageTurn key={trip.slug}>
      <article className="site-width detail">
        <PageSchema
          path={tripPath(trip)}
          name={trip.name}
          description={trip.summary}
          trip={{
            name: trip.name,
            description: trip.summary,
            activity: trip.activity,
            stages: trip.stages,
          }}
        />
        <Link
          className="text-link"
          prefetch={true}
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
                className="cta cta-accent"
                transitionTypes={["nav-forward"]}
                href={planPath(trip)}
              >
                Plan this trip <ArrowUpRight size={19} />
              </Link>
              <SaveTrip slug={trip.slug} name={trip.name} showLabel />
            </div>
            <p className="action-note">
              Opens an editable email draft to our Kathmandu team—nothing is
              sent until you choose.
            </p>
          </div>
          <SharedLandscape name={`trip-${trip.slug}`}>
            <div className="detail-photo">
              <Image
                src={photoPath(trip.image)}
                className={`scene-${trip.image}`}
                fill
                sizes="(max-width: 960px) 92vw, 50vw"
                alt=""
                fetchPriority="high"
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
            <p className="section-note">
              {trip.activityId === "helicopter-tour"
                ? `Key flight stages across ${trip.days} ${trip.days === 1 ? "day" : "days"}. Ask our team for current departure times, passenger weight limits and permitted landing stops.`
                : `Key stages across ${trip.days} ${trip.days === 1 ? "day" : "days"}. Ask our team for a full day-by-day schedule with walking hours and overnight elevations.`}
            </p>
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
                These items come from our published itinerary overview. When you
                write with your dates and group size, we send an itemised
                written quote confirming permits, transport, staffing and what
                to budget separately.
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
                      <p>{emptyListFallback(trip)}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
          <aside>
            <div className="eyebrow">{trip.activity}</div>
            <h2>Plan this route with us</h2>
            <dl className="plan-facts">
              <div>
                <dt>Region</dt>
                <dd>{locationName(trip.region)}</dd>
              </div>
              {trip.seasons !== undefined && (
                <div>
                  <dt>Typical seasons</dt>
                  <dd>{trip.seasons}</dd>
                </div>
              )}
              <div>
                <dt>Pricing</dt>
                <dd>Tailored written quote</dd>
              </div>
            </dl>
            <p>{pricingGuidance(trip)}</p>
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
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${trip.mapQuery}, ${locationName(trip.regionId)}`)}`}
            >
              Find {trip.landmark} on Google Maps <ArrowUpRight size={18} />
            </a>
            <Link
              className="text-link"
              transitionTypes={["nav-back"]}
              href={regionPath(trip.regionId)}
            >
              {trip.region} field guide <ArrowUpRight size={18} />
            </Link>
            <Link
              className="text-link"
              transitionTypes={["reading"]}
              href="/policies"
            >
              Indicative pricing &amp; booking policies{" "}
              <ArrowUpRight size={18} />
            </Link>
            <Link
              className="text-link"
              transitionTypes={["reading"]}
              href="/credentials"
            >
              Credentials &amp; licences <ArrowUpRight size={18} />
            </Link>
            <Link
              className="text-link"
              transitionTypes={["reading"]}
              href="/pages/travel-guide"
            >
              Nepal travel guide <ArrowUpRight size={18} />
            </Link>
            <a className="text-link" href="/planning-brief.pdf" download>
              <FileDown size={18} /> Group planning sheet (PDF)
            </a>
          </aside>
        </div>
        <section>
          <h2 id="related">Similar routes to compare</h2>
          <RelatedTrips items={related.slice(0, 3)} />
        </section>
      </article>
    </PageTurn>
  );
}
