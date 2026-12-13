export const regionIds = [
  "everest",
  "annapurna",
  "langtang",
  "manaslu",
  "mustang",
  "makalu",
  "dolpo",
  "kanchenjunga",
  "dhaulagiri",
  "pakistan",
  "tibet",
  "china",
] as const;

export type RegionId = (typeof regionIds)[number];

export const activityIds = [
  "trekking",
  "peak-climbing",
  "expedition",
  "helicopter-tour",
] as const;

export type ActivityId = (typeof activityIds)[number];

export const durationIds = ["up-to-12", "13-17", "18-24", "25-plus"] as const;

export type DurationId = (typeof durationIds)[number];

export const gradeIds = ["moderate", "difficult", "by-air"] as const;

export type GradeId = (typeof gradeIds)[number];

export const elevationKindIds = [
  "viewpoint",
  "base-camp",
  "pass",
  "temple-stop",
  "summit",
  "scenic-overflight",
] as const;

export type ElevationKindId = (typeof elevationKindIds)[number];

export const customTopicIds = ["beyond-nepal", "custom-nepal"] as const;

export type CustomTopicId = (typeof customTopicIds)[number];

export const seasonWindowIds = [
  "spring-autumn-std",
  "spring-early-autumn-late",
] as const;

export type SeasonWindowId = (typeof seasonWindowIds)[number];

export const englishRegionLabels: Record<RegionId, string> = {
  everest: "Everest",
  annapurna: "Annapurna",
  langtang: "Langtang",
  manaslu: "Manaslu",
  mustang: "Mustang",
  makalu: "Makalu",
  dolpo: "Dolpo",
  kanchenjunga: "Kanchenjunga",
  dhaulagiri: "Dhaulagiri",
  pakistan: "Pakistan",
  tibet: "Tibet",
  china: "China",
};

export const englishActivityLabels: Record<ActivityId, string> = {
  trekking: "Trekking",
  "peak-climbing": "Peak climbing",
  expedition: "Expedition",
  "helicopter-tour": "Helicopter tour",
};

export const englishDurationLabels: Record<DurationId, string> = {
  "up-to-12": "Up to 12 days",
  "13-17": "13–17 days",
  "18-24": "18–24 days",
  "25-plus": "25+ days",
};

export const englishGradeLabels: Record<GradeId, string> = {
  moderate: "Moderate",
  difficult: "Difficult",
  "by-air": "By air",
};

export const englishElevationKindLabels: Record<ElevationKindId, string> = {
  viewpoint: "Viewpoint",
  "base-camp": "Base camp",
  pass: "Pass",
  "temple-stop": "Temple stop",
  summit: "Summit",
  "scenic-overflight": "Scenic overflight",
};

export const englishCustomTopicLabels: Record<CustomTopicId, string> = {
  "beyond-nepal": "Beyond Nepal",
  "custom-nepal": "Custom Nepal itinerary",
};

export const englishSeasonWindowLabels: Record<SeasonWindowId, string> = {
  "spring-autumn-std": "March–May, September–November",
  "spring-early-autumn-late": "March–April, October–November",
};

const normalizeLookupKey = (value: string | undefined): string =>
  (value ?? "")
    .trim()
    .toLowerCase()
    .replaceAll("–", "-")
    .replaceAll("—", "-")
    .replaceAll(/\s+/gu, " ");

const regionAliases = new Map<string, RegionId>([
  ...regionIds.map((id): [string, RegionId] => [id, id]),
  ...regionIds.map((id): [string, RegionId] => [
    normalizeLookupKey(englishRegionLabels[id]),
    id,
  ]),
]);

const activityAliases = new Map<string, ActivityId>([
  ...activityIds.map((id): [string, ActivityId] => [id, id]),
  ...activityIds.map((id): [string, ActivityId] => [
    normalizeLookupKey(englishActivityLabels[id]),
    id,
  ]),
]);

const durationAliases = new Map<string, DurationId>([
  ...durationIds.map((id): [string, DurationId] => [id, id]),
  ...durationIds.map((id): [string, DurationId] => [
    normalizeLookupKey(englishDurationLabels[id]),
    id,
  ]),
  ["13-17 days", "13-17"],
  ["18-24 days", "18-24"],
]);

