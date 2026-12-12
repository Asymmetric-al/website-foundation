export interface TripElevation {
  kind: "Base camp" | "Pass" | "Summit" | "Viewpoint";
  feature: string;
  metres: number;
  approximate?: true;
}

export interface Trip {
  slug: string;
  name: string;
  source: string;
  region: string;
  activity: string;
  days: number;
  elevation: TripElevation | null;
  grade: string;
  landmark: string;
  question: string;
  image: string;
  heroImage?: string;
  summary: string;
  stages: [string, string][];
  preparation: string;
  includes: string[];
  excludes: string[];
  caveat?: string;
}
