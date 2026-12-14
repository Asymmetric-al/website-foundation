import {
  englishActivityLabels,
  englishGradeLabels,
  englishRegionLabels,
  englishSeasonWindowLabels,
} from "../lib/canonical-ids.ts";
import { stories } from "../lib/company.ts";
import type { Story } from "../lib/company.ts";
import {
  companyIdentity,
  documentVaultSlots,
  guideCredentials,
  industryAffiliations,
  legalRegistrations,
  operatingLicences,
  pendingRecordLabel,
  tourismBoardRecord,
  verificationSteps,
} from "../lib/credentials.ts";
import type {
  CompanyIdentity,
  DocumentVaultSlot,
  GuideCredentialRecord,
  IndustryAffiliation,
  StatutoryRecord,
} from "../lib/credentials.ts";
import {
  atAGlance,
  cancellationFormula,
  cancellationTiers,
  changeAndRefundClauses,
  confirmationSteps,
  disruptionClauses,
  evacuationStages,
  insuranceTiers,
  insuranceVerificationNote,
  operationalLimits,
  paymentMethods,
  paymentTerms,
  policyAnchors,
  policyPageMeta,
  pricingBands,
  pricingBasisPoints,
  rescueIntegrityNote,
  responsePolicy,
  shortNoticePaymentNote,
  standardExclusions,
  standardInclusions,
  statutoryRightsNote,
  trailCashGuide,
  workedExamples,
} from "../lib/policies.ts";
import type {
  CancellationTier,
  EvacuationStage,
  InsuranceTier,
  PaymentMethod,
  PaymentTerm,
  PolicyAnchor,
  PolicyClause,
  GlanceItem,
  PricingBand,
  WorkedExample,
} from "../lib/policies.ts";
import { locationName, regionalNotes } from "../lib/regions.ts";
import type { RegionalNote } from "../lib/regions.ts";
import type { Trip } from "../lib/trip-model.ts";
import { trips } from "../lib/trips.ts";
import type {
  CmsLocaleOverlay,
  CollateralLocaleOverlay,
  CompanyLocaleOverlay,
  CredentialsLocaleOverlay,
  PoliciesLocaleOverlay,
  RegionsLocaleOverlay,
  SearchLocaleOverlay,
  TripTextOverlay,
  TripsLocaleOverlay,
} from "./content-types.ts";
import type { SiteLocale } from "./locales.ts";

export interface TripTaxonomyLabels {
  regionLabel: string;
  activityLabel: string;
  gradeLabel: string;
  seasonLabel?: string;
}

export interface LocalizedRegion extends RegionalNote {
  locationLabel: string;
  planCta: string;
}

export interface LocalizedVaultSlot extends Omit<
  DocumentVaultSlot,
  "category"
> {
  category: string;
}

export interface LocalizedCredentialsCatalog {
  pendingRecordLabel: string;
  companyIdentity: CompanyIdentity;
  legalRegistrations: StatutoryRecord[];
  operatingLicences: StatutoryRecord[];
  tourismBoardRecord: StatutoryRecord;
  industryAffiliations: IndustryAffiliation[];
  documentVaultSlots: LocalizedVaultSlot[];
  guideCredentials: GuideCredentialRecord[];
  verificationSteps: { title: string; body: string }[];
}

export interface LocalizedPoliciesCatalog {
  policyPageMeta: {
    path: string;
    title: string;
    description: string;
    eyebrow: string;
    intro: string;
  };
  policyAnchors: PolicyAnchor[];
  atAGlance: GlanceItem[];
  pricingBasisPoints: PolicyClause[];
  pricingBands: PricingBand[];
  standardInclusions: string[];
  standardExclusions: string[];
  trailCashGuide: { title: string; summary: string; items: string[] };
  confirmationSteps: PolicyClause[];
  paymentTerms: PaymentTerm[];
  shortNoticePaymentNote: string;
  paymentMethods: PaymentMethod[];
  cancellationFormula: { headline: string; intro: string; steps: string[] };
  cancellationTiers: CancellationTier[];
  workedExamples: WorkedExample[];
  changeAndRefundClauses: PolicyClause[];
  statutoryRightsNote: string;
  disruptionClauses: PolicyClause[];
  insuranceTiers: InsuranceTier[];
  insuranceVerificationNote: string;
  rescueIntegrityNote: string;
  evacuationStages: EvacuationStage[];
  operationalLimits: string[];
  responsePolicy: {
    target: string;
    hours: string;
    closedNote: string;
    complexNote: string;
    urgentNote: string;
  };
}

