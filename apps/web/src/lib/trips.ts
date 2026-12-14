import {
  durationIdForDays,
  normalizeActivityId,
  normalizeElevationKindId,
  normalizeGradeId,
  normalizeRegionId,
  normalizeSeasonWindowId,
} from "./canonical-ids.ts";
import { climbs } from "./climbs.ts";
import { expeditions } from "./expeditions.ts";
import { treks } from "./treks.ts";
import type { RawTrip, Trip } from "./trip-model.ts";
import type { TripFacet } from "./trip-paths.ts";

export type { RawTrip, Trip } from "./trip-model.ts";

export { photoPath, planPath, tripDuration, tripPath } from "./trip-paths.ts";

export type {
  HeroSlide,
  PlannerTrip,
  SavedTripSummary,
  TripFacet,
} from "./trip-paths.ts";

const enrichTrip = (raw: RawTrip): Trip => {
  const regionId = normalizeRegionId(raw.region);
  const activityId = normalizeActivityId(raw.activity);
  const gradeId = normalizeGradeId(raw.grade);
  const elevationKindId = normalizeElevationKindId(raw.elevation.kind);

  if (!regionId || !activityId || !gradeId || !elevationKindId) {
    throw new Error(`Invalid canonical taxonomy on trip ${raw.slug}`);
  }

  const seasonWindowId =
    raw.seasons !== undefined && raw.seasons !== ""
      ? normalizeSeasonWindowId(raw.seasons) || undefined
      : undefined;

  return {
    ...raw,
    regionId,
    activityId,
    gradeId,
    elevationKindId,
    durationId: durationIdForDays(raw.days),
    englishName: raw.name,
    mapQuery: raw.landmark,
    seasonWindowId,
  };
};

export const trips: Trip[] = [...treks, ...climbs, ...expeditions].map(
  enrichTrip
);

export const findTrip = (slug: string | undefined) =>
  trips.find((trip) => trip.slug === slug);

export const tripFacets: TripFacet[] = trips.map((trip) => ({
  region: trip.regionId,
  activity: trip.activityId,
  duration: trip.durationId,
}));
