import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";

import { getPreviewPage } from "@/cms/pages";
import { PageArticle } from "@/components/page-article";
import { isSiteLocale } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { noIndexMetadata } from "@/lib/page-metadata";

export const dynamic = "force-dynamic";

interface PreviewPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

const loadPreviewPage = cache(
  async (slug: string, locale: SiteLocale) =>
    await getPreviewPage(slug, await headers(), locale)
);

export const generateMetadata = async ({
  params,
}: PreviewPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;

  if (!isSiteLocale(locale)) {
    notFound();
  }

  const page = await loadPreviewPage(slug, locale);

  if (!page) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "PageArticle" });

  return {
    title: t("previewMetaTitle"),
    robots: noIndexMetadata,
  };
};

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { locale, slug } = await params;

  if (!isSiteLocale(locale)) {
    notFound();
  }

  const page = await loadPreviewPage(slug, locale);

  if (!page) {
    notFound();
  }

  return <PageArticle page={page} preview />;
}
