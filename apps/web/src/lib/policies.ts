export interface PolicyAnchor {
  id: string;
  label: string;
}

export interface GlanceItem {
  topic: string;
  summary: string;
  detail: string;
  href: string;
}

export interface PricingBand {
  category: string;
  tier: string;
  examples: string;
  duration: string;
  bandUsd: string;
  basis: string;
  assumptions: string;
}

export interface PaymentTerm {
  category: string;
  deposit: string;
  balanceDue: string;
  rationale: string;
}

export interface PaymentMethod {
  name: string;
  availability: string;
  fees: string;
  notes: string;
}

export interface CancellationWindow {
  notice: string;
  fee: string;
}

export interface CancellationTier {
  category: string;
  subtitle: string;
  windows: CancellationWindow[];
}

export interface WorkedExample {
  title: string;
  scenario: string;
  steps: string[];
  outcome: string;
}

export interface PolicyClause {
  title: string;
  body: string;
}

export interface InsuranceTier {
  tier: string;
  elevation: string;
  examples: string;
  medicalMinimum: string;
  evacuationMinimum: string;
  policyWording: string;
}

export interface EvacuationStage {
  step: string;
  title: string;
  body: string;
}

export const policyPageMeta = {
  path: "/policies",
  title: "Pricing, booking & safety policies",
  description:
    "Indicative USD pricing bands, deposit and balance deadlines, clear no-double-count cancellation calculation, flight disruption rules, mandatory insurance minimums and Kathmandu reply times.",
  eyebrow: "Plain terms from Boudha, Kathmandu",
  intro:
    "Before you commit to flights or wire a deposit, you should know what a Himalayan journey realistically costs, when payments fall due, how cancellations and Lukla weather delays work, and what happens if someone falls ill on the trail.",
};

export const policyAnchors: PolicyAnchor[] = [
  { id: "pricing", label: "Indicative pricing" },
  { id: "booking", label: "Booking & payments" },
  { id: "cancellations", label: "Cancellations & refunds" },
  { id: "disruptions", label: "Weather & disruptions" },
  { id: "safety", label: "Insurance & evacuation" },
  { id: "response", label: "Reply times & contact" },
];

export const atAGlance: GlanceItem[] = [
  {
    topic: "Indicative pricing",
    summary: "USD 750–5,400 treks · USD 1,900–4,400 peaks",
    detail:
      "Quoted in USD per person (2+ sharing), with expeditions from USD 7,500 to USD 65,000 and exact totals confirmed in an itemised written quote.",
    href: "#pricing",
  },
  {
    topic: "Booking & deposits",
    summary: "20%–35% deposit (up to 50% cross-border) · zero obligation",
    detail:
      "Drafting an email in the trip planner never books a trip. Bookings confirm only with an approved written itinerary, corporate invoice and cleared deposit.",
    href: "#booking",
  },
  {
    topic: "Fair cancellation calculation",
    summary: "No double-counting on permits or flights",
    detail:
      "Actual non-refundable third-party permits or tickets are deducted once; sliding-scale percentages apply solely to the remaining land-service fee.",
    href: "#cancellations",
  },
  {
    topic: "Weather & Lukla delays",
    summary: "Build 2+ Kathmandu buffer days",
    detail:
      "Lead guides hold turnaround authority for safety. Airlines roll delayed Lukla/Manthali passengers to standby; we coordinate alternatives and insurance letters.",
    href: "#disruptions",
  },
  {
    topic: "Insurance & evacuation",
    summary: "Mandatory altitude-matched rescue cover",
    detail:
      "Descent is the first response to altitude illness. Helicopter evacuations require daylight weather and an insurer Guarantee of Payment or direct payment.",
    href: "#safety",
  },
  {
    topic: "Kathmandu reply times",
    summary: "Target: within 2 Kathmandu business days",
    detail:
      "Office hours Sunday–Friday, 09:00–17:30 NPT (UTC+5:45). Complex expedition or cross-border quotes and peak seasons can take 3–5 business days.",
    href: "#response",
  },
];

export const pricingBasisPoints: PolicyClause[] = [
  {
    title: "Currency & per-person sharing basis",
    body: "All indicative bands below are stated in US Dollars (USD) per person, based on two or more travellers sharing twin hotel rooms, teahouse rooms or expedition tents (except private helicopter charters, which are priced per aircraft).",
  },
  {
    title: "Solo travellers & group-size scaling",
    body: "Private solo departures are welcome across our routes. Per-person prices are higher for a single traveller because fixed trip costs—licensed guide wages, private vehicles, base-camp setup or regional staffing—are not split across a group. Larger private groups (4+ or club/agency departures of 8+) lower the per-person rate; every written quote shows how pricing adjusts if group size changes.",
  },
  {
    title: "Indicative bands vs. binding written quote",
    body: "Published bands are realistic planning guides, not fixed retail tariffs. Your confirmed price is always set in a dated, itemised written quote tailored to your exact travel dates, season, domestic flights, permit category, accommodation style and support scope (for example, Base Camp logistics versus full guided climbing).",
  },
];

