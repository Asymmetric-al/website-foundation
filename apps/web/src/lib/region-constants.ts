import { englishRegionLabels, normalizeRegionId } from "./canonical-ids.ts";
import type { RegionId } from "./canonical-ids.ts";

const toRegionId = (region: string): RegionId | null =>
  normalizeRegionId(region) || null;

export const regionAnchor = (region: string) =>
  `region-${toRegionId(region) ?? region.toLowerCase()}`;

export const regionPath = (region: string) =>
  `/regions/${toRegionId(region) ?? region.toLowerCase()}`;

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
