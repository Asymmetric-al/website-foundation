import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { PageTurn } from "@/components/page-turn";
import { SavedList } from "@/components/saved-list";
import { getLocalizedTrips } from "@/i18n/catalog";
import { isSiteLocale } from "@/i18n/locales";
import { pickMessages } from "@/i18n/pick-messages";
import { noIndexMetadata } from "@/lib/page-metadata";
import type { SavedTripSummary } from "@/lib/trip-paths";

const savedClientNamespaces = ["Common", "SavedPage", "SavedToast"] as const;

interface SavedProps {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ trips?: string | string[] }>;
}

const parseSharedTripSlugs = (raw: string | string[] | undefined): string[] => {
  if (raw === undefined) {
    return [];
  }

  const values = Array.isArray(raw) ? raw : [raw];

  return values
    .flatMap((value) => value.split(","))
    .map((slug) => slug.trim())
    .filter(Boolean);
};

export const generateMetadata = async ({
  params,
}: SavedProps): Promise<Metadata> => {
  const { locale: rawLocale } = await params;

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const t = await getTranslations({
    locale: rawLocale,
    namespace: "SavedPage",
  });

  return {
    title: t("metaTitle"),
    robots: noIndexMetadata,
  };
};

export default async function SavedPage({ params, searchParams }: SavedProps) {
  const [{ locale: rawLocale }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams ?? Promise.resolve<{ trips?: string | string[] }>({}),
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const initialSharedSlugs = parseSharedTripSlugs(resolvedSearchParams.trips);

  const [localizedTrips, messages, t] = await Promise.all([
    getLocalizedTrips(rawLocale),
    getMessages({ locale: rawLocale }),
    getTranslations({ locale: rawLocale, namespace: "SavedPage" }),
  ]);

  const catalog: SavedTripSummary[] = localizedTrips.map(
    ({
      activity,
      activityId,
      days,
      elevation,
      elevationKindId,
      excludes,
      grade,
      gradeId,
      image,
      includes,
      name,
      question,
      region,
      regionId,
      slug,
      summary,
    }) => ({
      activity,
      activityId,
      days,
      elevation,
      elevationKindId,
      excludes,
      grade,
      gradeId,
      image,
      includes,
      name,
      question,
      region,
      regionId,
      slug,
      summary,
    })
  );

  return (
    <PageTurn>
      <section className="catalog site-width">
        <h1>{t("heading")}</h1>
        <NextIntlClientProvider
          locale={rawLocale}
          messages={pickMessages(messages, savedClientNamespaces)}
        >
          <Suspense
            fallback={
              <div className="saved-loading">
                <output>{t("loading")}</output>
              </div>
            }
          >
            <SavedList
              catalog={catalog}
              initialSharedSlugs={initialSharedSlugs}
            />
          </Suspense>
        </NextIntlClientProvider>
      </section>
    </PageTurn>
  );
}
