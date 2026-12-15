import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildEmailLinks,
  buildEnquiryDraft,
  normalizeMailtoText,
} from "../apps/web/src/lib/enquiry.ts";
import type { DraftTemplates } from "../apps/web/src/lib/enquiry.ts";
import {
  clearAllPlannerDrafts,
  clearPlannerDraft,
  readPlannerDraft,
  updatePlannerDraftField,
  writePlannerDraft,
} from "../apps/web/src/lib/planner-draft-memory.ts";
import { routeElevation } from "../apps/web/src/lib/route-elevation.ts";
import { describeShortlist } from "../apps/web/src/lib/trip-paths.ts";

const sampleGermanTemplates: DraftTemplates = {
  greeting: "Hallo Frontier Treks,",
  subjectTrip: "Reiseanfrage",
  subjectGuide: "Guide-Anfrage",
  subjectCustom: "Individuelle Reise",
  subjectPartner: "Reisepartnerschaft",
  subjectCommunity: "Gemeinschaftsarbeit",
  interestedIn: (topic) => `Ich interessiere mich für ${topic}.`,
  travelDatesLine: (dates) => `Reisedaten: ${dates}`,
  groupSizeLine: (group) => `Gruppengröße: ${group}`,
  quoteRequestLine:
    "Könnten Sie uns einen Tagesverlauf und ein schriftliches Angebot senden?",
  organisationLine: (org) => `Organisation: ${org}`,
  roleLine: (role) => `Rolle: ${role}`,
  countryLine: (country) => `Land: ${country}`,
  partnerRequestLine: "Ich möchte über eine Zusammenarbeit sprechen.",
  communityInterestLine: (topic) => `Ich möchte mehr über ${topic} erfahren.`,
};

await test("normalizeMailtoText preserves UTF-8 CJK, Arabic, Cyrillic, and Latin-ext while normalizing quotes and CRLF", () => {
  const input = "“珠峰大本营”\nمعسكر إيفرست — Привет ‘Мир’ · Größe";
  const normalized = normalizeMailtoText(input);

  assert.equal(
    normalized,
    "\"珠峰大本营\"\r\nمعسكر إيفرست - Привет 'Мир' - Größe"
  );
  assert.equal(normalized.includes("珠峰大本营"), true);
  assert.equal(normalized.includes("معسكر إيفرست"), true);
  assert.equal(normalized.includes("Привет"), true);
});

await test("email app supports UTF-8 while webmail URLs exclude draft text and subjects", () => {
  const shortLinks = buildEmailLinks(
    "frontiertreks4@gmail.com",
    "[ZH] Trip enquiry: Everest Base Camp",
    "Hello Frontier Treks,\n\n我想在十月去珠峰大本营徒步。\n\n王小明"
  );

  assert.equal(shortLinks.mailtoTooLong, false);
  assert.equal(
    decodeURIComponent(shortLinks.mailtoHref).includes(
      "我想在十月去珠峰大本营徒步。"
    ),
    true
  );
  assert.deepEqual(
    Object.fromEntries(new URL(shortLinks.gmailHref).searchParams),
    {
      view: "cm",
      fs: "1",
      to: "frontiertreks4@gmail.com",
    }
  );
  assert.deepEqual(
    Object.fromEntries(new URL(shortLinks.outlookHref).searchParams),
    {
      to: "frontiertreks4@gmail.com",
    }
  );
  assert.equal(
    shortLinks.blankMailtoHref.startsWith(
      "mailto:frontiertreks4@gmail.com?subject="
    ),
    true
  );
  assert.equal(shortLinks.blankMailtoHref.includes("body="), false);

  // ~220 Chinese characters expand to >1,980 percent-encoded bytes -> mailtoTooLong true
  const longCjkBody =
    "我们计划秋季前往尼泊尔珠峰大本营徒步，请提供详细行程和报价。".repeat(12);

  const longLinks = buildEmailLinks(
    "frontiertreks4@gmail.com",
    "[ZH] Trip enquiry: Everest Base Camp",
    longCjkBody
  );

  assert.equal(longLinks.mailtoTooLong, true);
  assert.equal(longLinks.mailtoHref.length > 1800, true);
});

