import { ArrowDown, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { BdiLtr } from "@/components/bdi-ltr";
import { EnquiryDownload } from "@/components/enquiry-download";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import {
  CommunityEnquiryForm,
  PartnerEnquiryForm,
  ShortlistTripPlanner,
  TripEnquiryForm,
} from "@/components/trip-planner";
import {
  getLocalizedCollateral,
  getLocalizedRegions,
  getLocalizedTrips,
} from "@/i18n/catalog";
import type { LocalizedRegion } from "@/i18n/catalog";
import { isSiteLocale, siteLocales } from "@/i18n/locales";
import type { SiteLocale } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { pickMessages } from "@/i18n/pick-messages";
import {
  englishActivityLabels,
  englishRegionLabels,
  isAbroadRegion,
  normalizeActivityId,
  normalizeCustomTopicId,
  normalizeDurationId,
  normalizeRegionId,
} from "@/lib/canonical-ids";
import { contact } from "@/lib/contact";
import { fitsNepalEnquiry } from "@/lib/enquiry-pdfs";
import { imagePathBlurProps } from "@/lib/image-placeholders";
import { routeMetadata } from "@/lib/page-metadata";
import { customDraftKey } from "@/lib/planner-draft-memory";
import { describeShortlist } from "@/lib/trip-paths";
import type { PlannerTrip } from "@/lib/trip-paths";

const planClientNamespaces = ["Common", "Planner"] as const;

const renderStrong = (chunks: ReactNode) => <strong>{chunks}</strong>;

type PurposeKey = "community" | "custom" | "guide" | "partner";

const isPurposeKey = (value: string | undefined): value is PurposeKey =>
  value === "guide" ||
  value === "partner" ||
  value === "community" ||
  value === "custom";

interface PlanQuery {
  trip?: string | string[];
  trips?: string | string[];
  region?: string | string[];
  shortlist?: string | string[];
  purpose?: string | string[];
  activity?: string | string[];
  duration?: string | string[];
  topic?: string | string[];
  idea?: string | string[];
}

interface PlanProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<PlanQuery>;
}

interface ResolvedPlan {
  purposeKey: PurposeKey | undefined;
  useBrowserShortlist: boolean;
  initial: string | undefined;
  canonicalInitial: string | undefined;
  notes: string | undefined;
  draftKey: string;
}

const firstParam = (value: string | string[] | undefined): string | undefined =>
  Array.isArray(value) ? value[0] : value;

const offerNepalForms = (
  query: PlanQuery,
  trips: Awaited<ReturnType<typeof getLocalizedTrips>>
) => {
  const trip = trips.find(({ slug }) => slug === firstParam(query.trip));

  if (trip) {
    return fitsNepalEnquiry(trip);
  }

  const purpose = firstParam(query.purpose);
  const region = normalizeRegionId(firstParam(query.region));

  const topic = normalizeCustomTopicId(
    firstParam(query.topic) ?? firstParam(query.idea)
  );

  const selected = extractSharedSlugs(query.trips);

  return (
    purpose !== "partner" &&
    purpose !== "community" &&
    topic !== "beyond-nepal" &&
    !(region && isAbroadRegion(region)) &&
    normalizeActivityId(firstParam(query.activity)) !== "helicopter-tour" &&
    (selected.size === 0 ||
      trips.some((item) => selected.has(item.slug) && fitsNepalEnquiry(item)))
  );
};

const extractSharedSlugs = (
  value: string | string[] | undefined
): Set<string> => {
  let rawValues: string[];

  if (Array.isArray(value)) {
    rawValues = value;
  } else if (value === undefined) {
    rawValues = [];
  } else {
    rawValues = [value];
  }

  return new Set(
    rawValues
      .flatMap((entry) => entry.split(","))
      .flatMap((slug) => {
        const trimmed = slug.trim();

        return trimmed ? [trimmed] : [];
      })
  );
};

const resolveCustomPlan = ({
  query,
  matchedRegion,
  t,
  tCommon,
}: {
  query: PlanQuery;
  matchedRegion: LocalizedRegion | undefined;
  t: Awaited<ReturnType<typeof getTranslations<"Plan">>>;
  tCommon: Awaited<ReturnType<typeof getTranslations<"Common">>>;
}): ResolvedPlan => {
  const regionId = normalizeRegionId(firstParam(query.region));
  const activityId = normalizeActivityId(firstParam(query.activity));
  const durationId = normalizeDurationId(firstParam(query.duration));

  const topicId = normalizeCustomTopicId(
    firstParam(query.topic) ?? firstParam(query.idea)
  );

  const activityLabel = activityId
    ? tCommon(`activities.${activityId}`)
    : undefined;

  const durationLabel = durationId
    ? tCommon(`durations.${durationId}`)
    : undefined;

  const ideaLabel = topicId
    ? tCommon(`customTopics.${topicId}`)
    : firstParam(query.idea)?.trim().slice(0, 70);

  const choices = [ideaLabel, activityLabel, durationLabel]
    .filter(Boolean)
    .join(" · ");

  let canonicalInitial: string | undefined;

  if (matchedRegion !== undefined) {
    canonicalInitial = englishRegionLabels[matchedRegion.id];
  } else if (activityId) {
    canonicalInitial = englishActivityLabels[activityId];
  }

  return {
    purposeKey: "custom",
    useBrowserShortlist: false,
    initial: matchedRegion?.name ?? activityLabel,
    canonicalInitial,
    notes: choices ? t("customPreferencesPrompt", { choices }) : undefined,
    draftKey: customDraftKey(regionId || topicId || activityId),
  };
};