interface CommonMessageSlice {
  Common: {
    regions: Record<string, string>;
    activities: Record<string, string>;
    grades: Record<string, string>;
    seasons: Record<string, string>;
  };
}

type NonDefaultLocale = Exclude<SiteLocale, "en">;

const messageLoaders: Record<
  NonDefaultLocale,
  () => Promise<{ default: CommonMessageSlice }>
> = {
  zh: async () =>
    await import("../../messages/zh.json", { with: { type: "json" } }),
  de: async () =>
    await import("../../messages/de.json", { with: { type: "json" } }),
  fr: async () =>
    await import("../../messages/fr.json", { with: { type: "json" } }),
  es: async () =>
    await import("../../messages/es.json", { with: { type: "json" } }),
  da: async () =>
    await import("../../messages/da.json", { with: { type: "json" } }),
  sv: async () =>
    await import("../../messages/sv.json", { with: { type: "json" } }),
  fi: async () =>
    await import("../../messages/fi.json", { with: { type: "json" } }),
  pt: async () =>
    await import("../../messages/pt.json", { with: { type: "json" } }),
  ru: async () =>
    await import("../../messages/ru.json", { with: { type: "json" } }),
  ar: async () =>
    await import("../../messages/ar.json", { with: { type: "json" } }),
};

const tripOverlayLoaders: Record<
  NonDefaultLocale,
  () => Promise<{ default: TripsLocaleOverlay }>
> = {
  zh: async () =>
    await import("./content/zh/trips.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/trips.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/trips.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/trips.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/trips.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/trips.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/trips.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/trips.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/trips.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/trips.json", { with: { type: "json" } }),
};

const regionOverlayLoaders: Record<
  NonDefaultLocale,
  () => Promise<{ default: RegionsLocaleOverlay }>
> = {
  zh: async () =>
    await import("./content/zh/regions.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/regions.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/regions.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/regions.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/regions.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/regions.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/regions.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/regions.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/regions.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/regions.json", { with: { type: "json" } }),
};

const companyOverlayLoaders: Record<
  NonDefaultLocale,
  () => Promise<{ default: CompanyLocaleOverlay }>
> = {
  zh: async () =>
    await import("./content/zh/company.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/company.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/company.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/company.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/company.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/company.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/company.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/company.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/company.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/company.json", { with: { type: "json" } }),
};

const credentialsOverlayLoaders: Record<
  NonDefaultLocale,
  () => Promise<{ default: CredentialsLocaleOverlay }>
> = {
  zh: async () =>
    await import("./content/zh/credentials.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/credentials.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/credentials.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/credentials.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/credentials.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/credentials.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/credentials.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/credentials.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/credentials.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/credentials.json", { with: { type: "json" } }),
};

const policiesOverlayLoaders: Record<
  NonDefaultLocale,
  () => Promise<{ default: PoliciesLocaleOverlay }>
> = {
  zh: async () =>
    await import("./content/zh/policies.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/policies.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/policies.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/policies.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/policies.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/policies.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/policies.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/policies.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/policies.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/policies.json", { with: { type: "json" } }),
};

const searchOverlayLoaders: Record<
  SiteLocale,
  () => Promise<{ default: SearchLocaleOverlay }>
> = {
  en: async () =>
    await import("./content/en/search.json", { with: { type: "json" } }),
  zh: async () =>
    await import("./content/zh/search.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/search.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/search.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/search.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/search.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/search.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/search.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/search.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/search.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/search.json", { with: { type: "json" } }),
};

const cmsOverlayLoaders: Record<
  SiteLocale,
  () => Promise<{ default: CmsLocaleOverlay }>
> = {
  en: async () =>
    await import("./content/en/cms.json", { with: { type: "json" } }),
  zh: async () =>
    await import("./content/zh/cms.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/cms.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/cms.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/cms.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/cms.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/cms.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/cms.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/cms.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/cms.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/cms.json", { with: { type: "json" } }),
};

