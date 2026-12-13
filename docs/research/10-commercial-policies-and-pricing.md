# Commercial Policies, Pricing Benchmarks & Safety Rationale — Frontier Treks

**Prepared:** 13 December 2026  
**Scope:** Market, regulatory, and operational benchmark supporting Frontier Treks & Expedition Pvt. Ltd.’s customer-facing commercial policies (`/policies`, `apps/web/src/lib/policies.ts`, `apps/web/src/app/(site)/policies/page.tsx`).  
**Coverage:** Indicative USD pricing bands across all six trip categories, deposits and payment terms, mathematically airtight sliding-scale cancellation and refund rules, weather/flight/force-majeure disruption policies, altitude-tiered insurance and realistic emergency evacuation protocols, and Kathmandu inquiry response targets.

> **KATHMANDU OPERATOR APPROVAL REQUIRED BEFORE PUBLIC LAUNCH:**  
> Every commercial figure, indicative USD price band, deposit percentage, balance deadline, cancellation tier, refund window, card-fee notice, insurance floor, and response-time target proposed in this document and rendered on the preview `/policies` page is an **evidence-based recommendation pending formal review and written sign-off by Frontier Treks & Expedition Pvt. Ltd. management in Boudha-6, Kathmandu** (and, where appropriate, review by a Nepal-qualified commercial lawyer). No administrative draft notices appear on the customer-facing preview route so management can review the exact publication-ready text in context; **do not promote the site to public indexing or accept deposits under these terms until Kathmandu confirms every item in Section 8 below.**

---

## 1. Strategic Purpose & Regulatory Baseline (2025–2026)

Overseas trekkers, 6,000 m peak climbers, 8,000 m expedition clients, and visiting clubs/agencies evaluating a Kathmandu-based operator directly hesitate most over **commercial opacity**: unexplained `"Price: On request"` labels, unclear bank-wire or card fees, punitive or double-counted cancellation clauses, Lukla/Manthali flight-delay surprises, and widespread anxiety over Nepal helicopter-rescue billing scandals (see [`01-local-regional-operators.md`](./01-local-regional-operators.md), [`02-international-operators.md`](./02-international-operators.md), and [`03-traveler-needs-language.md`](./03-traveler-needs-language.md)).

Publishing clear, plainspoken commercial policies directly resolves those conversion blockers—provided every rule aligns with **2025–2026 Himalayan regulatory realities** rather than outdated pre-2025 brochures.

### 1.1 Key 2025–2026 Official Permit & Royalty Benchmarks Driving Commercial Terms

