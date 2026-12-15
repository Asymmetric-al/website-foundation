import { ArrowRight } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import type { ReactNode } from "react";

import { CatalogueViews } from "@/components/catalogue-views";
import { CustomTripLink } from "@/components/custom-trip-link";
import { GradeGuide } from "@/components/grade-guide";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import {
  TripHighlightsDirectory,
  TripListDirectory,
} from "@/components/trip-directory";
import { CatalogueTripFinder } from "@/components/trip-finder";
import { Empty, EmptyHeader } from "@/components/ui/empty";
import { getLocalizedCollateral, getLocalizedTrips } from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { pickMessages } from "@/i18n/pick-messages";
import {
  englishActivityLabels,
  englishRegionLabels,
  normalizeFilterParams,
} from "@/lib/canonical-ids";
import { routeMetadata } from "@/lib/page-metadata";
import { locationName } from "@/lib/region-constants";
import { tripExtraAliases } from "@/lib/search-index";
import { matchSearchText } from "@/lib/search-matcher";
import { tripFacets } from "@/lib/trips";

const tripsClientNamespaces = [
  "Common",
  "Finder",
  "GradeGuide",
  "SavedToast",
] as const;

const renderFieldVoice = (chunks: ReactNode) => (
  <em className="field-voice">{chunks}</em>
);

interface TripsProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = async (
  { params }: TripsProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ locale: rawLocale }, { metadataBase }] = await Promise.all([
    params,
    parent,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [t, collateral] = await Promise.all([
    getTranslations({ locale: rawLocale, namespace: "Trips" }),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    "/trips",
    t("metaTitle"),
    t("metaDescription"),
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function Trips({ params, searchParams }: TripsProps) {
  const [{ locale: rawLocale }, query] = await Promise.all([
    params,
    searchParams,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [localizedTrips, messages, t, tCommon] = await Promise.all([
    getLocalizedTrips(rawLocale),
    getMessages({ locale: rawLocale }),
    getTranslations({ locale: rawLocale, namespace: "Trips" }),
    getTranslations({ locale: rawLocale, namespace: "Common" }),
  ]);

  const {
    view,
    q: term,
    region,
    activity,
    duration,
  } = normalizeFilterParams(query);

  const request = new URLSearchParams({ purpose: "custom" });

  for (const [key, value] of Object.entries({
    region,
    activity,
    duration,
  })) {
    if (value) {
      request.set(key, value);
    }
  }

  const results =
    !term && !region && !activity && !duration
      ? localizedTrips
      : localizedTrips.filter((trip) => {
          if (region && trip.regionId !== region) {
            return false;
          }

          if (activity && trip.activityId !== activity) {
            return false;
          }

          if (duration && trip.durationId !== duration) {
            return false;
          }

          if (!term) {
            return true;
          }

          const haystacks = [
            trip.name,
            trip.englishName,
            trip.region,
            englishRegionLabels[trip.regionId],
            tCommon(`regionLocations.${trip.regionId}`),
            locationName(trip.regionId),
            trip.activity,
            englishActivityLabels[trip.activityId],
            trip.landmark,
            trip.mapQuery,
            trip.elevation.feature,
            trip.angle ?? "",
            trip.slug === "abc-via-nar-phu-valley"
              ? ""
              : trip.source.replaceAll("-", " "),
            trip.source.includes("ebc") ? "Everest Base Camp" : "",
            ...(tripExtraAliases.get(trip.slug) ?? []),
          ];

          return matchSearchText(term, haystacks);
        });

  const directory =
    view === "list" ? (
      <TripListDirectory items={results} />
    ) : (
      <TripHighlightsDirectory items={results} />
    );

  return (
    <PageTurn>
      <section className="catalog site-width">
        <PageSchema
          description={t("schemaDescription")}
          locale={rawLocale}
          name={t("metaTitle")}
          path="/trips"
        />
        <NextIntlClientProvider
          locale={rawLocale}
          messages={pickMessages(messages, tripsClientNamespaces)}
        >
          <div className="catalog-intro">
            <h1>{t.rich("heading", { em: renderFieldVoice })}</h1>
            <p>{t("intro")}</p>
            <div className="catalog-tools">
              <GradeGuide />
            </div>
          </div>
          <CatalogueTripFinder
            facets={tripFacets}
            key={`${rawLocale}/${term}/${region}/${activity}/${duration}`}
            search={term}
            values={{ region, activity, duration }}
            view={view}
          />
          <div className="section-heading">
            <h2>{tCommon("tripCount", { count: results.length })}</h2>
            {results.length > 0 && (
              <CatalogueViews
                filters={{ q: term, region, activity, duration }}
                view={view}
              />
            )}
            {(term || region || activity || duration) && (
              <Link className="text-link" href="/trips">
                {t("clearFilters")}
              </Link>
            )}
          </div>
          <ViewTransition
            default="none"
            enter="fade-in"
            exit="fade-out"
            key={JSON.stringify([view, term, region, activity, duration])}
          >
            <div>
              {results.length ? (
                directory
              ) : (
                <Empty className="empty-state">
                  <EmptyHeader>
                    <h3>{t("emptyTitle")}</h3>
                    <p>{t("emptyBody")}</p>
                    <CustomTripLink
                      href={`/plan?${request.toString()}`}
                      scope={region || activity}
                      search={term}
                    >
                      {t("planCustomTrip")}{" "}
                      <ArrowRight aria-hidden="true" data-mirror="" size={18} />
                    </CustomTripLink>
                  </EmptyHeader>
                </Empty>
              )}
            </div>
          </ViewTransition>
        </NextIntlClientProvider>
      </section>
    </PageTurn>
  );
}