export const pricingBands: PricingBand[] = [
  {
    category: "Ordinary Teahouse Treks",
    tier: "Short foothill & road-access treks",
    examples: "Poon Hill, Langtang Valley, Lower Mustang",
    duration: "10–12 days",
    bandUsd: "USD 750 – 1,250",
    basis: "Per person (2+ sharing)",
    assumptions:
      "Overland road transport from Kathmandu or Pokhara (or Jomsom leg in Lower Mustang), standard twin teahouses, trek meals, standard park/conservation permits, licensed guide and porter support.",
  },
  {
    category: "Ordinary Teahouse Treks",
    tier: "Classic valley & flight-access treks",
    examples:
      "Annapurna Base Camp, Everest Base Camp, Langtang–Gosaikunda–Helambu, Gokyo Lakes",
    duration: "12–17 days",
    bandUsd: "USD 1,200 – 2,100",
    basis: "Per person (2+ sharing)",
    assumptions:
      "Lower end reflects overland Annapurna and Langtang approaches; upper end reflects return Lukla mountain flights (~USD 450–550 return), Kathmandu hotel nights, teahouses and full trail meals.",
  },
  {
    category: "Ordinary Teahouse Treks",
    tier: "Extended circuits, multi-pass & heli-return treks",
    examples:
      "Everest Three Passes (18d), Annapurna Circuit (20d), VIP Everest Base Camp (11d shared heli return)",
    duration: "11–20 days",
    bandUsd: "USD 1,950 – 3,200",
    basis: "Per person (2+ sharing)",
    assumptions:
      "Additional high-pass or full-circuit trail days, return Lukla flights, Kathmandu hotel stays, shared Pheriche–Lukla helicopter return (VIP EBC), or upgraded Khumbu lodges where available.",
  },
  {
    category: "Remote & Restricted-Permit Treks",
    tier: "Restricted-area teahouse & hybrid treks",
    examples:
      "Manaslu Circuit, Tsum Valley, Nar Phu, Makalu Base Camp, Kanchenjunga",
    duration: "14–23 days",
    bandUsd: "USD 1,650 – 3,400",
    basis: "Per person (2+ sharing)",
    assumptions:
      "Includes Restricted Area Permits (where required), conservation fees, remote regional flights or 4WD jeep transfers, basic lodges or hybrid camps, guide and porters.",
  },
  {
    category: "Remote & Restricted-Permit Treks",
    tier: "High-RAP & expedition-style camping treks",
    examples: "Upper Mustang, Dhaulagiri Circuit, Upper Dolpo",
    duration: "14–26 days",
    bandUsd: "USD 2,400 – 5,400",
    basis: "Per person (2+ sharing)",
    assumptions:
      "Reflects high government Restricted Area Permits (e.g., USD 50/day in Upper Mustang; USD 500 for 10 days + USD 50/day in Upper Dolpo), Jomsom or Juphal flights, and full tented kitchen/porter crews on Dhaulagiri and Dolpo.",
  },
  {
    category: "6,000 m Peak Climbs",
    tier: "Sub-5,800 m & entry alpine peaks",
    examples: "Yala Peak, Naya Kanga, Tent Peak (Tharpu Chuli)",
    duration: "14–21 days",
    bandUsd: "USD 1,900 – 2,900",
    basis: "Per person (2+ sharing)",
    assumptions:
      "Includes park permits, NMA garbage deposit handling, certified climbing guide, base-camp tents, kitchen crew and shared group ropes. (Yala and Tharpu Chuli currently carry USD 0 climbing royalty under Nepal’s sub-5,800 m waiver.)",
  },
  {
    category: "6,000 m Peak Climbs",
    tier: "Glaciated 6,000 m trekking peaks",
    examples:
      "Island Peak (Imja Tse), Mera Peak, Lobuche East, Pisang, Chulu East/West, Singu Chuli",
    duration: "16–22 days",
    bandUsd: "USD 2,400 – 4,400",
    basis: "Per person (2+ sharing)",
    assumptions:
      "Includes return Lukla or regional flights, NMA climbing royalty (USD 350 spring / USD 175 autumn for peaks above 5,800 m), garbage deposit handling, base/high camps, climbing Sherpa ratio and optional EBC/Gokyo approach days.",
  },
  {
    category: "Major Expeditions (6,800–8,849 m)",
    tier: "Technical 6,800–7,900 m Himalayan peaks",
    examples: "Ama Dablam, Baruntse, Pumori, Annapurna III, Nuptse",
    duration: "28–44 days",
    bandUsd: "USD 7,500 – 14,500",
    basis: "Per person (scope-dependent)",
    assumptions:
      "Lower end covers Base Camp services only; upper end covers full guided climbs with high-altitude climbing Sherpa support, high camps, Department of Tourism royalty (e.g., USD 1,000 spring/autumn on Ama Dablam) and team garbage deposit.",
  },
  {
    category: "Major Expeditions (6,800–8,849 m)",
    tier: "Nepal 8,000 m peaks (excluding Everest)",
    examples: "Manaslu, Lhotse, Makalu, Dhaulagiri, Annapurna, Kanchenjunga",
    duration: "40–55 days",
    bandUsd: "USD 12,000 – 26,000",
    basis: "Per person (scope-dependent)",
    assumptions:
      "Lower end covers Base Camp logistics for self-sufficient climbers; upper end covers full guided support with 1:1 climbing Sherpa, supplemental oxygen system, high-camp tents and DoT royalty (USD 3,000 primary season / USD 1,500 secondary).",
  },
  {
    category: "Major Expeditions (6,800–8,849 m)",
    tier: "Mount Everest South Col (Nepal)",
    examples: "Everest South-East Ridge",
    duration: "55–60 days",
    bandUsd: "USD 42,000 – 65,000",
    basis: "Per person (scope-dependent)",
    assumptions:
      "Reflects Nepal’s USD 15,000 spring South-East Ridge royalty (USD 7,500 autumn), Khumbu Icefall & rope-fixing fees, individual Base Camp tent, 1:1 climbing Sherpa and supplemental oxygen schedule—quoted line by line between Base Camp and full guided scopes.",
  },
  {
    category: "Helicopter Trips",
    tier: "Everest scenic flight & Khumbu charters",
    examples: "Everest by helicopter day trip, Kathmandu–Lukla charter",
    duration: "1 day",
    bandUsd: "USD 1,250 – 1,650 (shared) · USD 4,800 – 7,500 (charter)",
    basis: "Shared per seat (4–5 pax) or per aircraft",
    assumptions:
      "Includes Kathmandu airport transfers, aviation taxes and government VAT. Point-to-point Kathmandu–Lukla one-way charters typically run USD 2,300–2,800 per aircraft, subject to high-altitude weight limits and current aviation rules.",
  },
  {
    category: "Cross-Border Travel",
    tier: "Bhutan, Tibet, India, Pakistan & Xinjiang",
    examples:
      "Bhutan cultural/treks; Tibet & Ladakh/Sikkim walks; Muztagh Ata, Cho Oyu, Shishapangma, K2, Broad Peak, Gasherbrums",
    duration: "5–62 days",
    bandUsd:
      "USD 1,100 – 4,800 (regional/Bhutan) · USD 8,500 – 55,000 (expeditions)",
    basis: "Per person (2+ sharing or expedition team)",
    assumptions:
      "Bhutan quotes (USD 2,100–4,800 for 5–12 days) include the mandatory USD 100/adult/night Sustainable Development Fee (SDF). Expedition quotes span Muztagh Ata (USD 8,500–13,500) to Karakoram and Tibet 8,000ers (USD 18,000–55,000) via vetted local ground partners and current foreign royalties.",
  },
];