const gradeAliases = new Map<string, GradeId>([
  ...gradeIds.map((id): [string, GradeId] => [id, id]),
  ...gradeIds.map((id): [string, GradeId] => [
    normalizeLookupKey(englishGradeLabels[id]),
    id,
  ]),
]);

const elevationKindAliases = new Map<string, ElevationKindId>([
  ...elevationKindIds.map((id): [string, ElevationKindId] => [id, id]),
  ...elevationKindIds.map((id): [string, ElevationKindId] => [
    normalizeLookupKey(englishElevationKindLabels[id]),
    id,
  ]),
]);

const customTopicAliases = new Map<string, CustomTopicId>([
  ...customTopicIds.map((id): [string, CustomTopicId] => [id, id]),
  ...customTopicIds.map((id): [string, CustomTopicId] => [
    normalizeLookupKey(englishCustomTopicLabels[id]),
    id,
  ]),
]);

const seasonWindowAliases = new Map<string, SeasonWindowId>([
  ...seasonWindowIds.map((id): [string, SeasonWindowId] => [id, id]),
  ...seasonWindowIds.map((id): [string, SeasonWindowId] => [
    normalizeLookupKey(englishSeasonWindowLabels[id]),
    id,
  ]),
]);

const firstValue = (value: string | string[] | undefined): string => {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
};

export const normalizeRegionId = (value: string | undefined): RegionId | "" =>
  regionAliases.get(normalizeLookupKey(value)) ?? "";

export const normalizeActivityId = (
  value: string | undefined
): ActivityId | "" => activityAliases.get(normalizeLookupKey(value)) ?? "";

export const normalizeDurationId = (
  value: string | undefined
): DurationId | "" => durationAliases.get(normalizeLookupKey(value)) ?? "";

export const normalizeGradeId = (value: string | undefined): GradeId | "" =>
  gradeAliases.get(normalizeLookupKey(value)) ?? "";

export const normalizeElevationKindId = (
  value: string | undefined
): ElevationKindId | "" =>
  elevationKindAliases.get(normalizeLookupKey(value)) ?? "";

export const normalizeCustomTopicId = (
  value: string | undefined
): CustomTopicId | "" =>
  customTopicAliases.get(normalizeLookupKey(value)) ?? "";

export const normalizeSeasonWindowId = (
  value: string | undefined
): SeasonWindowId | "" =>
  seasonWindowAliases.get(normalizeLookupKey(value)) ?? "";

export const durationIdForDays = (days: number): DurationId => {
  if (days <= 12) {
    return "up-to-12";
  }

  if (days <= 17) {
    return "13-17";
  }

  if (days <= 24) {
    return "18-24";
  }

  return "25-plus";
};

const abroadRegions = new Set<RegionId>(["tibet", "pakistan", "china"]);

export const isAbroadRegion = (regionId: RegionId): boolean =>
  abroadRegions.has(regionId);

export interface NormalizedFilterParams {
  region: RegionId | "";
  activity: ActivityId | "";
  duration: DurationId | "";
  q: string;
  view: "highlights" | "list";
}

export const normalizeFilterParams = (
  raw: Record<string, string | string[] | undefined>
): NormalizedFilterParams => ({
  region: normalizeRegionId(firstValue(raw.region)),
  activity: normalizeActivityId(firstValue(raw.activity)),
  duration: normalizeDurationId(firstValue(raw.duration)),
  q: firstValue(raw.q).trim().slice(0, 70),
  view: firstValue(raw.view) === "list" ? "list" : "highlights",
});

export const encodeFilterParams = (
  params: Partial<NormalizedFilterParams>
): URLSearchParams => {
  const search = new URLSearchParams();
  const trimmedQ = params.q?.trim() ?? "";

  if (trimmedQ !== "") {
    search.set("q", trimmedQ.slice(0, 70));
  }

  if (params.region !== undefined && params.region !== "") {
    search.set("region", params.region);
  }

  if (params.activity !== undefined && params.activity !== "") {
    search.set("activity", params.activity);
  }

  if (params.duration !== undefined && params.duration !== "") {
    search.set("duration", params.duration);
  }

  if (params.view === "list") {
    search.set("view", "list");
  }

  return search;
};
