import { ArrowLeft, ArrowUpRight, FileDown, MapPin } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import { PageTurn, SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import { SaveTripButton } from "@/components/saved-trips";
import { RelatedTrips } from "@/components/trip-card";
import { getLocalizedCollateral, getLocalizedTrips } from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { planningBriefPath } from "@/lib/i18n/alternates";
import { photoBlurProps } from "@/lib/image-placeholders";
import { routeMetadata } from "@/lib/page-metadata";
import { locationName, regionPath } from "@/lib/region-constants";
import type { Trip } from "@/lib/trip-model";
import { photoPath, planPath, tripPath } from "@/lib/trip-paths";
import { trips } from "@/lib/trips";

interface TripProps {
  params: Promise<{ locale: string; slug: string }>;
}

const readLocalizedTrip = async (
  locale: SiteLocale,
  slug: string
): Promise<{ trip: Trip; allTrips: Trip[] }> => {
  const allTrips = await getLocalizedTrips(locale);
  const trip = allTrips.find((entry) => entry.slug === slug);

  if (trip === undefined) {
    notFound();
  }

  return { trip, allTrips };
};

export const generateStaticParams = () => trips.map(({ slug }) => ({ slug }));

export const generateMetadata = async (
  { params }: TripProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ locale: rawLocale, slug }, { metadataBase }] = await Promise.all([
    params,
    parent,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [{ trip }, collateral] = await Promise.all([
    readLocalizedTrip(rawLocale, slug),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    tripPath(trip),
    trip.name,
    trip.summary,
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function TripPage({ params }: TripProps) {
  const { locale: rawLocale, slug } = await params;

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [{ trip, allTrips }, t, tCommon] = await Promise.all([
    readLocalizedTrip(rawLocale, slug),
    getTranslations({ locale: rawLocale, namespace: "TripDetail" }),
    getTranslations({ locale: rawLocale, namespace: "Common" }),
  ]);

  const pricingGuidance = (() => {
    if (trip.activityId === "helicopter-tour") {
      return t("guidanceHelicopter");
    }

    if (trip.activityId === "peak-climbing") {
      return t("guidancePeakClimbing");
    }

    if (trip.activityId === "expedition") {
      return t("guidanceExpedition");
    }

    return t("guidanceDefault");
  })();

  const emptyListFallback =
    trip.activityId === "helicopter-tour"
      ? t("emptyListHelicopter")
      : t("emptyListDefault");

  const variantOrder = new Map(
    (trip.variants ?? []).map((variantSlug, index) => [variantSlug, index])
  );

  const related = allTrips
    .filter((candidate) => candidate.slug !== trip.slug)
    .toSorted((a, b) => {
      const aVariant = variantOrder.get(a.slug) ?? 999;
      const bVariant = variantOrder.get(b.slug) ?? 999;

      if (aVariant !== bVariant) {
        return aVariant - bVariant;
      }

      const aScore =
        (a.activityId === trip.activityId ? 4 : 0) +
        (a.regionId === trip.regionId ? 2 : 0);

      const bScore =
        (b.activityId === trip.activityId ? 4 : 0) +
        (b.regionId === trip.regionId ? 2 : 0);

      if (aScore !== bScore) {
        return bScore - aScore;
      }

      return Math.abs(a.days - trip.days) - Math.abs(b.days - trip.days);
    });

  const localizedLocation = tCommon(`regionLocations.${trip.regionId}`);

  return (
    <PageTurn key={trip.slug}>
      <article className="site-width detail">
        <PageSchema
          description={trip.summary}
          locale={rawLocale}
          name={trip.name}
          path={tripPath(trip)}
          trip={{
            name: trip.name,
            description: trip.summary,
            activity: trip.activity,
            stages: trip.stages,
          }}
        />
        <Link
          className="text-link"
          href="/trips"
          prefetch={true}
          transitionTypes={["nav-back"]}
        >
          <ArrowLeft aria-hidden="true" data-back="" data-mirror="" size={17} />{" "}
          {t("allTrips")}
        </Link>
        <div className="detail-intro">
          <div>
            <Link
              className="place"
              href={regionPath(trip.regionId)}
              transitionTypes={["nav-back"]}
            >
              <MapPin aria-hidden="true" size={16} />
              {localizedLocation}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={15} />
            </Link>
            <h1>{trip.name}</h1>
            <RouteFacts trip={trip} />
            <p>{trip.summary}</p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                href={planPath(trip)}
                transitionTypes={["nav-forward"]}
              >
                {t("planThisTrip")}{" "}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={19} />
              </Link>
              <SaveTripButton name={trip.name} slug={trip.slug} />
            </div>
            <p className="action-note">{t("actionNote")}</p>
          </div>
          <SharedLandscape name={`trip-${trip.slug}`}>
            <div className="detail-photo">
              <Image
                alt=""
                className={`scene-${trip.image}`}
                fetchPriority="high"
                fill
                preload
                sizes="(max-width: 960px) 92vw, 50vw"
                src={photoPath(trip.image)}
                {...photoBlurProps(trip.image)}
              />
              <LandscapeViewer
                sizes="(max-width: 960px) 92vw, 50vw"
                src={photoPath(trip.image)}
                title={trip.name}
              />
            </div>
          </SharedLandscape>
        </div>
        <nav aria-label={t("trailIndexAria")} className="trail-index">
          <a href="#route">{t("navRoute")}</a>
          <a href="#preparation">{t("navPreparation")}</a>
          <a href="#costs">{t("navCosts")}</a>
          <a href="#related">{t("navRelated")}</a>
        </nav>
        <div className="itinerary">
          <section>
            <h2 id="route">{t("alongRouteHeading")}</h2>
            <p className="section-note">
              {trip.activityId === "helicopter-tour"
                ? t("flightStagesNote", { count: trip.days })
                : t("routeStagesNote", { count: trip.days })}
            </p>
            <ol>
              {trip.stages.map(([place, description]) => (
                <li key={place}>
                  <h3>{place}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
            <div className="trip-terms">
              <h2 id="preparation">{t("beforeYouGoHeading")}</h2>
              <p>{trip.preparation}</p>
              {trip.caveat !== undefined && (
                <p className="trip-caveat">{trip.caveat}</p>
              )}
              <h2 id="costs">{t("costsHeading")}</h2>
              <p>{t("costsIntro")}</p>
              <div className="cost-pair">
                {[
                  { label: t("listedInclusions"), items: trip.includes },
                  { label: t("usuallyExtra"), items: trip.excludes },
                ].map(({ label, items }) => (
                  <div key={label}>
                    <h3>{label}</h3>
                    {items.length ? (
                      <ul>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{emptyListFallback}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
          <aside>
            <div className="eyebrow">{trip.activity}</div>
            <h2>{t("sidebarHeading")}</h2>
            <dl className="plan-facts">
              <div>
                <dt>{t("regionLabel")}</dt>
                <dd>{localizedLocation}</dd>
              </div>
              {trip.seasons !== undefined && (
                <div>
                  <dt>{t("seasonsLabel")}</dt>
                  <dd>{trip.seasons}</dd>
                </div>
              )}
              <div>
                <dt>{t("pricingLabel")}</dt>
                <dd>{t("pricingValue")}</dd>
              </div>
            </dl>
            <p>{pricingGuidance}</p>
            <Link
              className="route-question"
              href={planPath(trip)}
              transitionTypes={["nav-forward"]}
            >
              <span>
                {t("askTheTeam")}{" "}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={17} />
              </span>
              {trip.question}
            </Link>
            <a
              className="text-link"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${trip.mapQuery}, ${locationName(trip.regionId)}`)}`}
            >
              {t("findOnMaps", { landmark: trip.landmark })}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </a>
            <Link
              className="text-link"
              href={regionPath(trip.regionId)}
              transitionTypes={["nav-back"]}
            >
              {t("regionFieldGuide", { region: trip.region })}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
            <Link
              className="text-link"
              href="/policies"
              transitionTypes={["reading"]}
            >
              {t("policiesLink")}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
            <Link
              className="text-link"
              href="/credentials"
              transitionTypes={["reading"]}
            >
              {t("credentialsLink")}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
            <Link
              className="text-link"
              href="/pages/travel-guide"
              transitionTypes={["reading"]}
            >
              {t("travelGuideLink")}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
            <a
              className="text-link"
              download
              href={planningBriefPath(rawLocale)}
            >
              <FileDown aria-hidden="true" size={18} /> {t("planningSheetPdf")}
            </a>
          </aside>
        </div>
        <section>
          <h2 id="related">{t("relatedHeading")}</h2>
          <RelatedTrips items={related.slice(0, 3)} />
        </section>
      </article>
    </PageTurn>
  );
}