export const standardInclusions: string[] = [
  "Kathmandu (and Pokhara where routed) airport pickups and stated hotel nights with breakfast on a twin-sharing basis",
  "Stated domestic flights (such as Lukla, Jomsom, Juphal, Tumlingtar or Bhadrapur) or overland trailhead transport specified on your quote",
  "Required national park, conservation area, Restricted Area Permit (RAP), NMA or Department of Tourism climbing permits named in your scope",
  "Licensed Nepali trekking guide, porter support (or mule/yak transport) and—for climbs and expeditions—certified climbing Sherpas, cook crew and camp staff",
  "Teahouse rooms or expedition tents and three daily trail meals (breakfast, lunch and dinner) during trekking and camp stages as itemised",
  "Staff wages, trail food, lodging, equipment allowances and Nepali statutory staff accident/rescue insurance",
];

export const standardExclusions: string[] = [
  "International flights to and from Kathmandu (or cross-border start cities such as Islamabad, Lhasa, Paro, Leh or Bishkek)",
  "Nepal entry visa fees and any foreign visas (China/Tibet, Pakistan, Bhutan or India visa processing fees where not bundled)",
  "Mandatory travel, medical and high-altitude emergency evacuation insurance (required before departure)",
  "Lunches and dinners in Kathmandu or Pokhara (other than any stated welcome or farewell meal)",
  "Personal trekking or technical mountaineering kit, double boots, sleeping bag and personal medications (Kathmandu/Khare hire quoted separately if needed)",
  "Personal trail extras: hot showers, battery charging, Wi-Fi, bottled/boiled drinking water, bar drinks, snacks and laundry",
  "Extra hotel nights, meals, staff days or optional helicopter rerouting caused by domestic flight weather delays or voluntary early departure",
  "Customary staff tips and—on 6,000 m peaks and 7,000–8,000 m expeditions—climbing Sherpa summit bonuses (benchmarks always shared upfront in writing)",
];

