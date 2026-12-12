import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SaveTrip } from "@/components/saved-trips";
import { TripFacts, TripGrid } from "@/components/trip-card";
import { routeMetadata } from "@/lib/page-metadata";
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
      <Link className="text-link" href="/trips">
        <ArrowLeft size={17} /> All trips
      </Link>
      <div className="detail-intro">
        <div>
          <div className="place">
            <MapPin size={16} />
            {trip.region} region, Nepal
          </div>
          <h1>{trip.name}</h1>
          <TripFacts trip={trip} />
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
              <dt>High point</dt>
              <dd>{trip.altitude}</dd>
            </div>
            <div>
              <dt>Trip length</dt>
              <dd>{trip.days} days</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>On request</dd>
            </div>
          </dl>
          <p>
            Ask for the current itinerary, meeting point and a quote covering
            accommodation, transport, meals, permits and guide services.
          </p>
          <a
            className="text-link"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${trip.name}, Nepal`)}`}
          >
            View on Google Maps <ArrowUpRight size={18} />
          </a>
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
