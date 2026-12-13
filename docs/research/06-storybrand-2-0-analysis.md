# Frontier Treks — StoryBrand 2.0 Brand, Messaging & Website Copy Analysis

**Date:** 13 December 2026  
**Framework:** Donald Miller, _Building a StoryBrand 2.0: Clarify Your Message So Customers Will Listen_ (HarperCollins Leadership, January 2025)  
**Scope:** Independent BrandScript development, full page-by-page website messaging audit, concrete copy & wireframe recommendations, and ethical/brand adaptation guardrails for Frontier Treks & Expedition Pvt. Ltd.  
**Evidence Baseline:** Grounded strictly in [00-verified-context-brief.md](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/docs/research/00-verified-context-brief.md) and direct inspection of the live Next.js + Payload codebase in `apps/web/src/`.

---

## Executive Summary

Frontier Treks already possesses three rare ingredients that most Himalayan trekking websites lack: **quiet editorial restraint**, **genuine local route specificity**, and **unusual honesty** about elevations, quote inclusions, and trip caveats. On deeper pages—such as `/pages/about`, `/regions/[region]`, `/discover/partnerships`, and the pre-populated `"Ask the team"` questions on trip pages—the site shows natural instincts for positioning Frontier Treks as a thoughtful **Guide**.

However, evaluated rigorously through Donald Miller's _**Building a StoryBrand 2.0**_ framework, the current website suffers from four high-impact clarity and conversion gaps:

1. **Above-the-Fold Grunt Test Failure:** The homepage's only `<h1>` is visually hidden (`sr-only`), and the hero opens as a 4-slide carousel displaying one trip at a time (`Everest Base Camp`) with a single-route CTA (`Explore trek ->`). Within five seconds, a first-time visitor cannot clearly see _everything Frontier Treks offers_, _how it makes their journey better_, or _the clear path to start planning_.
2. **Missing Narrative Middle on the Homepage:** The homepage jumps from a route carousel straight into a search bar, a 3-trip print switcher, and a 12-region index before ever naming the traveler's problem/stakes, summarizing a concise value proposition, introducing Frontier Treks as the Guide (buried at Section 5), or laying out a simple **3-step Process Plan** and **Agreement Plan**.
3. **Guide-Identity Split ("Skeptical Third-Party Auditor" Voice):** Because pre-launch editorial copy carefully flags unverified legacy claims and itinerary contradictions, numerous pages slip into detached third-person phrasing (_"the operator labels this trip Moderate"_, _"Frontier lists this as…"_, _"Frontier Treks describes Dawa's work as…"_, _"Check the flight plan with the operator before booking"_). While ethically admirable during internal QA, speaking as an outside watchdog warning visitors to double-check "the operator" actively undermines **Guide Authority** and burns cognitive calories.
4. **Under-Leveraged Transitional CTAs & Homework-Heavy Planner Framing:** Frontier Treks already has strong transitional assets—the `/pages/travel-guide`, the `/saved` shortlist comparator, and a downloadable 1-page `/planning-brief.pdf` Group Planning Sheet—but the PDF is buried on `/plan`, the homepage travel-guide promo strip carries zero benefit copy, and several pages frame planning as a checklist of homework the traveler must interrogate the office about rather than clear deliverables the Guide will provide.

This report delivers:

- A primary-source grounded reference on _**Building a StoryBrand 2.0**_ (distinguishing verified 2025 2.0 updates from classic SB7 fundamentals),
- A complete, evidence-safe **SB7 BrandScript** for Frontier Treks with segment adaptations for **Trekkers**, **Peak Climbers**, **Expedition Clients**, and **Groups/Partners**,
- A **page-by-page StoryBrand 2.0 audit** of the live codebase,
- **Ready-to-adapt copy and wireframe rewrites** grounded in verified facts only, and
- **Adaptation guardrails** explaining where textbook StoryBrand formulas must be tempered to protect Frontier Treks' quiet authenticity, evidentiary integrity, and mountaineering ethics.

---

## 1. Primary-Source Research: _Building a StoryBrand 2.0_ (2025)

### 1.1 Publication & Verified 2.0 Updates vs. Foundational SB7

_**Building a StoryBrand 2.0: Clarify Your Message So Customers Will Listen**_ by Donald Miller was published on **January 7, 2025** by **HarperCollins Leadership** (Hardcover ISBN-13: `9781400248872`), revising and expanding the original 2017 edition.

To maintain strict analytical rigor, the table below distinguishes **verified 2025 2.0 edition updates** (confirmed via HarperCollins Leadership and StoryBrand.com product/release sources) from **classic SB7 framework fundamentals** retained in 2.0 and **companion ecosystem wireframing conventions** (widely used across StoryBrand 2.0 and _Marketing Made Simple_):

| Category | Verified Principles & Details | Status / Source Basis |
| :-- | :-- | :-- |
| **Core Premise (Retained & Sharpened in 2.0)** | Human brains are wired to survive/thrive and **conserve mental calories**. When messaging is noisy, clever, or self-centered, prospects tune out (_"If you confuse, you'll lose"_). Story acts as a sense-making filter that reduces cognitive load. | Classic SB7 core, explicitly retained and sharpened for 2025 digital distraction levels (HarperCollins Leadership; StoryBrand.com). |
| **Expanded Guidance (~10,000+ New Words)** | Version 2.0 adds roughly 10,000 new words of step-by-step marketing instruction and substantially refreshed, modern case studies replacing dated 2017 examples. | Verified 2.0 update (StoryBrand.com; HarperCollins Leadership). |
| **Revamped Part 3: From BrandScript to Live Execution** | Heavily expands tactical execution—bridging the gap between drafting a one-page BrandScript and deploying coherent copy across websites, lead generators, nurture email sequences, social channels, and internal team alignment. | Verified 2.0 update (StoryBrand.com; 2.0 book reviews/interviews). |
| **StoryBrand AI Integration ("StoryBrand Brain" / StoryBrand.ai)** | Pairs the manual SB7 discipline with StoryBrand's AI tooling to speed translation from BrandScript soundbites into website wireframes, headlines, and campaign copy—while still requiring human clarity on the underlying BrandScript first. | Verified 2.0 update (StoryBrand.com; HarperCollins Leadership; Miller 2025 launch interviews). |
| **AI-Search & Structured Clarity Context** | In the 2025 digital environment, plain-language hierarchical page copy ("Explanatory Paragraph" and crisp above-the-fold offers) serves both distracted human scanners and AI search/answer engines parsing what a business actually offers. | Noted across StoryBrand 2.0 ecosystem guidance (certified guides & 2.0 commentary; **treat as ecosystem extension rather than verbatim book quote**). |
| **The 7-Part SB7 Framework (BrandScript)** | 1. **Character (Hero)** with a clear desire / **Story Gap** & **Aspirational Identity**; 2. **Problem** (**Villain** + **External**, **Internal**, **Philosophical**); 3. **Guide** (**Empathy** + **Authority/Competence**); 4. **Plan** (**Process Plan** + **Agreement Plan**); 5. **Call to Action** (**Direct** + **Transitional**); 6. **Failure** (stakes—_"just a pinch of salt"_); 7. **Success** (transformation mapped to three classic resolutions). | Verified core across both 1.0 and 2.0 (StoryBrand.com; book chapter architecture). |
| **The Grunt Test & 5 Website Essentials** | Above the fold, a visitor must answer in 5 seconds: (1) _What do you offer?_ (2) _How will it make my life better?_ (3) _What do I need to do to buy/get it?_ Five essentials: clear offer above the fold, obvious/repeated CTAs (including top-right header), images of success, bite-sized value proposition, and minimal cognitive load / few words. | Verified core book website principles (Chapter 12 in classic structure, retained in 2.0). |
| **9-Section Homepage Wireframe** | Header/Hero -> Stakes -> Value Proposition -> Guide (Empathy + Authority) -> 3-Step Plan -> Explanatory Paragraph -> Lead Generator -> Authority/Pricing/Tiers -> Clean "Junk Drawer" Footer. | StoryBrand ecosystem standard combining _Building a StoryBrand_ + _Marketing Made Simple_ (useful structural benchmark; adapt to context rather than treating as rigid law). |