| Authority / Jurisdiction | Current Published Rule / Fee (2025–2026) | Commercial & Policy Implication for Frontier Treks | Reference Sources |
| --- | --- | --- | --- |
| **Nepal Department of Tourism (DoT) — Mountaineering Royalties** | Effective **1 September 2025** (Bhadra 16, 2082): **Mt. Everest South-East Ridge** rose from USD 11,000 to **USD 15,000** (spring), **USD 7,500** (autumn), **USD 3,750** (winter/summer); other Everest routes USD 10,000/5,000/2,500. **Other 8,000 m peaks**: **USD 3,000** primary season / **USD 1,500** secondary / **USD 750** off-season (Manaslu peaks in autumn at USD 3,000, spring USD 1,500). **Ama Dablam (6,812 m)**: flat **USD 1,000** spring/autumn (USD 500 winter/summer). **7,501–7,999 m**: USD 1,000/500/250; **7,001–7,500 m**: USD 800/400/200; **6,501–6,999 m**: USD 500/250/200. Refundable team **Garbage Deposits**: Everest USD 4,000; other 8,000ers USD 3,000; 7,001–8,000 m & Ama Dablam USD 2,000; 6,501–7,000 m USD 1,000. Permit validity reduced from 75 to **55 days**; stricter biodegradable waste-bag and worker-insurance mandates. | Expeditions require a higher deposit (**30%**) and earlier final settlement (**60 days before arrival**) because DoT royalties are substantial, upfront, and strictly non-refundable once filed. Everest indicative bands must reflect the USD 15,000 spring royalty jump. | [Nepal Department of Tourism](https://www.tourismdepartment.gov.np/), [The Kathmandu Post](https://kathmandupost.com/), [CNN](https://www.cnn.com/), [Explore Himalaya](https://www.explorehimalaya.com/) |
| **Nepal Mountaineering Association (NMA) — Trekking Peaks** | Updated NMA climbing royalties for peaks **above 5,800 m** (Island Peak / Imja Tse, Mera Peak, Lobuche East, Pisang, Chulu, Naya Kanga, Singu Chuli): **USD 350** (spring) and **USD 175** (autumn/winter/summer) per climber (up from legacy USD 250/125 rates). Peaks **below 5,800 m** — notably **Yala Peak** and **Tharpu Chuli (Tent Peak)** — remain **royalty-free (USD 0)**, though NMA team garbage deposit (**USD 250–500** refundable), national park/conservation fees (NPR 2,000–3,000), and mandatory NMA-certified climbing guide rules still apply. | 6,000 m peaks need a dedicated pricing tier distinguishing lower royalty-free peaks (Yala, Tent Peak) from glaciated >5,800 m peaks (Island, Mera, Lobuche, Singu Chuli), plus **25% deposit / 30-day balance** to lock NMA permits, flights, and climbing Sherpas. | [Nepal Mountaineering Association](https://www.nepalmountaineering.org/), [Trekking Encounters](https://www.trekkingencounters.com/), [Green Compass Treks](https://www.greencompasstreks.com/) |
| **Nepal Department of Immigration — Restricted Area Permits (RAPs)** | **Upper Mustang:** shifted from legacy USD 500/10-day flat block to **USD 50 per person per day** (matching exact days inside the restricted zone north of Kagbeni; 10 days = USD 500). **Upper Dolpo:** **USD 500 for first 10 days + USD 50/day thereafter**. **Manaslu & Nar Phu:** **USD 100/week** (Sep–Nov) + USD 15/day; **USD 75/week** (Dec–Aug) + USD 10–15/day. **Kanchenjunga:** **USD 20/week** (first 4 weeks), then USD 25/week. Solo-trekker 2-person minimum restrictions have eased under updated Department of Immigration rules, **but agency-issued permits and licensed guides remain strictly mandatory**. **Issued RAPs and conservation permits are strictly non-refundable and non-transferable.** | Restricted/remote treks require **25% deposit / 30-day balance**, explicit disclosure that printed RAPs cannot be refunded or name-transferred, and pricing bands that absorb steep RAP + camping/flight logistics. | [Nepal Tourism Board](https://ntb.gov.np/), [The Kathmandu Post](https://kathmandupost.com/), [National Trust for Nature Conservation](https://ntnc.org.np/), [The Longest Way Home](https://www.thelongestwayhome.com/) |
| **Civil Aviation Authority of Nepal (CAAN) — Lukla / Manthali & Helicopters** | Peak spring (Mar–May) and autumn (Sep–Nov) fixed-wing Lukla flights are mandated through **Manthali Airport (Ramechhap)** (4–5 hr early-morning drive from Kathmandu). Weather cancellations roll passengers onto next-day standby backlogs (no airline hotel cover). Commercial helicopter charters in Khumbu operate strictly under daylight VFR, high-altitude payload limits, periodic local-municipality/CAAN landing rules, and **mandatory priority for emergency medical evacuations** over sightseeing flights. | Must explicitly advise **2+ Kathmandu buffer days**, clarify who pays delay nights and optional helicopter rerouting, and guarantee fair rescheduling/refunds when weather or medical rescue preemption cancels a commercial helicopter trip. | [The Tourism Times](https://www.thetourismtimes.com/), [Nepal Hiking Team](https://www.nepalhikingteam.com/), [Swotah Travel](https://www.swotahtravel.com/), [Nepal Heli Services](https://www.nepalheliservices.com/) |
| **Cross-Border Regimes (Pakistan, Bhutan, Tibet/China, India)** | **Pakistan (Gilgit-Baltistan):** Following late-2024 hike proposals ($5,000 K2) and a mid-2025 Gilgit-Baltistan Chief Court stay & cabinet revision, summer 8,000 m individual royalties settled at **USD 3,500 for K2** and **USD 2,500 for other 8,000ers** (Broad Peak, Gasherbrums, Nanga Parbat), plus CKNP waste/environmental fees and mandatory local staff insurance. **Bhutan:** Sustainable Development Fee (**SDF**) remains **USD 100/adult/night** (50% reduction extended through **31 Dec 2029**; USD 50 ages 6–11), paid separately from land package. **Tibet (TAR):** Independent travel prohibited; Tibet Travel Permit (TTB) and China Group Visa (via Nepal) or CTMA climbing permits are subject to seasonal administrative openings/closures. **India (Ladakh/Sikkim):** Foreigners require agency-processed Protected Area / Inner Line Permits. | Cross-border travel carries the highest upfront third-party commitment and geopolitical/permit risk; requires **35% deposit (up to 50% where Bhutan SDF or CTMA/partner prepayment demands)**, **60-day balance** (45 days for short regional cultural trips), named local partner transparency, and zero-profit force-majeure recovery terms if borders or CTMA close. | [ExplorersWeb](https://explorersweb.com/), [Karakoram Venture](https://www.karakoramventure.com/), [Visit Bhutan](https://www.visitbhutan.com/), [Tibet Travel](https://www.tibettravel.com/), [Sikkim Tourism](https://www.sikkimtourism.gov.in/) |

---

## 2. Indicative Pricing Bands (USD) — Market Benchmarks & Rationale

### 2.1 Market Benchmarks Observed (2025–2026)

| Category | Comparable Local Kathmandu / Regional Operators Observed | Western / International Operators (for positioning contrast) | Proposed Frontier Treks Indicative Band (USD, per person, 2+ sharing) |
| --- | --- | --- | --- |
| **Ordinary Teahouse Treks — Short (8–10 d)** _(Poon Hill, Langtang)_ | Local agencies: USD 350–600 (4–5 d Poon Hill) to USD 700–1,150 (7–10 d Langtang/Poon Hill full-board with KTM hotels) | USD 1,600–2,600 land-only (KE, Mountain Kingdoms) | **USD 750 – 1,250** (8–10 days, road access, KTM hotel nights + full trek board) |
| **Ordinary Teahouse Treks — Classic (12–16 d)** _(ABC, Annapurna Circuit, EBC, Gokyo)_ | Ace the Himalaya: EBC USD 1,380–1,550; NHT: EBC USD 1,450–1,595; ABC USD 700–1,200; general market EBC USD 1,400–1,900 (Lukla return flight alone ~USD 450–550) | USD 2,400–4,200 land-only (Jagged Globe, KE, World Expeditions) | **USD 1,200 – 2,100** (12–16 days; lower end overland Annapurna, upper end flight-access Khumbu) |
| **Ordinary Teahouse Treks — Extended / Upgraded (18–20 d)** _(Three Passes, VIP EBC)_ | Local full-board Three Passes USD 1,900–2,500; luxury/comfort lodge EBC USD 2,800–4,000+ | USD 3,600–5,500+ | **USD 1,950 – 3,200** (18–20 days or upgraded Khumbu lodges where available) |
| **Remote & Restricted Treks — Standard (14–23 d)** _(Manaslu, Tsum, Nar Phu, Makalu, Kanchenjunga)_ | Manaslu USD 1,100–2,500; Kanchenjunga USD 2,000–3,000+; Makalu USD 2,200–3,200 | USD 3,200–5,500 | **USD 1,650 – 3,400** (includes RAPs, 4WD/regional flights, remote lodges or hybrid camps) |
| **Remote & Restricted Treks — High-RAP / Camping (14–26 d)** _(Upper Mustang, Dhaulagiri Circuit, Upper Dolpo)_ | Upper Mustang USD 2,200–3,500; Dhaulagiri camping USD 2,200–3,200; Upper Dolpo camping USD 3,500–5,500 | USD 4,500–7,500 | **USD 2,400 – 5,400** (reflects USD 50/day Mustang / USD 500+ Dolpo RAPs, Juphal/Jomsom flights, full camping crews) |
| **6,000 m Peak Climbs — Sub-5,800 m / Entry (14–16 d)** _(Yala Peak, Tent Peak, Naya Kanga)_ | Local agencies: USD 1,800–2,800 (Yala & Tharpu Chuli USD 0 royalty, still require climbing guide, garbage deposit, camps) | USD 3,800–5,200 | **USD 1,900 – 2,900** |
| **6,000 m Peak Climbs — Glaciated >5,800 m (16–22 d)** _(Island Peak, Mera Peak, Lobuche East, Pisang, Chulu, Singu Chuli)_ | Ace the Himalaya: Island Peak USD 2,600; Imagine Nepal: Island Peak USD 3,150; market Island/Lobuche USD 2,100–3,500; Mera USD 2,200–3,800; longer combo routes (Gokyo + Lobuche 22 d) up to USD 4,200+ | USD 5,000–7,500 (Jagged Globe, IMG, Adventure Consultants) | **USD 2,400 – 4,400** (reflects USD 350 spring / USD 175 autumn NMA permit, Lukla flights, climbing Sherpa, base/high camps) |
| **Major Expeditions — 6,800–7,500 m (28–38 d)** _(Ama Dablam, Baruntse, Pumori)_ | Local full-service Ama Dablam USD 6,000–12,000; Baruntse USD 9,000–14,000 (Base Camp only ~USD 5,500–7,500) | USD 18,000–28,000 | **USD 7,500 – 14,500** (Base Camp logistics at lower end to Full Guided with climbing Sherpa at upper end) |
| **Major Expeditions — Nepal 8,000 m excl. Everest (40–55 d)** _(Manaslu, Lhotse, Makalu, Dhaulagiri, Annapurna, Kanchenjunga)_ | Local Nepali operators: Manaslu USD 12,000–18,000; heavier/remote 8,000ers USD 16,000–26,000 (Base Camp vs. Full Board with O2 & 1:1 Sherpa) | USD 25,000–45,000 | **USD 12,000 – 26,000** (Base Camp only vs. Full Guided with 1:1 climbing Sherpa, O2, and USD 3,000 peak-season royalty) |
| **Major Expeditions — Mt. Everest South (55–60 d)** | Imagine Nepal USD 54,500; local market USD 45,000–65,000 post-2025 USD 15,000 spring permit | USD 75,000–130,000+ | **USD 42,000 – 65,000** (Base Camp logistics vs. Full Guided South Col with USD 15,000 spring royalty, 1:1 Sherpa & O2) |
| **Helicopter Trips** _(Everest day tour / Khumbu charter)_ | Shared seat USD 1,200–1,500/person; Private full EBC charter USD 5,000–7,550/aircraft; KTM–Lukla one-way charter USD 2,300–2,600/aircraft | Comparable (same Nepali AOC charter operators) | **USD 1,250 – 1,650** per person (shared seat) / **USD 4,800 – 7,500** per aircraft (private EBC charter) |
| **Cross-Border Travel** _(Bhutan, Tibet, India, Pakistan, Xinjiang)_ | Bhutan: USD 100/night SDF + USD 200–300/day land; Tibet 7–10 d USD 1,100–2,500; Muztagh Ata USD 7,000–12,000; Apricot Tours K2 Full Board USD 42,500 (market K2 USD 35,000–55,000, BC-only lower) | Higher Western markup | **Bhutan:** USD 2,100–4,800 (5–12 d incl. SDF); **Tibet/India:** USD 1,100–3,200 (6–14 d); **Karakoram/Tibet/Xinjiang Expeditions:** USD 8,500–55,000 (Muztagh Ata to K2/Cho Oyu) |

### 2.2 Rationale for Frontier Treks’ Pricing Posture

- **Why publish realistic USD bands instead of bare `"Price: On request"`:** Benchmark research (`01`, `03`) shows bare `"Price: On request"` triggers suspicion of arbitrary tourist pricing, while publishing honest indicative bands grounded in `2+ sharing` twin rooms/tents gives travellers immediate budget orientation while preserving custom written quoting for solo travellers, larger clubs/fellowships, custom buffer days, and Base Camp vs. Full Guided climbing scopes.
- **Why explicitly name trail-cash extras:** Hidden trail costs (hot showers, charging, Wi-Fi, boiled water, Kathmandu/Pokhara meals, tips, and climbing Sherpa summit bonuses) are the #1 frustration cited by Nepal trekkers (`03-traveler-needs-language.md`). Naming USD 15–35/day trail cash + typical tipping benchmarks upfront eliminates arrival shock.

---

## 3. Deposits, Payment Deadlines, Confirmation & Fee Allocation — Rationale

### 3.1 Benchmark Comparison

- **Nepal local operators** (Ace the Himalaya, Nepal Hiking Team, Imagine Nepal, Seven Summit Treks): 20%–30% deposit for Nepal treks (50% for Tibet/Bhutan or high-altitude expeditions), with trek balances often settled upon Kathmandu arrival and expedition balances paid in advance; 3.5%–4% Nepali bank card surcharge passed to cardholders; SWIFT wire charges paid by sender.
- **International operators** (Alpine Ascents, Jagged Globe, KE Adventure): non-refundable registration/deposit on booking, final balance due 56–120 days prior (42–65 days for standard treks, 90–120 days for major expeditions).

### 3.2 Proposed Frontier Treks Commitments & Rationale

- **Clear binding trigger:** Because Frontier Treks’ `/plan` tool intentionally creates an editable email draft without checkout, we state unmistakably that **submitting an enquiry never binds either party**; a booking exists only after (1) written approval of our itemised itinerary & quote, (2) passport/pre-trip details, and (3) cleared deposit receipt + our written Booking Confirmation.
- **Tiered deposits & balance deadlines:**
  - _Ordinary Teahouse Treks:_ **20% deposit**, balance **14 days prior** (or Kathmandu arrival cash/card balance when expressly written on the invoice — balancing cash-flow safety with local-operator competitiveness).
  - _Remote / Restricted Treks & 6,000 m Peaks:_ **25% deposit**, balance **30 days prior** (funds RAPs, NMA permits, flights, and Sherpa rosters before departure).
  - _Major Expeditions:_ **30% deposit** (plus any immediate DoT royalty/Icefall advance stated on the invoice), balance **60 days prior** (protects Frontier Treks against USD 3,000–15,000 royalty exposure).
  - _Helicopter Trips:_ **25% deposit**, balance **7 days prior** (charter operators require cleared pre-flight funds).
  - _Cross-Border Travel:_ **35% deposit** (up to **50%** when Bhutan SDF, CTMA, or local partners require full upfront transfer), balance **60 days prior** (45 days for short Bhutan/Tibet/India cultural trips).
- **Payment rails & transparent fee allocation:**
  - Prefer **SWIFT international wire** to **Frontier Treks & Expedition Pvt. Ltd.**’s corporate USD account (explicitly telling travellers _never_ to wire to a personal account — a major trust signal from `01` & `03`). Sender covers outgoing/intermediary wire charges (`OUR`).
  - **Card surcharge transparency:** Disclose **3.5%–4.0%** Nepali acquiring-bank processing fee upfront whenever a card link/terminal is used, letting travellers choose SWIFT wire to avoid it.
  - **Cash in Kathmandu:** Permitted only by prior written agreement on eligible ordinary trek balances (post-2013 crisp USD bills or NPR at NRB rate, corporate receipt issued).

---

## 4. Cancellations, Postponements, Transfers & Refunds — Zero-Double-Count Formula

### 4.1 Why Standard Agency Clauses Often Fail Scrutiny

Many Nepal agency websites combine vague `"all deposits non-refundable"` language with `"plus 50% cancellation fee plus permits"`, accidentally double-charging travellers for government permits or flights on top of percentage penalties applied to the gross total. That creates legal vulnerability under consumer fairness norms and destroys buyer trust.

### 4.2 Mathematically Airtight Two-Step Rule

Let:

- $T$ = Total quoted trip price
- $P$ = Actual, documented, unrecoverable third-party payments already paid or contractually committed on the traveller’s behalf on the date written cancellation notice is received (e.g., issued DoT/NMA royalties, printed RAPs, non-refundable air/helicopter penalties, Bhutan SDF/CTMA/partner deposits), with $0 \le P \le T$
- $L = T - P$ = Remaining Frontier Treks land-service fee ($L \ge 0$)
- $r \in [0, 1]$ = Sliding-scale cancellation percentage for the tier and notice window

Then: $$\text{Total Retained} = P + r \cdot L$$ $$\text{Refund Due} = \max\bigl(0,\; \text{Amount Paid} - (P + r \cdot L)\bigr)$$

**Mathematical properties verified:**

1. **Zero double-counting:** $P$ is deducted once at actual documented cost, and $r$ multiplies **only** $L = T - P$.
2. **Upper-bound guarantee:** Because $0 \le r \le 1$, $P + r(T - P) \le P + (T - P) = T$. Total retained charges can **never** exceed 100% of the quoted trip price.
3. **Fairness on early cancellations:** For an Ordinary Teahouse Trek cancelled 45+ days out with $P = 0$, $r = 10\%$ retains only 10% of $L$ (meaning half of a 20% deposit is refundable in cash, OR 100% of uncommitted funds can transfer once within 24 months with zero admin fee). This matches or improves upon Ace the Himalaya / Nepal Hiking Team’s popular "flexible postponement" positioning while offering fair cash-refund math.
4. **Worked Verification Examples (included verbatim on `/policies`):**
   - _Example A (Ordinary Trek — Everest Base Camp):_ $T = \text{USD } 1,650$, paid in full, cancelled 25 days before arrival ($r = 50\%$). Suppose airline cancellation penalty on an issued Lukla ticket is $P = \text{USD } 100$ (no park permits bought yet). Remaining land-service fee $L = 1,650 - 100 = \text{USD } 1,550$. Land-service charge $= 50\% \times 1,550 = \text{USD } 775$. Total retained $= 100 + 775 = \text{USD } 875$. **Refund $= 1,650 - 875 = \text{USD } 775$.**
   - _Example B (Major Expedition — Manaslu 8,163 m):_ $T = \text{USD } 16,000$, paid in full, cancelled 40 days before arrival ($r = 60\%$). Suppose non-refundable DoT autumn royalty (USD 3,000) and dispatched cargo/oxygen commitment (USD 1,000) total $P = \text{USD } 4,000$. Remaining land-service fee $L = 16,000 - 4,000 = \text{USD } 12,000$. Land-service charge $= 60\% \times 12,000 = \text{USD } 7,200$. Total retained $= 4,000 + 7,200 = \text{USD } 11,200$. **Refund $= 16,000 - 11,200 = \text{USD } 4,800$.**

### 4.3 Postponements, Transfers, Early Departures, Refund Timeline & Statutory Rights

- **One free date postponement within 24 months** if requested before the balance/permit cutoff (30+ days ordinary treks; 45+ days restricted/peaks; 60+ days expeditions/cross-border; 7+ days helicopters), passing through only actual third-party rebooking/tariff differences.
- **Name transfers** allowed before passport-locked government permits/flights are issued, provided the replacement traveller meets route fitness/technical prerequisites.
- **Voluntary early departure / no-show:** Unused trail services are non-refundable because guides, porters, and camp logistics remain contracted; extra city nights, rebooked flights, or escort costs are billed transparently with itemised receipts for insurance claims.
- **Refund turnaround:** **14 Kathmandu business days** in the original currency received (up to **21 business days** where awaiting documented airline/third-party refund settlement).
- **Mandatory consumer statutory rights preservation:** Explicitly notes that these are commercial contract terms of a Nepal-registered operator and do not override non-waivable statutory consumer protections under applicable law (distinguishing commercial policy from legal advice/statute).

---

## 5. Disruptions, Weather, Flights & Force Majeure — Rationale

- **Operator cancellation:** Full 100% refund of everything paid to Frontier Treks (Frontier absorbs outgoing bank wire fees) or choice of credit/alternative route; transparently excludes independent international flights unless legally required.
- **Lead guide authority:** Mirrors Alpine Ascents / Adventure Consultants gold standard — no summit, pass, or landing is guaranteed; lead guide has final turnaround/weather-hold authority.
- **Lukla / Manthali (Ramechhap) reality:** Directly addresses #1 Khumbu traveller fear (`03`). Explains seasonal Ramechhap rerouting, 2-day minimum Kathmandu buffer recommendation, airline standby queues, who bears delay expenses, and typical optional helicopter rerouting costs (~USD 500–700 shared seat or ~USD 2,300–2,800 KTM–Lukla charter), with written delay documentation supplied for insurance claims.
- **Helicopter weather/rescue preemption:** Honest CAAN daylight/VFR/medical-priority disclosure, paired with 100% flight-fee refund (or free reschedule) if grounded before takeoff, and pro-rata flown-time billing only if turned back in flight for weather/safety.
- **Force majeure & cross-border/permit closures:** Fair pass-through recovery rule — Frontier Treks charges **zero cancellation profit or admin penalty** on force majeure/border closures (such as sudden CTMA Tibet freezes), refunding 100% of recoverable funds and deducting only documented unrecoverable government/partner outlays.

---

## 6. Insurance Minimums & Realistic Evacuation Process — Rationale

### 6.1 Addressing Nepal’s Rescue-Billing Trust Deficit

High-profile investigations into unnecessary helicopter rescues in Nepal (documented in `01` & `03`) mean overseas trekkers look specifically for three signals:

1. **Descent-first altitude ethics** (never treating a helicopter as primary medicine or incentivising evacuations).
2. **Honesty about Guarantees of Payment (GoP) and HRA’s actual role** (commercial air operators will not launch on a policy card alone; HRA seasonal posts at Pheriche/Manang provide clinical triage, not free helicopters or financial guarantees).
3. **Zero fabricated rescue claims** (no claimed exclusive helicopter fleet, unverified rescue certifications, fixed response minutes, or medical equipment inventories).

### 6.2 Proposed Mandatory Insurance Floors

- **Up to 4,500 m (Foothill/Valley Treks):** Medical **USD 100,000+**, Emergency Evacuation/Repatriation **USD 50,000+** (USD 100,000+ recommended).
- **Up to 6,000 m (High-Pass & Remote Treks):** Medical **USD 100,000+** (USD 250,000+ recommended), Helicopter Evacuation/SAR/Repatriation explicitly to 6,000 m **USD 100,000+**.
- **6,000–8,849 m (Peak Climbs & Expeditions):** Medical **USD 250,000+**, Technical Roped Mountaineering SAR / High-Altitude Helicopter Evacuation / Repatriation explicitly up to peak summit altitude **USD 150,000–250,000+**, plus geographical inclusion for Pakistan, China/Tibet, Bhutan, or India where applicable.
- **4-Stage Workflow:** (1) Early trail reporting → (2) Guide assessment & descent-first principle → (3) Kathmandu office coordination with insurer 24/7 assistance, local transport, and hospitals → (4) GoP / direct traveller payment authorisation and documented receipts.
- **Explicit operational limits:** Daylight VFR only, wind/cloud/visibility grounding, thin-air/terrain payload limits, peak-season aircraft priority, and patchy valley mobile/satellite coverage.

---

## 7. Inquiry Response Target — Rationale

- Frontier Treks’ brand guardrails (`docs/brand-and-messaging.md`) strictly forbid unverified `"24-hour reply guaranteed"` SLAs.
- Proposing a realistic **target of 2 Kathmandu business days** grounded in Nepal’s actual workweek (**Sunday to Friday, 09:00–17:30 NPT [UTC+5:45]**, Saturday holiday) — while openly noting **3–5 business days** for complex 7,000–8,000 m or multi-country quotes and peak spring/autumn field seasons, plus direct phone access (`+977 9851245346`) for urgent pre-departure questions — is honest, achievable for a boutique Boudha office, and far more credible than an unkeepable 24/7 promise.

---

## 8. Kathmandu Pre-Launch Review & Sign-Off Checklist (Workstream 3 Handoff)

Before publishing `/policies` to a live indexed domain or referencing these terms on binding invoices, **Frontier Treks & Expedition Pvt. Ltd. (Boudha-6, Kathmandu)** should review and confirm each item below:

1. **Indicative USD Price Bands:** Confirm every USD range across all six categories matches Frontier Treks’ current seasonal margins, staffing ratios, post-September 2025 DoT royalties (including Everest USD 15,000 spring), updated NMA fees (USD 350/175), Upper Mustang daily RAP (USD 50/day), and cross-border partner rates (Pakistan, Tibet, Xinjiang, Bhutan, India).
2. **Deposits & Balance Windows:** Confirm 20% / 25% / 30% / 35–50% deposit tiers and 14 / 30 / 60 / 7-day balance deadlines match actual Kathmandu cash-flow and permit-purchase lead times, and confirm whether arrival cash balances remain acceptable for Ordinary Teahouse Treks.
3. **Payment Channels & Surcharges:** Confirm corporate USD bank account name (`Frontier Treks & Expedition Pvt. Ltd.`), SWIFT wire instructions (`OUR` fee allocation), whether an online card payment gateway or Kathmandu POS terminal is active, and the exact merchant card surcharge (currently benchmarked at 3.5%–4.0%).
4. **Cancellation Formula, Percentages & Postponement Window:** Approve the two-step no-double-count rule (`P + r × (T − P)`), sliding-scale percentages per tier, 24-month one-time free postponement window, and 14/21 Kathmandu business-day refund turnaround.
5. **Disruption & Helicopter Terms:** Confirm Lukla/Manthali delay cost allocation, helicopter weather/preemption refund rules, and force-majeure recovery terms with contracted aviation and cross-border partners.
6. **Insurance Floors & Rescue Protocol:** Confirm minimum USD coverage levels by altitude tier (4,500 m / 6,000 m / 6,000–8,849 m), internal Kathmandu emergency escalation duty phone/process, and staff compliance with the anti-commission rescue-integrity commitment.
7. **Inquiry Response Target & Channels:** Confirm the 2 Kathmandu business-day reply target (Sunday–Friday, 09:00–17:30 NPT), peak-season caveat, and whether the contact mailbox migrates from `frontiertreks4@gmail.com` to a verified `@frontiertreks.com` address or adds WhatsApp.
8. **Nepal Legal Review:** Have a Nepal-qualified commercial lawyer review the final contract wording, governing law/jurisdiction clause, and interaction with Nepal’s Consumer Protection Act and Tourism Act before binding customer invoices reference `/policies`.
