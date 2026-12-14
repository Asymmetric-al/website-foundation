import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import type {
  CmsLocaleOverlay,
  CollateralLocaleOverlay,
  CompanyLocaleOverlay,
  CredentialsLocaleOverlay,
  PoliciesLocaleOverlay,
  RegionsLocaleOverlay,
  RegionTextOverlay,
  SearchLocaleOverlay,
  TripsLocaleOverlay,
} from "../../apps/web/src/i18n/content-types.ts";
import { stories } from "../../apps/web/src/lib/company.ts";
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
} from "../../apps/web/src/lib/credentials.ts";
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
} from "../../apps/web/src/lib/policies.ts";
import { locationName, regionalNotes } from "../../apps/web/src/lib/regions.ts";
import { searchGroups } from "../../apps/web/src/lib/search-index.ts";
import { trips } from "../../apps/web/src/lib/trips.ts";

const outDir = path.resolve("apps/web/src/i18n/content/en");

mkdirSync(outDir, { recursive: true });

type ExtractedOverlay =
  | CmsLocaleOverlay
  | CollateralLocaleOverlay
  | CompanyLocaleOverlay
  | CredentialsLocaleOverlay
  | PoliciesLocaleOverlay
  | Record<string, RegionTextOverlay>
  | RegionsLocaleOverlay
  | SearchLocaleOverlay
  | TripsLocaleOverlay;

const writeJson = (name: string, data: ExtractedOverlay) => {
  writeFileSync(
    path.join(outDir, name),
    `${JSON.stringify(data, null, 2)}\n`,
    "utf-8"
  );
};

// 1. Trips
const tripsOverlay: TripsLocaleOverlay = {};

for (const trip of trips) {
  const entry = {
    name: trip.name,
    landmark: trip.landmark,
    elevationFeature: trip.elevation.feature,
    summary: trip.summary,
    stages: trip.stages,
    preparation: trip.preparation,
    includes: trip.includes,
    excludes: trip.excludes,
    question: trip.question,
  };

  const overlayEntry: TripsLocaleOverlay[string] = entry;

  if (trip.angle !== undefined) {
    overlayEntry.angle = trip.angle;
  }

  if (trip.caveat !== undefined) {
    overlayEntry.caveat = trip.caveat;
  }

  tripsOverlay[trip.slug] = overlayEntry;
}

writeJson("trips.json", tripsOverlay);

// 2. Regions
const planRegionCta = (name: string) =>
  `Plan ${/^[AEIOU]/u.test(name) ? "an" : "a"} ${name} trip`;

const regionsOverlay: Record<string, RegionTextOverlay> = {};

for (const note of regionalNotes) {
  regionsOverlay[note.id] = {
    name: note.name,
    locationLabel: locationName(note.id),
    planCta: planRegionCta(note.name),
    headline: note.headline,
    intro: note.intro,
    choice: note.choice,
    question: note.question,
  };
}

writeJson("regions.json", regionsOverlay);

// 3. Company stories
const companyOverlay: CompanyLocaleOverlay = {};

for (const story of stories) {
  const entry: CompanyLocaleOverlay[string] = {
    title: story.title,
    intro: story.intro,
    sections: story.sections,
    action: story.action,
  };

  if (story.imageAlt !== undefined) {
    entry.imageAlt = story.imageAlt;
  }

  companyOverlay[story.slug] = entry;
}

writeJson("company.json", companyOverlay);

// 4. Credentials
const pickStatutory = (record: (typeof legalRegistrations)[number]) => ({
  title: record.title,
  authority: record.authority,
  parentBody: record.parentBody,
  legalBasis: record.legalBasis,
  scopeSummary: record.scopeSummary,
  statusLabel: record.statusLabel,
  verificationHint: record.verificationHint,
  authorityLinkLabel: record.authorityLinkLabel,
});

