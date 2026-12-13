import { contact } from "./contact.ts";

export type RecordStatus = "verified" | "awaiting-record" | "not-applicable";

export type StatutoryCategory = "legal-registration" | "government-licence";

export type VaultCategory =
  | "Corporate & tax"
  | "Operating licence"
  | "Association"
  | "Insurance & banking";

export interface CompanyIdentity {
  legalName: string;
  tradingName: string;
  officeAddress: string;
  email: string;
  phone: string;
  guidingRootsNote: string;
  incorporationDate: string | null;
  incorporationStatusLabel: string;
  sisterOrganisation: {
    name: string;
    location: string;
    relationshipNote: string;
    financialBoundaryNote: string;
  };
}

export interface StatutoryRecord {
  id: string;
  category: StatutoryCategory;
  title: string;
  authority: string;
  parentBody: string;
  legalBasis: string;
  scopeSummary: string;
  status: RecordStatus;
  statusLabel: string;
  recordNumber: string | null;
  issuedOn: string | null;
  validThrough: string | null;
  verificationHint: string;
  authorityUrl: string;
  authorityLinkLabel: string;
}

export interface IndustryAffiliation {
  id: string;
  acronym: string;
  name: string;
  bodyType: string;
  isGovernmentLicence: false;
  whatItDoes: string;
  whyItMatters: string;
  status: RecordStatus;
  statusLabel: string;
  membershipId: string | null;
  validThrough: string | null;
  badgeAssetPath: string | null;
  canDisplayBadge: boolean;
  officialUrl: string;
  officialLinkLabel: string;
}

export interface DocumentVaultSlot {
  id: string;
  category: VaultCategory;
  title: string;
  issuingBody: string;
  purposeForReviewers: string;
  expectedFormat: string;
  status: "published" | "awaiting-record";
  statusLabel: string;
  documentUrl: string | null;
  lastVerifiedOn: string | null;
}

export interface GuideLicenceSlot {
  status: RecordStatus;
  statusLabel: string;
  licenceNumber: string | null;
  validThrough: string | null;
}

export interface GuideListSlot {
  status: RecordStatus;
  statusLabel: string;
  items: string[];
}

export interface GuideCredentialRecord {
  id: string;
  name: string;
  role: string;
  baseRegion: string;
  confirmedSummary: string;
  confirmedFocus: string[];
  confirmationNote: string;
  dotTrekkingLicence: GuideLicenceSlot;
  alpineAndClimbingCredentials: GuideListSlot;
  firstAidAndSafetyTraining: GuideListSlot;
  spokenLanguages: GuideListSlot;
}

export const pendingRecordLabel = "Pending Kathmandu record";

export const companyIdentity: CompanyIdentity = {
  legalName: "Frontier Treks & Expedition Pvt. Ltd.",
  tradingName: "Frontier Treks",
  officeAddress: contact.address,
  email: contact.email,
  phone: contact.phone,
  guidingRootsNote:
    "Founder Phurpu AB traces his guiding career and first climb of Island Peak (Imja Tse) back to 1989.",
  incorporationDate: null,
  incorporationStatusLabel: pendingRecordLabel,
  sisterOrganisation: {
    name: "Reaching Himalayas Center (RHC)",
    location: "Linggam, Bhotkhola (Sankhuwasabha)",
    relationshipNote:
      "Frontier Treks & Expedition Pvt. Ltd. is our commercial trekking, peak-climbing and expedition company in Boudha-6, Kathmandu. Reaching Himalayas Center (RHC) is a separate local organisation focused on schooling, livelihoods and practical care in remote Himalayan valleys.",
    financialBoundaryNote:
      "We keep company registration, tax records and commercial trip agreements strictly separate from RHC’s governance and accounts, and we do not publish unverified donation percentages or imply a fixed per-booking charitable transfer.",
  },
};

