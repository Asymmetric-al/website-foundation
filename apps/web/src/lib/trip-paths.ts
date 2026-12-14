import { formatList } from "../i18n/format.ts";
import type { SiteLocale } from "../i18n/locales.ts";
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

  return `${names[0]} (+${names.length - 1})`;
};

export interface ShortlistDraft {
  initial?: string;
  canonicalInitial?: string;
  notes?: string;
}

export interface DescribeShortlistOptions {
  locale?: SiteLocale;
  formatCompareNotes?: (formattedList: string) => string;
}

const defaultEnglishCompareNotes = (formattedList: string): string =>
  `Could you compare ${formattedList} for our group? How much time would we need for each trip, what experience would you recommend and what would the written quote include?`;

export interface ShortlistTripInput {
  name: string;
  question: string;
  englishName?: string;
}

export const describeShortlist = (
  selected: readonly ShortlistTripInput[],
  options?: DescribeShortlistOptions
): ShortlistDraft => {
  if (selected.length === 0) {
    return {};
  }

  const locale = options?.locale ?? "en";

  const formatCompareNotes =
    options?.formatCompareNotes ?? defaultEnglishCompareNotes;

  const names = selected.map((trip) => trip.name);

  const englishNames = selected.map((trip) => trip.englishName ?? trip.name);

  return {
    initial: shortlistLabel(names),
    canonicalInitial: shortlistLabel(englishNames),
    notes:
      selected.length > 1
        ? formatCompareNotes(formatList(names, locale))
        : selected[0]?.question,
  };
};