const credentialsOverlay: CredentialsLocaleOverlay = {
  pendingRecordLabel,
  companyIdentity: {
    guidingRootsNote: companyIdentity.guidingRootsNote,
    incorporationStatusLabel: companyIdentity.incorporationStatusLabel,
    sisterOrganisation: {
      location: companyIdentity.sisterOrganisation.location,
      relationshipNote: companyIdentity.sisterOrganisation.relationshipNote,
      financialBoundaryNote:
        companyIdentity.sisterOrganisation.financialBoundaryNote,
    },
  },
  legalRegistrations: Object.fromEntries(
    legalRegistrations.map((record) => [record.id, pickStatutory(record)])
  ),
  operatingLicences: Object.fromEntries(
    operatingLicences.map((record) => [record.id, pickStatutory(record)])
  ),
  tourismBoardRecord: pickStatutory(tourismBoardRecord),
  industryAffiliations: Object.fromEntries(
    industryAffiliations.map((item) => [
      item.id,
      {
        name: item.name,
        bodyType: item.bodyType,
        whatItDoes: item.whatItDoes,
        whyItMatters: item.whyItMatters,
        statusLabel: item.statusLabel,
        officialLinkLabel: item.officialLinkLabel,
      },
    ])
  ),
  documentVaultSlots: Object.fromEntries(
    documentVaultSlots.map((slot) => [
      slot.id,
      {
        categoryLabel: slot.category,
        title: slot.title,
        issuingBody: slot.issuingBody,
        purposeForReviewers: slot.purposeForReviewers,
        expectedFormat: slot.expectedFormat,
        statusLabel: slot.statusLabel,
      },
    ])
  ),
  guideCredentials: Object.fromEntries(
    guideCredentials.map((guide) => [
      guide.id,
      {
        role: guide.role,
        baseRegion: guide.baseRegion,
        confirmedSummary: guide.confirmedSummary,
        confirmedFocus: guide.confirmedFocus,
        confirmationNote: guide.confirmationNote,
        dotLicenceStatusLabel: guide.dotTrekkingLicence.statusLabel,
        alpineStatusLabel: guide.alpineAndClimbingCredentials.statusLabel,
        firstAidStatusLabel: guide.firstAidAndSafetyTraining.statusLabel,
        languagesStatusLabel: guide.spokenLanguages.statusLabel,
      },
    ])
  ),
  verificationSteps,
};

writeJson("credentials.json", credentialsOverlay);

