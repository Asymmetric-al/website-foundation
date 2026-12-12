import type { Trip } from "./trip-model.ts";

const wholeMetres = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });

export const routeElevation = ({ activity, elevation }: Trip) => {
  if (!elevation) {
    if (activity === "Helicopter tour") {
      return { label: "Flight altitude", value: "Ask for flight profile" };
    }

    return { label: "Elevation", value: "Ask for route height" };
  }

  const metres = wholeMetres.format(elevation.metres);
  const height = elevation.approximate ? `about ${metres} m` : `${metres} m`;

  return {
    label: elevation.kind,
    value: `${elevation.feature} · ${height}`,
  };
};
