import {
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Compass,
  Mountain,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { BdiLtr } from "@/components/bdi-ltr";
import { isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { routeElevationParts } from "@/lib/route-elevation";
import type { Trip } from "@/lib/trip-model";

export const TripFacts = ({
  trip,
}: {
  trip: Pick<
    Trip,
    "activityId" | "days" | "elevation" | "elevationKindId" | "grade"
  >;
}) => {
  const rawLocale = useLocale();
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";
  const t = useTranslations("Common");

  const elevation = routeElevationParts(trip, {
    locale,
    kindLabel: t(`elevationKinds.${trip.elevationKindId}`),
    exactTemplate: (metres) => t("elevationExact", { metres }),
    aboutTemplate: (metres) => t("elevationAbout", { metres }),
  });

  const GradeIcon =
    trip.activityId === "helicopter-tour"
      ? Compass
      : ChartNoAxesColumnIncreasing;

  return (
    <ul className="trip-facts">
      <li>
        <CalendarDays aria-hidden="true" />
        {t("dayCount", { count: trip.days })}
      </li>
      <li>
        <Mountain aria-hidden="true" />
        <span className="sr-only">{elevation.label} </span>
        {elevation.feature} · <BdiLtr>{elevation.height}</BdiLtr>
      </li>
      <li>
        <GradeIcon aria-hidden="true" />
        {trip.grade}
      </li>
    </ul>
  );
};