// 5. Policies
const policiesOverlay: PoliciesLocaleOverlay = {
  policyPageMeta: {
    title: policyPageMeta.title,
    description: policyPageMeta.description,
    eyebrow: policyPageMeta.eyebrow,
    intro: policyPageMeta.intro,
  },
  policyAnchors: Object.fromEntries(
    policyAnchors.map((anchor) => [anchor.id, anchor.label])
  ),
  atAGlance: atAGlance.map(({ topic, summary, detail }) => ({
    topic,
    summary,
    detail,
  })),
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

writeJson("policies.json", policiesOverlay);

// 6. Search editorial & region aliases
const [tripsGroup, regionsGroup, editorialGroup] = searchGroups;

const searchOverlay: SearchLocaleOverlay = {
  groupTitles: {
    trips: tripsGroup?.title ?? "Trips",
    regions: regionsGroup?.title ?? "Regions",
    editorial: editorialGroup?.title ?? "Travel and team",
  },
  editorialItems: (editorialGroup?.items ?? []).map(
    ({ href, name, note, aliases }) => ({
      href,
      name,
      note,
      aliases,
    })
  ),
  regionExtraAliases: {
    china: ["Xinjiang", "Pamirs", "Kashgar"],
    tibet: ["Lhasa", "CTMA", "Kerung"],
    pakistan: ["Karakoram", "Baltoro", "Skardu"],
  },
};

writeJson("search.json", searchOverlay);

// 7. CMS articles (matching apps/web/src/cms/seed.ts)
const cmsOverlay: CmsLocaleOverlay = {
  about: {
    title: "About Frontier Treks",
    summary:
      "We’re a Kathmandu-based trekking, peak-climbing and expedition team rooted in Boudha-6—planning honest, personally paced journeys across Nepal and the wider Himalaya directly with the people walking beside you.",
    illustrationAlt:
      "Prayer flags fan out from the golden spire of Boudha stupa above Kathmandu rooftops.",
    sections: [
      [
        "A route starts with a real conversation",
        "Tell us about a walk you loved, who is travelling with you and the days you have. A photographer hoping to linger for morning light in a village and a climber preparing for Island Peak (Imja Tse) might begin on the same valley trail, yet their days should look very different. Planning directly with our Boudha office means your schedule fits your group—not a copy-paste brochure.",
      ],
      [
        "Rooted in Kathmandu and Nepal’s high valleys",
        "Our founder, Phurpu AB, traces his guiding career back to his first climb of Island Peak in 1989. Alongside our guiding team—including senior guides with roots in Sankhuwasabha and the Makalu region—we plan 54 published routes across Nepal, Pakistan, Tibet and Xinjiang, from 10-day foothill walks to 6,000 m peaks and high-altitude expedition enquiries.",
      ],
      [
        "Time in the valleys, not just the passes",
        "For many travellers, a Himalayan trip is as much about the villages, monasteries and tea-shop conversations between the peaks as the high point itself. Whether you want an extra acclimatisation day, a quieter off-road trail, a cultural walk in the Kathmandu Valley or a homestay, bring it up while we shape your route together.",
      ],
      [
        "Business As Mission and community ties",
        "We describe our approach as “Business As Mission”. Travellers of every background and belief are warmly welcomed on our trails with zero religious expectation. At the same time, our faith and lifelong ties to Bhotkhola shape how we work and why we stay connected with Reaching Himalayas Center (RHC), a separate local organisation supporting schooling, livelihoods and practical care in high-valley communities.",
      ],
      [
        "Clear plans and open records before you book",
        "Every enquiry starts with an editable email draft you send directly from your own inbox—no forced checkout and no obligation. Before you commit, we put your day-by-day stages, sleeping elevations, inclusions, extras and change terms in writing, and we’re glad to share company registration records, guide details or references on request.",
      ],
    ],
  },
  "travel-guide": {
    title: "Nepal travel guide",
    summary:
      "Plain-spoken help for choosing the right Himalayan route, timing your flights and acclimatisation, reading beyond broad difficulty labels, and knowing what belongs in a written quote.",
    illustrationAlt:
      "A stone trail passes a white stupa beneath the snow peaks of Langtang Valley.",
    sections: [
      [
        "Start with the days you actually have",
        "Count your arrival day, departure day and weather buffer days before choosing a trail. With 8 to 10 days, compare Poon Hill (a foothill ridge walk above Ghorepani with sweeping views of Dhaulagiri and the Annapurnas, plus steep stone steps), Mardi Himal (a short high ridge beneath Machhapuchhre) and Langtang Valley (a single deep valley reached by road from Kathmandu with no domestic flight risk). With two to three weeks, compare classic Everest Base Camp, quieter Gokyo Lakes, Annapurna Base Camp, or the high-pass circuits of Annapurna and Manaslu.",
      ],
      [
        "Seasons, rain shadows and road vs. foot trails",
        "Spring (March–May) brings blooming rhododendrons to the foothills and active climbing seasons on 6,000 m to 8,000 m peaks. Autumn (late September–November) follows the monsoon with crisp mountain visibility across Khumbu, Annapurna and Manaslu. Upper Mustang and Dolpo sit in the rain shadow of both the Annapurna and Dhaulagiri ranges, making them viable even during summer monsoon months. Because motorable roads now reach parts of the Annapurna Circuit and Upper Mustang, ask us how we keep your days on quieter foot trails.",
      ],
      [
        "Lukla flights, Manthali (Ramechhap) and weather buffer days",
        "Mountain airstrips such as Lukla, Jomsom and Juphal depend heavily on morning visibility and wind. During peak spring and autumn seasons, many Lukla flights operate from Manthali Airport (Ramechhap)—roughly a four-to-five-hour early-morning drive from Kathmandu—rather than directly from Tribhuvan Airport. Always build at least two buffer days in Kathmandu at the end of a flight-dependent trek before your international flight home, and ask how extra nights or helicopter alternatives are handled if clouds hold flights back.",
      ],
      [
        "Read beyond the grade: walking vs. climbing vs. expeditions",
        "A single word like “Moderate” or “Difficult” never tells the full story. Compare activity tier first: Trekking stays on walking trails and high passes (with either teahouse lodges or tented camps); Peak climbing (5,600–6,600 m) adds glacier travel, crampons, fixed ropes and pre-dawn snow starts—even on routes called “trekking peaks”; Expeditions (6,800–8,849 m) require multi-week base-camp logistics and verified high-altitude experience. For example, on Everest choose EBC for the classic trail and Kala Patthar viewpoint, Gokyo for turquoise lakes and Cho La, or Three Passes for sustained 5,300 m+ crossings; among 6,000 m peaks, Mera Peak tests high-altitude glacier endurance, Island Peak adds a steeper fixed-line headwall, and Lobuche East brings sharper rock-and-snow ridge climbing (ask whether your plan finishes at the false ridge top or true summit).",
      ],
      [
        "Acclimatisation, altitude decisions and insurance",
        "Overnight sleeping elevation matters far more than a brief daytime high point. Well-paced itineraries follow a gradual “walk high, sleep low” rhythm with dedicated rest days (such as Namche Bazaar and Dingboche in the Khumbu). No honest guide guarantees a summit, pass crossing or helicopter landing—health, weather and trail conditions always come first, and turning back early is sound mountain judgment. Carry travel insurance that explicitly covers high-altitude trekking or climbing up to your route’s maximum elevation, emergency evacuation and your insurer’s pre-authorisation steps.",
      ],
      [
        "Guides, porters and regional permit rules",
        "A licensed trekking guide manages pacing, route choices, lodge coordination and altitude awareness; porters carry main duffel bags so you walk with a lighter daypack; climbing Sherpas lead technical rope and high-camp stages. Permit rules vary by region: Restricted Areas—including Manaslu, Tsum Valley, Nar Phu, Upper Mustang, Dolpo and Kanchenjunga—require agency-arranged Restricted Area Permits (RAPs) and a licensed guide, alongside national park or conservation permits.",
      ],
      [
        "What to check in a quote—and what to budget in cash on the trail",
        "Ask for an itemised written quote naming currency, start and finish points in Nepal, domestic flights or road transfers, accommodation, meals, permits, guide and porter arrangements, and written change or cancellation terms. Also budget trail-side cash in Nepali rupees for typical personal extras that lodges charge separately: hot showers, battery charging, Wi-Fi, boiled drinking water, lunches and dinners in Kathmandu or Pokhara, and customary staff tips (plus climbing Sherpa summit bonuses on peaks and expeditions).",
      ],
      [
        "Respect on the trail",
        "Ask before photographing people or entering monastery courtyards, walk clockwise around stupas and mani walls, and follow local customs in sacred areas such as Tsum Valley’s non-violence zone or Muktinath’s shrines. Leave unhurried room in your day to stop at a tea shop—that is often where the mountains feel closest.",
      ],
    ],
  },
};

writeJson("cms.json", cmsOverlay);

// 8. Collateral
const collateralOverlay: CollateralLocaleOverlay = {
  planningBrief: {
    documentTitle: "Nepal trip planning brief | Frontier Treks",
    headerTagline: "Himalayas  /  Group planning sheet",
    heading: "Plan your Himalayan trip",
    intro:
      "Use this one-page sheet with your group before requesting a quote. Leave anything you’re unsure about open and bring it up when you write.",
    sectionCompare: "Pick two routes to compare",
    firstChoice: "First choice or region",
    anotherOption: "Another option",
    mostLikeToSee: "What would you most like to see or do?",
    sectionDays: "Count your days in Nepal",
    earliestArrival: "Earliest arrival in Kathmandu",
    latestDeparture: "Latest departure from Kathmandu",
    daysForRoute: "Days available for the route",
    daysBuffer: "Days to keep free for changes",
    sectionGroup: "Describe your group",
    yourName: "Your name",
    travellerCount: "Number of travellers",
    recentWalks: "Recent walks or climbs, including the longest day on foot",
    paceAndSupport:
      "Preferred pace, rest days and any support you’d like to discuss",
    sectionDecide: "What would help you decide?",
    questionsPrompt: "Questions about the route, travel arrangements or cost",
    asideHeading: "Send your notes directly to our Kathmandu team",
    asideBody:
      "Share your shortlist, dates and group size to request a day-by-day itinerary with walking hours, sleeping elevations and an itemised written quote showing what is included and what stays extra.",
    replyLanguageNote: "Our Boudha, Kathmandu office replies in English.",
  },
  shareCard: {
    siteHeading: "Nepal",
    siteSubtitle: "Treks, climbs & expeditions",
    illustrationCredit: "AI-generated illustration",
    socialAlt: "Frontier Treks, Himalayan treks, climbs and expeditions",
  },
};

writeJson("collateral.json", collateralOverlay);

process.stdout.write(
  `Extracted 8 English domain overlays to ${outDir} (${trips.length} trips, ${regionalNotes.length} regions, ${stories.length} stories).\n`
);
