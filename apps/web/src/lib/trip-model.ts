export interface Trip {
  slug: string;
  name: string;
  source: string;
  region: string;
  activity: string;
  days: number;
  altitude: string;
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
