import { durations } from "./region-constants.ts";
import type { Trip } from "./trip-model.ts";

export interface TripFacet {
  region: string;
  activity: string;
  duration: string;
}

export type HeroSlide = Pick<
  Trip,
  | "activity"
  | "days"
  | "elevation"
  | "grade"
  | "heroImage"
  | "image"
  | "name"
  | "region"
  | "slug"
  | "summary"
>;

export type PlannerTrip = Pick<Trip, "name" | "question" | "slug">;

export type SavedTripSummary = Pick<
  Trip,
  | "activity"
  | "days"
  | "elevation"
  | "excludes"
  | "grade"
  | "image"
  | "includes"
  | "name"
  | "question"
  | "region"
  | "slug"
  | "summary"
>;

export const tripPath = (trip: { slug: string }) => `/trips/${trip.slug}`;

export const photoPath = (image: string) => `/images/${image}.webp`;

export const planPath = (trip: { slug: string }) => `/plan?trip=${trip.slug}`;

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

const listFormatter = new Intl.ListFormat("en-GB");

const shortlistLabel = (names: string[]): string | undefined => {
  if (names.length === 0) {
    return undefined;
  }

  if (names.length === 1) {
    return names[0];
  }

  if (names.length === 2) {
    return `${names[0]} vs. ${names[1]}`;
  }

  return `${names[0]} (+${names.length - 1} saved trips)`;
};

export interface ShortlistDraft {
  initial?: string;
  notes?: string;
}

export const describeShortlist = (
  selected: Pick<PlannerTrip, "name" | "question">[]
): ShortlistDraft => {
  if (selected.length === 0) {
    return {};
  }

  const names = selected.map((trip) => trip.name);

  return {
    initial: shortlistLabel(names),
    notes:
      selected.length > 1
        ? `Could you compare ${listFormatter.format(names)} for our group? How much time would we need for each trip, what experience would you recommend and what would the written quote include?`
        : selected[0]?.question,
  };
};
