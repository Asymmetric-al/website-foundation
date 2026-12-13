import type { SiteLocale } from "../i18n/locales.ts";

export type EnquiryFormatMode = "english-header" | "local";

export type TripEnquiryMode = "custom" | "guide" | "trip";

export interface DraftTemplates {
  greeting: string;
  subjectTrip: string;
  subjectGuide: string;
  subjectCustom: string;
  subjectPartner: string;
  subjectCommunity: string;
  interestedIn: (topic: string) => string;
  travelDatesLine: (dates: string) => string;
  groupSizeLine: (group: string) => string;
  quoteRequestLine: string;
  organisationLine: (organisation: string) => string;
  roleLine: (role: string) => string;
  countryLine: (country: string) => string;
  partnerRequestLine: string;
  communityInterestLine: (topic: string) => string;
}

export interface TripEnquiryInput {
  kind: "trip";
  mode: TripEnquiryMode;
  topic: string;
  canonicalTopic?: string;
  dates: string;
  group: string;
  name: string;
  notes: string;
}

export interface PartnerEnquiryInput {
  kind: "partner";
  organisation: string;
  role: string;
  country: string;
  name: string;
  notes: string;
}

export interface CommunityEnquiryInput {
  kind: "community";
  topic: string;
  name: string;
  notes: string;
}

export type EnquiryInput =
  | TripEnquiryInput
  | PartnerEnquiryInput
  | CommunityEnquiryInput;

export interface BuiltEnquiryDraft {
  subject: string;
  body: string;
}

export interface EmailHandoffLinks {
  mailtoHref: string;
  blankMailtoHref: string;
  gmailHref: string;
  outlookHref: string;
  mailtoTooLong: boolean;
  webmailTooLong: boolean;
}

const englishTemplates: DraftTemplates = {
  greeting: "Hello Frontier Treks,",
  subjectTrip: "Trip enquiry",
  subjectGuide: "Guide enquiry",
  subjectCustom: "Custom trip",
  subjectPartner: "Travel partnership",
  subjectCommunity: "Community work",
  interestedIn: (topic) => `I’m interested in ${topic}.`,
  travelDatesLine: (dates) => `Travel dates: ${dates}`,
  groupSizeLine: (group) => `Group size: ${group}`,
  quoteRequestLine:
    "Could you send a suggested day-by-day itinerary, guide availability and an itemised written quote?",
  organisationLine: (organisation) => `Organisation: ${organisation}`,
  roleLine: (role) => `Role: ${role}`,
  countryLine: (country) => `Country: ${country}`,
  partnerRequestLine: "I would like to discuss working together.",
  communityInterestLine: (topic) =>
    `I would like to learn more about ${topic}.`,
};

const replaceSmartPunctuation = (value: string): string =>
  value
    .normalize("NFC")
    .replaceAll(/[‘’]/gu, "'")
    .replaceAll(/[“”]/gu, '"')
    .replaceAll(/[–—]/gu, "-")
    .replaceAll("·", "-");

export const normalizeMailtoText = (value: string): string =>
  replaceSmartPunctuation(value).replaceAll(/\r\n|\r|\n/gu, "\r\n");

export const normalizeSingleLine = (value: string): string =>
  replaceSmartPunctuation(value)
    .replaceAll(/[\r\n]+/gu, " ")
    .trim();

export const buildEmailLinks = (
  to: string,
  subject: string,
  body: string
): EmailHandoffLinks => {
  const safeSubject = normalizeSingleLine(subject);
  const safeBody = normalizeMailtoText(body);

  const encodedSubject = encodeURIComponent(safeSubject);
  const encodedBody = encodeURIComponent(safeBody);
  const encodedTo = encodeURIComponent(to);

  const mailtoHref = `mailto:${to}?subject=${encodedSubject}&body=${encodedBody}`;
  const blankMailtoHref = `mailto:${to}?subject=${encodedSubject}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodedTo}&subject=${encodedSubject}&body=${encodedBody}`;

  return {
    mailtoHref,
    blankMailtoHref,
    gmailHref,
    outlookHref,
    mailtoTooLong: mailtoHref.length > 1800,
    webmailTooLong: gmailHref.length > 2000 || outlookHref.length > 2000,
  };
};

const subjectPrefixForTrip = (
  mode: TripEnquiryMode,
  templates: DraftTemplates
): string => {
  if (mode === "guide") {
    return templates.subjectGuide;
  }

  if (mode === "custom") {
    return templates.subjectCustom;
  }

  return templates.subjectTrip;
};

export interface BuildEnquiryDraftOptions {
  input: EnquiryInput;
  locale: SiteLocale;
  format: EnquiryFormatMode;
  localTemplates?: DraftTemplates;
}

export const buildEnquiryDraft = ({
  input,
  locale,
  format,
  localTemplates,
}: BuildEnquiryDraftOptions): BuiltEnquiryDraft => {
  const useEnglishHeader = locale === "en" || format === "english-header";

  const templates = useEnglishHeader
    ? englishTemplates
    : (localTemplates ?? englishTemplates);

  const tagPrefix =
    useEnglishHeader && locale !== "en" ? `[${locale.toUpperCase()}] ` : "";

  if (input.kind === "partner") {
    const organisation = input.organisation.trim();
    const noteLine = input.notes.trim();

    const lines = [
      templates.greeting,
      "",
      templates.organisationLine(organisation),
      templates.roleLine(input.role.trim()),
      templates.countryLine(input.country.trim()),
      templates.partnerRequestLine,
    ];

    if (noteLine !== "") {
      lines.push("", noteLine);
    }

    lines.push("", input.name.trim());

    const baseSubject = organisation
      ? `${templates.subjectPartner}: ${organisation}`
      : templates.subjectPartner;

    return {
      subject: `${tagPrefix}${baseSubject}`.replaceAll(/[\r\n]+/gu, " "),
      body: lines.join("\n"),
    };
  }

  if (input.kind === "community") {
    const topic = input.topic.trim();
    const noteLine = input.notes.trim();

    const lines = [
      templates.greeting,
      "",
      templates.communityInterestLine(topic),
    ];

    if (noteLine !== "") {
      lines.push("", noteLine);
    }

    lines.push("", input.name.trim());

    const baseSubject = topic
      ? `${templates.subjectCommunity}: ${topic}`
      : templates.subjectCommunity;

    return {
      subject: `${tagPrefix}${baseSubject}`.replaceAll(/[\r\n]+/gu, " "),
      body: lines.join("\n"),
    };
  }

  const rawTopic = input.topic.trim();

  const routingTopic =
    useEnglishHeader &&
    locale !== "en" &&
    input.canonicalTopic !== undefined &&
    input.canonicalTopic.trim() !== ""
      ? input.canonicalTopic.trim()
      : rawTopic;

  const noteLine = input.notes.trim();
  const includeQuoteLine = input.mode !== "guide";

  const lines = [
    templates.greeting,
    "",
    templates.interestedIn(routingTopic),
    templates.travelDatesLine(input.dates.trim()),
    templates.groupSizeLine(input.group.trim()),
  ];

  if (noteLine !== "") {
    lines.push("", noteLine);
  }

  if (includeQuoteLine) {
    lines.push("", templates.quoteRequestLine);
  }

  lines.push("", input.name.trim());

  const subjectRoot = subjectPrefixForTrip(input.mode, templates);

  const baseSubject = routingTopic
    ? `${subjectRoot}: ${routingTopic}`
    : subjectRoot;

  return {
    subject: `${tagPrefix}${baseSubject}`.replaceAll(/[\r\n]+/gu, " "),
    body: lines.join("\n"),
  };
};
