import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

import { SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import { SaveTripButton } from "@/components/saved-trips";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getLocalizedTrips } from "@/i18n/catalog";
import { isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { photoBlurProps } from "@/lib/image-placeholders";
import { photoPath, tripPath } from "@/lib/trip-paths";

const printConfigs = [
  {
    slug: "manaslu-circuit",
    subjectKey: "printManasluSubject",
    titleKey: "printManasluTitle",
  },
  {
    slug: "gokyo-lakes",
    subjectKey: "printGokyoSubject",
    titleKey: "printGokyoTitle",
  },
  {
    slug: "ama-dablam",
    subjectKey: "printAmaSubject",
    titleKey: "printAmaTitle",
  },
] as const;

export const JourneyPrints = async ({
  locale: explicitLocale,
}: {
  locale?: SiteLocale;
}) => {
  const rawLocale = explicitLocale ?? (await getLocale());
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";

  const [localizedTrips, t, tCommon] = await Promise.all([
    getLocalizedTrips(locale),
    getTranslations({ locale, namespace: "Home" }),
    getTranslations({ locale, namespace: "Common" }),
  ]);

  const tripBySlug = new Map(localizedTrips.map((trip) => [trip.slug, trip]));

  const prints = printConfigs.flatMap(({ slug, subjectKey, titleKey }) => {
    const trip = tripBySlug.get(slug);

    return trip ? [{ trip, subject: t(subjectKey), title: t(titleKey) }] : [];
  });

  return (
    <Tabs className="prints" defaultValue="manaslu-circuit">
      <TabsList aria-label={t("printsAria")} className="print-tabs">
        {prints.map(({ trip, subject }) => (
          <TabsTrigger key={trip.slug} value={trip.slug}>
            {subject}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="print-panels">
        {prints.map(({ trip, title }) => (
          <TabsContent
            className="print-panel"
            keepMounted
            key={trip.slug}
            value={trip.slug}
          >
            <figure>
              <div>
                <SharedLandscape name={`trip-${trip.slug}`}>
                  <Image
                    alt=""
                    fill
                    sizes="(max-width: 800px) 90vw, 46vw"
                    src={photoPath(trip.image)}
                    {...photoBlurProps(trip.image)}
                  />
                </SharedLandscape>
              </div>
              <figcaption>
                {tCommon(`regionLocations.${trip.regionId}`)}
              </figcaption>
            </figure>
            <div className="print-brief">
              <p className="field-voice">{title}</p>
              <h3>{trip.name}</h3>
              <p>{trip.summary}</p>
              <RouteFacts trip={trip} />
              <div className="detail-actions">
                <Link
                  className="cta"
                  href={tripPath(trip)}
                  transitionTypes={["nav-forward", `trip-${trip.slug}`]}
                >
                  {trip.activityId === "expedition"
                    ? t("exploreExpedition")
                    : t("exploreTrek")}{" "}
                  <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
                </Link>
                <SaveTripButton name={trip.name} slug={trip.slug} />
              </div>
            </div>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
};
