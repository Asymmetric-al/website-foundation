import type {
  ActivityId,
  DurationId,
  ElevationKindId,
  GradeId,
  RegionId,
  SeasonWindowId,
} from "./canonical-ids.ts";

export interface TripElevation {
  kind:
    | "Base camp"
    | "Pass"
    | "Scenic overflight"
    | "Summit"
    | "Temple stop"
    | "Viewpoint";
  feature: string;
  metres: number;
  approximate?: true;
}

export interface RawTrip {
  slug: string;
  name: string;
  source: string;
  region: string;
  activity: string;
  days: number;
  elevation: TripElevation;
  grade: string;
  landmark: string;
  question: string;
  image: string;
  heroImage?: string;
  angle?: string;
  seasons?: string;
  variants?: string[];
  summary: string;
  stages: [string, string][];
  preparation: string;
  includes: string[];
  excludes: string[];
  caveat?: string;
}

export interface Trip extends RawTrip {
  regionId: RegionId;
  activityId: ActivityId;
  gradeId: GradeId;
  elevationKindId: ElevationKindId;
  durationId: DurationId;
  englishName: string;
  mapQuery: string;
  seasonWindowId?: SeasonWindowId;
}
