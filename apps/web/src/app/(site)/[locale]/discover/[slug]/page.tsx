import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import { getLocalizedCollateral, getLocalizedStories } from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { stories } from "@/lib/company";
import { planningBriefPath } from "@/lib/i18n/alternates";
import { routeMetadata } from "@/lib/page-metadata";
import { photoPath } from "@/lib/trip-paths";
import { trips } from "@/lib/trips";

interface StoryProps {
  params: Promise<{ locale: string; slug: string }>;
}

const getLocalizedStory = async (locale: SiteLocale, slug: string) => {
  const localizedStories = await getLocalizedStories(locale);
  const story = localizedStories.find((item) => item.slug === slug);

  if (story === undefined) {
    notFound();
  }

  return { story, allStories: localizedStories };
};

export const generateStaticParams = () => stories.map(({ slug }) => ({ slug }));

export const generateMetadata = async (
  { params }: StoryProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ locale: rawLocale, slug }, { metadataBase }] = await Promise.all([
    params,
    parent,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [{ story }, collateral] = await Promise.all([
    getLocalizedStory(rawLocale, slug),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    `/discover/${story.slug}`,
    story.title,
    story.intro,
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function StoryPage({ params }: StoryProps) {
  const { locale: rawLocale, slug } = await params;

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [{ story, allStories }, t] = await Promise.all([
    getLocalizedStory(rawLocale, slug),
    getTranslations({ locale: rawLocale, namespace: "Discover" }),
  ]);

  const guidePortraits = [
    {
      src: "/images/guide-lead.webp",
      alt: t("portraitLeadAlt"),
      aspect: "portrait" as const,
    },
    {
      src: "/images/guide-mountain.webp",
      alt: t("portraitMountainAlt"),
      aspect: "landscape" as const,
    },
    {
      src: "/images/guide-instructor.webp",
      alt: t("portraitInstructorAlt"),
      aspect: "landscape" as const,
    },
  ];

  return (
    <PageTurn key={story.slug}>
      <article className="site-width feature-story">
        <PageSchema
          description={story.intro}
          locale={rawLocale}
          name={story.title}
          path={`/discover/${story.slug}`}
        />
        <header className="story-lead">
          <div>
            <h1>{story.title}</h1>
            <p>{story.intro}</p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                href={story.href}
                transitionTypes={["nav-forward"]}
              >
                {story.action}
                <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
              {story.slug === "community" && (
                <Link
                  className="text-link"
                  href="/trips"
                  transitionTypes={["reading"]}
                >
                  {t("browseAllTrips", { count: trips.length })}{" "}
                  <ArrowRight aria-hidden="true" data-mirror="" size={18} />
                </Link>
              )}
            </div>
          </div>
          <div className="story-image">
            <Image
              alt={story.imageAlt ?? ""}
              fetchPriority="high"
              fill
              preload
              sizes="(max-width:800px) 96vw, 47vw"
              src={photoPath(story.image)}
            />
            <LandscapeViewer src={photoPath(story.image)} title={story.title} />
          </div>
        </header>
        {story.slug === "team" && (
          <section
            aria-label={t("teamPortraitsAria")}
            className="team-portraits"
          >
            {guidePortraits.map((portrait) => (
              <div
                className={
                  portrait.aspect === "portrait"
                    ? "team-portrait-frame team-portrait-tall"
                    : "team-portrait-frame"
                }
                key={portrait.src}
              >
                <Image
                  alt={portrait.alt}
                  fill
                  sizes={
                    portrait.aspect === "portrait"
                      ? "(max-width:760px) 92vw, 24vw"
                      : "(max-width:760px) 92vw, 36vw"
                  }
                  src={portrait.src}
                />
              </div>
            ))}
          </section>
        )}
        <div className="story-columns">
          <div>
            {story.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
            <div className="article-links">
              <Link
                className="text-link"
                href={story.href}
                transitionTypes={["nav-forward"]}
              >
                {story.action}
                <ArrowRight aria-hidden="true" data-mirror="" size={18} />
              </Link>
              {(story.slug === "team" || story.slug === "partnerships") && (
                <Link
                  className="text-link"
                  href="/credentials"
                  transitionTypes={["reading"]}
                >
                  {t("credentialsLink")}{" "}
                  <ArrowRight aria-hidden="true" data-mirror="" size={18} />
                </Link>
              )}
              {(story.slug === "partnerships" ||
                story.slug === "planning-notes") && (
                <a
                  className="text-link"
                  download
                  href={planningBriefPath(rawLocale)}
                >
                  <FileDown aria-hidden="true" size={18} />{" "}
                  {t("planningSheetPdf")}
                </a>
              )}
            </div>
          </div>
          <nav aria-label={t("furtherReadingAria")}>
            <h2>{t("moreFromFrontier")}</h2>
            <Link href="/pages/about" transitionTypes={["reading"]}>
              {t("aboutUs")}
            </Link>
            {allStories.flatMap((item) =>
              item.slug === story.slug
                ? []
                : [
                    <Link
                      href={`/discover/${item.slug}`}
                      key={item.slug}
                      transitionTypes={["reading"]}
                    >
                      {item.title}
                    </Link>,
                  ]
            )}
            <Link href="/credentials" transitionTypes={["reading"]}>
              {t("credentialsLink")}
            </Link>
            <Link href="/policies" transitionTypes={["reading"]}>
              {t("policiesLink")}
            </Link>
            <Link href="/pages/travel-guide" transitionTypes={["reading"]}>
              {t("travelGuideLink")}
            </Link>
          </nav>
        </div>
      </article>
    </PageTurn>
  );
}
