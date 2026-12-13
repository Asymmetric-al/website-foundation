export const regions = [
  "Everest",
  "Annapurna",
  "Langtang",
  "Manaslu",
  "Mustang",
  "Makalu",
  "Dolpo",
  "Kanchenjunga",
  "Dhaulagiri",
  "Pakistan",
  "Tibet",
  "China",
];

export const activities = [
  "Trekking",
  "Peak climbing",
  "Expedition",
  "Helicopter tour",
];

export const durations = [
  "Up to 12 days",
  "13–17 days",
  "18–24 days",
  "25+ days",
];

export const regionAnchor = (name: string) => `region-${name.toLowerCase()}`;

export const regionPath = (name: string) => `/regions/${name.toLowerCase()}`;

export const isAbroad = (region: string) =>
  ["Tibet", "Pakistan", "China"].includes(region);

export const locationName = (region: string) => {
  if (region === "Tibet") {
    return "Tibet (China)";
  }

  if (region === "China") {
    return "Xinjiang, China";
  }

  return isAbroad(region) ? region : `${region}, Nepal`;
};
