import { formatElevationValue, formatWholeNumber } from "../i18n/format.ts";
import type { SiteLocale } from "../i18n/locales.ts";
import type { TripElevation } from "./trip-model.ts";

export interface RouteElevationOptions {
  locale?: SiteLocale;
  kindLabel?: string;
  exactTemplate?: (formattedMetres: string) => string;
  aboutTemplate?: (formattedMetres: string) => string;
}

export interface FormattedRouteElevation {
  label: string;
  value: string;
  feature: string;
  height: string;
}

const defaultExactTemplate = (formattedMetres: string): string =>
  `${formattedMetres} m`;

const defaultAboutTemplate = (formattedMetres: string): string =>
  `about ${formattedMetres} m`;

export interface RouteElevationSummary {
  label: string;
  value: string;
}

export const routeElevation = (
  { elevation }: { elevation: TripElevation },
  options?: RouteElevationOptions
): RouteElevationSummary => {
  const locale = options?.locale ?? "en";
  const exactTemplate = options?.exactTemplate ?? defaultExactTemplate;
  const aboutTemplate = options?.aboutTemplate ?? defaultAboutTemplate;

  return {
    label: options?.kindLabel ?? elevation.kind,
    value: formatElevationValue({
      feature: elevation.feature,
      metres: elevation.metres,
      approximate: elevation.approximate === true,
      locale,
      exactTemplate,
      aboutTemplate,
    }),
  };
};

export const routeElevationParts = (
  { elevation }: { elevation: TripElevation },
  options?: RouteElevationOptions
): FormattedRouteElevation => {
  const locale = options?.locale ?? "en";
  const exactTemplate = options?.exactTemplate ?? defaultExactTemplate;
  const aboutTemplate = options?.aboutTemplate ?? defaultAboutTemplate;
  const formattedMetres = formatWholeNumber(elevation.metres, locale);

  const height =
    elevation.approximate === true
      ? aboutTemplate(formattedMetres)
      : exactTemplate(formattedMetres);

  return {
    label: options?.kindLabel ?? elevation.kind,
    feature: elevation.feature,
    height,
    value: `${elevation.feature} · ${height}`,
  };
};