export const legalRegistrations: StatutoryRecord[] = [
  {
    id: "ocr-incorporation",
    category: "legal-registration",
    title: "Company Registration Certificate (Pvt. Ltd.)",
    authority: "Office of the Company Registrar (OCR)",
    parentBody:
      "Ministry of Industry, Commerce and Supplies, Government of Nepal",
    legalBasis: "Companies Act, 2063 BS (2006)",
    scopeSummary:
      "Incorporates Frontier Treks & Expedition Pvt. Ltd. as a registered Nepali private limited company with approved tourism and trekking company objectives.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    recordNumber: null,
    issuedOn: null,
    validThrough: null,
    verificationHint:
      "Check that the incorporated legal name matches our written quote, booking agreement and corporate bank account before transferring any deposit.",
    authorityUrl: "https://www.ocr.gov.np/",
    authorityLinkLabel: "Office of the Company Registrar (ocr.gov.np)",
  },
  {
    id: "ird-pan-vat",
    category: "legal-registration",
    title: "PAN / VAT Registration & Tax Clearance",
    authority: "Inland Revenue Department (IRD)",
    parentBody: "Ministry of Finance, Government of Nepal",
    legalBasis: "Income Tax Act & Value Added Tax Act",
    scopeSummary:
      "Establishes corporate tax registration through a Permanent Account Number (PAN) and VAT standing, supported by annual Tax Clearance compliance.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    recordNumber: null,
    issuedOn: null,
    validThrough: null,
    verificationHint:
      "Partner committees and corporate groups can request our current PAN/VAT certificate and latest fiscal-year tax clearance copy with their written proposal.",
    authorityUrl: "https://ird.gov.np/",
    authorityLinkLabel: "Inland Revenue Department (ird.gov.np)",
  },
  {
    id: "dcsi-ward-industry",
    category: "legal-registration",
    title: "Small & Service Industry / Ward Registration",
    authority:
      "Department of Cottage and Small Industries (DCSI) & Ward Office",
    parentBody:
      "Provincial Industry Office & Kathmandu Metropolitan City (Ward 6 — Boudha)",
    legalBasis: "Industrial Enterprises & Local Business Registration Rules",
    scopeSummary:
      "Registers the commercial trekking service enterprise locally and confirms physical office premises in Boudha-6, Kathmandu.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    recordNumber: null,
    issuedOn: null,
    validThrough: null,
    verificationHint:
      "Confirm physical Kathmandu office standing alongside the OCR incorporation certificate when conducting agency due diligence.",
    authorityUrl: "https://dcsi.gov.np/",
    authorityLinkLabel:
      "Department of Cottage and Small Industries (dcsi.gov.np)",
  },
  {
    id: "nrb-foreign-exchange",
    category: "legal-registration",
    title: "Foreign Exchange Authorisation (Where Applicable)",
    authority: "Nepal Rastra Bank (NRB)",
    parentBody: "Foreign Exchange Management Department, Central Bank of Nepal",
    legalBasis: "Foreign Exchange (Regulation) Act & NRB Directives",
    scopeSummary:
      "Authorises eligible Nepali tourism companies to receive and settle international foreign-currency payments through an approved corporate bank account.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    recordNumber: null,
    issuedOn: null,
    validThrough: null,
    verificationHint:
      "Before sending any international wire, request written corporate banking instructions in the company’s exact registered name and verify accepted currencies.",
    authorityUrl: "https://www.nrb.org.np/",
    authorityLinkLabel: "Nepal Rastra Bank (nrb.org.np)",
  },
];