export const trailCashGuide = {
  title: "Likely daily trail-cash extras to budget in Nepali rupees",
  summary:
    "Because remote mountain lodges charge separately for power, fuel and porter-carried goods, plan to carry cash in Nepali rupees (drawn in Kathmandu or Pokhara before heading out):",
  items: [
    "Everyday teahouse extras: budget roughly USD 15–35 per person per day (higher above 4,000 m) for hot showers (USD 4–8), device charging (USD 3–6), lodge Wi-Fi cards (USD 3–10), boiled water refills and extra snacks or drinks.",
    "City lunches & dinners: roughly USD 15–30 per day in Kathmandu or Pokhara depending on restaurant choice.",
    "Customary trek tipping: as a general Nepal benchmark for good service, travellers commonly budget around USD 10–15 per group per day for a lead trekking guide and USD 8–10 per porter per day (shared across the group).",
    "Peak & expedition summit bonuses: on 6,000 m climbs and 7,000–8,000 m expeditions, climbing Sherpa carry allowances and summit bonuses are separate from base wages—we state exact expected figures in your written quote before you confirm.",
  ],
};

export const confirmationSteps: PolicyClause[] = [
  {
    title: "1. Enquiry & written proposal (no commitment)",
    body: "Building an email draft on our Plan a trip page or writing to our Boudha office carries zero cost and never books a trip. We reply with a day-by-day route outline, sleeping elevations, inclusions, exclusions and an itemised written quote.",
  },
  {
    title: "2. Written approval & pre-trip details",
    body: "When you are ready to proceed, confirm the quoted itinerary and dates by email and share passport scans (for permits and flights), dietary or medical notes and—for peak climbs and expeditions—your prior altitude and snow/rope climbing history.",
  },
  {
    title: "3. Cleared deposit & Booking Confirmation",
    body: "A booking becomes binding only when your cleared deposit reaches Frontier Treks & Expedition Pvt. Ltd.’s corporate account and we issue a written Booking Confirmation & Receipt stating trip dates, confirmed price, deposit received and balance due date.",
  },
];

export const paymentTerms: PaymentTerm[] = [
  {
    category: "Ordinary Teahouse Treks",
    deposit: "20% of quoted price",
    balanceDue:
      "14 days before arrival (or on arrival in Kathmandu when expressly agreed in writing on your invoice)",
    rationale:
      "Secures guide/porter allocation, Kathmandu hotels and early domestic Lukla/Jomsom flight seats.",
  },
  {
    category: "Remote & Restricted-Permit Treks",
    deposit: "25% of quoted price",
    balanceDue: "30 days before arrival",
    rationale:
      "Funds Department of Immigration Restricted Area Permits, remote flights (Juphal/Jomsom/Bhadrapur) and camping rations ahead of departure.",
  },
  {
    category: "6,000 m Peak Climbs",
    deposit: "25% of quoted price",
    balanceDue: "30 days before arrival",
    rationale:
      "Locks NMA climbing permits, refundable team garbage deposits, climbing Sherpa rosters and Khumbu/regional flights before peak seasons fill.",
  },
  {
    category: "Major Expeditions (6,800–8,849 m)",
    deposit:
      "30% of quoted price (plus any immediate DoT royalty or Icefall advance stated on invoice)",
    balanceDue: "60 days before arrival",
    rationale:
      "Department of Tourism royalties (up to USD 15,000 for spring Everest), Liaison Officer fees, oxygen orders and base-camp cargo must be paid upfront.",
  },
  {
    category: "Helicopter Trips",
    deposit: "25% of quoted seat or charter price",
    balanceDue:
      "7 days before flight (or 100% on confirmation if booked within 7 days)",
    rationale:
      "Nepali helicopter charter operators hold aircraft slots only against cleared pre-flight settlement.",
  },
  {
    category: "Cross-Border Travel (Tibet, Pakistan, Xinjiang, Bhutan, India)",
    deposit:
      "35% of quoted price (up to 50% where Bhutan SDF, CTMA Tibet or foreign partner requires advance prepayment)",
    balanceDue:
      "60 days before arrival (45 days for short Bhutan, Tibet or India cultural trips)",
    rationale:
      "Foreign tourism authorities, Bhutan’s SDF portal, Tibet TTB/CTMA permits and local handling partners require cleared international transfers before filing.",
  },
];

export const shortNoticePaymentNote =
  "Bookings confirmed inside the final balance window above require 100% cleared payment upon confirmation so permits, flights and staffing can be issued immediately.";

