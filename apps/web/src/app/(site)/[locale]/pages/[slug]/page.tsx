import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import { getPagePublishedLocales, getPublicPage } from "@/cms/pages";
import { PageArticle } from "@/components/page-article";
import { PageTurn } from "@/components/page-turn";
import { getLocalizedCollateral } from "@/i18n/catalog";
import { getLocaleConfig, isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { getCanonicalPageUrl, getPageMetadata } from "@/lib/page-metadata";
import { canIndexSite } from "@/lib/site";

export const dynamic = "force-dynamic";

interface PublishedPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

const readPage = cache(async (slug: string, locale: SiteLocale) => {
  const page = await getPublicPage(slug, locale);

  if (!page || (page.isFixture && canIndexSite())) {
    notFound();
  }

  return page;
});

export const generateMetadata = async (
  { params }: PublishedPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ locale, slug }, { metadataBase }] = await Promise.all([
    params,
    parent,
  ]);

  if (!isSiteLocale(locale)) {
    notFound();
  }

  const [page, availableLocales, collateral] = await Promise.all([
    readPage(slug, locale),
    getPagePublishedLocales(slug),
    getLocalizedCollateral(locale),
  ]);

  return getPageMetadata(
    page,
    metadataBase !== null,
    locale,
    availableLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function PublishedPage({ params }: PublishedPageProps) {
  const { locale, slug } = await params;

  if (!isSiteLocale(locale)) {
    notFound();
  }

  const page = await readPage(slug, locale);
  const url = getCanonicalPageUrl(page, locale);
  const inLanguage = getLocaleConfig(locale).bcp47;

  const schema =
    url === null
      ? null
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          inLanguage,
          url,
          name: page.title,
          description: page.summary,
        };

  return (
    <>
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema).replaceAll("<", "\\u003c")}
        </script>
      )}
      <PageTurn key={slug}>
        <PageArticle page={page} />
      </PageTurn>
    </>
  );
}
