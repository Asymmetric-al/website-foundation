import { ArrowRight, ArrowUpRight, Check, FileDown } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { JourneyPrints } from "@/components/journey-prints";
import { PageSchema } from "@/components/page-schema";
import {
  PageTurn,
  RegionCaption,
  SharedLandscape,
} from "@/components/page-turn";
import { RegionIndex } from "@/components/region-index";
import { HomeTripFinder } from "@/components/trip-finder";
import { TripHero } from "@/components/trip-hero";
import {
  getLocalizedCollateral,
  getLocalizedRegions,
  getLocalizedTrips,
} from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { pickMessages } from "@/i18n/pick-messages";
import { planningBriefPath } from "@/lib/i18n/alternates";
import { imagePathBlurProps, photoBlurProps } from "@/lib/image-placeholders";
import { routeMetadata } from "@/lib/page-metadata";
import { regionAnchor, regionPath } from "@/lib/region-constants";
import { photoPath } from "@/lib/trip-paths";
import { tripFacets } from "@/lib/trips";

const heroFeatureSlugs = [
  "everest-base-camp",
  "annapurna-base-camp",
  "mera-peak",
  "upper-mustang",
] as const;

const homeClientNamespaces = [
  "Common",
  "Hero",
  "Finder",
  "SavedToast",
] as const;