export const paymentMethods: PaymentMethod[] = [
  {
    name: "International bank wire transfer (SWIFT) — Preferred",
    availability: "All trip categories (deposits and balances)",
    fees: "Sender pays all outgoing and intermediary bank wire charges (instruct your bank as “OUR”) so the full net invoice amount reaches our Kathmandu corporate account.",
    notes:
      "Wire funds solely to Frontier Treks & Expedition Pvt. Ltd.’s official corporate foreign-currency account shown on your signed invoice—never to an individual’s personal bank account.",
  },
  {
    name: "Card payment link or Kathmandu terminal (when arranged on invoice)",
    availability:
      "Available where confirmed on your written invoice (Visa / Mastercard)",
    fees: "Nepali acquiring banks levy a 3.5%–4.0% international card-processing surcharge. We state the exact surcharge in advance on your invoice so you can decide between card and bank wire.",
    notes:
      "Card surcharges go directly to merchant bank processing and are non-refundable if a trip is later cancelled.",
  },
  {
    name: "Cash balance in Kathmandu (by prior written agreement)",
    availability:
      "Eligible Ordinary Teahouse Trek balances settled at our Boudha office before trail departure",
    fees: "No card or wire fee. Accepted in clean, undamaged post-2013 USD banknotes (or Nepali rupees at the day’s Nepal Rastra Bank selling rate) against a signed corporate receipt.",
    notes:
      "Not available for expedition royalties, helicopter charters or cross-border prepayments that must clear before your arrival.",
  },
];

export const cancellationFormula = {
  headline: "One clear, no-double-count cancellation formula",
  intro:
    "Cancellation notices must be sent in writing by email and take effect on the Kathmandu business day we receive them. To keep calculations transparent and fair, we never charge a percentage penalty on top of already-deducted permits or tickets:",
  steps: [
    "Step 1 — Committed third-party costs at actual cost (P): We first account for any actual, unrecoverable third-party payments already paid or contractually committed in your name on the cancellation date—such as issued DoT/NMA climbing royalties, printed Restricted Area Permits, non-refundable airline or helicopter penalties, Bhutan SDF or cross-border partner deposits. We share supplier receipts or statements on request.",
    "Step 2 — Sliding-scale fee on the remaining Frontier Treks land-service fee only (L = Total Price − P): The applicable percentage below is applied solely to our remaining land-service fee (L), never to P. Total retained charges equal P + (percentage × L) and can never exceed 100% of the quoted trip price.",
  ],
};

export const cancellationTiers: CancellationTier[] = [
  {
    category: "Ordinary Teahouse Treks",
    subtitle: "Percentage applied only to remaining land-service fee (L)",
    windows: [
      {
        notice: "45+ days before arrival",
        fee: "10% of L (or roll 100% of uncommitted funds once to a new date within 24 months)",
      },
      { notice: "30–44 days before arrival", fee: "25% of L" },
      { notice: "15–29 days before arrival", fee: "50% of L" },
      { notice: "7–14 days before arrival", fee: "75% of L" },
      { notice: "Under 7 days or no-show", fee: "100% of L" },
    ],
  },
  {
    category: "Remote / Restricted Treks & 6,000 m Peak Climbs",
    subtitle: "Percentage applied only to remaining land-service fee (L)",
    windows: [
      {
        notice: "60+ days before arrival",
        fee: "15% of L (or roll 100% of uncommitted funds once to a new date within 24 months)",
      },
      { notice: "30–59 days before arrival", fee: "35% of L" },
      { notice: "15–29 days before arrival", fee: "65% of L" },
      { notice: "Under 15 days or no-show", fee: "100% of L" },
    ],
  },
  {
    category: "Major Expeditions (6,800–8,849 m) & Cross-Border Travel",
    subtitle: "Percentage applied only to remaining land-service fee (L)",
    windows: [
      {
        notice: "90+ days before arrival",
        fee: "20% of L (or roll 100% of uncommitted Frontier land fees to the next open season within 24 months)",
      },
      { notice: "60–89 days before arrival", fee: "40% of L" },
      { notice: "30–59 days before arrival", fee: "60% of L" },
      { notice: "Under 30 days or no-show", fee: "100% of L" },
    ],
  },
  {
    category: "Helicopter Trips",
    subtitle:
      "Customer-initiated cancellations (weather groundings refunded 100%)",
    windows: [
      {
        notice: "7+ days before flight",
        fee: "10% of L",
      },
      { notice: "48 hours – 6 days before flight", fee: "50% of L" },
      { notice: "Under 48 hours or no-show", fee: "100% of L" },
    ],
  },
];

