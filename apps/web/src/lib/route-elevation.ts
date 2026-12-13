import type { TripElevation } from "./trip-model.ts";

const wholeMetres = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });

export const routeElevation = ({ elevation }: { elevation: TripElevation }) => {
  const metres = wholeMetres.format(elevation.metres);
  const height = elevation.approximate ? `about ${metres} m` : `${metres} m`;

  return {
    label: elevation.kind,
    value: `${elevation.feature} · ${height}`,
  };
};
