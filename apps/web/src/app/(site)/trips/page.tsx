import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ViewTransition } from "react";

import { CatalogueViews } from "@/components/catalogue-views";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import { TripDirectory } from "@/components/trip-directory";
import { TripFinder } from "@/components/trip-finder";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { routeMetadata } from "@/lib/page-metadata";
import { activities, durations, regions } from "@/lib/regions";
import { trips, tripDuration } from "@/lib/trips";

export const metadata = routeMetadata(
  "/trips",
  "Explore trips",
  "Compare Himalayan treks, climbs, flights and expeditions by region, activity and trip length."
);

const selected = (value: string | string[] | undefined, options: string[]) =>
  options.find((option) => option === value) ?? "";

interface TripsProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Trips({ searchParams }: TripsProps) {
  const query = await searchParams;
  const compact = query.view === "list";
  const term = [query.q].flat().at(0)?.trim().slice(0, 70) ?? "";
  const region = selected(query.region, regions);
  const activity = selected(query.activity, activities);
  const duration = selected(query.duration, durations);

  const request = new URLSearchParams({ purpose: "custom" });

  for (const [key, value] of Object.entries({
    region,
    activity,
    duration,
    idea: term,
  })) {
    if (value) {
      request.set(key, value);
    }
  }

  const search = term
    .toLowerCase()
    .replaceAll(/\bebc\b/gu, "everest base camp")
    .replaceAll(/\babc\b/gu, "annapurna base camp");

  const results = trips.filter(
    (trip) =>
      [
        trip.name,
        trip.region,
        trip.activity,
        trip.landmark,
        trip.source.replaceAll("-", " "),
        trip.source.includes("ebc") ? "Everest Base Camp" : "",
        trip.slug === "gokyo-lakes" ? "Everest Base Camp" : "",
        trip.slug === "abc-via-nar-phu-valley" ? "Annapurna Base Camp" : "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(search) &&
      (!region || trip.region === region) &&
      (!activity || trip.activity === activity) &&
      (!duration || tripDuration(trip.days) === duration)
  );

  return (
    <PageTurn>
      <section className="catalog site-width">
        <PageSchema
          path="/trips"
          name="Explore trips"
          description="Himalayan treks, climbs, expeditions and flights. Compare routes by destination, length and activity. Ask for a quote for your group."
        />
        <div className="catalog-intro">
          <h1>
            Explore <em className="field-voice">trips</em>
          </h1>
          <p>
            Save trips to compare them. Ask for a quote for your dates and group
            size.
          </p>
        </div>
        <TripFinder
          compact={compact}
          search={term}
          key={`${term}/${region}/${activity}/${duration}`}
          values={{ region, activity, duration }}
        />
        <div className="section-heading">
          <h2>
            {results.length} {results.length === 1 ? "trip" : "trips"}
          </h2>
          {results.length > 0 && (
            <CatalogueViews
              compact={compact}
              filters={{ q: term, region, activity, duration }}
            />
          )}
          {(term || region || activity || duration) && (
            <Link className="text-link" href="/trips">
              Clear filters
            </Link>
          )}
        </div>
        <ViewTransition
          key={JSON.stringify([compact, term, region, activity, duration])}
          enter="fade-in"
          exit="fade-out"
          default="none"
        >
          <div>
            {results.length ? (
              <TripDirectory compact={compact} items={results} />
            ) : (
              <Empty className="empty-state">
                <EmptyHeader>
                  <h3>No trips match those filters</h3>
                  <p>
                    Search for part of the name, clear a filter or ask us to
                    plan a route around your dates.
                  </p>
                  <Link
                    transitionTypes={["nav-forward"]}
                    href={`/plan?${request.toString()}`}
                    className="text-link"
                  >
                    Plan a custom trip <ArrowRight size={18} />
                  </Link>
                </EmptyHeader>
              </Empty>
            )}
          </div>
        </ViewTransition>
      </section>
    </PageTurn>
  );
}