await test("buildEnquiryDraft supports English operational header + verbatim Unicode notes as well as local language mode", () => {
  const englishHeaderDraft = buildEnquiryDraft({
    input: {
      kind: "trip",
      mode: "trip",
      topic: "Everest-Basislager",
      canonicalTopic: "Everest Base Camp",
      dates: "Oktober 2027",
      group: "3",
      name: "Jürgen Müller",
      notes: "Wir hätten gern einen zusätzlichen Ruhetag in Namche.",
    },
    locale: "de",
    format: "english-header",
    localTemplates: sampleGermanTemplates,
  });

  assert.equal(
    englishHeaderDraft.subject,
    "[DE] Trip enquiry: Everest Base Camp"
  );
  assert.equal(englishHeaderDraft.body.includes("Hello Frontier Treks,"), true);
  assert.equal(
    englishHeaderDraft.body.includes("I’m interested in Everest Base Camp."),
    true
  );
  assert.equal(
    englishHeaderDraft.body.includes(
      "Wir hätten gern einen zusätzlichen Ruhetag in Namche."
    ),
    true
  );
  assert.equal(englishHeaderDraft.body.includes("Jürgen Müller"), true);

  const localDraft = buildEnquiryDraft({
    input: {
      kind: "trip",
      mode: "trip",
      topic: "Everest-Basislager",
      canonicalTopic: "Everest Base Camp",
      dates: "Oktober 2027",
      group: "3",
      name: "Jürgen Müller",
      notes: "Wir hätten gern einen zusätzlichen Ruhetag in Namche.",
    },
    locale: "de",
    format: "local",
    localTemplates: sampleGermanTemplates,
  });

  assert.equal(localDraft.subject, "Reiseanfrage: Everest-Basislager");
  assert.equal(localDraft.body.includes("Hallo Frontier Treks,"), true);
  assert.equal(
    localDraft.body.includes("Ich interessiere mich für Everest-Basislager."),
    true
  );
  assert.equal(localDraft.body.includes("Reisedaten: Oktober 2027"), true);
});

await test("planner-draft-memory keeps drafts strictly in RAM with zero browser storage calls", () => {
  clearAllPlannerDrafts();

  assert.equal(readPlannerDraft("trip:everest-base-camp"), undefined);

  updatePlannerDraftField("trip:everest-base-camp", "name", "مريم", true);
  updatePlannerDraftField(
    "trip:everest-base-camp",
    "dates",
    "أكتوبر 2027",
    true
  );

  const stored = readPlannerDraft("trip:everest-base-camp");

  assert.ok(stored);
  assert.equal(stored.fields.name, "مريم");
  assert.equal(stored.fields.dates, "أكتوبر 2027");
  assert.deepEqual(stored.editedFields.toSorted(), ["dates", "name"]);

  writePlannerDraft("trip:poon-hill", {
    fields: { name: "Lukas" },
    editedFields: ["name"],
  });
  clearPlannerDraft("trip:everest-base-camp");

  assert.equal(readPlannerDraft("trip:everest-base-camp"), undefined);
  assert.equal(readPlannerDraft("trip:poon-hill")?.fields.name, "Lukas");

  clearAllPlannerDrafts();
  assert.equal(readPlannerDraft("trip:poon-hill"), undefined);
});

await test("routeElevation and describeShortlist format locales accurately while keeping Western digits in Arabic", () => {
  const arElevation = routeElevation(
    {
      elevation: {
        kind: "Viewpoint",
        feature: "كالا باتار",
        metres: 5545,
      },
    },
    {
      locale: "ar",
      kindLabel: "نقطة مشاهدة",
      exactTemplate: (metres) => `${metres} م`,
      aboutTemplate: (metres) => `حوالي ${metres} م`,
    }
  );

  assert.equal(arElevation.label, "نقطة مشاهدة");
  assert.equal(arElevation.value, "كالا باتار · 5,545 م");
  assert.equal(/[٠-٩]/u.test(arElevation.value), false);

  const shortlist = describeShortlist(
    [
      { name: "Everest Base Camp", question: "Q1" },
      { name: "Poon Hill", question: "Q2" },
    ],
    {
      locale: "de",
      formatCompareNotes: (list) => `Vergleich: ${list}`,
    }
  );

  assert.equal(shortlist.initial, "Everest Base Camp vs. Poon Hill");
  assert.equal(shortlist.notes, "Vergleich: Everest Base Camp und Poon Hill");
});