export const operatingLicences: StatutoryRecord[] = [
  {
    id: "dot-trekking-licence",
    category: "government-licence",
    title: "Trekking Agency Operating Licence",
    authority: "Department of Tourism (DoT) / Provincial Tourism Office",
    parentBody:
      "Ministry of Culture, Tourism and Civil Aviation (MoCTCA), Government of Nepal",
    legalBasis:
      "Tourism Act, 2035 BS (1978) & Travel and Trekking Agency Rules, 2062 BS (2005)",
    scopeSummary:
      "Mandatory government operating licence required to organise commercial treks, process protected and restricted-area permits and employ licensed trekking guides.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    recordNumber: null,
    issuedOn: null,
    validThrough: null,
    verificationHint:
      "Company incorporation alone is not a trekking licence. Ask for a current, renewed DoT or provincial operating licence scan covering your travel season.",
    authorityUrl: "https://www.tourismdepartment.gov.np/",
    authorityLinkLabel: "Department of Tourism (tourismdepartment.gov.np)",
  },
  {
    id: "dot-expedition-authorization",
    category: "government-licence",
    title: "Mountaineering Expedition Authorisation (Expedition Peaks)",
    authority: "Department of Tourism (DoT) — Mountaineering Section",
    parentBody:
      "Ministry of Culture, Tourism and Civil Aviation (MoCTCA), Government of Nepal",
    legalBasis:
      "Tourism Act, 2035 BS (1978) & Mountaineering Expedition Regulation, 2059 BS (2002)",
    scopeSummary:
      "Governs Nepal expedition permits (generally above 6,500 m, outside the 27 NMA trekking peaks — including 7,000 m and 8,000 m peaks), covering government royalties, Kathmandu briefings, liaison officers and compliance rules.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    recordNumber: null,
    issuedOn: null,
    validThrough: null,
    verificationHint:
      "For 7,000 m and 8,000 m peaks—or cross-border expeditions in Tibet, Pakistan or Xinjiang—we confirm in writing which permits we issue directly and where named local partners operate.",
    authorityUrl: "https://www.tourismdepartment.gov.np/",
    authorityLinkLabel: "DoT Mountaineering Section (tourismdepartment.gov.np)",
  },
];

export const tourismBoardRecord: StatutoryRecord = {
  id: "ntb-recognition",
  category: "government-licence",
  title: "Nepal Tourism Board (NTB) Recognition & TIMS Coordination",
  authority: "Nepal Tourism Board (NTB)",
  parentBody:
    "Autonomous Public-Private Partnership (PPP) National Tourism Organisation",
  legalBasis: "Nepal Tourism Board Act, 2053 BS (1997)",
  scopeSummary:
    "NTB leads destination promotion and coordinates Trekkers’ Information Management System (TIMS) administration with TAAN. NTB is not a licensing regulator; statutory agency licences are issued by DoT or provincial tourism offices.",
  status: "awaiting-record",
  statusLabel: pendingRecordLabel,
  recordNumber: null,
  issuedOn: null,
  validThrough: null,
  verificationHint:
    "Use DoT for legal agency licensing verification and NTB / official park portals for current route and TIMS entry rules.",
  authorityUrl: "https://ntb.gov.np/",
  authorityLinkLabel: "Nepal Tourism Board (ntb.gov.np)",
};