### 1.2 Key Mechanics That Matter Most for Frontier Treks

Five specific StoryBrand 2.0 mechanics directly illuminate Frontier Treks' challenges:

1. **The Villain's Four Qualities:** A strong villain must be a **root source** (not a symptom), **relatable**, **singular**, and **real** (no fabricated fear-mongering).
2. **External vs. Internal vs. Philosophical Problems:** Miller stresses that _companies tend to sell solutions to external problems, whereas customers buy solutions to internal problems_ (the anxiety, doubt, or overwhelm underneath the logistics). Philosophical problems articulate why the status quo is simply wrong (_"ought"_ / _"shouldn't"_).
3. **Process Plan vs. Agreement Plan:** A **Process Plan** (3–4 steps) removes confusion about _how_ to start; an **Agreement Plan** lists explicit commitments that dismantle unspoken fears (hidden fees, rushed schedules, unclear operators). Naming a plan raises perceived clarity and trust.
4. **Fear as "Salt in a Recipe":** Stakes are necessary so the story has tension, _but_ Miller's famous rule holds: _"Fear is like salt in a recipe—just a pinch will do."_ Too much ruins the dish and triggers resistance.
5. **Three Psychological Story Endings:** Compelling BrandScripts resolve the Hero's Story Gap via one or more of three human endings: **(a) Winning power or position**, **(b) Being unified with someone or something that makes them whole** (belonging/connection), or **(c) Experiencing self-realization/self-acceptance** (becoming the best version of oneself).

---

## 2. Full SB7 BrandScript for Frontier Treks

> **Evidence & Honesty Rule:** Every element below uses ONLY verified facts from [00-verified-context-brief.md](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/docs/research/00-verified-context-brief.md) and the live codebase. No invented testimonials, summit rates, fixed departures, prices, SLAs, unverified accreditation badges, or unverified financial-transfer percentages appear anywhere in this BrandScript.

### 2.1 Controlling Idea & Brand One-Liner

- **Controlling Idea (Internal North Star):**  
  _A Himalayan journey shouldn't feel like guessing from a generic brochure; when you plan directly with experienced Kathmandu guides who speak plainly about every trail, pass, and quote, you step into the mountains prepared, unhurried, and connected to the communities who call them home._

- **StoryBrand One-Liner (Problem -> Solution -> Result):**
  > **Option A (Balanced — Recommended):** _Most Himalayan itineraries look identical online, making it hard to know which route truly fits your pace, experience, and travel window. Frontier Treks plans Nepal treks, peak climbs, and expeditions directly with you from our Kathmandu office—so you head into the mountains with honest daily stages, a clear written quote, and guides who know the valleys firsthand._
  >
  > **Option B (Shorter / Conversational):** _Choosing a Himalayan trek or climb from afar shouldn't feel like guesswork. Our Kathmandu team plans routes around your real dates, pace, and experience—so you walk into the mountains prepared, unhurried, and clear on every detail._

### 2.2 Master SB7 BrandScript (Traveler = Hero; Frontier Treks = Guide)

