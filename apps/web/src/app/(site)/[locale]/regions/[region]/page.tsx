import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import {
  PageTurn,
  RegionCaption,
  SharedLandscape,
} from "@/components/page-turn";
import { TripHighlightsDirectory } from "@/components/trip-directory";
import {
  getLocalizedCollateral,
  getLocalizedRegions,
  getLocalizedTrips,
} from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { isAbroadRegion } from "@/lib/canonical-ids";
import { photoBlurProps } from "@/lib/image-placeholders";
import { routeMetadata } from "@/lib/page-metadata";
import { regionAnchor, regionPath } from "@/lib/region-constants";
import { regionalNotes } from "@/lib/regions";
import { photoPath } from "@/lib/trip-paths";

interface RegionProps {
  params: Promise<{ locale: string; region: string }>;
}

const getLocalizedRegion = async (locale: SiteLocale, regionParam: string) => {
  const regions = await getLocalizedRegions(locale);
  const index = regions.findIndex(({ id }) => id === regionParam);

  if (index === -1) {
    notFound();
  }

  return {
    note: regions[index],
    next: regions[(index + 1) % regions.length],
  };
};

export const generateStaticParams = () =>
  regionalNotes.map(({ id }) => ({ region: id }));

export const generateMetadata = async (
  { params }: RegionProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ locale: rawLocale, region }, { metadataBase }] = await Promise.all([
    params,
    parent,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [{ note }, t, collateral] = await Promise.all([
    getLocalizedRegion(rawLocale, region),
    getTranslations({ locale: rawLocale, namespace: "Region" }),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    regionPath(note.id),
    t("metaTitle", { region: note.name }),
    note.intro,
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function RegionPage({ params }: RegionProps) {
  const { locale: rawLocale, region } = await params;

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [{ note, next }, localizedTrips, t, tCommon] = await Promise.all([
    getLocalizedRegion(rawLocale, region),
    getLocalizedTrips(rawLocale),
    getTranslations({ locale: rawLocale, namespace: "Region" }),
    getTranslations({ locale: rawLocale, namespace: "Common" }),
  ]);

  const routes = localizedTrips.filter((trip) => trip.regionId === note.id);

  return (
    <PageTurn key={note.id}>
      <article className="site-width detail region-page">
        <PageSchema
          description={note.intro}
          locale={rawLocale}
          name={note.name}
          path={regionPath(note.id)}
        />
        <nav aria-label={t("fieldGuidesNavAria")} className="region-turn">
          <Link
            className="text-link"
            href={`/#${regionAnchor(note.id)}`}
            transitionTypes={["nav-back", `region-${note.id}`]}
          >
            <ArrowLeft
              aria-hidden="true"
              data-back=""
              data-mirror=""
              size={18}
            />
            {t("allRegions")}
          </Link>
          <Link
            className="text-link"
            href={regionPath(next.id)}
            transitionTypes={["nav-forward"]}
          >
            <span>{t("nextGuide")}</span> {next.name}
            <ArrowRight aria-hidden="true" data-mirror="" size={18} />
          </Link>
        </nav>
        <SharedLandscape name={`region-${note.id}`}>
          <div className="region-cover">
            <Image
              alt=""
              fetchPriority="high"
              fill
              preload
              sizes="(max-width: 1150px) 90vw, min(86vw, 1296px)"
              src={photoPath(note.image)}
              {...photoBlurProps(note.image)}
            />
            <RegionCaption region={note.id}>
              <div>
                <h1>{note.name}</h1>
                <p>
                  {isAbroadRegion(note.id)
                    ? t("beyondNepal", { location: note.locationLabel })
                    : t("nepal")}{" "}
                  <span aria-hidden> / </span>{" "}
                  <a href="#regional-trips">
                    {tCommon("tripCount", { count: routes.length })}{" "}
                    <ArrowDown aria-hidden="true" size={16} />
                  </a>
                </p>
              </div>
            </RegionCaption>
            <LandscapeViewer
              sizes="(max-width: 1150px) 90vw, min(86vw, 1296px)"
              src={photoPath(note.image)}
              title={note.name}
            />
          </div>
        </SharedLandscape>
        <div className="region-letter">
          <h2 className="field-voice">{note.headline}</h2>
          <div>
            <p>{note.intro}</p>
            <p>{note.choice}</p>
          </div>
        </div>
        <section className="regional-routes" id="regional-trips">
          <h2>{t("tripsInRegion", { region: note.name })}</h2>
          <TripHighlightsDirectory items={routes} />
        </section>
        <aside className="guide-question">
          <span className="eyebrow">{t("askGuidesEyebrow")}</span>
          <p>{note.question}</p>
          <div className="detail-actions">
            <Link
              className="cta cta-accent"
              href={`/plan?region=${note.id}`}
              transitionTypes={["nav-forward"]}
            >
              {note.planCta}{" "}
              <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
            </Link>
          </div>
          <p className="action-note">
            {t("actionNote", { region: note.name })}
          </p>
        </aside>
      </article>
    </PageTurn>
  );
}
