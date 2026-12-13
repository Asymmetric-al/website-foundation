import { climbs } from "./climbs.ts";
import { expeditions } from "./expeditions.ts";
import { treks } from "./treks.ts";
import type { Trip } from "./trip-model.ts";
import { tripDuration } from "./trip-paths.ts";
import type { TripFacet } from "./trip-paths.ts";

export type { Trip } from "./trip-model.ts";

export { photoPath, planPath, tripDuration, tripPath } from "./trip-paths.ts";

export type {
  HeroSlide,
  PlannerTrip,
  SavedTripSummary,
  TripFacet,
} from "./trip-paths.ts";

export const trips: Trip[] = [...treks, ...climbs, ...expeditions];

export const findTrip = (slug: string | undefined) =>
  trips.find((trip) => trip.slug === slug);

export const tripFacets: TripFacet[] = trips.map((trip) => ({
  region: trip.region,
  activity: trip.activity,
  duration: tripDuration(trip.days),
}));