export const industryAffiliations: IndustryAffiliation[] = [
  {
    id: "taan",
    acronym: "TAAN",
    name: "Trekking Agencies’ Association of Nepal",
    bodyType: "National trade association · Non-governmental",
    isGovernmentLicence: false,
    whatItDoes:
      "Founded in 1979, TAAN is the umbrella trade body representing licensed Nepali trekking agencies, collaborating on TIMS cards, trail standards and staff training.",
    whyItMatters:
      "Active TAAN general membership is publicly searchable by company name and confirms peer standing alongside a government trekking licence.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    membershipId: null,
    validThrough: null,
    badgeAssetPath: null,
    canDisplayBadge: false,
    officialUrl: "https://www.taan.org.np/",
    officialLinkLabel: "TAAN directory (taan.org.np)",
  },
  {
    id: "nma",
    acronym: "NMA",
    name: "Nepal Mountaineering Association",
    bodyType: "National alpine association · Non-governmental",
    isGovernmentLicence: false,
    whatItDoes:
      "Founded in 1973 and a UIAA member, NMA administers designated Group A and B Trekking Peak permits (currently 27 peaks, historically 33, such as Mera, Island Peak and Lobuche East) and runs mountaineering training.",
    whyItMatters:
      "Although NMA is a non-governmental alpine association rather than a ministry, active NMA agency membership is required to issue NMA trekking-peak permits directly for climbers.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    membershipId: null,
    validThrough: null,
    badgeAssetPath: null,
    canDisplayBadge: false,
    officialUrl: "https://www.nepalmountaineering.org/",
    officialLinkLabel:
      "Nepal Mountaineering Association (nepalmountaineering.org)",
  },
  {
    id: "keep",
    acronym: "KEEP",
    name: "Kathmandu Environmental Education Project",
    bodyType: "Eco-trekking & training NGO · Voluntary",
    isGovernmentLicence: false,
    whatItDoes:
      "Founded in 1992, KEEP is a non-profit environmental education organisation supporting low-impact trekking, porter clothing banks and wilderness first-aid training for local staff.",
    whyItMatters:
      "Affiliation or staff training with KEEP reflects voluntary environmental and porter-welfare engagement—never a government operating licence.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    membershipId: null,
    validThrough: null,
    badgeAssetPath: null,
    canDisplayBadge: false,
    officialUrl: "https://keepnepal.org/",
    officialLinkLabel: "KEEP Nepal (keepnepal.org)",
  },
  {
    id: "hra",
    acronym: "HRA",
    name: "Himalayan Rescue Association Nepal",
    bodyType: "Mountain medical & altitude safety NGO · Public safety resource",
    isGovernmentLicence: false,
    whatItDoes:
      "Founded in 1973, HRA is a non-profit mountain safety organisation running seasonal high-altitude medical aid posts in Pheriche, Manang, Everest Base Camp (Everest ER) and Gosaikunda, plus altitude safety talks.",
    whyItMatters:
      "HRA provides public mountain medical infrastructure and training. Supporting or referencing HRA does not constitute a commercial licence or a private evacuation guarantee.",
    status: "awaiting-record",
    statusLabel: pendingRecordLabel,
    membershipId: null,
    validThrough: null,
    badgeAssetPath: null,
    canDisplayBadge: false,
    officialUrl: "https://www.himalayanrescue.org/",
    officialLinkLabel: "Himalayan Rescue Association (himalayanrescue.org)",
  },
  {
    id: "nnmga-ifmga",
    acronym: "NNMGA / IFMGA",
    name: "Nepal National Mountain Guide Association",
    bodyType: "Individual international guide body · Not an agency licence",
    isGovernmentLicence: false,
    whatItDoes:
      "Admitted as a full IFMGA/UIAGM member association on 3 May 2012, NNMGA certifies individual Nepali mountain guides through multi-year alpine, rock, ice and ski assessments.",
    whyItMatters:
      "IFMGA/UIAGM standing belongs strictly to individual certified guides—never to a trekking company as a blanket logo. Any claimed IFMGA guide can be checked by name in the global IFMGA directory.",
    status: "awaiting-record",
    statusLabel: "Individual guide verification",
    membershipId: null,
    validThrough: null,
    badgeAssetPath: null,
    canDisplayBadge: false,
    officialUrl: "https://ifmga.info/",
    officialLinkLabel: "IFMGA global guide search (ifmga.info)",
  },
];