export const workedExamples: WorkedExample[] = [
  {
    title: "Example 1: Ordinary Teahouse Trek cancelled 25 days before arrival",
    scenario:
      "Everest Base Camp trek quoted at USD 1,650 (paid in full). Written cancellation received 25 days before arrival (50% band). Return Lukla flight was already issued with a USD 100 airline cancellation penalty; park permits were not yet purchased.",
    steps: [
      "Step 1 — Non-refundable third-party cost (P): USD 100 airline penalty.",
      "Step 2 — Remaining Frontier Treks land-service fee (L): USD 1,650 − USD 100 = USD 1,550.",
      "Sliding-scale fee (50% of L): 50% × USD 1,550 = USD 775.",
      "Total retained: USD 100 + USD 775 = USD 875.",
    ],
    outcome:
      "Refund returned: USD 775 (the USD 100 airline penalty is never charged twice).",
  },
  {
    title: "Example 2: Major Expedition cancelled 40 days before arrival",
    scenario:
      "Manaslu 8,163 m expedition quoted at USD 16,000 (paid in full at 60 days). Written cancellation received 40 days before arrival (60% band). Autumn DoT climbing royalty (USD 3,000) and dispatched base-camp cargo commitment (USD 1,000) are already non-refundable.",
    steps: [
      "Step 1 — Non-refundable third-party cost (P): USD 3,000 royalty + USD 1,000 cargo = USD 4,000.",
      "Step 2 — Remaining Frontier Treks land-service fee (L): USD 16,000 − USD 4,000 = USD 12,000.",
      "Sliding-scale fee (60% of L): 60% × USD 12,000 = USD 7,200.",
      "Total retained: USD 4,000 + USD 7,200 = USD 11,200.",
    ],
    outcome:
      "Refund returned: USD 4,800 (the USD 4,000 committed royalty and cargo are deducted once, not multiplied by 60%).",
  },
];

export const changeAndRefundClauses: PolicyClause[] = [
  {
    title: "Postponements & date changes",
    body: "If you write to move your dates within the free postponement window (45+ days before arrival for ordinary treks; 60+ days for restricted treks and 6,000 m peaks; 90+ days for expeditions and cross-border trips; 7+ days for helicopter trips), we allow one date postponement within 24 months with zero Frontier Treks administration fee. You pay only actual unrecoverable third-party ticket/permit rebooking costs and any published seasonal tariff difference for the new dates.",
  },
  {
    title: "Transferring your place to another traveller",
    body: "Before government permits or domestic flight tickets are issued in your passport name (typically 30+ days before treks/peaks and 60+ days before expeditions/cross-border trips), you may transfer your booking to another eligible traveller who meets route fitness or climbing prerequisites and accepts our written terms, paying only actual third-party name-change fees. Once Nepal immigration RAPs, DoT/NMA permits, Bhutan SDF or Tibet visas are printed in a passport name, governments prohibit name transfers.",
  },
  {
    title: "No-shows & voluntary early departure from the trail",
    body: "Failing to arrive at the agreed start point without prior written notice is treated as a no-show with no refund. Once a trip has begun, if you leave early for personal reasons, fatigue, pace preference or medical evacuation, unused teahouse rooms, trail meals, guide/porter days, camps and permits are non-refundable because crew and logistics remain contracted. Extra Kathmandu or Pokhara hotel nights, rebooked domestic or international flights, extra transfers or an escorting assistant guide returning with you are at the traveller’s cost; we provide itemised receipts for your insurer.",
  },
  {
    title: "Refund currency, method & timeline",
    body: "Approved refunds are returned in the currency originally received (typically USD) via the original payment rail within 14 Kathmandu business days of confirming the written refund calculation—or within 21 Kathmandu business days where we are awaiting documented airline or foreign-partner refund clearance. On customer-initiated cancellations, actual outgoing bank wire charges are deducted at cost with no markup; on operator-initiated cancellations, Frontier Treks absorbs outgoing transfer charges.",
  },
];

export const statutoryRightsNote =
  "Commercial policy vs. mandatory law: The cancellation, postponement and refund terms above set out our standard commercial policy as a Nepal-registered operator. Nothing in these terms limits or excludes any mandatory statutory consumer rights that cannot lawfully be waived under applicable law in Nepal or your home jurisdiction.";