const resolvePlanState = ({
  query,
  locale,
  plannerTrips,
  localizedRegions,
  t,
  tCommon,
}: {
  query: PlanQuery;
  locale: SiteLocale;
  plannerTrips: PlannerTrip[];
  localizedRegions: LocalizedRegion[];
  t: Awaited<ReturnType<typeof getTranslations<"Plan">>>;
  tCommon: Awaited<ReturnType<typeof getTranslations<"Common">>>;
}): ResolvedPlan => {
  const tripParam = firstParam(query.trip);
  const regionId = normalizeRegionId(firstParam(query.region));
  const purposeParam = firstParam(query.purpose);
  const shortlistParam = firstParam(query.shortlist);

  const matchedTrip = plannerTrips.find((item) => item.slug === tripParam);
  const matchedRegion = localizedRegions.find((item) => item.id === regionId);

  if (matchedTrip !== undefined) {
    return {
      purposeKey: undefined,
      useBrowserShortlist: false,
      initial: matchedTrip.name,
      canonicalInitial: matchedTrip.englishName,
      notes: matchedTrip.question,
      draftKey: `trip:${matchedTrip.slug}`,
    };
  }

  if (matchedRegion !== undefined && purposeParam !== "custom") {
    return {
      purposeKey: undefined,
      useBrowserShortlist: false,
      initial: matchedRegion.name,
      canonicalInitial: englishRegionLabels[matchedRegion.id],
      notes: matchedRegion.question,
      draftKey: `region:${matchedRegion.id}`,
    };
  }

  const sharedSlugs = extractSharedSlugs(query.trips);

  if (sharedSlugs.size > 0) {
    const selected = plannerTrips.filter(({ slug }) => sharedSlugs.has(slug));

    if (selected.length > 0) {
      const { initial, canonicalInitial, notes } = describeShortlist(selected, {
        locale,
        formatCompareNotes: (list) => t("shortlistCompareNotes", { list }),
      });

      const matchedSlugs = selected.map(({ slug }) => slug).toSorted();

      return {
        purposeKey: undefined,
        useBrowserShortlist: false,
        initial,
        canonicalInitial,
        notes,
        draftKey: `shared:${matchedSlugs.join(",")}`,
      };
    }
  }

  if (shortlistParam === "1") {
    return {
      purposeKey: undefined,
      useBrowserShortlist: true,
      initial: undefined,
      canonicalInitial: undefined,
      notes: undefined,
      draftKey: "shortlist:browser",
    };
  }

  const purposeKey = isPurposeKey(purposeParam) ? purposeParam : undefined;

  if (purposeKey === "custom") {
    return resolveCustomPlan({ query, matchedRegion, t, tCommon });
  }

  return {
    purposeKey,
    useBrowserShortlist: false,
    initial: undefined,
    canonicalInitial: undefined,
    notes: purposeKey === "guide" ? t("purposes.guide.prompt") : undefined,
    draftKey: `purpose:${purposeKey ?? "trip"}`,
  };
};

export const generateMetadata = async (
  { params }: PlanProps,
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
    getTranslations({ locale: rawLocale, namespace: "Plan" }),
    getLocalizedCollateral(rawLocale),
  ]);

  return routeMetadata(
    "/plan",
    t("metaTitle"),
    t("metaDescription"),
    metadataBase !== null,
    rawLocale,
    siteLocales,
    collateral.shareCard.socialAlt
  );
};

