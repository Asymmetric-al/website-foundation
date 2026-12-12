import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { PageSchema } from "@/components/page-schema";
import { TripGrid } from "@/components/trip-card";
import { TripFinder } from "@/components/trip-finder";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { routeMetadata } from "@/lib/page-metadata";
import {
  activities,
  durations,
  regions,
  tripDuration,
  trips,
} from "@/lib/trips";

export const metadata = routeMetadata(
  "/trips",
  "Explore trips",
  "Compare treks, climbing routes and expeditions in Nepal by region, activity and trip length."
);

const selected = (value: string | string[] | undefined, options: string[]) =>
  options.find((option) => option === value) ?? "";

interface TripsProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Trips({ searchParams }: TripsProps) {
  const query = await searchParams;
  const term = [query.q].flat().at(0)?.trim().slice(0, 70) ?? "";
  const region = selected(query.region, regions);
  const activity = selected(query.activity, activities);
  const duration = selected(query.duration, durations);

  const results = trips.filter(
    (trip) =>
      trip.name.toLowerCase().includes(term.toLowerCase()) &&
      (!region || trip.region === region) &&
      (!activity || trip.activity === activity) &&
      (!duration || tripDuration(trip.days) === duration)
  );

  return (
    <section className="catalog site-width">
      <PageSchema
        path="/trips"
        name="Explore trips"
        description="Trekking, peak climbing and expeditions in Nepal. Prices are quoted for your dates and group size."
      />
      <div className="catalog-intro">
        <h1>Explore trips</h1>
        <p>Prices are quoted for your dates and group size.</p>
      </div>
      <TripFinder
        search={term}
        key={`${term}/${region}/${activity}/${duration}`}
        values={{ region, activity, duration }}
      />
      <div className="section-heading">
        <h2>
          {results.length} {results.length === 1 ? "trip" : "trips"}
        </h2>
        {(term || region || activity || duration) && (
          <Link className="text-link" href="/trips">
            Clear filters
          </Link>
        )}
      </div>
      {results.length ? (
        <TripGrid items={results} />
      ) : (
        <Empty className="empty-state">
          <EmptyHeader>
            <h3>No trips match those filters</h3>
            <p>
              Try a shorter name, change your filters or tell us what you have
              in mind.
            </p>
            <Link href="/plan" className="text-link">
              Plan a custom trip <ArrowRight size={18} />
            </Link>
          </EmptyHeader>
        </Empty>
      )}
    </section>
  );
}