const collateralOverlayLoaders: Record<
  SiteLocale,
  () => Promise<{ default: CollateralLocaleOverlay }>
> = {
  en: async () =>
    await import("./content/en/collateral.json", { with: { type: "json" } }),
  zh: async () =>
    await import("./content/zh/collateral.json", { with: { type: "json" } }),
  de: async () =>
    await import("./content/de/collateral.json", { with: { type: "json" } }),
  fr: async () =>
    await import("./content/fr/collateral.json", { with: { type: "json" } }),
  es: async () =>
    await import("./content/es/collateral.json", { with: { type: "json" } }),
  da: async () =>
    await import("./content/da/collateral.json", { with: { type: "json" } }),
  sv: async () =>
    await import("./content/sv/collateral.json", { with: { type: "json" } }),
  fi: async () =>
    await import("./content/fi/collateral.json", { with: { type: "json" } }),
  pt: async () =>
    await import("./content/pt/collateral.json", { with: { type: "json" } }),
  ru: async () =>
    await import("./content/ru/collateral.json", { with: { type: "json" } }),
  ar: async () =>
    await import("./content/ar/collateral.json", { with: { type: "json" } }),
};

const toStagePairs = (rawStages: string[][]): [string, string][] =>
  rawStages.map(([place = "", description = ""]) => [place, description]);

export const projectTrip = (
  trip: Trip,
  overlay: TripTextOverlay | undefined,
  taxonomy: TripTaxonomyLabels
): Trip => {
  const projected: Trip = {
    ...trip,
    region: taxonomy.regionLabel,
    activity: taxonomy.activityLabel,
    grade: taxonomy.gradeLabel,
  };

  if (taxonomy.seasonLabel !== undefined) {
    projected.seasons = taxonomy.seasonLabel;
  }

  if (overlay === undefined) {
    return projected;
  }

  projected.name = overlay.name;
  projected.landmark = overlay.landmark;
  projected.elevation = {
    ...trip.elevation,
    feature: overlay.elevationFeature,
  };
  projected.summary = overlay.summary;
  projected.stages = toStagePairs(overlay.stages);
  projected.preparation = overlay.preparation;
  projected.includes = overlay.includes;
  projected.excludes = overlay.excludes;
  projected.question = overlay.question;

  if (overlay.angle !== undefined) {
    projected.angle = overlay.angle;
  }

  if (overlay.caveat !== undefined) {
    projected.caveat = overlay.caveat;
  }

  return projected;
};

export const getLocalizedTrips = async (
  locale: SiteLocale
): Promise<Trip[]> => {
  if (locale === "en") {
    return trips;
  }

  const [overlayMod, messagesMod] = await Promise.all([
    tripOverlayLoaders[locale](),
    messageLoaders[locale](),
  ]);

  const overlay = overlayMod.default;
  const common = messagesMod.default.Common;

  return trips.map((trip) =>
    projectTrip(trip, overlay[trip.slug], {
      regionLabel:
        common.regions[trip.regionId] ?? englishRegionLabels[trip.regionId],
      activityLabel:
        common.activities[trip.activityId] ??
        englishActivityLabels[trip.activityId],
      gradeLabel:
        common.grades[trip.gradeId] ?? englishGradeLabels[trip.gradeId],
      seasonLabel:
        trip.seasonWindowId === undefined
          ? undefined
          : (common.seasons[trip.seasonWindowId] ??
            englishSeasonWindowLabels[trip.seasonWindowId]),
    })
  );
};

export const findLocalizedTrip = async (
  slug: string | undefined,
  locale: SiteLocale
): Promise<Trip | undefined> => {
  if (slug === undefined || slug === "") {
    return undefined;
  }

  const localized = await getLocalizedTrips(locale);

  return localized.find((trip) => trip.slug === slug);
};

const planEnglishRegionCta = (name: string): string =>
  `Plan ${/^[AEIOU]/u.test(name) ? "an" : "a"} ${name} trip`;