export const documentVaultSlots: DocumentVaultSlot[] = [
  {
    id: "vault-ocr-certificate",
    category: "Corporate & tax",
    title: "Certificate of Incorporation (OCR)",
    issuingBody: "Office of the Company Registrar",
    purposeForReviewers:
      "Confirms legal incorporation of Frontier Treks & Expedition Pvt. Ltd. and registered Boudha-6 office.",
    expectedFormat: "PDF scan (Nepali original + English summary)",
    status: "awaiting-record",
    statusLabel: "Pending Kathmandu upload",
    documentUrl: null,
    lastVerifiedOn: null,
  },
  {
    id: "vault-dot-licence",
    category: "Operating licence",
    title: "Trekking Agency Operating Licence",
    issuingBody: "Department of Tourism / Provincial Tourism Office",
    purposeForReviewers:
      "Confirms active government authorisation and current renewal dates for trekking and permit applications.",
    expectedFormat: "PDF scan showing renewal endorsement",
    status: "awaiting-record",
    statusLabel: "Pending Kathmandu upload",
    documentUrl: null,
    lastVerifiedOn: null,
  },
  {
    id: "vault-pan-tax",
    category: "Corporate & tax",
    title: "PAN / VAT Certificate & Latest Tax Clearance",
    issuingBody: "Inland Revenue Department (IRD)",
    purposeForReviewers:
      "Supports agency, school and walking-club financial governance checks before international payment.",
    expectedFormat: "PDF scan (current fiscal year)",
    status: "awaiting-record",
    statusLabel: "Pending Kathmandu upload",
    documentUrl: null,
    lastVerifiedOn: null,
  },
  {
    id: "vault-nrb-fx",
    category: "Insurance & banking",
    title: "Foreign Exchange Approval & Corporate Bank Letter",
    issuingBody: "Nepal Rastra Bank (if held) / Corporate Bank",
    purposeForReviewers:
      "Confirms that international wire details match Frontier Treks & Expedition Pvt. Ltd. rather than a personal account.",
    expectedFormat: "Signed bank confirmation letter / NRB FX copy",
    status: "awaiting-record",
    statusLabel: "Pending Kathmandu upload",
    documentUrl: null,
    lastVerifiedOn: null,
  },
  {
    id: "vault-taan-nma",
    category: "Association",
    title: "TAAN & NMA Active Membership Certificates",
    issuingBody: "TAAN / Nepal Mountaineering Association (where held)",
    purposeForReviewers:
      "Confirms active trade standing and direct NMA permit-issuance eligibility for 6,000 m trekking peaks.",
    expectedFormat: "Current-year membership certificates (PDF)",
    status: "awaiting-record",
    statusLabel: "Pending Kathmandu upload",
    documentUrl: null,
    lastVerifiedOn: null,
  },
  {
    id: "vault-insurance-compliance",
    category: "Insurance & banking",
    title: "Field Staff Insurance & Safety Protocol Summary",
    issuingBody: "Nepali Insurer / Frontier Treks Kathmandu Office",
    purposeForReviewers:
      "Documents statutory accident and medical cover arranged for guides and porters on commercial trips.",
    expectedFormat: "Policy schedule summary (PDF)",
    status: "awaiting-record",
    statusLabel: "Pending Kathmandu upload",
    documentUrl: null,
    lastVerifiedOn: null,
  },
];