export default async function Plan({ params, searchParams }: PlanProps) {
  const [{ locale: rawLocale }, query] = await Promise.all([
    params,
    searchParams,
  ]);

  if (!isSiteLocale(rawLocale)) {
    notFound();
  }

  const [localizedTrips, localizedRegions, messages, t, tCommon] =
    await Promise.all([
      getLocalizedTrips(rawLocale),
      getLocalizedRegions(rawLocale),
      getMessages({ locale: rawLocale }),
      getTranslations({ locale: rawLocale, namespace: "Plan" }),
      getTranslations({ locale: rawLocale, namespace: "Common" }),
    ]);

  const plannerTrips: PlannerTrip[] = localizedTrips.map(
    ({ englishName, name, question, slug }) => ({
      englishName,
      name,
      question,
      slug,
    })
  );

  const resolved = resolvePlanState({
    query,
    locale: rawLocale,
    plannerTrips,
    localizedRegions,
    t,
    tCommon,
  });

  const pageHeading =
    resolved.purposeKey === undefined
      ? t("defaultTitle")
      : t(`purposes.${resolved.purposeKey}.title`);

  const pageIntro =
    resolved.purposeKey === undefined
      ? t("defaultIntro")
      : t(`purposes.${resolved.purposeKey}.intro`);

  const pageNext =
    resolved.purposeKey === undefined
      ? t("defaultNext")
      : t(`purposes.${resolved.purposeKey}.next`);

  const schemaDescription =
    resolved.purposeKey === undefined ? t("metaDescription") : pageIntro;

  const showForms = offerNepalForms(query, localizedTrips);
  const formInstanceKey = `${rawLocale}:${resolved.draftKey}`;

  const renderPlanner = () => {
    if (resolved.useBrowserShortlist) {
      return (
        <ShortlistTripPlanner
          draftKey={resolved.draftKey}
          key={formInstanceKey}
          plannerTrips={plannerTrips}
        />
      );
    }

    if (resolved.purposeKey === "partner") {
      return (
        <PartnerEnquiryForm
          draftKey={resolved.draftKey}
          key={formInstanceKey}
        />
      );
    }

    if (resolved.purposeKey === "community") {
      return (
        <CommunityEnquiryForm
          draftKey={resolved.draftKey}
          key={formInstanceKey}
        />
      );
    }

    const mode =
      resolved.purposeKey === "custom" || resolved.purposeKey === "guide"
        ? resolved.purposeKey
        : "trip";

    return (
      <TripEnquiryForm
        canonicalInitial={resolved.canonicalInitial}
        draftKey={resolved.draftKey}
        initial={resolved.initial}
        key={formInstanceKey}
        mode={mode}
        notes={resolved.notes}
      />
    );
  };

  return (
    <PageTurn>
      <section className="site-width planner">
        <PageSchema
          description={schemaDescription}
          locale={rawLocale}
          name={pageHeading}
          path="/plan"
          type="ContactPage"
        />
        <div className="contact-group">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>{pageHeading}</h1>
          <p>{pageIntro}</p>
          <p className="planner-reassurance">{t("reassurance")}</p>
          {rawLocale !== "en" && (
            <p className="planner-reassurance">{t("replyLanguageNotice")}</p>
          )}
          {showForms && (
            <a className="text-link pdf-jump" href="#enquiry-forms">
              {t("formsLink")}
              <ArrowDown aria-hidden="true" size={17} />
            </a>
          )}
          <Image
            alt={t("photoAlt")}
            className="planner-photo"
            height={832}
            sizes="(max-width: 960px) 1px, 550px"
            src="/images/trek-briefing.webp"
            width={1248}
            {...imagePathBlurProps("/images/trek-briefing.webp")}
          />
          <address>
            <a href={`mailto:${contact.email}`}>
              <Mail aria-hidden="true" size={18} />
              <BdiLtr>{contact.email}</BdiLtr>
            </a>
            <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
              <Phone aria-hidden="true" size={18} />
              <BdiLtr>{contact.phone}</BdiLtr>
            </a>
            <span>
              <MapPin aria-hidden="true" size={18} />
              <BdiLtr>{contact.address}</BdiLtr>
            </span>
          </address>
        </div>
        <section className="next-steps">
          <h2>{t("howItWorksHeading")}</h2>
          <ol className="planner-steps">
            <li>{t.rich("step1", { strong: renderStrong })}</li>
            <li>{t.rich("step2", { strong: renderStrong })}</li>
            <li>{t.rich("step3", { strong: renderStrong })}</li>
          </ol>
          <p>{pageNext}</p>
          <div className="article-links">
            <Link href="/policies" transitionTypes={["reading"]}>
              {t("policiesLink")}{" "}
              <ArrowRight aria-hidden="true" data-mirror="" size={17} />
            </Link>
            <Link href="/credentials" transitionTypes={["reading"]}>
              {t("credentialsLink")}{" "}
              <ArrowRight aria-hidden="true" data-mirror="" size={17} />
            </Link>
          </div>
        </section>
        <NextIntlClientProvider
          locale={rawLocale}
          messages={pickMessages(messages, planClientNamespaces)}
        >
          {renderPlanner()}
        </NextIntlClientProvider>
        {showForms && (
          <section
            aria-labelledby="enquiry-forms-title"
            className="enquiry-forms"
            id="enquiry-forms"
            tabIndex={-1}
          >
            <h2 id="enquiry-forms-title">{t("formsHeading")}</h2>
            <div className="enquiry-options">
              <div>
                <EnquiryDownload form="quick" />
                <p>{t("quickGuide")}</p>
              </div>
              <div>
                <EnquiryDownload form="trip" />
                <p>{t("tripGuide")}</p>
              </div>
            </div>
            <p>
              {t("sendPdf")}{" "}
              <a className="privacy-link" href={`mailto:${contact.email}`}>
                <BdiLtr>{contact.email}</BdiLtr>
              </a>
            </p>
          </section>
        )}
      </section>
    </PageTurn>
  );
}
