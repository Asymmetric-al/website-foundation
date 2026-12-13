import {
  englishActivityLabels,
  englishDurationLabels,
  englishRegionLabels,
  isAbroadRegion,
  normalizeRegionId,
} from "./canonical-ids.ts";
import type { RegionId } from "./canonical-ids.ts";

export const regions = Object.values(englishRegionLabels);

export const activities = Object.values(englishActivityLabels);

export const durations = Object.values(englishDurationLabels);

const toRegionId = (region: string): RegionId | null =>
  normalizeRegionId(region) || null;

export const regionAnchor = (region: string) =>
  `region-${toRegionId(region) ?? region.toLowerCase()}`;

export const regionPath = (region: string) =>
  `/regions/${toRegionId(region) ?? region.toLowerCase()}`;

export const isAbroad = (region: string) => {
  const id = toRegionId(region);

  return id !== null && isAbroadRegion(id);
};

export const locationName = (region: string) => {
  const id = toRegionId(region);

  if (id === "tibet") {
    return "Tibet (China)";
  }

  if (id === "china") {
    return "Xinjiang, China";
  }

  if (id === "pakistan") {
    return "Pakistan";
  }

  const label = id === null ? region : englishRegionLabels[id];

  return `${label}, Nepal`;
};