export const getLocalizedRegions = async (
  locale: SiteLocale
): Promise<LocalizedRegion[]> => {
  if (locale === "en") {
    return regionalNotes.map((note) => ({
      ...note,
      locationLabel: locationName(note.id),
      planCta: planEnglishRegionCta(note.name),
    }));
  }

  const overlayMod = await regionOverlayLoaders[locale]();
  const overlay = overlayMod.default;

  return regionalNotes.map((note) => {
    const entry = overlay[note.id];

    return {
      ...note,
      name: entry.name,
      locationLabel: entry.locationLabel,
      planCta: entry.planCta,
      headline: entry.headline,
      intro: entry.intro,
      choice: entry.choice,
      question: entry.question,
    };
  });
};

export const getLocalizedStories = async (
  locale: SiteLocale
): Promise<Story[]> => {
  if (locale === "en") {
    return stories;
  }

  const overlayMod = await companyOverlayLoaders[locale]();
  const overlay = overlayMod.default;

  return stories.map((story) => {
    const entry = overlay[story.slug];

    if (entry === undefined) {
      return story;
    }

    const localized: Story = {
      ...story,
      title: entry.title,
      intro: entry.intro,
      sections: entry.sections,
      action: entry.action,
    };

    if (entry.imageAlt !== undefined) {
      localized.imageAlt = entry.imageAlt;
    }

    return localized;
  });
};

const mergeStatutory = (
  record: StatutoryRecord,
  overlay: CredentialsLocaleOverlay["tourismBoardRecord"] | undefined
): StatutoryRecord =>
  overlay === undefined
    ? record
    : {
        ...record,
        title: overlay.title,
        authority: overlay.authority,
        parentBody: overlay.parentBody,
        legalBasis: overlay.legalBasis,
        scopeSummary: overlay.scopeSummary,
        statusLabel: overlay.statusLabel,
        verificationHint: overlay.verificationHint,
        authorityLinkLabel: overlay.authorityLinkLabel,
      };

export const getLocalizedCredentials = async (
  locale: SiteLocale
): Promise<LocalizedCredentialsCatalog> => {
  if (locale === "en") {
    return {
      pendingRecordLabel,
      companyIdentity,
      legalRegistrations,
      operatingLicences,
      tourismBoardRecord,
      industryAffiliations,
      documentVaultSlots,
      guideCredentials,
      verificationSteps,
    };
  }

  const overlayMod = await credentialsOverlayLoaders[locale]();
  const overlay = overlayMod.default;

  return {
    pendingRecordLabel: overlay.pendingRecordLabel,
    companyIdentity: {
      ...companyIdentity,
      guidingRootsNote: overlay.companyIdentity.guidingRootsNote,
      incorporationStatusLabel:
        overlay.companyIdentity.incorporationStatusLabel,
      sisterOrganisation: {
        ...companyIdentity.sisterOrganisation,
        location: overlay.companyIdentity.sisterOrganisation.location,
        relationshipNote:
          overlay.companyIdentity.sisterOrganisation.relationshipNote,
        financialBoundaryNote:
          overlay.companyIdentity.sisterOrganisation.financialBoundaryNote,
      },
    },
    legalRegistrations: legalRegistrations.map((record) =>
      mergeStatutory(record, overlay.legalRegistrations[record.id])
    ),
    operatingLicences: operatingLicences.map((record) =>
      mergeStatutory(record, overlay.operatingLicences[record.id])
    ),
    tourismBoardRecord: mergeStatutory(
      tourismBoardRecord,
      overlay.tourismBoardRecord
    ),
    industryAffiliations: industryAffiliations.map((item) => {
      const entry = overlay.industryAffiliations[item.id];

      return entry === undefined
        ? item
        : {
            ...item,
            name: entry.name,
            bodyType: entry.bodyType,
            whatItDoes: entry.whatItDoes,
            whyItMatters: entry.whyItMatters,
            statusLabel: entry.statusLabel,
            officialLinkLabel: entry.officialLinkLabel,
          };
    }),
    documentVaultSlots: documentVaultSlots.map((slot) => {
      const entry = overlay.documentVaultSlots[slot.id];

      return entry === undefined
        ? slot
        : {
            ...slot,
            category: entry.categoryLabel,
            title: entry.title,
            issuingBody: entry.issuingBody,
            purposeForReviewers: entry.purposeForReviewers,
            expectedFormat: entry.expectedFormat,
            statusLabel: entry.statusLabel,
          };
    }),
    guideCredentials: guideCredentials.map((guide) => {
      const entry = overlay.guideCredentials[guide.id];

      return entry === undefined
        ? guide
        : {
            ...guide,
            role: entry.role,
            baseRegion: entry.baseRegion,
            confirmedSummary: entry.confirmedSummary,
            confirmedFocus: entry.confirmedFocus,
            confirmationNote: entry.confirmationNote,
            dotTrekkingLicence: {
              ...guide.dotTrekkingLicence,
              statusLabel: entry.dotLicenceStatusLabel,
            },
            alpineAndClimbingCredentials: {
              ...guide.alpineAndClimbingCredentials,
              statusLabel: entry.alpineStatusLabel,
            },
            firstAidAndSafetyTraining: {
              ...guide.firstAidAndSafetyTraining,
              statusLabel: entry.firstAidStatusLabel,
            },
            spokenLanguages: {
              ...guide.spokenLanguages,
              statusLabel: entry.languagesStatusLabel,
            },
          };
    }),
    verificationSteps: overlay.verificationSteps,
  };
};

