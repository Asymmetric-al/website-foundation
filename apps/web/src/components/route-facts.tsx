import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { BdiLtr } from "@/components/bdi-ltr";
import { isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { routeElevationParts } from "@/lib/route-elevation";
import type { Trip } from "@/lib/trip-model";

type FactTrip = Pick<
  Trip,
  "activityId" | "days" | "elevation" | "elevationKindId" | "grade"
>;

export const RouteFacts = ({
  trip,
  children,
}: {
  trip: FactTrip;
  children?: ReactNode;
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

  return (
    <dl className="route-facts">
      <div>
        <dt>{t("lengthLabel")}</dt>
        <dd>{t("dayCount", { count: trip.days })}</dd>
      </div>
      <div>
        <dt>{elevation.label}</dt>
        <dd>
          {elevation.feature} · <BdiLtr>{elevation.height}</BdiLtr>
        </dd>
      </div>
      <div>
        <dt>
          {trip.activityId === "helicopter-tour"
            ? t("travelModeLabel")
            : t("gradeLabel")}
        </dt>
        <dd>
          {trip.activityId === "helicopter-tour"
            ? t("helicopterLabel")
            : trip.grade}
        </dd>
      </div>
      {children}
    </dl>
  );
};
