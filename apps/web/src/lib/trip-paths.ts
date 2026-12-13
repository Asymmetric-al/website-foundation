import { durationIdForDays, englishDurationLabels } from "./canonical-ids.ts";
import type { ActivityId, DurationId, RegionId } from "./canonical-ids.ts";
import type { Trip } from "./trip-model.ts";

export interface TripFacet {
  region: RegionId;
  activity: ActivityId;
  duration: DurationId;
}

export type HeroSlide = Pick<
  Trip,
  | "activity"
  | "activityId"
  | "days"
  | "elevation"
  | "elevationKindId"
  | "grade"
  | "gradeId"
  | "heroImage"
  | "image"
  | "name"
  | "region"
  | "regionId"
  | "slug"
  | "summary"
>;

export type PlannerTrip = Pick<
  Trip,
  "englishName" | "name" | "question" | "slug"
>;

export type SavedTripSummary = Pick<
  Trip,
  | "activity"
  | "activityId"
  | "days"
  | "elevation"
  | "elevationKindId"
  | "excludes"
  | "grade"
  | "gradeId"
  | "image"
  | "includes"
  | "name"
  | "question"
  | "region"
  | "regionId"
  | "slug"
  | "summary"
>;

export const tripPath = (trip: { slug: string }) => `/trips/${trip.slug}`;

export const photoPath = (image: string) => `/images/${image}.webp`;

export const planPath = (trip: { slug: string }) => `/plan?trip=${trip.slug}`;

export const tripDuration = (days: number) =>
  englishDurationLabels[durationIdForDays(days)];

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
