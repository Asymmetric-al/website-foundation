import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageSchema } from "@/components/page-schema";
import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { TripGrid } from "@/components/trip-card";
import { routeMetadata } from "@/lib/page-metadata";
import { regionPath } from "@/lib/regions";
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

  const related = trips.filter(
    (candidate) =>
      candidate.slug !== trip.slug &&
      (candidate.region === trip.region || candidate.activity === trip.activity)
  );

  return (
    <article className="site-width detail">
      <PageSchema
        path={tripPath(trip)}
        name={trip.name}
        description={trip.summary}
      />
      <Link className="text-link" href="/trips">
        <ArrowLeft size={17} /> All trips
      </Link>
      <div className="detail-intro">
        <div>
          <Link className="place" href={regionPath(trip.region)}>
            <MapPin size={16} />
            {trip.region} region, Nepal <ArrowUpRight size={15} />
          </Link>
          <h1>{trip.name}</h1>
          <RouteFacts trip={trip} />
          <p>{trip.summary}</p>
          <div className="detail-actions">
            <Link className="cta" href={planPath(trip)}>
              Enquire about this trip <ArrowUpRight size={19} />
            </Link>
            <SaveTrip slug={trip.slug} name={trip.name} />
          </div>
        </div>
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
        </div>
      </div>
      <div className="itinerary">
        <section>
          <h2>Along the route</h2>
          <ol>
            {trip.stages.map(([place, description]) => (
              <li key={place}>
                <h3>{place}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>
        <aside>
          <div className="eyebrow">{trip.activity}</div>
          <h2>Planning your trip</h2>
          <dl className="plan-facts">
            <div>
              <dt>Region</dt>
              <dd>{trip.region}, Nepal</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>On request</dd>
            </div>
          </dl>
          <p>
            The grade is a broad comparison. Ask about daily walking times,
            sleeping heights and rest days. Confirm what the quote covers, from
            permits and transport to meals and guide services.
          </p>
          <Link className="route-question" href={planPath(trip)}>
            <span>
              Ask the team <ArrowUpRight size={17} />
            </span>
            {trip.question}
          </Link>
          <a
            className="text-link"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${trip.landmark}, Nepal`)}`}
          >
            Find {trip.landmark} on Google Maps <ArrowUpRight size={18} />
          </a>
          <Link className="text-link" href={regionPath(trip.region)}>
            {trip.region} field guide <ArrowUpRight size={18} />
          </Link>
          <Link className="text-link" href="/pages/travel-guide">
            Travel guide <ArrowUpRight size={18} />
          </Link>
        </aside>
      </div>
      <section>
        <h2>More to explore</h2>
        <TripGrid items={related.slice(0, 3)} />
      </section>
    </article>
  );
}