export const disruptionClauses: PolicyClause[] = [
  {
    title: "If Frontier Treks must cancel before departure",
    body: "If we have to cancel a confirmed trip for operational reasons within our control, you may choose either a 100% refund of all amounts paid to Frontier Treks (with Frontier Treks absorbing outgoing refund transfer fees) or an equivalent alternative route or future credit. Unless required by mandatory applicable law, we cannot reimburse independent travel costs booked outside our invoice (such as international airfares or separate visas), which is why comprehensive trip-cancellation insurance is essential.",
  },
  {
    title: "Lead guide authority & realistic mountain judgment",
    body: "High-mountain weather, snowpack, landslides, trail safety and individual acclimatisation cannot be guaranteed in advance. No summit, pass crossing, viewpoint or flight landing is ever promised. Your lead guide or expedition leader holds final authority on daily pacing, rest days, route diversions and turnaround calls whenever health or safety requires it—turning back early is responsible mountain judgment, not a service shortfall.",
  },
  {
    title: "Lukla / Manthali (Ramechhap) & mountain flight disruptions",
    body: "Mountain airstrips (Lukla, Jomsom, Juphal and Tumlingtar) depend entirely on morning visibility and valley winds. During peak spring (March–May) and autumn (September–November), civil aviation rules routinely divert Lukla fixed-wing flights to Manthali Airport (Ramechhap)—an early-morning 4 to 5 hour drive from Kathmandu. When clouds cancel flights, airlines move tickets to the next morning’s standby queue without covering hotels or meals. Build at least 2 buffer days in Kathmandu before flying home. During delays, our office coordinates rebooking, accommodation and optional helicopter alternatives (typically around USD 500–700 per shared seat or USD 2,300–2,800 per aircraft Kathmandu–Lukla, subject to weather and rescue priority), while extra nights, meals, extra staff days and helicopter upgrades remain at the traveller’s cost. We issue formal written delay letters and receipts to support travel-insurance claims.",
  },
  {
    title: "Helicopter weather cancellations & rescue preemption",
    body: "Commercial helicopter flights operate strictly under daylight visual flight rules (VFR), high-altitude payload limits and civil aviation permissions—and emergency medical evacuations always override sightseeing charters. If weather, airspace restrictions or a medical rescue preempts your flight before takeoff, you may reschedule to the next open slot at no charge or receive a 100% refund of the helicopter flight fee paid to Frontier Treks. If an aircraft launches and must turn back mid-flight for weather or safety, only actual flown charter time billed by the aviation operator is deducted and the remainder is refunded.",
  },
  {
    title: "Road landslides, permit or border closures & force majeure",
    body: "Extraordinary events beyond either party’s reasonable control—severe weather, earthquakes, highway landslides, aviation shutdowns, civil unrest, strikes (bandhs), epidemics or sudden government, Restricted Area or cross-border permit closures (including Tibet CTMA or border-port freezes)—are handled under transparent cost-sharing. Before departure, we recover every recoverable dollar from airlines, lodges and local partners, charge zero Frontier Treks cancellation profit or admin penalty, and refund or credit 100% of recoverable funds (deducting only documented unrecoverable government or partner outlays). Once on the ground, we work proactively to reroute to an open trail or safe valley; extra transport, lodging or rerouting costs beyond the contracted itinerary are passed through at documented cost with receipts for your insurer.",
  },
];

export const insuranceTiers: InsuranceTier[] = [
  {
    tier: "Tier 1 — Foothill & Valley Treks",
    elevation: "Up to 4,500 m",
    examples:
      "Poon Hill, Annapurna Base Camp, Lower Mustang, Langtang Valley (up to Kyanjin Gompa; Tier 2 required for Kyanjin Ri / Tserko Ri)",
    medicalMinimum: "USD 100,000 minimum",
    evacuationMinimum:
      "USD 50,000 minimum (USD 100,000+ recommended) for ground & helicopter evacuation plus repatriation",
    policyWording:
      "Must explicitly cover guided trekking up to 4,500 m, emergency medical evacuation and hospital care in Nepal, plus trip interruption/delay.",
  },
  {
    tier: "Tier 2 — High-Pass & Remote Treks",
    elevation: "Up to 6,000 m",
    examples:
      "Everest Base Camp, Gokyo, Three Passes, Annapurna Circuit, Langtang (Kyanjin Ri / Tserko Ri), Manaslu, Upper Mustang, Dolpo, Makalu Base Camp, Kanchenjunga, Dhaulagiri",
    medicalMinimum: "USD 100,000 minimum (USD 250,000+ recommended)",
    evacuationMinimum:
      "USD 100,000 minimum for helicopter evacuation, search & rescue and medical repatriation",
    policyWording:
      "Must explicitly cover trekking above 5,000 m up to 6,000 m (standard 3,000–4,500 m caps do not qualify), direct-pay/Guarantee of Payment capability strongly advised, plus weather delay cover.",
  },
  {
    tier: "Tier 3 — Technical Climbs & 6,000 m+ Expeditions",
    elevation: "Technical peaks & 6,000 m+ routes (up to 8,849 m)",
    examples:
      "All NMA trekking peaks (Island, Mera, Lobuche, Yala, Tent, Naya Kanga, Chulu, Pisang, Singu Chuli), Makalu–Sherpani Col traverse, Ama Dablam, 7,000 m & 8,000 m peaks in Nepal, Pakistan, Tibet & Xinjiang",
    medicalMinimum: "USD 250,000 minimum",
    evacuationMinimum:
      "USD 150,000 – 250,000 minimum for technical mountaineering search, rescue, high-altitude helicopter evacuation & repatriation",
    policyWording:
      "Must explicitly name roped mountaineering / alpine climbing with crampons and ice axes up to your route’s exact summit or high-col elevation (e.g., 6,200 m, 6,500 m, 7,500 m or 8,850 m+) and explicitly include Pakistan, China/Tibet or India where crossing borders.",
  },
];

