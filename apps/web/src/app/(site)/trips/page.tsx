import { ArrowRight } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";

import { CatalogueViews } from "@/components/catalogue-views";
import { GradeGuide } from "@/components/grade-guide";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import {
  TripHighlightsDirectory,
  TripListDirectory,
} from "@/components/trip-directory";
import { CatalogueTripFinder } from "@/components/trip-finder";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { routeMetadata } from "@/lib/page-metadata";
import { activities, durations, locationName, regions } from "@/lib/regions";
import { trips, tripDuration, tripFacets } from "@/lib/trips";

export const generateMetadata = async (
  _props: TripsProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const { metadataBase } = await parent;

  return routeMetadata(
    "/trips",
    "Explore trips",
    "Compare 54 Himalayan treks, 6,000 m peak climbs, expeditions and flights by region, activity and length. Save routes side by side and request a written quote from Kathmandu.",
    metadataBase !== null
  );
};

const selected = (value: string | string[] | undefined, options: string[]) =>
  options.find((option) => option === value) ?? "";

const searchAliases = new Map([
  ["island-peak", "Imja Tse"],
  ["tent-peak", "Tharpu Chuli"],
  ["gokyo-lakes", "Everest Base Camp Cho La"],
  ["three-passes", "Everest Base Camp Kongma La Cho La Renjo La"],
  ["abc-via-nar-phu-valley", "Nar Phu Chame Kang La"],
  ["manaslu-circuit", "Larkya La"],
  ["annapurna-circuit", "Thorong La"],
  ["k2", "Karakoram Baltoro"],
  ["muztagh-ata", "Xinjiang China"],
]);

const ebcPattern = /\bebc\b/gu;
const abcPattern = /\babc\b/gu;

const tripSearchText = new Map(
  trips.map((trip) => [
    trip.slug,
    [
      trip.name,
      trip.region,
      locationName(trip.region),
      trip.activity,
      trip.landmark,
      trip.elevation.feature,
      trip.angle ?? "",
      trip.slug === "abc-via-nar-phu-valley"
        ? ""
        : trip.source.replaceAll("-", " "),
      trip.source.includes("ebc") ? "Everest Base Camp" : "",
      searchAliases.get(trip.slug) ?? "",
    ]
      .join(" ")
      .toLowerCase(),
  ])
);

interface TripsProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Trips({ searchParams }: TripsProps) {
  const query = await searchParams;
  const view = query.view === "list" ? "list" : "highlights";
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
    .replaceAll(ebcPattern, "everest base camp")
    .replaceAll(abcPattern, "annapurna base camp");

  const results =
    !search && !region && !activity && !duration
      ? trips
      : trips.filter(
          (trip) =>
            (!search ||
              (tripSearchText.get(trip.slug)?.includes(search) ?? false)) &&
            (!region || trip.region === region) &&
            (!activity || trip.activity === activity) &&
            (!duration || tripDuration(trip.days) === duration)
        );

  const directory =
    view === "list" ? (
      <TripListDirectory items={results} />
    ) : (
      <TripHighlightsDirectory items={results} />
    );

  return (
    <PageTurn>
      <section className="catalog site-width">
        <PageSchema
          path="/trips"
          name="Explore trips"
          description="Himalayan treks, peak climbs, expeditions and flights. Compare 54 routes by destination, length and activity and ask our Kathmandu team for a written quote."
        />
        <div className="catalog-intro">
          <h1>
            Explore <em className="field-voice">trips</em>
          </h1>
          <p>
            Compare 54 Himalayan treks, peak climbs, expeditions and flights.
            Save routes to compare side by side, then ask our Kathmandu team for
            a day-by-day plan and written quote.
          </p>
          <div className="catalog-tools">
            <GradeGuide />
          </div>
        </div>
        <CatalogueTripFinder
          view={view}
          search={term}
          facets={tripFacets}
          key={`${term}/${region}/${activity}/${duration}`}
          values={{ region, activity, duration }}
        />
        <div className="section-heading">
          <h2>
            {results.length} {results.length === 1 ? "trip" : "trips"}
          </h2>
          {results.length > 0 && (
            <CatalogueViews
              view={view}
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
          key={JSON.stringify([view, term, region, activity, duration])}
          enter="fade-in"
          exit="fade-out"
          default="none"
        >
          <div>
            {results.length ? (
              directory
            ) : (
              <Empty className="empty-state">
                <EmptyHeader>
                  <h3>No trips match those filters</h3>
                  <p>
                    Try a shorter keyword, clear a filter to view all 54 routes,
                    or tell our Kathmandu team your dates and idea and we’ll
                    propose a custom plan.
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
