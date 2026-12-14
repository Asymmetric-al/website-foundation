import {
  BlockquoteJSXConverter,
  HeadingJSXConverter,
  HorizontalRuleJSXConverter,
  LinebreakJSXConverter,
  ListJSXConverter,
  ParagraphJSXConverter,
  RichText,
  TabJSXConverter,
  TextJSXConverter,
} from "@payloadcms/richtext-lexical/react";
import type { JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { ArrowUpRight, FileDown } from "lucide-react";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Suspense, ViewTransition } from "react";
import type { ReactNode } from "react";

import { hasAltText, illustrationPath } from "@/cms/illustrations";
import { getRelatedReading } from "@/cms/pages";
import { isSafeLinkUrl } from "@/cms/safe-url";
import { PublishingGuide } from "@/components/publishing-guide";
import { isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { pickMessages } from "@/i18n/pick-messages";
import { planningBriefPath } from "@/lib/i18n/alternates";
import { imagePathBlurProps } from "@/lib/image-placeholders";
import type { Page } from "@/payload-types";

const nonLocalizedPrefixes = ["/admin", "/api", "/search-index", "/images"];

const isInternalAppLink = (href: string, newTab: boolean | undefined) => {
  if (
    newTab === true ||
    !href.startsWith("/") ||
    href.startsWith("//") ||
    href.startsWith("/\\")
  ) {
    return false;
  }

  let pathname: string;

  try {
    ({ pathname } = new URL(href, "https://example.invalid"));
  } catch {
    return false;
  }

  const lowerPath = pathname.toLowerCase();

  if (lowerPath.endsWith(".pdf")) {
    return false;
  }

  if (
    nonLocalizedPrefixes.some(
      (prefix) => lowerPath === prefix || lowerPath.startsWith(`${prefix}/`)
    )
  ) {
    return false;
  }

  const [, firstSegment] = pathname.split("/");

  return !isSiteLocale(firstSegment);
};

const renderSafeRichTextLink = (
  rawHref: string | undefined,
  newTab: boolean | undefined,
  children: ReactNode
) => {
  if (!isSafeLinkUrl(rawHref)) {
    return <span>{children}</span>;
  }

  const href = rawHref.trim();

  if (isInternalAppLink(href, newTab)) {
    return (
      <Link href={href} prefetch={false}>
        {children}
      </Link>
    );
  }

  const rel = newTab === true ? "noopener noreferrer" : undefined;
  const target = newTab === true ? "_blank" : undefined;

  return (
    <a href={href} rel={rel} target={target}>
      {children}
    </a>
  );
};

const safeRichTextConverters: JSXConvertersFunction = () => ({
  ...ParagraphJSXConverter,
  ...TextJSXConverter,
  ...LinebreakJSXConverter,
  ...BlockquoteJSXConverter,
  ...HeadingJSXConverter,
  ...HorizontalRuleJSXConverter,
  ...ListJSXConverter,
  ...TabJSXConverter,
  autolink: ({ node, nodesToJSX }) =>
    renderSafeRichTextLink(
      node.fields.url,
      node.fields.newTab,
      nodesToJSX({ nodes: node.children })
    ),
  link: ({ node, nodesToJSX }) =>
    renderSafeRichTextLink(
      node.fields.url,
      node.fields.newTab,
      nodesToJSX({ nodes: node.children })
    ),
  upload: () => null,
  unknown: () => null,
});

const RelatedReading = async ({
  page,
  locale,
  heading,
}: {
  page: Page;
  locale: SiteLocale;
  heading: string;
}) => {
  const related = await getRelatedReading(page, locale);

  if (!related) {
    return null;
  }

  return (
    <ViewTransition default="none" enter="slide-up">
      <aside className="mb-8 border-t pt-6">
        <p className="eyebrow">{heading}</p>
        <Link
          className="text-link"
          href={`/pages/${related.slug}`}
          transitionTypes={["reading"]}
        >
          {related.title}{" "}
          <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
        </Link>
      </aside>
    </ViewTransition>
  );
};

export const PageArticle = async ({
  page,
  preview = false,
  locale: explicitLocale,
}: {
  page: Page;
  preview?: boolean;
  locale?: SiteLocale;
}) => {
  const rawLocale = explicitLocale ?? (await getLocale());
  const locale: SiteLocale = isSiteLocale(rawLocale) ? rawLocale : "en";

  const [t, messages] = await Promise.all([
    getTranslations({ locale, namespace: "PageArticle" }),
    page.isFixture ? getMessages({ locale }) : Promise.resolve(null),
  ]);

  const image = illustrationPath(page.illustration);
  const alt = page.illustrationAlt;

  return (
    <article className="site-width article-page">
      {preview && <p className="article-context">{t("previewBanner")}</p>}
      {page.isFixture && (
        <p className="article-context">{t("fixtureBanner")}</p>
      )}
      <h1>{page.title}</h1>
      <p className="lede">{page.summary}</p>
      {image !== null && hasAltText(alt) && (
        <div className="story-image">
          <Image
            alt={alt.trim()}
            fetchPriority="high"
            fill
            preload
            sizes="(max-width: 960px) 90vw, 860px"
            src={image}
            {...imagePathBlurProps(image)}
          />
        </div>
      )}
      <RichText
        className="rich-text"
        converters={safeRichTextConverters}
        data={page.body}
      />
      {page.slug === "about" && (
        <nav aria-label={t("ourWorkAria")} className="article-links">
          <Link href="/discover/team" transitionTypes={["reading"]}>
            {t("meetGuides")}
          </Link>
          <Link href="/credentials" transitionTypes={["reading"]}>
            {t("credentials")}
          </Link>
          <Link href="/policies" transitionTypes={["reading"]}>
            {t("policies")}
          </Link>
          <Link href="/discover/community" transitionTypes={["reading"]}>
            {t("communityWork")}
          </Link>
          <Link href="/discover/partnerships" transitionTypes={["reading"]}>
            {t("partnerships")}
          </Link>
        </nav>
      )}
      {page.slug === "travel-guide" && (
        <nav aria-label={t("morePlanningAria")} className="article-links">
          <Link href="/policies" transitionTypes={["reading"]}>
            {t("policiesFull")}
          </Link>
          <Link href="/credentials" transitionTypes={["reading"]}>
            {t("credentials")}
          </Link>
          <Link href="/discover/planning-notes" transitionTypes={["reading"]}>
            {t("customTripsStays")}
          </Link>
          <Link href="/discover/beyond-nepal" transitionTypes={["reading"]}>
            {t("beyondNepal")}
          </Link>
          <a download href={planningBriefPath(locale)}>
            <FileDown aria-hidden="true" size={17} /> {t("planningSheetPdf")}
          </a>
        </nav>
      )}
      {Number.isSafeInteger(page.relatedReading) && (
        <Suspense
          fallback={
            <ViewTransition default="none" exit="slide-down">
              <p className="reading-pending">{t("loadingRelated")}</p>
            </ViewTransition>
          }
        >
          <RelatedReading
            heading={t("relatedReading")}
            locale={locale}
            page={page}
          />
        </Suspense>
      )}
      {page.isFixture && messages !== null ? (
        <NextIntlClientProvider
          locale={locale}
          messages={pickMessages(messages, ["Common", "PublishingGuide"])}
        >
          <PublishingGuide />
        </NextIntlClientProvider>
      ) : (
        <Link
          className="cta cta-accent"
          href="/plan"
          transitionTypes={["nav-forward"]}
        >
          {t("planATrip")}{" "}
          <ArrowUpRight aria-hidden="true" data-mirror="" size={18} />
        </Link>
      )}
    </article>
  );
};
