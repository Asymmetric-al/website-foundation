import { climbs } from "./climbs.ts";
import { expeditions } from "./expeditions.ts";
import { durations } from "./regions.ts";
import { treks } from "./treks.ts";
import type { Trip } from "./trip-model.ts";

export type { Trip } from "./trip-model.ts";

export const trips: Trip[] = [...treks, ...climbs, ...expeditions];

export const tripPath = (trip: Trip) => `/trips/${trip.slug}`;
export const photoPath = (image: string) => `/images/${image}.webp`;

export const findTrip = (slug: string | undefined) =>
  trips.find((trip) => trip.slug === slug);

export const planPath = (trip: Trip) => `/plan?trip=${trip.slug}`;

export const tripDuration = (days: number) => {
  if (days <= 12) {
    return durations[0];
  }

  if (days <= 17) {
    return durations[1];
  }

  if (days <= 24) {
    return durations[2];
  }

  return durations[3];
};
