import type { RegionId } from "../lib/canonical-ids.ts";

export interface TripTextOverlay {
  name: string;
  landmark: string;
  elevationFeature: string;
  angle?: string;
  summary: string;
  stages: string[][];
  preparation: string;
  includes: string[];
  excludes: string[];
  question: string;
  caveat?: string;
}

export type TripsLocaleOverlay = Record<string, TripTextOverlay>;

export interface RegionTextOverlay {
  name: string;
  locationLabel: string;
  planCta: string;
  headline: string;
  intro: string;
  choice: string;
  question: string;
}

export type RegionsLocaleOverlay = Record<RegionId, RegionTextOverlay>;

export interface StoryTextOverlay {
  title: string;
  intro: string;
  imageAlt?: string;
  sections: { title: string; body: string }[];
  action: string;
}

export type CompanyLocaleOverlay = Record<string, StoryTextOverlay>;

export interface StatutoryTextOverlay {
  title: string;
  authority: string;
  parentBody: string;
  legalBasis: string;
  scopeSummary: string;
  statusLabel: string;
  verificationHint: string;
  authorityLinkLabel: string;
}

export interface AffiliationTextOverlay {
  name: string;
  bodyType: string;
  whatItDoes: string;
  whyItMatters: string;
  statusLabel: string;
  officialLinkLabel: string;
}

export interface VaultSlotTextOverlay {
  categoryLabel: string;
  title: string;
  issuingBody: string;
  purposeForReviewers: string;
  expectedFormat: string;
  statusLabel: string;
}

export interface GuideTextOverlay {
  role: string;
  baseRegion: string;
  confirmedSummary: string;
  confirmedFocus: string[];
  confirmationNote: string;
  dotLicenceStatusLabel: string;
  alpineStatusLabel: string;
  firstAidStatusLabel: string;
  languagesStatusLabel: string;
}

export interface CredentialsLocaleOverlay {
  pendingRecordLabel: string;
  companyIdentity: {
    guidingRootsNote: string;
    incorporationStatusLabel: string;
    sisterOrganisation: {
      location: string;
      relationshipNote: string;
      financialBoundaryNote: string;
    };
  };
  legalRegistrations: Record<string, StatutoryTextOverlay>;
  operatingLicences: Record<string, StatutoryTextOverlay>;
  tourismBoardRecord: StatutoryTextOverlay;
  industryAffiliations: Record<string, AffiliationTextOverlay>;
  documentVaultSlots: Record<string, VaultSlotTextOverlay>;
  guideCredentials: Record<string, GuideTextOverlay>;
  verificationSteps: { title: string; body: string }[];
}

export interface PoliciesLocaleOverlay {
  policyPageMeta: {
    title: string;
    description: string;
    eyebrow: string;
    intro: string;
  };
  policyAnchors: Record<string, string>;
  atAGlance: { topic: string; summary: string; detail: string }[];
  pricingBasisPoints: { title: string; body: string }[];
  pricingBands: {
    category: string;
    tier: string;
    examples: string;
    duration: string;
    bandUsd: string;
    basis: string;
    assumptions: string;
  }[];
  standardInclusions: string[];
  standardExclusions: string[];
  trailCashGuide: {
    title: string;
    summary: string;
    items: string[];
  };
  confirmationSteps: { title: string; body: string }[];
  paymentTerms: {
    category: string;
    deposit: string;
    balanceDue: string;
    rationale: string;
  }[];
  shortNoticePaymentNote: string;
  paymentMethods: {
    name: string;
    availability: string;
    fees: string;
    notes: string;
  }[];
  cancellationFormula: {
    headline: string;
    intro: string;
    steps: string[];
  };
  cancellationTiers: {
    category: string;
    subtitle: string;
    windows: { notice: string; fee: string }[];
  }[];
  workedExamples: {
    title: string;
    scenario: string;
    steps: string[];
    outcome: string;
  }[];
  changeAndRefundClauses: { title: string; body: string }[];
  statutoryRightsNote: string;
  disruptionClauses: { title: string; body: string }[];
  insuranceTiers: {
    tier: string;
    elevation: string;
    examples: string;
    medicalMinimum: string;
    evacuationMinimum: string;
    policyWording: string;
  }[];
  insuranceVerificationNote: string;
  rescueIntegrityNote: string;
  evacuationStages: { step: string; title: string; body: string }[];
  operationalLimits: string[];
  responsePolicy: {
    target: string;
    hours: string;
    closedNote: string;
    complexNote: string;
    urgentNote: string;
  };
}

export interface SearchEditorialOverlay {
  href: string;
  name: string;
  note: string;
  aliases: string[];
}

export interface SearchLocaleOverlay {
  groupTitles: {
    trips: string;
    regions: string;
    editorial: string;
  };
  editorialItems: SearchEditorialOverlay[];
  regionExtraAliases: Partial<Record<RegionId, string[]>>;
}

export interface CmsArticleOverlay {
  title: string;
  summary: string;
  illustrationAlt: string;
  seoTitle?: string;
  seoDescription?: string;
  sections: string[][];
}

export interface CmsLocaleOverlay {
  about: CmsArticleOverlay;
  "travel-guide": CmsArticleOverlay;
}

export interface CollateralLocaleOverlay {
  planningBrief: {
    documentTitle: string;
    headerTagline: string;
    heading: string;
    intro: string;
    sectionCompare: string;
    firstChoice: string;
    anotherOption: string;
    mostLikeToSee: string;
    sectionDays: string;
    earliestArrival: string;
    latestDeparture: string;
    daysForRoute: string;
    daysBuffer: string;
    sectionGroup: string;
    yourName: string;
    travellerCount: string;
    recentWalks: string;
    paceAndSupport: string;
    sectionDecide: string;
    questionsPrompt: string;
    asideHeading: string;
    asideBody: string;
    replyLanguageNote: string;
  };
  shareCard: {
    siteHeading: string;
    siteSubtitle: string;
    illustrationCredit: string;
    socialAlt: string;
  };
}