export const getLocalizedPolicies = async (
  locale: SiteLocale
): Promise<LocalizedPoliciesCatalog> => {
  if (locale === "en") {
    return {
      policyPageMeta,
      policyAnchors,
      atAGlance,
      pricingBasisPoints,
      pricingBands,
      standardInclusions,
      standardExclusions,
      trailCashGuide,
      confirmationSteps,
      paymentTerms,
      shortNoticePaymentNote,
      paymentMethods,
      cancellationFormula,
      cancellationTiers,
      workedExamples,
      changeAndRefundClauses,
      statutoryRightsNote,
      disruptionClauses,
      insuranceTiers,
      insuranceVerificationNote,
      rescueIntegrityNote,
      evacuationStages,
      operationalLimits,
      responsePolicy,
    };
  }

  const overlayMod = await policiesOverlayLoaders[locale]();
  const overlay = overlayMod.default;

  return {
    policyPageMeta: {
      path: policyPageMeta.path,
      ...overlay.policyPageMeta,
    },
    policyAnchors: policyAnchors.map((anchor) => ({
      id: anchor.id,
      label: overlay.policyAnchors[anchor.id] ?? anchor.label,
    })),
    atAGlance: atAGlance.map((item, index) => {
      const entry = overlay.atAGlance[index];

      return entry === undefined
        ? item
        : {
            href: item.href,
            topic: entry.topic,
            summary: entry.summary,
            detail: entry.detail,
          };
    }),
    pricingBasisPoints: overlay.pricingBasisPoints,
    pricingBands: overlay.pricingBands,
    standardInclusions: overlay.standardInclusions,
    standardExclusions: overlay.standardExclusions,
    trailCashGuide: overlay.trailCashGuide,
    confirmationSteps: overlay.confirmationSteps,
    paymentTerms: overlay.paymentTerms,
    shortNoticePaymentNote: overlay.shortNoticePaymentNote,
    paymentMethods: overlay.paymentMethods,
    cancellationFormula: overlay.cancellationFormula,
    cancellationTiers: overlay.cancellationTiers,
    workedExamples: overlay.workedExamples,
    changeAndRefundClauses: overlay.changeAndRefundClauses,
    statutoryRightsNote: overlay.statutoryRightsNote,
    disruptionClauses: overlay.disruptionClauses,
    insuranceTiers: overlay.insuranceTiers,
    insuranceVerificationNote: overlay.insuranceVerificationNote,
    rescueIntegrityNote: overlay.rescueIntegrityNote,
    evacuationStages: overlay.evacuationStages,
    operationalLimits: overlay.operationalLimits,
    responsePolicy: overlay.responsePolicy,
  };
};

export const getLocalizedSearchOverlay = async (
  locale: SiteLocale
): Promise<SearchLocaleOverlay> => {
  const overlayMod = await searchOverlayLoaders[locale]();

  return overlayMod.default;
};

export const getLocalizedCmsArticles = async (
  locale: SiteLocale
): Promise<CmsLocaleOverlay> => {
  const overlayMod = await cmsOverlayLoaders[locale]();

  return overlayMod.default;
};

export const getLocalizedCollateral = async (
  locale: SiteLocale
): Promise<CollateralLocaleOverlay> => {
  const overlayMod = await collateralOverlayLoaders[locale]();

  return overlayMod.default;
};