export const insuranceVerificationNote =
  "Send us your policy certificate, policy number and insurer’s 24/7 emergency assistance phone and email before leaving Kathmandu for the trail (or ahead of cross-border departure). Purchase cancellation cover promptly after paying your deposit—many insurers require purchase within 14–21 days of initial deposit for full trip-cancellation eligibility.";

export const rescueIntegrityNote =
  "Rescue integrity commitment: Frontier Treks never encourages unnecessary helicopter evacuations and does not accept commissions from clinics or helicopter companies for medical referrals. Where seasonal independent medical posts—such as Himalayan Rescue Association (HRA) aid posts in Pheriche or Manang—are open along your route, we welcome independent clinical assessment alongside direct communication with your insurer.";

export const evacuationStages: EvacuationStage[] = [
  {
    step: "Stage 1",
    title: "Speak up early on the trail",
    body: "Tell your guide immediately about any persistent headache, nausea, loss of appetite, unusual fatigue, dizziness, shortness of breath at rest, persistent cough, loss of coordination or injury. Early reporting lets the team respond calmly before minor altitude symptoms escalate.",
  },
  {
    step: "Stage 2",
    title: "Field assessment & descent-first principle",
    body: "Your guide halts further ascent, assesses symptoms and decides whether rest, fluids and immediate descent—walking down with a guide, using a horse or porter where terrain permits, or reaching a lower village or seasonal health post—is the safest response. Descent is always the primary treatment for altitude illness; a helicopter is never promised as first-line care.",
  },
  {
    step: "Stage 3",
    title: "Kathmandu office, insurer & transport coordination",
    body: "If urgent evacuation is medically indicated or descent on foot is unsafe, your guide contacts our Boudha office via mobile network, lodge Wi-Fi/landline or expedition radio/satellite device where carried. Our Kathmandu office relays your policy number, GPS/village location, elevation and symptom notes to your insurer’s 24/7 emergency assistance centre and coordinates with licensed local air or ground providers and receiving hospitals in Kathmandu (or regional centres such as Pokhara, Skardu, Lhasa or Kashgar).",
  },
  {
    step: "Stage 4",
    title: "Guarantees of Payment (GoP) & cost responsibility",
    body: "Commercial helicopter operators in Nepal and neighbouring regions will not dispatch an aircraft on a policy card alone—they require either a written Guarantee of Payment (GoP) from your insurer’s emergency assistance desk or direct payment / card authorisation from you or your emergency contact. (Seasonal clinics such as HRA aid posts provide triage and radio contact, not free helicopters or financial guarantees.) If your policy operates on reimbursement rather than direct pay, or an insurer delays a GoP during a time-critical emergency, the traveller remains responsible for charter and hospital costs upfront and claims back afterwards using our itemised invoices and incident report.",
  },
];

export const operationalLimits: string[] = [
  "Daylight & visual weather limits: Himalayan rescue helicopters fly under daylight visual flight rules (VFR) only. Darkness, valley cloud, snowfall, low visibility or high winds can ground helicopters for hours or days.",
  "Terrain & altitude limits: Steep gorges, unstable moraine, snowfields and thin air above ~5,000–6,000 m restrict where helicopters can safely land and how much weight they can lift, sometimes requiring foot descent to a clear landing pad or specialist high-altitude recovery when available.",
  "Aircraft availability & remote communications: Peak spring and autumn mornings see heavy rescue demand across multiple valleys, and deep mountain gorges have patchy mobile reception—meaning coordination can take hours even in clear weather.",
  "Honest scope boundaries: Frontier Treks coordinates with licensed Nepali air operators and local regional partners; we do not operate a private rescue helicopter fleet, promise guaranteed arrival minutes, or include an expedition physician unless explicitly contracted and named in writing on a bespoke expedition agreement.",
];

export const responsePolicy = {
  target: "Within 2 Kathmandu business days",
  hours: "Sunday to Friday, 09:00 – 17:30 Nepal Time (NPT, UTC+5:45)",
  closedNote:
    "Saturday is Nepal’s weekly public holiday, and major Nepali festivals (such as Dashain and Tihar) can pause banks and government permit counters.",
  complexNote:
    "Multi-week 7,000–8,000 m expeditions, bespoke multi-country itineraries (Tibet, Pakistan, Xinjiang, Bhutan or India) and enquiries arriving during peak spring (April–May) or autumn (October–November) field seasons can take 3 to 5 Kathmandu business days while we confirm permit windows, guide availability and local partner tariffs. If a detailed quote needs extra time, we send a brief note letting you know when to expect it.",
  urgentNote:
    "Confirmed travellers with urgent pre-departure flight, arrival or schedule changes can call our Boudha office directly rather than waiting for email. Confirmed itineraries also include a dedicated Kathmandu operations contact number in your pre-departure dossier.",
};