export const guideCredentials: GuideCredentialRecord[] = [
  {
    id: "phurpu-ab",
    name: "Phurpu AB",
    role: "Founder & International Managing Director",
    baseRegion: "Boudha-6, Kathmandu · Roots in Bhotkhola, Sankhuwasabha",
    confirmedSummary:
      "Traces his guiding career back to 1989, when he first climbed Island Peak (Imja Tse). Alongside planning journeys in Nepal and working with overseas travel partners, he maintains long-standing ties with schooling and skills training for families in his home valley of Bhotkhola.",
    confirmedFocus: [
      "Island Peak (Imja Tse) — first ascent 1989",
      "Kathmandu itinerary & partner coordination",
      "Bhotkhola community connection",
    ],
    confirmationNote:
      "Current titles, active guide licences and confirmed spoken languages are provided in writing by our Kathmandu office ahead of booking.",
    dotTrekkingLicence: {
      status: "awaiting-record",
      statusLabel: pendingRecordLabel,
      licenceNumber: null,
      validThrough: null,
    },
    alpineAndClimbingCredentials: {
      status: "awaiting-record",
      statusLabel: "Pending issuer verification",
      items: [],
    },
    firstAidAndSafetyTraining: {
      status: "awaiting-record",
      statusLabel: "Pending issuer verification",
      items: [],
    },
    spokenLanguages: {
      status: "awaiting-record",
      statusLabel: "Pending guide confirmation",
      items: [],
    },
  },
  {
    id: "jenjen-lama",
    name: "Jenjen Lama",
    role: "Senior Mountain Guide",
    baseRegion: "Makalu region, Sankhuwasabha",
    confirmedSummary:
      "Born in the Makalu region of Sankhuwasabha, Jenjen brings deep knowledge of both classic trails and remote eastern and western valleys—including the Arun Valley, Dolpa and Rolwaling—and has described working on the Everest rope-fixing team on 13 May 2018.",
    confirmedFocus: [
      "Makalu & Arun Valley",
      "Dolpa & Rolwaling",
      "Everest rope-fixing team account (13 May 2018)",
    ],
    confirmationNote:
      "Individual licence IDs, training certificates and summit records require primary issuer verification and are shared in writing before trip confirmation.",
    dotTrekkingLicence: {
      status: "awaiting-record",
      statusLabel: pendingRecordLabel,
      licenceNumber: null,
      validThrough: null,
    },
    alpineAndClimbingCredentials: {
      status: "awaiting-record",
      statusLabel: "Pending issuer verification",
      items: [],
    },
    firstAidAndSafetyTraining: {
      status: "awaiting-record",
      statusLabel: "Pending issuer verification",
      items: [],
    },
    spokenLanguages: {
      status: "awaiting-record",
      statusLabel: "Pending guide confirmation",
      items: [],
    },
  },
  {
    id: "dawa-phinjo-bhote",
    name: "Dawa Phinjo Bhote",
    role: "Mountain Guide & Instructor",
    baseRegion: "Kathmandu & Himalayan climbing regions",
    confirmedSummary:
      "Dawa’s background spans mountain guiding, climbing instruction and long-line rescue work. Whenever an itinerary moves from valley trekking onto glacier or fixed-line terrain, we confirm in writing who leads each stage and where the climbing team joins.",
    confirmedFocus: [
      "Mountain guiding",
      "Climbing instruction",
      "Long-line rescue background",
    ],
    confirmationNote:
      "Any IFMGA/UIAGM credential or specialist rescue scope must be independently verified with the issuing association before being treated as a confirmed trip service.",
    dotTrekkingLicence: {
      status: "awaiting-record",
      statusLabel: pendingRecordLabel,
      licenceNumber: null,
      validThrough: null,
    },
    alpineAndClimbingCredentials: {
      status: "awaiting-record",
      statusLabel:
        "Pending issuer verification (check ifmga.info if applicable)",
      items: [],
    },
    firstAidAndSafetyTraining: {
      status: "awaiting-record",
      statusLabel: "Pending issuer verification",
      items: [],
    },
    spokenLanguages: {
      status: "awaiting-record",
      statusLabel: "Pending guide confirmation",
      items: [],
    },
  },
];

export const verificationSteps = [
  {
    title: "1. Match the legal entity on every document",
    body: "Confirm that Frontier Treks & Expedition Pvt. Ltd. appears consistently across your written quote, booking terms, tax invoice and corporate banking instructions.",
  },
  {
    title: "2. Ask for current scans before any deposit",
    body: "Request dated copies of our OCR company registration, renewed Department of Tourism operating licence and IRD PAN/VAT record alongside your itinerary.",
  },
  {
    title: "3. Check permits & associations by trip type",
    body: "Standard treks require a DoT-licensed agency; NMA trekking peaks require an NMA climbing permit and certified climbing guide; expedition peaks outside the 27 NMA trekking peaks (generally above 6,500 m) require DoT expedition permits.",
  },
  {
    title: "4. Confirm your named guide & languages",
    body: "Before confirming dates, we name who is available to lead your route, share their active DoT/NMA licence details and spoken languages, and outline evacuation coordination with your own insurer.",
  },
];

export const formatCredentialValue = (
  value: string | null,
  fallback = pendingRecordLabel
): string => value ?? fallback;

export const canShowAffiliationBadge = (
  affiliation: IndustryAffiliation
): boolean =>
  affiliation.status === "verified" &&
  affiliation.canDisplayBadge &&
  affiliation.badgeAssetPath !== null;

export const countVerifiedStatutoryRecords = (
  records: StatutoryRecord[]
): number => records.filter((record) => record.status === "verified").length;

export const countVerifiedAffiliations = (
  affiliations: IndustryAffiliation[]
): number =>
  affiliations.filter((affiliation) => affiliation.status === "verified")
    .length;