const renderEmphasis = (chunks: ReactNode) => <em>{chunks}</em>;

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = async (
  { params }: HomeProps,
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
    getTranslations({ locale: rawLocale, namespace: "Home" }),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    "/",
    t("metaTitle"),
    t("metaDescription"),
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function HomePage({ params }: HomeProps) {
  const { locale: rawLocale } = await params;

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [localizedTrips, localizedRegions, messages, t] = await Promise.all([
    getLocalizedTrips(rawLocale),
    getLocalizedRegions(rawLocale),
    getMessages({ locale: rawLocale }),
    getTranslations({ locale: rawLocale, namespace: "Home" }),
  ]);

  const tripBySlug = new Map(localizedTrips.map((trip) => [trip.slug, trip]));

  const features = heroFeatureSlugs.flatMap((slug) => {
    const trip = tripBySlug.get(slug);

    if (trip === undefined) {
      return [];
    }

    return [
      {
        activity: trip.activity,
        activityId: trip.activityId,
        days: trip.days,
        elevation: trip.elevation,
        elevationKindId: trip.elevationKindId,
        grade: trip.grade,
        gradeId: trip.gradeId,
        heroImage: trip.heroImage,
        image: trip.image,
        name: trip.name,
        region: trip.region,
        regionId: trip.regionId,
        slug: trip.slug,
        summary: trip.summary,
      },
    ];
  });

  const pillars = [
    { title: t("pillar1Title"), body: t("pillar1Body") },
    { title: t("pillar2Title"), body: t("pillar2Body") },
    { title: t("pillar3Title"), body: t("pillar3Body") },
  ];

  const planningSteps = [
    { number: "01", title: t("step1Title"), body: t("step1Body") },
    { number: "02", title: t("step2Title"), body: t("step2Body") },
    { number: "03", title: t("step3Title"), body: t("step3Body") },
  ];

  const commitments = [
    t("commitment1"),
    t("commitment2"),
    t("commitment3"),
    t("commitment4"),
  ];

  const briefPdf = planningBriefPath(rawLocale);

  return (
    <PageTurn>
      <div className="home">
        <PageSchema
          description={t("schemaDescription")}
          locale={rawLocale}
          name="Frontier Treks"
          path="/"
          type="TravelAgency"
        />
        <NextIntlClientProvider
          locale={rawLocale}
          messages={pickMessages(messages, homeClientNamespaces)}
        >
          <TripHero slides={features} tripCount={localizedTrips.length} />
          <div className="site-width finder-home">
            <HomeTripFinder facets={tripFacets} />
          </div>
        </NextIntlClientProvider>
        <section className="site-width value-band">
          <div className="value-intro">
            <div>
              <p className="eyebrow">{t("valueEyebrow")}</p>
              <h2>{t.rich("valueHeading", { em: renderEmphasis })}</h2>
            </div>
            <p>{t("valueIntro")}</p>
          </div>
          <div className="value-pillars">
            {pillars.map((pillar) => (
              <div className="value-pillar" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="site-width featured">
          <div className="section-heading">
            <h2>{t.rich("featuredHeading", { em: renderEmphasis })}</h2>
            <Link
              className="text-link"
              href="/trips"
              transitionTypes={["nav-forward"]}
            >
              {t("viewAllTrips", { count: localizedTrips.length })}{" "}
              <ArrowRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
          </div>
          <JourneyPrints locale={rawLocale} />
        </section>
        <RegionIndex>
          <div className="site-width">
            <div className="regions-title">
              <div>
                <h2>{t.rich("regionsHeading", { em: renderEmphasis })}</h2>
              </div>
              <p>{t("regionsIntro")}</p>
            </div>
            <div className="region-shelf">
              {localizedRegions.slice(0, 5).map((note) => (
                <SharedLandscape key={note.id} name={`region-${note.id}`}>
                  <Link
                    href={regionPath(note.id)}
                    id={regionAnchor(note.id)}
                    transitionTypes={["nav-forward", `region-${note.id}`]}
                  >
                    <Image
                      alt=""
                      fill
                      sizes="(max-width: 680px) 84vw, (max-width: 960px) 46vw, min(37vw, 560px)"
                      src={photoPath(note.image)}
                      {...photoBlurProps(note.image)}
                    />
                    <span aria-hidden="true" className="panel-spine">
                      {note.name}
                    </span>
                    <RegionCaption region={note.id}>
                      <span>
                        <span className="panel-label">
                          {note.name}
                          <ArrowUpRight
                            aria-hidden="true"
                            data-mirror=""
                            size={20}
                          />
                        </span>
                        <span className="panel-caption">{note.headline}</span>
                      </span>
                    </RegionCaption>
                  </Link>
                </SharedLandscape>
              ))}
            </div>
            <div className="more-places">
              {localizedRegions.slice(5).map((note) => (
                <Link
                  href={regionPath(note.id)}
                  id={regionAnchor(note.id)}
                  key={note.id}
                  transitionTypes={["nav-forward"]}
                >
                  {note.name}
                  <ArrowUpRight aria-hidden="true" data-mirror="" size={16} />
                </Link>
              ))}
              <Link href="/discover/beyond-nepal" transitionTypes={["reading"]}>
                {t("beyondNepal")}{" "}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={16} />
              </Link>
            </div>
          </div>
        </RegionIndex>
        <section className="process-band">
          <div className="site-width">
            <div className="process-head">
              <div>
                <p className="eyebrow">{t("processEyebrow")}</p>
                <h2>{t.rich("processHeading", { em: renderEmphasis })}</h2>
              </div>
              <p>{t("processIntro")}</p>
            </div>
            <ol className="process-steps">
              {planningSteps.map((step) => (
                <li key={step.number}>
                  <span aria-hidden="true" className="step-num">
                    {step.number}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="process-overview">
              <div>
                <ul className="commitments">
                  {commitments.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" size={17} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="detail-actions process-actions">
                  <Link
                    className="cta cta-accent"
                    href="/plan"
                    transitionTypes={["nav-forward"]}
                  >
                    {t("planATrip")}{" "}
                    <ArrowUpRight aria-hidden="true" data-mirror="" size={19} />
                  </Link>
                  <Link
                    className="cta cta-outline"
                    href="/policies"
                    transitionTypes={["reading"]}
                  >
                    {t("pricingPolicies")}{" "}
                    <ArrowRight aria-hidden="true" data-mirror="" size={18} />
                  </Link>
                  <a className="text-link" download href={briefPdf}>
                    <FileDown aria-hidden="true" size={19} />{" "}
                    {t("downloadPlanningSheetLong")}
                  </a>
                </div>
              </div>
              <div className="process-photo">
                <Image
                  alt={t("briefingPhotoAlt")}
                  fill
                  sizes="(max-width: 860px) 92vw, 38vw"
                  src="/images/trek-briefing.webp"
                  {...imagePathBlurProps("/images/trek-briefing.webp")}
                />
              </div>
            </div>
          </div>
        </section>
        <section className="base-story site-width">
          <div className="story-image">
            <Image
              alt={t("boudhaPhotoAlt")}
              fill
              sizes="(max-width: 720px) 92vw, 50vw"
              src="/images/boudha.webp"
              {...imagePathBlurProps("/images/boudha.webp")}
            />
          </div>
          <div>
            <p className="eyebrow">{t("baseStoryEyebrow")}</p>
            <h2>{t.rich("baseStoryHeading", { em: renderEmphasis })}</h2>
            <p>{t("baseStoryP1")}</p>
            <p>{t("baseStoryP2")}</p>
            <div className="detail-actions">
              <Link
                className="cta"
                href="/plan"
                transitionTypes={["nav-forward"]}
              >
                {t("planATrip")}{" "}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
              <Link
                className="text-link"
                href="/pages/about"
                transitionTypes={["reading"]}
              >
                {t("aboutFrontierTreks")}{" "}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
            </div>
            <div className="article-links">
              <Link href="/discover/team" transitionTypes={["reading"]}>
                {t("ourTeam")}
              </Link>
              <Link href="/credentials" transitionTypes={["reading"]}>
                {t("credentials")}
              </Link>
              <Link href="/discover/community" transitionTypes={["reading"]}>
                {t("faithCommunity")}
              </Link>
              <Link href="/discover/partnerships" transitionTypes={["reading"]}>
                {t("partnerWithUs")}
              </Link>
            </div>
          </div>
        </section>
        <section className="guide-promo">
          <div className="site-width">
            <div className="guide-promo-copy">
              <p className="eyebrow">{t("guidePromoEyebrow")}</p>
              <h2>{t.rich("guidePromoHeading", { em: renderEmphasis })}</h2>
              <p>{t("guidePromoBody")}</p>
            </div>
            <div className="detail-actions">
              <Link
                className="cta"
                href="/pages/travel-guide"
                transitionTypes={["reading"]}
              >
                {t("readTravelGuide")}{" "}
                <ArrowRight aria-hidden="true" data-mirror="" size={20} />
              </Link>
              <a className="cta cta-outline" download href={briefPdf}>
                <FileDown aria-hidden="true" size={19} />{" "}
                {t("planningSheetPdf")}
              </a>
            </div>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