| SB7 Element | Frontier Treks BrandScript (Verified-Fact Grounded) |
| :-- | :-- |
| **1. A Character (The Hero)** | **Who:** International trekkers, peak climbers, high-altitude expedition climbers, and group/agency/fellowship organizers planning a journey in Nepal (and select surrounding Himalayan/Karakoram routes).<br>**What They Want (Story Gap):** A memorable, honestly paced Himalayan trek, climb, or expedition led by trustworthy local guides—without gambling on vague itineraries or being rushed through a generic package.<br>**Aspirational Identity:** A **prepared, grounded mountain traveler** (or capable group leader)—someone who experiences the real pace, landscapes, and village life of the Himalayas with clarity and respect, rather than as a passive slot on a tourist conveyor belt. |
| **2. Has a Problem** | **The Villain (Root Source, Relatable, Singular, Real):** **Opaque, one-size-fits-all trip brochures** (copy-paste itineraries, hidden logistics, and middleman distance that obscure what a route actually demands and who will lead it).<br>**External Problem:** Choosing among dozens of treks, 6,000 m peaks, and 7,000–8,000 m expeditions—and pinning down realistic walking days, acclimatization stops, permits, transfers, guide matching, and itemised costs—from thousands of miles away.<br>**Internal Problem:** Feeling overwhelmed by lookalike Nepal websites; anxious about booking a route that is too rushed or mismatched to your fitness/experience; hesitant to commit precious leave and savings to an operator you haven't spoken with honestly.<br>**Philosophical Problem:** A once-in-a-lifetime journey into the Himalayas shouldn't require guesswork, fine-print surprises, or rushed schedules—travelers deserve plain-spoken answers directly from the local guides planning their route, and mountain travel ought to honor and strengthen the Himalayan communities who make it possible. |
| **3. Meets a Guide (Frontier Treks)** | **Empathy:** We know a route name and a headline elevation never tell you how long the days feel, where you'll sleep, or whether an itinerary fits your group's pace and climbing background. That's why every journey with Frontier Treks begins with a real conversation with our office in Boudha, Kathmandu—before you lock in dates.<br>**Authority (Strictly Verified Today):**<br>• Locally based office in **Boudha-6, Kathmandu, Nepal** (Frontier Treks & Expedition Pvt. Ltd.).<br>• **54 published routes** spanning 9 trekking/climbing regions of Nepal (21 treks, 12 peak climbs, 1 helicopter flight, plus Nepal 7,000–8,000 m expeditions) alongside enquiry-based climbs in Pakistan, Tibet, and China.<br>• Founder **Phurpu AB**, who traces his guiding career and first Island Peak ascent to **1989** (operator account), working alongside named mountain-region guides including **Jenjen Lama** (from Makalu/Sankhuwasabha, describing guiding across Arun Valley, Dolpa, and Rolwaling and Everest rope-fixing in May 2018) and **Dawa Phinjo Bhote** (described as a mountain guide, instructor, and long-line rescue specialist)—with open invitation to confirm guide assignments, recent route experience, and company records before booking.<br>• **Demonstrated Field-Guide Competence:** Transparent route caveats, named viewpoints/passes vs. summits, explicit cost checklists, and practical travel guidance.<br>• **Values Grounding ("Business As Mission"):** Guided by faith and practical care, maintaining a distinct relationship with **Reaching Himalayas Center (RHC)** supporting schooling, local livelihoods, and relief in mountain communities like Bhotkhola.<br>_(Note: See Section 5.3 for the Phase 2 Authority Roadmap once operator verification and genuine client stories are gathered.)_ |
| **4. Who Gives Them a Plan** | **Process Plan — _"Three Steps from Idea to Trail"_:**<br>1. **Explore & Shortlist (or Share Your Idea):** Browse treks, climbs, and regions by time and activity—save favorites to compare, or start with your own dates and pace.<br>2. **Talk Directly with Our Kathmandu Team:** Review your pre-built enquiry draft and email or call our Boudha office to confirm daily stages, acclimatization, guide match, and a written itemised quote.<br>3. **Head Into the Mountains Prepared:** Confirm your tailored itinerary and terms in writing, arrive in Kathmandu with logistics clear, and walk or climb at your group's pace.<br><br>**Agreement Plan — _"Our Plain-Speaking Commitments"_ (100% Verifiable Today):**<br>• **Direct Boudha conversation:** You correspond directly with our Kathmandu office (`frontiertreks4@gmail.com` / `+977 9851245346`), not an anonymous call center.<br>• **No forced checkout or blind deposits:** Our planner builds an editable email draft on your screen—nothing is sent or charged until you choose.<br>• **Written, itemised quotes before you commit:** We set out start/finish points, included services, typical extras, and change/weather terms in writing.<br>• **Honest route & altitude candor:** We never promise summits, weather windows, or guaranteed helicopter landings; we match plans to real experience and conditions.<br>• **Open records on request:** Groups, clubs, and agencies can ask for company registration, proposed guide experience/qualifications, and current accounts of RHC community projects. |
| **5. And Calls Them to Action** | **Direct CTA:** **`Plan a trip`** (or on trip pages: **`Enquire about this trip`**) -> `/plan`. Clear, calm, honest to the actual email-enquiry workflow.<br>**Transitional CTAs (Lower Commitment):**<br>1. **`Read the Nepal travel guide`** (`/pages/travel-guide`) — helps early researchers choose by time, season, and real trail rhythm.<br>2. **`Download the 1-page Group Planning Sheet (PDF)`** (`/planning-brief.pdf`) — already built; should be elevated out of `/plan` onto homepage & planning pages.<br>3. **`Save trips to compare`** (shortlist heart -> `/saved`) — interactive comparison tool leading smoothly to `"Compare by email"`. |
| **6. Helps Them Avoid Failure** _(Just a Pinch of Salt)_ | • Picking a route that looks easy on paper but leaves too few acclimatization days or rushes past the places you actually came to see.<br>• Getting caught by surprise transport, permit, lodge, or meal exclusions only after landing in Kathmandu.<br>• Booking a rigid package with no clarity on who is guiding your group or how plans adapt if mountain weather shifts. |
| **7. Ends in Success & Transformation** | **Resolutions (Mapped to Miller's 3 Story Endings):**<br>• **Self-Realization & Presence:** Walking the trails or climbing snow ridges with your pacing, rest days, and gear aligned to your readiness—free to absorb the silence of high passes, morning light on the peaks, and tea-shop conversations.<br>• **Union & Belonging:** Traveling alongside Kathmandu and mountain-region guides who care about your group and the communities you pass through—feeling welcomed as a guest, not processed as a booking code.<br>• **Quiet Capability / Accomplishment:** Completing a classic base camp walk, remote pass, 6,000 m peak, expedition approach, or multi-person club/partner itinerary with transparent logistics and genuine confidence.<br><br>**Character Transformation (Before -> After):**<br>• _Uncertain browser comparing 54 confusing listings_ -> **Prepared traveler with a route shaped around your exact dates and pace**<br>• _Cautious outsider wary of vague online operators_ -> **Informed guest planning directly with named guides in Kathmandu**<br>• _Rushed tourist checking off viewpoints_ -> **Grounded traveler connected to both the high Himalaya and the valleys between them** |

### 2.3 Integrating "Business As Mission" and RHC Without Hijacking the Hero's Journey

A classic StoryBrand mistake made by mission-driven businesses is turning the homepage into the **brand's own philanthropic hero story** (_"Look at the noble community work we do!"_). In StoryBrand 2.0, the traveler arrives with a survival/thriving goal of their own (planning an extraordinary, safe, well-paced Himalayan journey). If community mission hijacks the hero section, the visitor's brain asks _"Wait—is this a charity or a trekking company?"_ and bounces.

Here is the disciplined StoryBrand 2.0 placement for **"Business As Mission"** and **Reaching Himalayas Center (RHC)**:

1. **Where it belongs in the SB7 arc:**
   - **Philosophical Problem:** Subtle alignment (_"Mountain travel should respect and support the communities who live in the high valleys, not extract from them."_).
   - **Guide Character (Empathy + Values Authority):** Placed in the **Guide Section** on the homepage (as a concise 1–2 sentence human anchor, just as `page.tsx` already begins to do), expanded on `/pages/about`, and given full honest depth on `/discover/community`.
   - **Success (Belonging / Meaning):** Adds quiet philosophical resonance to traveling with Frontier Treks without making faith a prerequisite for secular travelers.
2. **Hard Boundaries Preserved:**
   - Keep **Frontier Treks** (the commercial trekking/expedition guide) and **Reaching Himalayas Center (RHC)** (the separate Himalayan community organization) explicitly distinct in every sentence.
   - **Never** publish the unverified legacy `"30% of income"` transfer claim or imply a fixed per-booking donation ratio. Instead, say transparently that Frontier Treks describes its ethos as "Business As Mission" and supports community care alongside RHC, and invite curious travelers or fellowships to ask the Kathmandu office for current project updates.
   - Keep fellowship/community visits explicitly separate and invitation-based (never packaged as "voluntourism" or "school visits included").

### 2.4 Segment BrandScript Matrix (Four Distinct Audiences)

While the homepage requires one unifying BrandScript, Frontier Treks serves four meaningfully different heroes whose internal problems, authority thresholds, and success pictures diverge:

| SB7 Dimension | 1. Trekkers _(21 treks + custom/heli)_ | 2. Peak Climbers _(12 Nepal 6,000 m peaks)_ | 3. High-Altitude Expeditions _(20 routes: Nepal, Pakistan, Tibet, China)_ | 4. Groups, Agencies, Clubs & Fellowships _(B2B / Partner)_ |
| :-- | :-- | :-- | :-- | :-- |
| **Hero & Desire** | First-time or returning trekkers wanting an unforgettable, well-paced Nepal walk (from 10-day foothill trails like Poon Hill/Langtang to remote passes like Manaslu/Dolpo/Kanchenjunga). | Experienced hillwalkers or alpine-curious trekkers stepping up to their first Himalayan snow peak (Mera, Island Peak, Lobuche, Yala, Tent Peak). | Seasoned high-altitude mountaineers planning serious 6,800 m–8,848 m objectives (Ama Dablam, 8,000ers in Nepal/Karakoram/Tibet, Muztagh Ata). | Tour agencies, walking clubs, churches/fellowships, and private group leaders responsible for other people's experience, budget, and safety. |
| **Primary Internal Problem** | _"Will this be too hard, too rushed, or too crowded for our time window? What if we pick the wrong valley?"_ | _"Am I truly ready for snow/ice, crampons, and altitude? What if I get pushed onto a climb without honest prep or extra acclimatization?"_ | _"Can this local operator actually coordinate complex permits, high-camp logistics, and cross-border handovers transparently without hidden extras?"_ | _"My reputation and my group's trust are on the line—what if mixed walking paces, flight arrivals, unclear roles, or fuzzy pricing create chaos?"_ |
| **Villain Manifestation** | Cookie-cutter itineraries that cram days, hide slow transport legs, and gloss over real trail rhythm. | Oversimplified "trekking peak" sales copy that hides technical demands, practice days, and weather-buffer realities. | Copy-paste expedition web listings with vague support ratios, unclear base-camp extras, and unverified local handovers. | Unresponsive ground handlers with ambiguous pricing tiers, vague division of responsibilities, and last-minute surcharges. |
| **Key Guide Empathy** | _"Headline elevations don't tell you how long the stone steps feel—or whether an extra morning in Ghandruk or Kyanjin would make the trip."_ | _"Moving from trekking trails onto glacier snow is a big step; we start with your real snow/ice experience and build time for practice and acclimatization."_ | _"Above 6,500 m, details matter more than adjectives—we review your prior altitude history and put permits, support ratios, and cross-border operators in writing."_ | _"A walking club may need two paces each day; an agency may juggle three arrival flights. Tell us your group reality and we'll structure around it."_ |
| **Key Guide Authority Signals Needed** | Local Kathmandu base, honest route comparisons (e.g., Poon Hill vs. Langtang; EBC vs. Gokyo), transparent teahouse vs. camping distinctions. | Founder's 1989 Island Peak roots (verified account), named climbing guides (once confirmed), clear practice-day & gear-hire planning, honest grade caveats. | Explicit prerequisite reviews (>7,000 m history), itemised base-camp/Sherpa/permit breakdowns, candid cross-border access disclosures (Tibet/Pakistan/China). | Clear written proposals in a named currency, explicit group-size price scaling, leader terms, role split, and verifiable company registration/licences on request. |
| **Best Direct / Transitional CTA Pair** | Direct: `Plan a trip` / `Enquire about this trip`<br>Transitional: `Read the Nepal travel guide` & `Save trips to compare` | Direct: `Discuss this climb`<br>Transitional: `Ask about prerequisites & kit` (pre-filled `/plan?trip=...`) | Direct: `Request an expedition proposal`<br>Transitional: `Review logistics & operator scope` (`/plan?trip=...`) | Direct: `Start a partner enquiry` (`/plan?purpose=partner`)<br>Transitional: `Download Group Planning Sheet (PDF)` |
| **Ethical Success Frame** | Returning home energized, unhurried, and deeply connected to Nepal's landscapes and villages. | Stepping onto the glacier well-acclimatized, practiced, and safely guided—respecting conditions rather than chasing reckless summit promises. | Executing a disciplined, transparent, well-supported climbing campaign with zero administrative or billing surprises. | Delivering a seamless, trustworthy group trip where every participant feels cared for and the organizer looks well-prepared. |

---

## 3. Page-by-Page StoryBrand 2.0 Audit of the Current Website

### 3.1 Homepage (`/` — [page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/page.tsx>), [trip-hero.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-hero.tsx), [trip-finder.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-finder.tsx), [journey-prints.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/journey-prints.tsx))

#### A. Above-the-Fold Grunt Test Scorecard

| Grunt Test Question | Current Above-the-Fold Reality ([trip-hero.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-hero.tsx#L60-L93)) | Verdict | Why It Fails / Partially Passes |
| :-- | :-- | :-- | :-- |
| **1. What do you offer?** | Visually displays Slide 1: `Everest region, Nepal` -> `Everest / Base Camp` -> `15 days · Kala Patthar · 5,545 m · Moderate` -> `"Guided journeys in Nepal, planned in Kathmandu."` Meanwhile, `<h1 className="sr-only">Trekking and climbing in Nepal with Frontier Treks</h1>` is hidden from sighted users. | **FAIL / PARTIAL** | A sighted visitor first thinks the page is _about Everest Base Camp_, not a full Kathmandu trekking, peak-climbing, expedition, and custom-planning operator. Worse, clicking slides 2–4 (`Annapurna Base Camp`, `Mera Peak`, `Upper Mustang`) replaces even the single brand line (`"Guided journeys in Nepal, planned in Kathmandu."`) with route-only geography captions ([trip-hero.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-hero.tsx#L20-L30)). |
| **2. How will it make my life better?** | No benefit, transformation, problem acknowledgment, or aspirational identity appears above the fold. | **FAIL** | Route stats (`15 days · 5,545 m · Moderate`) are product specs, not a Story Gap or benefit. The brain has to burn calories inferring _why_ planning with Frontier Treks beats 500 other Nepal trekking agencies. |
| **3. What do I need to do to buy / start?** | Top-right header displays `Plan a trip ↗` (good!), while the dominant hero CTA says `Explore trek ->` (linked only to `/trips/everest-base-camp`). | **MIXED** | The top-right Direct CTA passes StoryBrand's placement rule, but the hero CTA pulls visitors sideways into a single trip detail page rather than inviting them into the overall offer (`Plan a trip` + `Explore all trips` or `Read the travel guide`). |

#### B. Section-by-Section Homepage Wireframe Comparison

Comparing [page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/page.tsx#L41-L180>) directly against the StoryBrand 2.0 homepage wireframe:

| Current Section on `/` | StoryBrand 2.0 Assessment | Specific Gaps & Strengths |
| :-- | :-- | :-- |
| **1. `TripHero` (4-slide carousel)** | **Weak Hero / Carousel Dilution** | Visually striking editorial art, _but_ hides the `<h1>`, narrows perception to one route at a time, omits human/success cues (illustrations only—cannot be misrepresented as real photos), and provides no clear brand offer + benefit headline. |
| **2. `TripFinder` (Destination / Activity / Duration)** | **Premature Utility Before Trust** | Useful for returning/decided visitors, _but_ StoryBrand warns against asking cold visitors to do database search work before they know why they should trust the Guide or what makes the offer distinct. |
| **3. `"Three ways into the Himalayas"` (`JourneyPrints`)** | **Product Showcase, Not Value Stack** | Clean interactive tabs (`High passes`, `Glacial lakes`, `Expeditions`) show breadth nicely and include `SaveTrip` hearts, but copy describes geography rather than traveler outcomes. |
| **4. `"Choose your region"` (`RegionIndex`)** | **Deep Catalogue Navigation** | Good regional copy (_"From the stone steps of Ghorepani to the ice of the Baltoro Glacier…"_), yet places 12 geographic links (including Pakistan, Tibet, China) ahead of explaining who Frontier Treks is or how planning works. |
| **5. `"Meet us in Kathmandu"` (`base-story`, [page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/page.tsx#L122-L166>))** | **Strong Guide Seed — Buried & Missing Direct CTA** | **Best StoryBrand copy on the homepage:** _"If you had an extra day, would you spend it in Ghandruk or use it to break up a long walk? Talk to our team in Boudha about your group's pace, climbing experience and the places you'd like to stay."_ Instant Guide Empathy + Insider Competence! However: (a) buried far down the page; (b) paragraph 2 states Phurpu AB's 1989 Island Peak climb and Bhotkhola work nicely but doesn't bridge his experience to _what it means for the traveler_; (c) ends with four passive text links and **no Direct CTA button**. |
| **6. `"Before you set out"` (`guide-promo`, [page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/page.tsx#L167-L180>))** | **Under-Explained Transitional CTA** | Good instinct to include a transitional strip, _but_ it consists solely of `"Before you set out"` + `"Read the travel guide ->"`. Zero explanation of what the reader will gain (time/season guidance, reading beyond route grades, quote checklist)—and omits the downloadable 1-page `/planning-brief.pdf`. |
| **Missing Wireframe Elements** | **Critical Omissions** | **Absent from `/`:** (1) Stakes / Problem naming, (2) 3-point Value Stack, (3) 3-Step Process Plan, (4) Plain-Speaking Agreement Plan, (5) Explanatory Paragraph (human + AI search clarity), (6) Visible Lead Generator / PDF Planning Sheet. |

---

### 3.2 Global Navigation & Footer ([site-navigation.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/site-navigation.tsx), [layout.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/layout.tsx>))

- **StoryBrand 2.0 Strengths:**
  - **Low-clutter header:** Only four navigation items (`Destinations`, `Activities`, `About us`, `Travel guide`) plus Search, Saved counter, and a distinct top-right **`Plan a trip ↗`** Direct CTA ([site-navigation.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/site-navigation.tsx#L232-L238)). Passes StoryBrand's clean-header and top-right-CTA discipline.
  - **Effective "Junk Drawer" footer:** Properly houses secondary items (legal entity name, Boudha address, explore links, phone/email, B2B `Business partnerships ↗`) without bloating the top nav.
- **StoryBrand 2.0 Friction & Bugs to Fix:**
  - **Competing CTA labels in the footer:** Within 60 lines of [layout.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/layout.tsx#L163-L228>), visitors encounter `"Design a custom trip ↗"` (`/plan?purpose=custom`), `"Plan a trip ↗"` (`/plan`), and `"Custom itineraries"` (`/discover/planning-notes`). StoryBrand emphasizes **consistent Direct CTA wording** so visitors recognize the same clear commitment everywhere.
  - **Generic footer headline:** `"Where will you go next?"` ([layout.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/layout.tsx#L164-L166>)) is a travel-industry cliché that opens no Story Gap and offers no reassurance about what happens when you click.
  - **Dropdown UX oddity:** [site-navigation.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/site-navigation.tsx#L116-L120) appends `All trips ↗` inside every dropdown—including `About us`, where it feels out of place alongside `Our team` and `Community work`.

---

### 3.3 Trips Directory, Regional Guides & Trip Detail Pages ([trips/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/page.tsx>), [regions/[region]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/regions/%5Bregion%5D/page.tsx>), [regions.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/regions.ts), [trips/[slug]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/%5Bslug%5D/page.tsx>))

- **StoryBrand 2.0 Strengths (Standout Craft):**
  - **Contextual `"Ask the team"` / `"Ask a guide"` prompts:** Every trip and region hands the Hero an insider question pre-wired into `/plan` (e.g., EBC: _"How do you split the walk from Namche to base camp, and is there time for Kala Patthar?"_; Annapurna: _"Could we include a night in Ghandruk, and which days involve the longest flights of stone steps?"_). This solves a huge Internal Problem—travelers often feel embarrassed not knowing _what_ to ask a Himalayan guide—and silently radiates authentic Guide Authority.
  - **Comparative Guide clarity in `regions.ts`:** The `choice` paragraph on every region page actively guides decisions (e.g., comparing Poon Hill vs. Sanctuary vs. Circuit; comparing Manaslu Circuit vs. Tsum Valley detour; distinguishing Makalu Base Camp from Sherpani Col and summit expeditions).
  - **Dual CTAs on Trip Detail Pages:** `Enquire about this trip ↗` (Direct) sits right beside `SaveTrip` heart (Transitional), supported by clean jump links (`Route highlights`, `Preparation`, `Costs`, `More trips`).
- **Sharp StoryBrand 2.0 Gaps & Risks:**
  1. **Critical Voice Split — Third-Person "Auditor" vs. First-Person Guide:** Across trip templates and route data, the site repeatedly steps _outside_ Frontier Treks and talks about it in the third person:
     - [trips/[slug]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/%5Bslug%5D/page.tsx#L176-L177>): _"Check the flight plan **with the operator** before booking."_
     - [treks.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/treks.ts#L541) (`abc-via-nar-phu-valley`): _"**Frontier lists this** as 'ABC via Nar Phu Valley', but the daily plan has no Annapurna Base Camp visit. Several heights and a flight from Jomsom also need checking."_
     - [treks.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/treks.ts#L617) (`manaslu-tsum-valley`): _"The cost notes **name another operator**. Ask who will run your trek and confirm the return date in writing."_
     - [expeditions.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/expeditions.ts#L830) (`annapurna-iii`): _"The closing note names Annapurna II and the cost list includes Pokhara flights absent from the route."_
     - [expeditions.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/expeditions.ts#L862-L874) (`muztagh-ata`): _"**The operator labels this trip Moderate.** Ask how that grade applies to an expedition above 7,000 m… The page gives two summit heights and mentions another provider in the inclusions."_
     - **StoryBrand 2.0 Diagnosis:** While these notes responsibly prevent publishing unverified legacy contradictions during staging, **exposing raw audit warnings in public visitor copy destroys Guide Competence**. A Hero will not trust a Guide who admits its own listings name another company or contradict their own summit. **Fix:** Resolve the underlying itinerary contradictions with the operator _before public launch_ (or temporarily unpublish unresolved listings), and unify all live route copy into a clear, first-person Guide voice (_"We"_, _"Our Kathmandu team"_).
  2. **`Price: On request` Triggers Unanswered Anxiety:** On [trips/[slug]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/%5Bslug%5D/page.tsx#L170-L173>), `"Price: On request"` appears with zero context. Without inventing prices, add one Guide sentence explaining _why_ (costs depend on group size, dates, permits, and flights/lodging) and promising an itemised written quote with no obligation.
  3. **No Micro-Process Plan on `/trips/[slug]`:** A visitor reading the `"Planning your trip"` sidebar isn't told how simple it is to enquire (3 steps: share dates/group -> review your editable email draft -> get a tailored daily plan & itemised quote).
  4. **Directory (`/trips`) Overwhelm Risk:** Showing 54 trips across 4 activities without a brief Guide orientation (_"Not sure where to start? Filter by days available, save 2–3 favorites to compare, or ask our Kathmandu team to suggest a route."_) leaves first-time trekkers burning calories. Currently the custom-trip invitation only surfaces on zero-match empty states ([trips/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/page.tsx#L123-L138>)).

---

### 3.4 Saved Trips & Planner/Enquiry Flow ([saved/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/saved/page.tsx>), [saved-list.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/saved-list.tsx), [plan/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/plan/page.tsx>), [trip-planner.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-planner.tsx))

- **StoryBrand 2.0 Strengths:**
  - **`/saved` is a genuinely thoughtful Transitional workflow:** Comparing saved trips side-by-side and handing them directly into `/plan?shortlist=1` (`Compare by email ->`) removes real cognitive load for undecided travelers.
  - **`/plan` shows strong Agreement Plan DNA:** Clear 2-step indicator (`1. Details` -> `2. Review & send`), contextual pre-filled questions across 7 purposes, direct Boudha contact info, and explicit control (`"You can edit your draft after reviewing it. Nothing is sent here."` — [trip-planner.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-planner.tsx#L309-L311)).
- **StoryBrand 2.0 Gaps & Friction:**
  1. **Missing "What Happens Next?" Step:** Neither `/plan` nor Step 2 (`Your enquiry`) tells the Hero what happens _after_ they send the email! Without promising a specific response-time SLA (which isn't verified), the page should clearly describe the next step: _our Kathmandu team reads your dates, group size, and questions and replies by email with suggested daily stages, guide considerations, and a written itemised quote to discuss together._
  2. **`mailto:` / Copy-Message Surprise Needs Positive Framing:** Modern users assume web forms submit automatically. Discovering at Step 2 that they must click `Open email app` or `Copy message` can feel broken unless framed upfront as an intentional **Agreement Plan benefit**: _No black-box form or surprise mailing list—this tool prepares a clean draft you send from your own email so you keep a copy and speak straight to our Boudha office._
  3. **`"What to ask"` Transfers Guide Work onto the Hero:** On [plan/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/plan/page.tsx#L161-L166>), the heading `"What to ask"` tells the customer to interrogate Frontier Treks (_"Ask for an itinerary and a quote… Check where the trip starts and ends…"_). Flipping this to **`"What we'll send back"`** (or **`"How our Kathmandu team responds"`**) shifts the burden onto the Guide—where StoryBrand 2.0 says it belongs!
  4. **Buried Transitional Asset:** The `"Group planning sheet (PDF, 1 page)"` ([plan/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/plan/page.tsx#L171-L179>)) is hidden only on `/plan` (and only when `purpose` is default or `custom`—ironically NOT even shown when `purpose=partner`!). It should be visible on `/discover/partnerships`, `/pages/travel-guide`, `/saved`, and the homepage.

---

### 3.5 Editorial & Discovery Pages ([seed.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/cms/seed.ts), [page-article.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/page-article.tsx), [company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts), [discover/[slug]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/discover/%5Bslug%5D/page.tsx>))

| Page | StoryBrand 2.0 Strengths | Key StoryBrand 2.0 Weaknesses |
| :-- | :-- | :-- |
| **About** (`/pages/about`, [seed.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/cms/seed.ts#L18-L40)) | **Remarkably Hero-centric!** Opens with traveler scenarios (_"A photographer who wants to wait for morning light and a climber heading for Imja Tse might start on the same trail. Their days will look very different."_) instead of corporate chest-beating. | Under-delivers on **Guide Authority**—doesn't even mention Phurpu AB's 1989 start, Kathmandu roots in Boudha, route breadth, or "Business As Mission" (all siloed onto `/discover/*`). Ends abruptly with `Plan a trip ↗` without a brief Process/Agreement summary. |
| **Travel Guide** (`/pages/travel-guide`, [seed.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/cms/seed.ts#L42-L72)) | Excellent Guide Authority and Empathy—teaches travelers to choose by time available, seasons/rain shadows, and _reading beyond route grades_. | Doesn't bridge smoothly into Frontier Treks' own planning process (_"Want help comparing two windows? Share your dates…"_), omits the 1-page PDF Group Planning Sheet, and lacks scannable visual/bulleted takeaways for calorie-conserving readers. |
| **Our Team** (`/discover/team`, [company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L13-L42)) | Honest about matching guides to dates, languages, and technical stages; transparent about offering company registration and licences on request. | Most acute **third-person detachment** on the site (_"The founder… also describes…"_, _"He recalls…"_, _"Frontier Treks describes Dawa's work as…"_, _"Check that the company named on the agreement matches the records you receive."_). Once operator-verified, rewriting into warm, accountable first-person Guide language will dramatically lift trust. |
| **Community Work** (`/discover/community`, [company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L44-L77)) | Disciplined boundary keeping Frontier Treks and RHC distinct, omitting unverified percentage claims, and keeping school/family/health-camp visits invitation-only. | Reads like a distanced compliance summary (`"RHC describes…"`, `"It also describes…"` repeated 4+ times) rather than an authentic expression of Guide character. Missing a warm link back to the traveler's journey (_"Explore Nepal treks"_ alongside `"Ask about community work"`). |
| **Partnerships** (`/discover/partnerships`, [company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L79-L108)) | **Strongest B2B empathy on the site**—names real club/agency pain points (two walking distances per day, three arrival flights, leader role clarity). | Frames proposal clarity as homework (`"Ask who would meet… Request a price in a named currency… Confirm terms…"`) instead of a confident **Partner Agreement Plan** (_"What we put in writing for every partner proposal"_). Doesn't link the 1-page Group Planning Sheet PDF! |
| **Custom Planning** (`/discover/planning-notes`, [company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L141-L178)) | Strong opening Empathy (_"Perhaps you have a free afternoon in Kathmandu, a week between flights…"_); honest scope on homestays, Bhotkhola/Mardi Himal, and air options. | Section 7 ([company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L172-L174)) explicitly calls out **"our visa and arrival notices from 2020 and 2021"**—a major authority leak and unnecessary cognitive noise for 2026 visitors. Also leans heavily on _"Ask who… Ask how much…"_ homework phrasing. |
| **Beyond Nepal** (`/discover/beyond-nepal`, [company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L110-L139)) | Candid about enquiry-only scope and border/local-operator realities across India, Tibet, Bhutan, and Pakistan. | Opens in third person (_"Frontier Treks lists India, Tibet, Bhutan and Pakistan…"_); could better reassure travelers how Frontier Treks coordinates handovers and clarifies which operator handles each border leg. |

---

## 4. Concrete Copy & Structural Recommendations

Every rewrite below preserves Frontier Treks' calm, grounded Himalayan tone while implementing StoryBrand 2.0 clarity—with **zero fabricated claims**.

### 4.1 Homepage Above-the-Fold Hero Redesign (Passing the 5-Second Grunt Test)

**Structural Change:**

- Make the `<h1>` **visible, static, and brand-level** across all slides (never `sr-only`, never replaced by a single trek's name).
- Keep the atmospheric 4-landscape visual switcher as a quiet background backdrop (with a subtle corner caption badge like _`Featured route: Everest Base Camp · 15 days ->`_), while anchoring the foreground around **what Frontier Treks offers, how it improves the traveler's journey, and two clear CTAs (Direct + Transitional)**.

**Three Ready-to-Adapt Hero Copy Options:**

| Option | Visible `<h1>` (Offer + Aspiration) | Subheadline (Benefit + Local Guide Clarity) | Primary Direct CTA + Secondary Transitional CTA |
| :-- | :-- | :-- | :-- |
| **Option 1: Quiet Authority _(Recommended)_** | **Himalayan treks, climbs & expeditions—planned directly in Kathmandu.** | Tell us your dates, pace, and experience. Our Boudha team helps you choose the right route across Nepal and sends a clear, written day-by-day plan before you commit. | **Primary:** `Plan a trip ↗` (`/plan`)<br>**Secondary:** `Explore all trips ->` (`/trips`) |
| **Option 2: Problem-Solving Clarity** | **Walk and climb the Himalayas at your pace, not a brochure's.** | From 10-day foothill walks to 6,000 m peaks and high-altitude expeditions, plan directly with our Kathmandu office for honest daily stages and itemised written quotes. | **Primary:** `Plan a trip ↗` (`/plan`)<br>**Secondary:** `Read the travel guide ->` (`/pages/travel-guide`) |
| **Option 3: Shortest / Lowest Cognitive Load** | **Guided treks, peak climbs & expeditions from Kathmandu.** | Choose from 54 Himalayan routes—or shape your own with local guides who tell you plainly what each trail, pass, and quote involves. | **Primary:** `Plan a trip ↗` (`/plan`)<br>**Secondary:** `Browse trips ->` (`/trips`) |

**Why this passes the StoryBrand 2.0 Grunt Test:**

1. _What do you offer?_ Himalayan treks, peak climbs, and expeditions planned directly from Kathmandu.
2. _How will it make my life better?_ Honest daily pacing matched to your dates/experience, plus clear written quotes—no brochure guesswork.
3. _What do I do next?_ Click **`Plan a trip`** (Direct) or **`Explore all trips`** / **`Read the travel guide`** (Transitional).

---

### 4.2 Recommended StoryBrand 2.0 Homepage Section Order & Copy Blueprint

Below is a streamlined 8-section homepage wireframe that **preserves the best existing components** (`TripFinder`, `JourneyPrints`, `RegionIndex`, Boudha story) while filling every missing StoryBrand 2.0 narrative beat:

#### Section 1 — Hero (Above the Fold)

- Option 1 copy above + subtle featured-route switcher.

#### Section 2 — Compact Value Stack Strip _(New — 3 Scannable Pillars, Immediately Below Hero)_

> **Planned in Boudha, Kathmandu** — Correspond directly with our local office about routes, timing, and guide availability.  
> **Paced Around Your Group** — Compare classic treks, 6,000 m climbs, and expeditions—or adjust days for rest, photography, or village stays.  
> **Plain-Speaking Written Quotes** — Receive a clear breakdown of stages, inclusions, extras, and travel logistics before you book.

_(Follow with `TripFinder` bar right beneath the Value Stack so visitors who know their route can filter immediately without losing cold browsers.)_

#### Section 3 — Stakes / Problem Section _(New — "Just a Pinch of Salt")_

> **Heading:** _A route name never tells the whole story_  
> **Body:** Most Himalayan itineraries look identical online. A headline elevation or a broad grade won't tell you how steep the stone steps feel, where you'll sleep before a high pass, or which flights and meals are left off the price. When you're travelling across the world for two or three weeks in the mountains, you shouldn't have to guess whether an itinerary actually fits your group—or wonder who will meet you at the trailhead.  
> **Micro-CTA:** `Start a conversation with our Kathmandu team ↗` (`/plan`)

#### Section 4 — Guide Section: Empathy + Verified Authority + "Business As Mission" _(Moved Higher — Upgraded from Current Section 5)_

> **Heading:** _Meet your planning team in Kathmandu_  
> **Paragraph 1 (Empathy — Preserving Existing Gold):** If you had an extra day, would you spend it in Ghandruk or use it to break up a long walk? Talk to our team in Boudha about your group's pace, walking or climbing experience, and the places you'd like to stay.  
> **Paragraph 2 (Authority + Values — Verified Facts Only):** Frontier Treks & Expedition is based in Boudha, Kathmandu, planning journeys across nine regions of Nepal as well as select routes in the wider Himalaya and Karakoram. Our founder, Phurpu AB, traces his guiding career and first Island Peak climb back to 1989. Alongside our guiding work, we practice what we call "Business As Mission"—supporting community care in mountain valleys like Bhotkhola through our relationship with Reaching Himalayas Center (RHC), a separate local organisation.  
> **Direct CTA:** `Plan a trip ↗` (`/plan`)  
> **Secondary Links:** `About Frontier Treks` · `Our team` · `Faith & community work` · `Travel partnerships`

#### Section 5 — The Plan: 3-Step Process Plan + Agreement Commitments _(New)_

> **Heading:** _How planning works_  
> **1. Explore or start from scratch** — Browse 54 treks, climbs, and expeditions, save favourites to compare side by side, or tell us simply how many days you have.  
> **2. Review and send your enquiry** — Our planner builds an editable email draft on your screen—nothing is sent or charged until you choose to send it to our Boudha office.  
> **3. Settle a clear written plan** — Talk through daily stages, acclimatisation, guide options, and an itemised quote with our team before confirming dates.
>
> **Agreement Strip (_Our plain-speaking commitments_):**  
> • Direct email & phone contact in Kathmandu · • Itemised inclusions & extras in writing · • Honest route & weather candor (never summit promises) · • Company records & guide details shared on request  
> **Direct CTA:** `Plan a trip ↗` (`/plan`)

#### Section 6 — Curated Exploration (`JourneyPrints` + `RegionIndex`)

- Keep **"Three ways into the Himalayas"** (`JourneyPrints`) and **"Choose your region"** (`RegionIndex`) with existing craftsmanship.
- Minor heading tweak for `JourneyPrints`: Add a 1-line subtitle (_"Compare three distinct Himalayan journeys—and save any route to build your shortlist."_).

#### Section 7 — Explanatory Paragraph _(New — Clean Prose for Deep Readers & AI Search Clarity)_

> **Heading:** _Trekking, climbing, and custom journeys rooted in Nepal_  
> **Body:** Whether you are walking the stone foothills to Poon Hill, crossing Larkya La on the Manaslu Circuit, stepping onto glacier snow on Mera Peak or Island Peak, preparing a high-altitude expedition, or organising a trip for a walking club, travel agency, or fellowship group, Frontier Treks helps you plan honestly from Kathmandu. We believe mountain travel works best when itineraries match real walking rhythms, costs are written down clearly, and guests know the people planning their journey.

#### Section 8 — Upgraded Transitional CTA Band _(Replacing Bare `"Before you set out"` Strip)_

> **Heading:** _Not ready to pick a route yet?_  
> **Subcopy:** Start with our practical **Nepal Travel Guide**—covering seasons, trip lengths, reading beyond route grades, and what to look for in a quote—or download our **1-page Group Planning Sheet** to map out your dates and priorities offline.  
> **Transitional CTAs:** `Read the travel guide ->` (`/pages/travel-guide`) &nbsp;|&nbsp; `Download planning sheet (PDF)` (`/planning-brief.pdf`)

---

### 4.3 Specific Copy Upgrades Across Other Key Pages

| Page / Component | Current Copy (Problem) | StoryBrand 2.0 Rewrite (Guide Voice + Clarity) |
| :-- | :-- | :-- |
| **Footer Invite** ([layout.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/layout.tsx#L163-L174>)) | `Where will you go next?` -> `Design a custom trip ↗` | **Heading:** _Ready to map out your Himalayan trip?_<br>**Subline:** _Share your dates, pace, or shortlist with our Kathmandu team—no obligation and no online checkout._<br>**CTA:** `Plan a trip ↗` (`/plan`) _(unifying Direct CTA wording; keep `Custom itineraries` in links below)_ |
| **Trips Directory Intro** ([trips/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/page.tsx#L82-L90>)) | `Explore trips` / `Save trips to compare them. Ask for a quote for your dates and group size.` | **Heading:** _Explore Himalayan trips_<br>**Subline:** _Filter by region, activity, or days available. Save two or three routes to compare side by side—or [tell us your dates](/plan?purpose=custom) and we'll help you narrow the choice._ |
| **Trip Detail Sidebar — Price & Voice** ([trips/[slug]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/%5Bslug%5D/page.tsx#L170-L179>)) | `Price: On request` + _"Check the flight plan with the operator before booking."_ | **Price:** `Tailored written quote` _(subline: Based on your dates, group size, flights, and lodging—itemised before you commit.)_<br>**Helicopter line:** _"We confirm current flight routing, landing permissions, and weather-cancellation terms in writing before you book."_ _(First-person Guide, never "the operator"!)_ |
| **Planner Middle Column** ([plan/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/plan/page.tsx#L161-L179>)) | `What to ask` / _"Ask for an itinerary and a quote for your group…"_ | **Heading:** _What happens next_<br>**Body:** _Fill in what you know—even rough dates are enough. Step 2 builds an editable email draft right here so you keep a copy in your own inbox and choose when to send it. Our Kathmandu team will reply by email with suggested daily stages, guide considerations, and a written itemised quote to review together._<br>_(Show the 1-page PDF Group Planning Sheet across default, `custom`, AND `partner` purposes!)_ |
| **Saved Trips Header** ([saved-list.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/saved-list.tsx#L54-L67)) | _"Saved in this browser. Compare the routes here, then ask the team about daily distances and overnight stops."_ | _"Deciding between a few routes? Compare days, elevations, and grades side by side below—then send your shortlist to our Kathmandu team in one pre-drafted email so we can help you weigh daily walking times and overnight stops."_ |
| **Partnerships Proposal Section** ([company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L98-L100)) | _"Request a price in a named currency… Ask how it changes if fewer guests travel… Confirm the terms…"_ | **Heading:** _What we put in writing for every partner proposal_<br>**Body:** _Tell us your group size, dates, and what you'd like us to handle on the ground. We prepare a clear written proposal in a named currency—setting out group-size pricing tiers, leader terms, who handles permits, guides, and transfers, and our written terms for changes or cancellations before you offer places to your group._ _(Plus link to `/planning-brief.pdf`.)_ |
| **Custom Planning Visa Note** ([company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L172-L174)) | _"If you've read our visa and arrival notices from 2020 and 2021, check what's changed…"_ | **Heading:** _Current visas and route updates_<br>**Body:** _Always verify current Nepal visa and entry requirements with official immigration authorities and your airline before departure. When you enquire about routes such as Upper Mustang, Everest Base Camp, or Mardi Himal, we'll share an up-to-date itinerary for your travel window._ |
| **Team Page Voice _(Post-Operator Verification)_** ([company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts#L19-L39)) | _"The founder… also describes…"_ / _"Check that the company named on the agreement matches the records you receive."_ | Keep unverified personal claims strictly gated until operator confirmation; once confirmed, shift from detached third-person reporting to accountable Guide voice (_"Tell us your dates, languages, and experience—we'll confirm who is available to lead your route, share their relevant experience, and provide company registration or licence copies whenever your group or club requires them."_). |

---

## 5. Where StoryBrand 2.0 Must Be Adapted Carefully for Frontier Treks

Applying StoryBrand 2.0 mechanically—as if Frontier Treks were a US SaaS startup or e-commerce funnel—would damage its strongest differentiators and violate real ethical and evidentiary boundaries. Seven deliberate adaptations are essential:

1. **No Fear-Mongering & Never Promise a Summit (Mountaineering Ethics):**  
   High-altitude trekking and climbing involve genuine objective risks (altitude illness, weather, avalanche/glacier hazards, Lukla flight delays). Textbook StoryBrand "Failure" sections can tempt marketers into dramatic fear appeals, while textbook "Success" sections tempt them into sweeping victory promises (_"Stand on top of the world!"_). **For Frontier Treks, both are wrong.** Keep failure stakes calm and practical (poor pacing, hidden costs, mismatched routes—Miller's _"pinch of salt"_), and define Success as _sound preparation, honest guidance, unhurried presence, and safe judgment_—never guaranteed summits, weather windows, or helicopter landings.

2. **No Manufactured Urgency or "Buy Now" Pressure:**  
   Frontier Treks has no live booking engine, no fixed departure seat counters, and no online payment flow. High-trust international trips are considered over weeks or months. Direct CTAs must invite an **honest planning conversation** (`Plan a trip`, `Enquire about this trip`, `Start a partner enquiry`), never fake scarcity (_"Only 2 spots left!"_) or premature transactional wording (_"Book Now"_).

3. **Authority Without Fabricated Social Proof:**  
   StoryBrand wireframes routinely call for 3-column testimonials, 5-star ratings, client logo bars, and bold impact statistics. Frontier Treks currently has **zero verified public client testimonials, audited metrics, or verified association badges** cleared for release. **Do not invent placeholders or vanity stats.** Instead:
   - _Phase 1 (Now):_ Build Authority through **demonstrated local competence** (field-guide route specificity, candid elevation/grade guidance, named Kathmandu base, transparent quoting, and the Agreement Plan).
   - _Phase 2 (Post-Operator Input):_ Add genuine, attributed, permissioned traveler & group-leader quotes, verified registration/guide credentials, and real documentary trail photography (clearly distinct from editorial illustrations).

4. **Ungated Transitional Assets Instead of Pushy Lead-Capture Popups:**  
   StoryBrand 2.0 heavily pairs Transitional CTAs with email-capture forms and automated nurture drips. Because Frontier Treks currently has no CRM/email automation stack and values quiet hospitality, gating the Travel Guide or 1-page PDF behind an aggressive popup would create friction and distrust. Offer them **free and ungated today** as authority builders; revisit opt-in email follow-up only when the Kathmandu office has real operational capacity to send genuinely helpful seasonal planning notes.

5. **Preserve Quiet Editorial Tone Over Formulaic Sales Polish:**  
   Copy generated straight from generic StoryBrand templates often sounds slick, hyper-energetic, or repetitive (_"Stop feeling stressed about Nepal! You deserve an epic adventure!"_). Frontier Treks' existing field-guide voice (_"From the stone steps of Ghorepani… If you had an extra day, would you spend it in Ghandruk…?"_) feels far more trustworthy to discerning trekkers, mountaineers, and group leaders. **Use StoryBrand 2.0 for architecture, sequence, and clarity—never to flatten the brand's quiet human voice.**

6. **Protect the "Business As Mission" & RHC Distinction:**  
   Do not turn RHC into a slick "social impact badge" on the hero or invent charitable ratios (`"30% of income"` remains unverified and off-limits). Present Frontier Treks' values naturally inside the Guide's story—welcoming both churches/fellowships and secular mountain travelers without preaching, obscuring RHC's independence, or commodifying mountain communities.

7. **Respect Multi-Audience Depth (Don't Talk Down to Mountaineers):**  
   Over-simplifying messaging into one beginner-friendly tagline across all 54 pages would alienate experienced 7,000 m–8,000 m expedition climbers and B2B agency buyers. Keep the **homepage** clear and welcoming to the broadest audience, while letting **Peak Climbing**, **Expedition**, and **Partnerships** pages speak in appropriately serious, technical, peer-level Guide language.

---

## 6. Uncertainties & Open Questions for Operator Sign-Off

Before deploying the StoryBrand 2.0 copy and structural updates above, the Frontier Treks team and editorial owners should clarify seven concrete inputs:

1. **Primary Audience Priority for Homepage Positioning:** Should the homepage hero and value stack lead primarily for **Nepal trekkers & 6,000 m peak climbers** (with 8,000 m expeditions and B2B partnerships as secondary paths), or are **groups/fellowships/agencies** or **expeditions** equal top-of-funnel revenue priorities?
2. **Pre-Launch Resolution of Legacy Route Contradictions:** At least 12 routes lack verified maximum elevations and several published listings (`abc-via-nar-phu-valley`, `manaslu-tsum-valley`, `annapurna-iii`, `muztagh-ata`, `everest-base-camp`, `everest-helicopter`) still contain documented source contradictions or references to other operators. Will the Kathmandu office resolve these itineraries before public launch—or temporarily unpublish unresolved routes so public copy never needs third-person watchdog caveats?
3. **Team Profiles, Credentials & Verified Registration:** Which exact biographical details, active roles, guide licences (e.g., NMA/TAAN/IFMGA if genuinely held), and company registration proofs can Frontier Treks verify and approve for first-person publication on `/discover/team` and `/pages/about`?
4. **Authentic Social Proof & Photography Roadmap:** Can Frontier Treks collect 3–6 permissioned, attributed quotes from real past trekkers, climbers, or group leaders—and real photographs from the Kathmandu office and trails—to strengthen Guide Authority and "Images of Success" alongside (or instead of) editorial illustrations?
5. **Email Handling & Realistic Response Expectations:** Is `frontiertreks4@gmail.com` the confirmed live production inbox (or will a custom domain inbox be configured), and can the office commit to a truthful, realistic reply expectation (e.g., _"We normally reply within two Kathmandu working days"_)? Never add a timeframe unless operationally confirmed.
6. **Approved Wording on "Business As Mission" & RHC:** What exact, operator-approved language describes Frontier Treks' relationship with Reaching Himalayas Center (RHC) today, and are any current Bhotkhola projects verified for mention without making unsubstantiated financial transfer claims?
7. **Beyond Nepal & Outbound Routes (`Pakistan`, `Tibet`, `China`, `India`, `Bhutan`):** Should these remain featured in the homepage `RegionIndex` and primary navigation, or be positioned more clearly as **partner-coordinated enquiry destinations** so Guide Authority stays anchored in Frontier Treks' strongest verified home base (Nepal)?

---

## 7. Sources & References

### Primary StoryBrand 2.0 & Framework References

- **HarperCollins Leadership (Publisher Listing):** Donald Miller, _Building a StoryBrand 2.0: Clarify Your Message So Customers Will Listen_ (Published January 7, 2025; ISBN-13: 9781400248872) — confirms release date, revised/expanded scope, ~10,000+ new words, and updated guidance.
- **StoryBrand Official Resources (`storybrand.com`):** Overview of _Building a StoryBrand 2.0_, SB7 Framework (Character, Problem, Guide, Plan, Call to Action, Failure, Success), BrandScript methodology, and StoryBrand AI ("StoryBrand Brain" / StoryBrand.ai) integration.
- **Verified SB7 Core Concepts (Cross-checked across 1.0/2.0 summaries & certified practitioner references):** Grunt Test (5-second 3-question check); 4 Villain characteristics (root source, relatable, singular, real); External / Internal / Philosophical problems; Empathy + Authority; Process Plan vs. Agreement Plan; Direct vs. Transitional Calls to Action; _"Fear is like salt in a recipe"_ calibration; Three psychological story endings (power/position, union/wholeness, self-realization); Story Gap, Controlling Idea, Aspirational Identity, and Website Wireframe elements.

### Repository & Codebase Evidence Reviewed

- Verified context brief: [00-verified-context-brief.md](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/docs/research/00-verified-context-brief.md)
- Global layout & nav: [layout.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/layout.tsx>), [site-navigation.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/site-navigation.tsx), [route-search.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/route-search.tsx)
- Homepage components: [page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/page.tsx>), [trip-hero.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-hero.tsx), [trip-finder.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-finder.tsx), [journey-prints.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/journey-prints.tsx)
- Trips, regions & catalogue data: [trips/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/page.tsx>), [trips/[slug]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/trips/%5Bslug%5D/page.tsx>), [regions/[region]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/regions/%5Bregion%5D/page.tsx>), [regions.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/regions.ts), [treks.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/treks.ts), [climbs.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/climbs.ts), [expeditions.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/expeditions.ts), [route-elevation.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/route-elevation.ts)
- Shortlist & planner: [saved/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/saved/page.tsx>), [saved-list.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/saved-list.tsx), [plan/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/plan/page.tsx>), [trip-planner.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/trip-planner.tsx)
- Editorial & discovery pages: [seed.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/cms/seed.ts), [page-article.tsx](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/components/page-article.tsx), [company.ts](file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/lib/company.ts), [discover/[slug]/page.tsx](<file:///C:/Users/Conrad/.t3/scratch/2026-12-12-prepare-a-complete-high-quality-531449d4/apps/web/src/app/(site)/discover/%5Bslug%5D/page.tsx>)
