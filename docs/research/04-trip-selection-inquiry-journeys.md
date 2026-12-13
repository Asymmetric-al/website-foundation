# Frontier Treks — Market & UX Research: Trip Selection and Inquiry Journeys

**Workstream:** 04 — Trip Selection & Inquiry Journeys  
**Date:** 13 December 2026  
**Scope:** Independent UX and market-research audit of how prospective travelers move from browsing Frontier Treks' 54 published routes and company pages to sending a confident, well-structured planning enquiry under the site's actual draft-and-email architecture (no online checkout, payment gateway, or backend form submission).  
**Verified Baseline:** Grounded strictly in [`docs/research/00-verified-context-brief.md`](./00-verified-context-brief.md), live codebase inspection under `apps/web/src/` and `collateral/planning-brief.html`, and external UX/travel research.

---

## Executive Summary

Frontier Treks' current Next.js site already outperforms many small Nepalese trekking websites in editorial restraint, visual craft, honesty about data caveats, and low-pressure tone. Its browser-local shortlist (`/saved`), route-specific starter questions, and two-step email-draft builder (`/plan`) show clear empathy for consultative trip planning.

However, a code-level journey audit measured against Baymard Institute, Nielsen Norman Group (NN/g), GOV.UK Design System, Adventure Travel Trade Association (ATTA), and bespoke/adventure operator benchmarks exposes **six structural friction points** that currently force visitors to work harder than necessary—and risk losing qualified leads at the final step:

1. **High dead-end rate in Trip Discovery:** In `TripFinder` (`apps/web/src/components/trip-finder.tsx`), **54% of Region × Activity combinations (26/48)** and **84% of Region × Activity × Duration combinations (161/192)** return **zero trips**, yet the form shows no option counts, disables no invalid pairings, supports only single-select dropdowns, omits experience/difficulty and season filters, and requires a full form submission to discover an empty state.
2. **Grade compression & missing differentiators across overlapping routes:** **52 of 54 trips (96%)** are compressed into just two labels—`Moderate` (17) and `Difficult` (35)—with major inversions (e.g., `Everest Three Passes` and 7,546 m `Muztagh Ata` are `Moderate`, while 13-day `Annapurna Base Camp via Poon Hill` is `Difficult`). On directory cards and rows, overlapping routes (e.g., 4 Everest treks, 2 Lobuche climbs, 2 Island Peak climbs, 2 Manaslu treks, 2 Nar Phu treks) display near-identical facts without route-style summaries or caveats, inducing classic NN/g "pogo-sticking."
3. **Broken sister-route recommendations (`RelatedTrips` bug):** Because `trips/[slug]/page.tsx` sorts candidates by region match without prioritizing activity match—and `treks` precede `climbs` and `expeditions` in `trips`—**19 of 54 trips (35%)**, including **all 10 Everest/Annapurna peak climbs and all 8 Everest/Annapurna expeditions**, display **zero same-activity routes** under "More to explore." `Island Peak` never links to `Island Peak via Everest Base Camp & Kongma La`; `Lobuche East` never links to `Lobuche East via Gokyo & Cho La`; `Nar Phu Valley` never links to `Nar Phu Valley via Chame`.
4. **Search blind spots across Frontier Treks' own stated capabilities:** Global search (`RouteSearch`) returns zero matches for `"Bhutan"`, `"India"`, `"Mardi Himal"`, `"Bhotkhola"`, `"Phurpu"`, `"Jenjen"`, `"Dawa"`, `"safari"`, or `"fellowship"`, even though Frontier Treks explicitly publishes pages covering them; directory search (`/trips?q=...`) misses `"Imja Tse"`, `"Tharpu Chuli"`, and `"Cho La"`.
5. **Email-draft handoff friction & technical truncation risk:** The `/plan` flow uses `"2. Review & send"` and promises _"You can edit your draft after reviewing it"_, yet displays a **non-editable `<pre>`** block and does **not** send anything itself. For desktop webmail users (Gmail/Outlook.com), clicking `"Open email app"` (`mailto:`) frequently fails or opens an unconfigured OS client; `"Copy message"` copies only the body (no one-click copy email or suggested subject); generic subjects (`"Trip enquiry"`) drop trip context; shortlist comparison pre-fills lowercase `"comparing these trips"`; and `notes` (`maxLength={2000}`) can generate encoded `mailto:` URLs up to **4,657 characters**—exceeding the ~2,000-character limit where Outlook and Gmail handlers silently truncate or fail.
6. **Trust & expectation gaps on the final step:** Using `frontiertreks4@gmail.com` creates a documented consumer credibility drag (75%–85% preference for domain-matched business email in Verisign/451 and GoDaddy studies), compounded on mobile (`<=960px`) where `.next-steps` ("What to ask", `"Nothing is sent here"`, and the 1-page Group Planning PDF) is pushed _below_ the form, and where copy explains what the traveler should ask rather than clearly outlining what happens once they email the Kathmandu office (without fabricating a fixed response-time SLA).

**Core Strategic Reframe:** Rather than apologizing for lacking an instant-booking cart or masking an email handoff behind `"Review & send"`, Frontier Treks should position its draft builder as a **zero-pressure Kathmandu planning brief**—transparent from the first CTA, resilient across desktop webmail and mobile mail apps, directly editable in review, and backed by honest route-comparison tools.

---

## 1. How High-Consideration Travelers Narrow 50+ Options Down to 1–3 Candidates

### 1.1 The Research-Backed Decision Cycle

Multi-week Himalayan treks, 6,000 m peak climbs, and 8,000 m expeditions are classic high-consideration purchases involving substantial time away from work, physical/altitude risk, multi-person coordination, and thousands of dollars in total trip outlay. External research consistently shows that travelers do **not** move linearly from landing page to transaction:

- **Extended, two-phase planning window:** Expedia Group's _Path to Purchase_ study (with Luth Research) measured an average **71-day** trip consideration cycle split into **33 days of inspiration** and **38 days of active research and planning**, with travelers consuming an average of **303 minutes (5+ hours)** of travel content in the 45 days before booking—and **nearly 60% of travelers starting without a fixed destination** ([Expedia Group Path to Purchase](https://advertising.expediagroup.com/en-us/resources/research-insights/)). For multi-week international trekking and mountaineering, planning horizons are typically even longer (months to a year ahead for permit/leave/training alignment).
- **Noncompensatory elimination against choice overload:** Nielsen Norman Group research on [Choice Overload](https://www.nngroup.com/articles/choice-overload/) and [Simplicity Wins over Abundance of Choice](https://www.nngroup.com/articles/simplicity-wins/) demonstrates that confronting users with 50+ undifferentiated items triggers cognitive fatigue and abandonment. Users cope via **noncompensatory elimination**—rapidly ruling out options that violate hard constraints (available leave days, physical/technical ceiling, travel season)—before doing **compensatory trade-offs** across a shortlist of **2–4 finalists** ([NN/g Decision-Making](https://www.nngroup.com/articles/topic/decision-making/)).
- **Group consensus & asynchronous sharing:** ATTA market research notes that over 65% of international travelers identify as "open to adventure," combining physical challenge with cultural and natural immersion ([Adventure Travel Trade Association](https://www.adventuretravel.biz/)). Crucially, private trekking parties, walking clubs, and church/fellowship groups must align differing leave windows, fitness ceilings, and budgets asynchronously before contacting an operator—making shareable shortlists and printable planning briefs essential conversion bridges.
- **Domain-specific filtering and zero-dead-end UX:** Baymard Institute's large-scale [Travel Tours & Experience Booking](https://baymard.com/blog/travel-tours) (1,700+ hours of testing) and [Product Lists & Filtering](https://baymard.com/research/product-lists) research find that **80% of sites** suffer serious listing/filtering flaws, **20%–28% fail to display an applied-filters overview**, and **~15% force single-select ("exclusive") filters** where users expect multi-select `'OR'` logic ([Baymard — Multiple Filter Values](https://baymard.com/blog/allow-combining-multiple-filter-values); [Baymard — Applied Filters](https://baymard.com/blog/how-to-design-applied-filters)). Baymard also stresses **real-time desktop updates** vs. **explicit "Show X results" apply triggers on mobile**, and **dynamic result counts or disabling zero-result filter values** so travelers never walk into empty dead ends.

### 1.2 The Himalayan Selection Sequence vs. Frontier Treks' Current Site

Across adventure-travel UX research (Baymard Travel Tours, ATTA) and established Himalayan specialists ([KE Adventure Travel](https://www.keadventure.com/trip-grades), [Mountain Kingdoms](https://www.mountainkingdoms.com/trek-grades), [Exodus Adventure Travels](https://www.exodus.co.uk/activity-levels), [Jagged Globe](https://www.jagged-globe.co.uk/exp/grades), [World Expeditions](https://www.worldexpeditions.com/), [Much Better Adventures](https://www.muchbetteradventures.com/)), high-consideration trekkers and climbers narrow 50+ routes in a predictable **6-stage constraint sequence**:

| Stage | Traveler Question | Typical Hard / Soft Filter | Frontier Treks Current Support | Gap / Friction Diagnosis |
| :-- | :-- | :-- | :-- | :-- |
| **1. Time available** | _"I have 2 weeks off work (including flights + buffer). What actually fits?"_ | Duration brackets (`Up to 12 days`, `13–17 days`, `18–24 days`, `25+ days`) | Supported in `TripFinder` (`durations` in `regions.ts`). Travel guide leads with _"Start with the time you have."_ | `TripFinder` places Duration **third** (after Destination & Activity). Single-select only (cannot view both `Up to 12 days` AND `13–17 days`). No indication whether listed days include Kathmandu/arrival buffer (some caveats like EBC's 15d vs 14d or ABC via Poon Hill's arrival night sit deep on trip pages). |
| **2. Activity & experience ceiling** | _"Am I trekking on trails, climbing a 6,000 m peak with crampons, or attempting an 8,000er? Can I handle the altitude & daily hours?"_ | Activity type + multi-tier fitness/technical grade + max altitude band | Activity filter exists (`Trekking`, `Peak climbing`, `Expedition`, `Helicopter tour`). Grade exists on data (`Moderate`, `Difficult`, `By air`, `Confirm`) but is **not filterable**. | **Major gap:** No difficulty/experience filter and no altitude filter. Even if filtered, 96% of trips collapse into just `Moderate` or `Difficult`. First-time trekkers cannot filter out multi-pass 5,500 m treks or technical snow climbs without clicking into each route. |
| **3. Region & scenery/remoteness** | _"Classic Khumbu/Annapurna teahouses, quieter Manaslu/Langtang, rain-shadow Mustang, or remote eastern/western Nepal?"_ | Region filter + Nepal vs. Beyond Nepal grouping + crowd/remoteness cue | `Destination` dropdown lists 12 regions (`Everest`…`China`); homepage has a 5-panel `RegionIndex` shelf + 7 links + `Beyond Nepal`. | `Pakistan`, `Tibet`, and `China` sit inline with Nepal trekking regions without grouping; `India` and `Bhutan` (from `/discover/beyond-nepal`) are absent. Selecting `Pakistan` + `Trekking` returns 0 trips. |
| **4. Season / travel window** | _"I can only travel in July (monsoon) or December (winter) or October—what is realistic?"_ | Season / best-months filter (Spring, Autumn, Monsoon/Rain-shadow, Winter) | Mentioned only in free-text prose (`/pages/travel-guide` and inside `preparation` on the 12 climbs; **omitted** from most trek records). | **Major gap:** Travelers with fixed leave dates (e.g., July/August teachers or December holidaymakers) cannot identify rain-shadow routes (`Upper Mustang`, `Lower Mustang`, `Dolpo`) or lower-elevation winter walks (`Poon Hill`, `Langtang Valley`) from `/trips`. _(Note: requires operator confirmation before publishing route-by-route season tags.)_ |
| **5. Accommodation & trip style** | _"Am I sleeping in teahouse lodges or camping in tents? Direct trail or high-pass loop? Heli return?"_ | Style tags (`Teahouse/Lodge`, `Camping`, `Lodge + Camp`, `High passes`, `Helicopter return`) | Buried inside `includes`, `preparation`, and `caveat` prose on individual trip pages. | Invisible during discovery and in `/saved`. A trekker expecting teahouses can shortlist `Dhaulagiri Circuit`, `Makalu Base Camp`, or `Dolpo` without realizing they involve multi-night tented camping. |
| **6. Budget & quote transparency** | _"Roughly what drives the cost, what is usually included vs. extra, and how do I get a real quote?"_ | Indicative cost drivers / inclusions vs. exclusions + clear "Price: On request" framing | `Price: On request` appears only in the Trip Detail sidebar (`trips/[slug]/page.tsx:171-172`), with example inclusions/exclusions in `#costs`. | Appropriate not to fabricate prices (`00-verified-context-brief.md`), **but** `/trips` cards and `/saved` never signal _"Price on request — tailored to dates & group size"_ or surface key cost differentiators (e.g., domestic flights, restricted-area permits, or `Manaslu and Tsum Valley` excluding trek meals!). |

### 1.3 Quantified Dead-End Risk in `TripFinder`

Code inspection of `apps/web/src/components/trip-finder.tsx` and `apps/web/src/lib/trips.ts` confirms how easily a browsing visitor hits an empty directory:

- **26 of 48 Region × Activity combinations (54%)** return **0 trips** (e.g., `Pakistan + Trekking`, `Tibet + Trekking`, `China + Trekking`, `Mustang + Peak climbing`, `Dolpo + Expedition`, and every non-Everest region + `Helicopter tour`).
- **161 of 192 Region × Activity × Duration combinations (84%)** return **0 trips** (e.g., `Everest + Trekking + 25+ days`, `Annapurna + Peak climbing + Up to 12 days`, `Expedition + 13–17 days`).
- Because `TripFinder` is a standard `<Form action="/trips">` with independent `<Select>` dropdowns and no client-side cross-filtering or match counts, visitors discover dead ends **only after clicking "Search trips" and waiting for page navigation**—directly contradicting Baymard's zero-results prevention guidelines ([Baymard — Product Lists & Filtering](https://baymard.com/research/product-lists)).

---

## 2. Comparison & Suitability UX: Differentiating Similar Routes Without Cognitive Overload

### 2.1 Why Pogo-Sticking Happens on Adventure Sites

NN/g defines [Pogo-Sticking](https://www.nngroup.com/articles/pogo-sticking/) as repeatedly bouncing between a hub/listing page and individual detail pages because list entries omit the discriminating attributes users need to decide. Baymard's [Travel Tours UX](https://baymard.com/blog/travel-tours) similarly emphasizes exposing practical, decision-relevant facts directly on list cards and pairing them with structured comparison tools.

On Frontier Treks' `/trips` directory (`trip-card.tsx` and `trip-directory.tsx`):

- **Highlight cards (`TripCard`)** display only: Photo + `activity` badge, `name`, `days`, `elevation`, and `grade`. They omit **`region`**, **a 1-line route differentiator**, **style (teahouse vs. camp / direct vs. pass loop)**, and **caveat indicators**.
- **Compact rows (`directory-list`)** add `region`, but still omit any distinguishing summary or style cue.
- **Both views** render `<SaveTrip>` as an unlabelled heart icon (`<Heart size={20} />`). NN/g's [Icon Usability](https://www.nngroup.com/articles/icon-usability/) research cautions that unlabelled icons suffer interpretation ambiguity—users often assume a heart is a "like" or requires an account login rather than realizing it builds an instant, login-free side-by-side comparison matrix.

### 2.2 The Grade Compression Problem (and Industry Benchmarks)

Across Frontier Treks' 54 routes, **52 routes share just two difficulty labels**, creating severe suitability traps:

- **`Moderate` (17 trips)** spans a 10-day, 3,210 m foothill walk (`Poon Hill`), a 15-day, 5,545 m classic high-altitude trek (`Everest Base Camp`), an 18-day three-high-pass circuit (`Everest Three Passes`), a 14-day climbing peak (`Yala Peak`), and a 25-day, **7,546 m expedition in China** (`Muztagh Ata`).
- **`Difficult` (35 trips)** spans a 13-day, 4,130 m teahouse trek (`Annapurna Base Camp via Poon Hill`—virtually the same route as 12-day `Moderate` `Annapurna Base Camp`!), 6,000 m trekking peaks (`Island Peak`, `Lobuche East`), and 62-day, **8,611 m K2**.
- **`Confirm` (1 trip)** appears on `Kanchenjunga` (8,586 m expedition) with no inline explanation until the user reads `preparation` on the detail page.
- **`By air` (1 trip)** appears on `Everest by helicopter` (cleanly relabeled `Travel mode: Helicopter` inside `RouteFacts`, though `TripFacts` on cards/hero renders `By air` next to a bar-chart difficulty icon!).

**How benchmark Himalayan operators avoid this confusion:**

- **[KE Adventure Travel](https://www.keadventure.com/trip-grades):** Uses a 1–12 numerical grade grouped into 4 bands (_Leisurely 1–3, Moderate 4–6, Challenging 7–9, Tough 10–12_) explicitly tied to walking hours/day, max altitude, terrain, and accommodation style.
- **[Mountain Kingdoms](https://www.mountainkingdoms.com/trek-grades):** Uses 5 Himalayan-specific descriptive tiers (_Gentle, Moderate, Vigorous, Strenuous, Expedition Grade_) with concrete altitude thresholds (e.g., 4,900 m+ for Strenuous; snow/crampon/ice-axe criteria for Expedition).
- **[Exodus Adventure Travels](https://www.exodus.co.uk/activity-levels) & [Intrepid Travel](https://www.intrepidtravel.com/):** Pair a numbered physical rating (1–6 or 1–5) with an expandable/modal grade key explaining daily walking duration, terrain, and altitude exposure.
- **[Jagged Globe](https://www.jagged-globe.co.uk/exp/grades):** Separates **trekking grades** from **technical climbing grades** so a walker never conflates a strenuous non-technical pass trek with a roped glacier/ice climb.

**Crucial constraint for Frontier Treks:** Per [`00-verified-context-brief.md`](./00-verified-context-brief.md), Frontier Treks should **not** invent unverified numeric grades or guaranteed daily walking hours before operator sign-off. However, the site _can immediately_:

1. **Surface the existing grade caveat everywhere grades appear** (a lightweight popover/disclosure key on `/trips` and `/saved`, not buried in the trip-detail sidebar): _"Operator labels (`Moderate` / `Difficult`) are broad legacy categories—compare activity type, elevation, length, and caveats, and ask Kathmandu for daily walking hours and sleeping heights."_
2. **Stop rendering a difficulty bar-chart icon next to `By air` or `Confirm`** (use a contextual icon or plain text label).
3. **Elevate the activity boundary** (`Trekking` vs. `Peak climbing` vs. `Expedition` vs. `Helicopter tour`) visually alongside factual route descriptors already verified in `treks.ts` / `climbs.ts` / `expeditions.ts`.

### 2.3 Route-Differentiation Audit: Frontier Treks' Overlapping Route Clusters

Visitors comparing nearly identical route names need **meaningful contrast cues at a glance**—both on `/trips`, inside regional guides (`/regions/[region]`), in trip-detail "Compare with sister routes" blocks, and on `/saved`. Below is what actually differentiates Frontier Treks' five core overlapping clusters (plus key secondary pairs) based strictly on verified repository data (`apps/web/src/lib/treks.ts`, `climbs.ts`):

#### Cluster 1: The 4 Everest Treks (All show `Kala Patthar · 5,545 m`!)

| Route | Days | Listed Grade | Key Differentiator (Verified in Repo) | What Currently Causes Confusion |
| :-- | :-: | :-: | :-- | :-- |
| **VIP Everest Base Camp** | 11 | Moderate | Shortest Khumbu EBC walk; includes a **shared helicopter return from Pheriche to Lukla**; fewer trail days. | Placed in the **top 3 "Highlights" cards** on `/trips` ahead of classic EBC because of "Shortest first" sorting; `"VIP"` sounds like luxury lodges even though `includes` says `"Shared hotel room in Kathmandu"` and `"Shared helicopter"`. |
| **Everest Base Camp** | 15 | Moderate | Classic out-and-back Khumbu trail through Namche, Tengboche, Dingboche to EBC & Kala Patthar. Caveat: itinerary ends on day 14. | Demoted below the fold into the compact list on `/trips` behind `VIP Everest Base Camp`. |
| **Gokyo Lakes & Everest** | 17 | Difficult | Western fork above Namche to Gokyo Lakes, then **crosses Cho La pass** to join EBC & Kala Patthar. | Shares the exact same `Kala Patthar · 5,545 m` elevation headline as EBC; Cho La crossing and possible tent vs. lodge check at Gokyo are invisible on cards/rows. |
| **Everest Three Passes** | 18 | Moderate _(caveat)_ | Full Khumbu high loop crossing **Kongma La, Cho La, and Renjo La** + Chhukung, EBC, Kala Patthar, and Gokyo. | Graded **`Moderate`** while the 1-pass `Gokyo Lakes & Everest` is graded **`Difficult`**—a direct inversion that misleads browsers unless they open the page and read the caveat. |

#### Cluster 2: The 2 Lobuche East Climbs (Identical `6,090 m`, `Difficult`, & Inclusions)

| Route | Days | Listed Grade | Key Differentiator (Verified in Repo) | What Currently Causes Confusion |
| :-- | :-: | :-: | :-- | :-- |
| **Lobuche East** | 17 | Difficult | **Direct Khumbu approach** via Tengboche to Lobuche base/high camp; 5 days shorter. | On `/trips/lobuche-east`, `"More to explore"` shows 3 Everest **treks** and **never shows `Lobuche East via Gokyo & Cho La`**. |
| **Lobuche East via Gokyo & Cho La** | 22 | Difficult | **+5 days** adding Gokyo Lakes, Cho La pass crossing, and Everest Base Camp before the Lobuche climb. | Identical elevation (`6,090 m`), grade (`Difficult`), and inclusions in cards/rows; `lobuche-east` is missing from its `"More to explore"`. |

#### Cluster 3: The 2 Island Peak Climbs (Identical `6,160 m`, `Difficult`, & Inclusions)

| Route | Days | Listed Grade | Key Differentiator (Verified in Repo) | What Currently Causes Confusion |
| :-- | :-: | :-: | :-- | :-- |
| **Island Peak** | 16 | Difficult | **Direct Imja Valley approach** branching from Dingboche to Chhukung; skips EBC & Kongma La; 3 days shorter. | `"More to explore"` shows 3 Everest **treks**—never shows `Island Peak via EBC & Kongma La` or `Mera Peak`. |
| **Island Peak via Everest Base Camp & Kongma La** | 19 | Difficult | **+3 days** visiting EBC & Kala Patthar first, then crossing **Kongma La** into the Imja Valley for the climb. | Identical summit (`Imja Tse · 6,160 m`), grade, and inclusions; `"Imja Tse"` cannot be searched on `/trips`. |

#### Cluster 4: The 2 Manaslu Treks (Identical `Larkya La · 5,160 m` & `Moderate`)

| Route | Days | Listed Grade | Key Differentiator (Verified in Repo) | What Currently Causes Confusion |
| :-- | :-: | :-: | :-- | :-- |
| **Manaslu Circuit** | 17 | Moderate | Classic Budhi Gandaki gorge -> Samagaon -> Larkya La loop. Listed inclusions **include trek meals**, guides & porters. | On `/saved`, looks nearly identical to `Manaslu and Tsum Valley` except +4 days. |
| **Manaslu and Tsum Valley** | 21 _(possible 22)_ | Moderate | Adds **Tsum Valley monastery detour** (Chumling, Mu Gompa, Rachen Gompa, walk toward Ganesh Himal BC) before Larkya La. **Excludes trek meals**, lists combined guide/porter, and carries a critical caveat (_"The cost notes name another operator"_). | Because `/saved` omits **Inclusions/Exclusions** and **Caveats**, a user comparing the two Manaslu treks side-by-side misses both the meal-cost exclusion and the operator/day-22 caveat! |

#### Cluster 5: The 2 Nar Phu Treks (Identical `19 days` & `Moderate`)

| Route | Days | Listed Grade | Key Differentiator (Verified in Repo) | What Currently Causes Confusion |
| :-- | :-: | :-: | :-- | :-- |
| **Nar Phu Valley** | 19 | Moderate | Branches at Koto to Phu & Nar, crosses **Kang La** to Manang, then continues over **Thorong La (5,416 m)** to Muktinath/Jomsom. Lists camping equipment + teahouses. | `"More to explore"` shows ABC, Annapurna Circuit, and Poon Hill—**never links to `Nar Phu Valley via Chame`**. |
| **Nar Phu Valley via Chame** | 19 | Moderate | Loops through Phu & Nar, crosses Kang La toward Ngawal, and **returns via Chame to Besisahar** (no Thorong La). Legacy title was `"ABC via Nar Phu Valley"` despite **no Annapurna Base Camp visit**. | Elevation shows `Ask for route height`. On `/saved`, the crucial caveat explaining the legacy ABC mismatch is hidden; users searching `"ABC"` on `/trips` match this route (`trips/page.tsx:64`) without seeing on the card that it does **not** visit Annapurna Base Camp! |

_(Secondary overlapping pairs with similar comparison needs: **Annapurna Base Camp** 12d `Moderate` vs. **Annapurna Base Camp via Poon Hill** 13d `Difficult`; **Langtang Valley** 10d vs. **Langtang, Gosaikunda and Helambu** 16d; **Lower Mustang** 12d vs. **Upper Mustang** 16d; **Makalu Base Camp** 22d vs. **Makalu and Sherpani Col** 26d.)_

### 2.4 Critical Code Discovery: The `RelatedTrips` Algorithm Bug

In `apps/web/src/app/(site)/trips/[slug]/page.tsx` (lines 40–50):

```ts
const related = trips
  .filter(
    (candidate) =>
      candidate.slug !== trip.slug &&
      (candidate.region === trip.region || candidate.activity === trip.activity)
  )
  .toSorted(
    (a, b) =>
      Number(b.region === trip.region) - Number(a.region === trip.region)
  );
```

Because `trips` is concatenated as `[...treks, ...climbs, ...expeditions]` (`apps/web/src/lib/trips.ts:9`) and `toSorted` is stable, **every trip in Everest (16 trips) or Annapurna (13 trips)** puts the first 3 **treks** of that region at the top of `related.slice(0, 3)`:

- **19 of 54 trips (35%)** show **0 same-activity alternatives** in `"More to explore"`.
- Specifically, **all 5 Everest climbs**, **all 5 Annapurna climbs**, **all 6 Everest expeditions**, **both Annapurna expeditions**, and **Everest by helicopter** recommend three treks instead of peer climbs/expeditions or their direct sister route!
- Prioritizing **(1) explicit sister/variant routes** -> **(2) same region AND same activity** -> **(3) same activity with closest duration** -> **(4) same region** fixes all 19 affected pages immediately with zero new data dependencies.

### 2.5 Shortlist & Comparison Table Audit (`/saved`)

Frontier Treks' `/saved` page (`apps/web/src/components/saved-list.tsx`) uses CSS subgrid (`journeys.css:318-367`) to align rows across saved trips—an exemplary visual implementation of NN/g's [Comparison Tables](https://www.nngroup.com/articles/comparison-tables/) scannability rule ("lawnmower pattern" scanning across consistent rows). It also avoids NN/g's top wishlist killer: mandatory account login ([NN/g — Save for Later / Wishlists](https://www.nngroup.com/articles/wishlist-save-for-later/)).

However, four gaps limit its conversion value:

1. **Missing decision-critical rows:** `/saved` compares `Length`, `Elevation`, `Grade`, `Along the way` (`summary`), and `Ask the team` (`question`), but omits **`Listed inclusions` / `Usually extra`**, **`Before you go` / `Caveat`**, and **`Price: On request`**. Without those rows, a side-by-side comparison hides the exact differences that separate e.g. `Manaslu Circuit` vs. `Manaslu and Tsum Valley` or `Nar Phu Valley` vs. `Nar Phu Valley via Chame`.
2. **No per-trip action or "Clear all":** If a traveler compares 3 trips and picks a winner, there is no `"Enquire about this trip"` link on the winning column—only `"Compare by email"` (which bundles all 3) or clicking the title back to the detail page.
3. **Browser-local trap for group travel:** `"Saved in this browser"` correctly discloses `localStorage`, yet groups plan across partners and clubs (Expedia/ATTA research). Without a **"Copy shortlist link"** button (e.g., `/saved?trips=everest-base-camp,gokyo-lakes`) or printable/PDF link to `planning-brief.pdf`, one organizer cannot send their 2–3 finalists to travel companions to review together.
4. **No visible comparison affordance on `SaveTrip`:** Until a user clicks a bare heart icon and sees the toast (`"Saved Everest Base Camp — Compare"`), they do not know that hearting trips unlocks a side-by-side comparison sheet and multi-trip comparison email.

---

## 3. Bridging Browsing to an Email-Draft Enquiry (Core Architectural Analysis)

### 3.1 Why Frontier Treks' Draft-and-Email Model Can Be a Strength—If Designed Honestly

Frontier Treks intentionally does **not** run a backend booking engine, payment gateway, or server-stored lead form (`00-verified-context-brief.md`). Instead, `/plan` composes a structured email draft and offers `"Open email app"` (`mailto:`), `"Copy message"`, direct email/phone/Boudha office details, and a 1-page printable A4 Group Planning Sheet PDF.

UX research shows this model actually has **real advantages** over opaque web contact forms when positioned transparently:

- **Permanent user record & zero silent loss:** NN/g's ['Contact Us' Page Guidelines](https://www.nngroup.com/articles/contact-us-pages/) and UX community usability findings note two chronic frustrations with standard web contact forms: (1) users receive **no copy in their own Sent mail folder** to remember what they asked or forward to travel companions, and (2) if a user mistypes their return email address or hits a silent backend error, their enquiry disappears with no trace.
- **Control & low-pressure privacy:** Bespoke travel buyers (Audley Travel, Jacada Travel, Scott Dunn, Wild Frontiers) strongly resist transactional "Book Now" pressure before they have vetted suitability, dates, and inclusions. Letting a traveler review their exact words and send from their own inbox—without handing their email to an automated CRM drip sequence—aligns naturally with Frontier Treks' calm, personal Kathmandu-office positioning.

### 3.2 Seven Friction Points, Confusion Risks & Trust Drop-Offs in the Current Flow

Despite those latent strengths, seven concrete UX flaws in the current `/plan` flow (`apps/web/src/app/(site)/plan/page.tsx` and `trip-planner.tsx`) create confusion or drop-offs right at conversion:

#### 1. Broken Information Scent Before `/plan`

Across the site, entry CTAs use **over 10 different phrases** (`"Plan a trip"`, `"Design a custom trip"`, `"Enquire about this trip"`, `"Ask the team"`, `"Start with this question"`, `"Ask about your guide"`, `"Ask about community work"`, `"Start a partner enquiry"`, `"Enquire about a destination"`, `"Request a custom plan"`), yet **only one** (`"Compare by email"` on `/saved`) signals that the flow prepares an **email draft** rather than submitting an online form. Visitors arriving expecting a normal web submission experience a jarring mental-model shift in Step 2.

#### 2. Step-2 Expectation Mismatch & Uneditable `<pre>` Preview

- The step indicator reads `1. Details` -> `2. Review & send` (`trip-planner.tsx:209-210`). Per GOV.UK Design System's [Check Answers Pattern](https://design-system.service.gov.uk/patterns/check-answers/), a review step must make unmistakably clear _what action actually sends the enquiry_. Calling Step 2 `"Review & send"` implies the page itself sends the message.
- Worse, right above the submit button in Step 1 (`trip-planner.tsx:310`), the microcopy promises: **"You can edit your draft after reviewing it. Nothing is sent here."** Yet Step 2 (`trip-planner.tsx:328`) renders the message inside a **read-only `<pre>{message}</pre>`**! Users who click the text expecting to tweak a line or fix a phrasing cannot type into it—they must click `"Edit enquiry"` (a low-emphasis link button at the bottom) to go back to Step 1's inputs, where they still cannot edit the hardcoded boilerplate sentences (`"Hello Frontier Treks,"` / `"Could you send a suggested itinerary, available dates and a quote?"`) until after opening their email client.

#### 3. Desktop Webmail Failure Modes (`mailto:`)

Industry UX analyses and [Litmus Email Client Market Share](https://www.litmus.com/email-client-market-share/) tracking show that while mobile users generally have a configured native mail app (Apple Mail, Gmail app), a very large share of **desktop** users (especially Windows/Chrome users researching complex travel on larger screens—where Litmus notes higher click-to-open and deep-reading engagement) use **browser-based webmail** (Gmail, Outlook.com, Yahoo, Proton) with **no OS `mailto:` handler configured**:

- Clicking `"Open email app"` on an unconfigured Windows or macOS desktop either launches an empty Apple Mail / Outlook setup wizard, fails silently, or hijacks focus away from the browser—triggering immediate abandonment.
- Frontier Treks provides a `"Copy message"` fallback (`trip-planner.tsx:337-347`), which is good, **but** it still forces a webmail user through **6 manual steps**: (1) click `Copy message`, (2) scroll back to find `frontiertreks4@gmail.com` and manually highlight/copy it (no `"Copy email address"` button!), (3) open Gmail/Outlook in a new tab, (4) paste the address, (5) invent their own subject line (the generated subject isn't even displayed on Step 2!), and (6) paste the body.

#### 4. The `mailto:` ~2,000-Character URL Truncation Trap

Under [IETF RFC 6068](https://www.rfc-editor.org/rfc/rfc6068) (obsoleting RFC 2368), `mailto:` passes the entire body inside a URI query string. In practice, Microsoft Outlook desktop truncates `mailto:` URIs around **2,046–2,070 characters**, and Gmail browser handlers behave unpredictably or fail silently past **1,500–2,000 characters**.

- In `trip-planner.tsx:302`, `notes` permits up to **`maxLength={2000}`** raw characters.
- Percent-encoding expands every space (`%20`), newline (`%0A`), and smart punctuation—notably Frontier Treks' curly apostrophe `’` in `"I’m interested in..."` (`%E2%80%99`, 9 encoded bytes for 1 character).
- Verified via Bun test against `trip-planner.tsx`: a detailed enquiry near the `notes` cap produces a **`mailto:` URL of 4,657 characters**—more than **2× the safe limit**. Climbers pasting their mountaineering resume (explicitly requested by `Everest`, `Makalu`, `Ama Dablam`, `Cho Oyu`) or travel agencies sending a group brief (`/plan?purpose=partner`) can click `"Open email app"` and have their message silently cut off or fail to open, with **zero warning**.

#### 5. Generic Subjects, `"comparing these trips"` Pre-Fill Bug, and Silent Defaulting

- **Generic `mailto:` subject (`trip-planner.tsx:68-109`):** Always sends `"Trip enquiry"`, `"Custom trip"`, `"Guide enquiry"`, `"Travel partnership"`, or `"Community work"`—never including the trip name, region, dates, or group size (e.g., `"Trip enquiry: Everest Base Camp — October, 2 travellers"`). Both the traveler (searching their Sent folder weeks later) and the Kathmandu office lose immediate triage context.
- **Shortlist pre-fill glitch (`trip-planner.tsx:61`):** When arriving from `/saved` with 2+ trips (`/plan?shortlist=1`), the `Trip or destination` input is pre-filled with the awkward lowercase string **`"comparing these trips"`**, producing `"I’m interested in comparing these trips."` in the email, and the page heading remains generic `"Plan a trip"` with no visible summary of _which_ shortlisted routes were imported. If someone opens `/plan?shortlist=1` on another device (empty `localStorage`), it silently falls back to an empty form.
- **Silent `Group size` default (`trip-planner.tsx:276`):** `defaultValue="2"` risks solo trekkers accidentally emailing `"Group size: 2"` if they skim past the field (especially on mobile where `Group size` sits beside or beneath `Travel dates`).
- **Hidden guidance when `notes` is pre-filled (`trip-planner.tsx:298-304`):** When arriving from a trip or region page, `notes` is pre-populated with `trip.question` / `region.question`—clever, **except** (a) it hides the `placeholder` (`"Your experience, preferred pace or questions"`) so travelers aren't reminded to mention fitness/altitude experience, and (b) there's no helper text clarifying _"We added a starter question—keep it, edit it, or replace it with your own notes."_

#### 6. Missing "What Happens Next" Reassurance & Mobile Layout Inversion

- Bespoke travel UX benchmarks ([Audley Travel](https://www.audleytravel.com/), [Jacada Travel](https://www.jacadatravel.com/), [Scott Dunn](https://www.scottdunn.com/), [Wild Frontiers](https://www.wildfrontierstravel.com/)) and [GOV.UK Confirmation / Check Answers guidance](https://design-system.service.gov.uk/patterns/check-answers/) highlight that high-consideration enquiries convert when users clearly see **what happens after they hit send**—who reads it, what they will receive back, and that asking carries zero commitment.
- On `/plan` (`plan/page.tsx:161-179`), `.next-steps` is titled **"What to ask"** (putting homework back on the traveler) rather than **"How planning works"** / **"What happens after you email"**.
- On mobile (`<=960px`, `site.css:1555-1563`), CSS reorders `.planner` to `"contact" "form" "steps"`, pushing the critical reassurance (`"Your draft stays on this page until you open your email app or copy the message. You decide when to send it."`) and the 1-page Group Planning PDF **below the entire form**, where mobile visitors won't see it before filling fields.
- _(Strict boundary from `00-verified-context-brief.md`: Do NOT invent a "within 24 hours" response guarantee or automated confirmation promise; describe only the genuine human process—e.g., *"Your email goes directly to our Kathmandu office in Boudha. Reply stays in your own inbox so you can discuss dates, daily walking times, sleeping heights, inclusions, and an itemised quote at your own pace—with no obligation or payment required."*)_

#### 7. Credibility Drag of a Free `@gmail.com` Recipient Address

Consumer trust research shows a sharp credibility gap between free webmail and domain-matched business addresses:

- A **Verisign / 451 Research** study found **85% of online consumers** view a small business with a custom-domain email as more credible than one using a free email address, and **82%** are more likely to respond to it.
- **GoDaddy** small-business consumer surveys similarly report roughly **75% of consumers** treat a domain-matched email as a baseline trust factor.
- For international travelers weighing a multi-thousand-dollar trek or $10k–$60k+ expedition with a Kathmandu operator, seeing `frontiertreks4@gmail.com` prominently on Step 2 right before sending personal details creates subconscious fraud/permanence friction.
- **Respecting the verified brief:** Do **not** fabricate a fake `@frontiertreks.com` address in live site copy before the operator confirms a live inbox. Instead: (a) flag a domain-matched mailbox (e.g., `plan@frontiertreks.com` forwarding/synced to the team's Workspace inbox) as a **high-priority operator launch input**, and (b) while `frontiertreks4@gmail.com` remains the confirmed live inbox, reinforce legitimacy right beside it with verifiable physical presence (`Boudha-6, Kathmandu, Nepal`), direct phone (`+977 9851245346`), and transparent naming (`Frontier Treks & Expedition Pvt. Ltd.`).

### 3.3 Concrete Copy, Step-Framing & Review-Screen Blueprint for `/plan`

Without adding any backend server, the following copy and UX structure makes the draft-and-email workflow feel intentional, transparent, and frictionless:

| Element | Current Implementation | Recommended Copy & UX Pattern (Zero Backend Needed) |
| :-- | :-- | :-- |
| **Site-wide primary CTA scent** | `"Plan a trip"` / `"Enquire about this trip"` / `"Start with this question"` (no email cue) | Keep low-pressure consultative CTAs on browse pages (`"Plan this trip"`, `"Ask Kathmandu about this route"`, `"Compare saved trips by email"`), and add 1-line helper microcopy right beneath primary trip/planner headings: _"No online booking or payment — prepare an email draft to send from your own inbox."_ |
| **Step Progress Labels** | `1. Details` -> `2. Review & send` | **`1. Build your draft`** -> **`2. Check & open in email`** (honestly communicates what Step 2 does). |
| **Pre-form orientation (above form on BOTH desktop & mobile)** | Buried in `.next-steps` (below form on mobile!) | Short 2-line intro directly inside/above `.planner-panel`: _"Nothing is submitted from this page. Fill in a few basics below to draft a clear email for our Kathmandu office—then edit it and send from your own email app."_ |
| **Step 1 Fields & Helper Microcopy** | `Trip or destination`, `Travel dates`, `Group size` (`defaultValue="2"`), `Your name`, `Anything else? (Optional)` | • Keep fields compact (4–5 max).<br>• For `Group size`: use placeholder `"e.g. 2 (or 1 for solo)"` instead of silent `defaultValue="2"` (or segmented chips: `Solo`, `2`, `3–5`, `6+`).<br>• Add optional lightweight **Experience / pace** single-line input or hint _outside_ the textarea (e.g., _"Experience & pace (Optional) — e.g. First high-altitude trek, 5–6 hrs/day, prefer lodges"_) so pre-filled starter questions never hide this prompt.<br>• When `notes` is pre-filled from a trip/region/shortlist, show explicit field hint: _"We've started with a useful question for this route—keep it, edit it, or replace it."_<br>• When `shortlist=1`, render a visible summary chip list of the shortlisted routes and set `Trip or destination` to `"Shortlist: Everest Base Camp & Gokyo Lakes"` (never lowercase `"comparing these trips"`). |
| **Step 1 Primary Button** | `"Review enquiry →"` | **`"Preview email draft →"`** |
| **Step 2 Draft Area** | Read-only `<pre>{message}</pre>` + `"Open email app"` + `"Copy message"` + `"Edit enquiry"` | • Show explicit **`To:`** (`frontiertreks4@gmail.com` + one-click **`Copy address`** button) and **`Subject:`** (dynamic, e.g., `Trip enquiry: Everest Base Camp (Oct, 2 travellers)` + **`Copy subject`**).<br>• Make the draft body an **editable `<Textarea>`** right in Step 2 (so `"Edit directly here or go back to change fields"` is literally true!).<br>• Primary actions:<br> 1. **`Open in my email app`** (`mailto:` with dynamic subject & ASCII-safe apostrophes) — automatically demoted with an honest warning note if encoded URI exceeds **1,800 characters** (_"This draft is detailed—use Copy full draft below so your email app doesn't cut it off."_).<br> 2. **`Copy full message`** (copies body with clear status feedback, plus optional **`Copy address`** next to `To:`).<br> 3. Optional secondary webmail helper links (**`Open in Gmail web`** / **`Open in Outlook web`** compose URLs—pure client-side links, zero backend!) so desktop webmail users aren't stranded by broken OS `mailto:` handlers.<br>• Keep **`← Back to details`** button cleanly styled. |
| **Step 2 "What happens after you send"** | Absent (left column only says `"What to ask"`) | Compact 3-bullet reassurance box below actions (strictly verified, zero fabricated SLAs):<br>1. **Sent from your inbox:** You keep a copy in your Sent folder and can CC travel companions.<br>2. **Reviewed in Kathmandu:** Our Boudha office checks route options, transfers, permits, and guide availability for your dates.<br>3. **No obligation:** Use the reply to compare day-by-day walking times, sleeping heights, inclusions, and a written quote before deciding anything. |

---

## 4. End-to-End Journey Friction Audit of Frontier Treks' Current Site

Every major visitor entry point was traced directly through `apps/web/src/` and `collateral/planning-brief.html`:

### 4.1 Path A: Homepage (`/`) -> Hero -> Finder -> Prints -> Regions -> Story -> Guide Promo

_Files: `apps/web/src/app/(site)/page.tsx`, `trip-hero.tsx`, `trip-finder.tsx`, `journey-prints.tsx`, `region-index.tsx`_

1. **Above-the-fold clarity (`trip-hero.tsx:60-83`):** The 4-slide hero showcases `Everest Base Camp`, `Annapurna Base Camp`, `Mera Peak`, and `Upper Mustang`. The H1 (`"Trekking and climbing in Nepal with Frontier Treks"`) is `sr-only`, so sighted visitors see only `"Everest region, Nepal / Everest Base Camp / 15 days · Kala Patthar · 5,545 m · Moderate / Guided journeys in Nepal, planned in Kathmandu. / Explore trek"`. A first-time visitor who doesn't want EBC has no visible site-wide value proposition or direct `"Explore all 54 trips"` link inside the hero—only the floating `TripFinder` below it.
2. **Hero carousel & `TripFacts` icon mismatch (`trip-card.tsx:33-36`):** Every slide shows `Moderate` or `Difficult` next to a bar-chart icon with no explanation. On slide 1 (`everest-base-camp`), `captions.get(trip.slug)` falls back to `"Guided journeys in Nepal, planned in Kathmandu."` (only slides 2–4 have route captions, which works well on slide 1 as a brand tagline, though switching to slides 2–4 removes the Kathmandu positioning!).
3. **`TripFinder` on Homepage (`trip-finder.tsx:18-103`):**
   - No free-text search box (`search` prop is omitted on `/`, only enabled on `/trips`).
   - Filter order is `Destination` -> `Activity` -> `Duration`. As shown in Section 1.2, high-consideration travelers frequently start with **time available** (`Duration`) or **activity/experience** rather than knowing Nepalese region names (Expedia notes ~60% start without a fixed destination).
   - Single-select dropdowns with no result counts and 54%–84% zero-result combinations.
4. **`Three ways into the Himalayas` (`journey-prints.tsx:11-82`):** Strong editorial showcase (`High passes` -> Manaslu Circuit, `Glacial lakes` -> Gokyo Lakes & Everest, `Expeditions` -> Ama Dablam), with `RouteFacts` and `SaveTrip`. Friction: (a) all three featured routes are advanced/high-altitude (5,160 m–6,814 m), leaving **no introductory/10-day trek** tab for first-time Himalayan walkers; (b) `SaveTrip` is an unlabelled heart icon; (c) clicking `Explore trek` goes to one specific route without a link to _"More high-pass treks"_ or _"All expeditions"_.
5. **`Choose your region` (`page.tsx:60-121`, `field-guide.css:247-364`):** The 5-panel expanding shelf (`Everest`, `Annapurna`, `Langtang`, `Manaslu`, `Mustang`) is visually striking, and 7 secondary regions (`Makalu`…`China`) + `Beyond Nepal` follow as text links. Friction: on desktop, collapsed panels show only rotated vertical region names (no trip count or quick character tag like _"16 trips · Khumbu"_ vs _"1 trip · Remote camping"_), and `Pakistan`, `Tibet`, and `China` sit in the same flat row as Nepalese regions alongside `Beyond Nepal` (which duplicates them and hides India & Bhutan).
6. **`Meet us in Kathmandu` (`page.tsx:122-166`):** Warm, authentic story band with a concrete planning prompt (_"If you had an extra day, would you spend it in Ghandruk..."_) and links to About, Team, Community, Partnerships. Friction: **no direct link to `/plan`** right where trust peaks—visitors must scroll down past `"Before you set out"` to the footer or return to the header.
7. **`Before you set out` promo (`page.tsx:167-180`):** Clean prompt to `/pages/travel-guide`, though a single 1-line subtitle explaining _what_ is inside (_"Seasons, trip lengths, reading grades, and what to check in a quote"_) would strengthen information scent.

### 4.2 Path B: Global Navigation, Site Search & Footer

_Files: `apps/web/src/components/site-navigation.tsx`, `route-search.tsx`, `apps/web/src/app/(site)/layout.tsx`_

1. **Mobile primary CTA disappears below 500 px (`site.css:1392-1395`):** `.header-cta { display: none; }` hides `"Plan a trip"` from the header on phones (`<=500px`), burying the primary conversion CTA at the very bottom of the scrolling mobile menu drawer (`site-navigation.tsx:197-204`).
2. **Inconsistent destination routing:** Clicking `Everest` in the top `Destinations` menu navigates to `/regions/everest` (field guide), while selecting `Everest` in `TripFinder` navigates to `/trips?region=Everest` (filtered catalogue). Both work, but the mental model diverges without explanation—and the `About us` dropdown unexpectedly ends with `"All trips ↗"` (`site-navigation.tsx:116-120`).
3. **Global Search (`RouteSearch`) alias blind spots (`layout.tsx:26-102`):** The placeholder explicitly invites `"Try Gokyo, EBC or a guide"`, yet:
   - Searching `"Bhutan"` or `"India"` returns **No matches** (missing from `Beyond Nepal` aliases!).
   - Searching `"Mardi Himal"`, `"Bhotkhola"`, `"safari"`, `"wildlife"`, `"fellowship"`, `"church"`, `"RHC"`, `"Business As Mission"` returns **No matches**.
   - Searching named team members (`"Phurpu"`, `"Jenjen"`, `"Dawa"`) returns **No matches**.
   - Searching `"EBC"` matches **only** `Everest Base Camp` (`layout.tsx:39`), missing `VIP Everest Base Camp`, `Gokyo Lakes & Everest`, and `Island Peak via Everest Base Camp & Kongma La`!
   - Searching `"ABC"` matches **only** `Annapurna Base Camp`, missing `Annapurna Base Camp via Poon Hill`.
   - _Positive note:_ The empty state (`route-search.tsx:70-81`) gracefully hands off to `/plan?purpose=custom&idea=...`—a smart recovery pattern that will work even better once valid matches stop falling into empty states.
4. **Footer (`layout.tsx:162-237`):** Strong `"Where will you go next?"` -> `"Design a custom trip"` band, plus direct email (`mailto:`), phone (`tel:`), Boudha address, and `Business partnerships`. Friction: `footer` links `"Design a custom trip"` (`/plan?purpose=custom`), `"Plan a trip"` (`/plan`), and `"Custom itineraries"` (`/discover/planning-notes`)—three distinct labels pointing to three slightly overlapping destinations without explaining the difference.

### 4.3 Path C: Trip Directory (`/trips`)

_Files: `apps/web/src/app/(site)/trips/page.tsx`, `trip-directory.tsx`, `catalogue-views.tsx`, `trip-card.tsx`_

1. **Manual submit required on desktop & no applied-filter chips (`trips/page.tsx:91-112`, `trip-finder.tsx`):** Selecting a region or duration does not immediately update the list; users must click `"Search trips"`. Active filters are shown only inside the select triggers, with a single `"Clear filters"` link rather than individually removable filter chips (Baymard: 20%–28% of sites fail this).
2. **`"Highlights"` vs. `"List"` ambiguity & `"Shortest first"` distortion (`trip-directory.tsx:20-55`, `catalogue-views.tsx`):**
   - `"Highlights"` sounds like _"curated top picks"_, but actually renders **the 3 shortest trips per activity** as large image cards and pushes trips 4..N into compact text rows.
   - For Trekking, this spotlights `Langtang Valley (10d)`, `Poon Hill (10d)`, and **`VIP Everest Base Camp (11d)`** while demoting flagship `Everest Base Camp (15d)` and `Annapurna Base Camp (12d)` into rows.
   - For Expeditions, it spotlights **`Muztagh Ata (25d, China, Moderate)`**—a non-Nepal trip with a legacy multi-provider caveat—as the #1 featured expedition card!
   - When filtered to `<= 8` results (`trip-directory.tsx:20`), `TripDirectory` skips sorting altogether and switches to raw array order without telling the user.
   - There is **no user sort control** (cannot sort by duration shortest/longest, elevation low/high, or region).
3. **Directory search (`trips/page.tsx:49-68`) misses key Himalayan terms:** Searching `"Imja Tse"`, `"Tharpu Chuli"`, `"Cho La"`, `"camping"`, `"tent"`, `"lodge"`, `"teahouse"`, `"rhododendron"`, or `"monastery"` returns 0 matches because search only inspects `name`, `region`, `activity`, `landmark`, and `source` (where `lobuche-east-gokyo`'s legacy source even misspells Cho La as `cholo-pass`!).
4. **Card/row information deficit:** `TripCard` omits `region` and `summary`; `directory-list` omits `summary`; neither displays style (`Teahouse` / `Camping` / `Heli return`) or a caveat indicator.
5. **No sticky/visible shortcut to `/saved` once trips are saved:** Beyond the small header heart counter and the 5.5-second toast, a user comparing 54 routes gets no persistent shortlist tray or reminder near the top of `/trips` that saving unlocks side-by-side comparison.

### 4.4 Path D: Region Field Guides (`/regions/[region]`)

_Files: `apps/web/src/app/(site)/regions/[region]/page.tsx`, `apps/web/src/lib/regions.ts`_

1. **Strengths:** The regional narrative (`headline`, `intro`, `choice`) is genuinely helpful—for example, `Everest`'s `choice` explicitly contrasts EBC vs. Gokyo/Cho La vs. climbing, and `Annapurna`'s `choice` contrasts Poon Hill vs. Sanctuary vs. Circuit.
2. **Friction points:**
   - **Weak bottom CTA visual hierarchy (`regions/[region]/page.tsx:115-125`):** The `"Ask a guide"` box at the bottom uses a plain `text-link` (`"Start with this question →"`) rather than a `.cta` button, and links to `/plan?region=...` without telling the user that clicking it opens an email draft pre-filled with that exact question.
   - **Single-trip regions feel thin (`Dolpo`: 1 trip, `China`: 1 trip):** On `Everest` (16 trips) and `Annapurna` (13 trips), `<TripDirectory items={routes} />` shows jump links by activity, but applies the same `"Shortest first"` highlight distortion (`VIP Everest Base Camp` ahead of `Everest Base Camp`).
   - **No quick route-comparison table for the region:** For `Everest` (16 trips) and `Annapurna` (13 trips), the `choice` paragraph names 3–4 routes in prose, but does not link directly to those specific trip pages or offer a 1-click _"Compare the 4 Everest treks"_ shortcut.
   - **Breadcrumb returns to homepage anchor (`/#region-...`)** rather than `/trips` (`regions/[region]/page.tsx:62-69`), which can surprise users who arrived at a region guide from a trip detail page or top nav.

### 4.5 Path E: Individual Trip Detail Pages (`/trips/[slug]`)

_Files: `apps/web/src/app/(site)/trips/[slug]/page.tsx`, `route-facts.tsx`_

1. **Strengths:** Clean above-the-fold `RouteFacts` (named feature + height or honest `"Ask for route height"`), jump navigation (`Route highlights`, `Preparation`, `Costs`, `More trips`), honest `"What to check in your quote"` inclusions/exclusions, contextual `caveat` callout, and a route-specific `"Ask the team"` prompt in the sidebar.
2. **Friction points:**
   - **No expectation setting on primary CTA (`trips/[slug]/page.tsx:81-89`):** `"Enquire about this trip ↗"` sits beside an unlabelled heart icon. Nothing near the button states `"Price on request — drafts an email to our Kathmandu office"` (users only see `"Price: On request"` further down in the sidebar, and on mobile the sidebar sits _below_ the entire itinerary and costs section!).
   - **Two competing enquiry CTAs with different copy (`trips/[slug]/page.tsx:81-87` vs. `180-189`):** The hero CTA says `"Enquire about this trip"` and the sidebar says `"Ask the team"` + `{trip.question}`, yet **both point to the exact same URL (`planPath(trip)`)** and pre-fill the exact same `{trip.question}`! Visitors who click the top `"Enquire about this trip"` button may be surprised to find a specific question pre-typed into `"Anything else?"` that they never saw if they hadn't scrolled down to the sidebar.
   - **12 of 54 trips show `"Ask for route height"` / `"Ask for flight profile"`:** Honest and faithful to evidence, but with zero tooltip/note explaining _why_ (e.g., _"Route elevation depends on the confirmed viewpoints and camps for your dates"_), some visitors may interpret it as an incomplete website rather than deliberate accuracy.
   - **Stage count & day-by-day expectation:** `"Along the route"` summarizes 2–4 high-level stages (no day numbers or sleeping elevations), while `"Before you go"` and `"What to check in your quote"` tell travelers to ask for a day-by-day plan. Adding 1 sentence under `"Along the route"`—_"Overview of main stages — ask our Kathmandu team for a day-by-day schedule with walking times and sleeping heights"_—prevents users from thinking the itinerary is missing data.
   - **Severe `RelatedTrips` mismatch (`trips/[slug]/page.tsx:40-50`):** As documented in Section 2.4, **19 of 54 pages** display 3 treks instead of peer climbs/expeditions or direct sister routes.

### 4.6 Path F: Saved Trips Comparison (`/saved`)

_Files: `apps/web/src/app/(site)/saved/page.tsx`, `saved-list.tsx`, `saved-trips.tsx`_

1. **Strengths:** Zero-login browser persistence, aligned CSS subgrid comparison columns, smooth horizontal scrolling with accessible previous/next buttons when 3+ trips are saved, and the site's **single clearest email-oriented CTA** (`"Compare by email →"`).
2. **Friction points:**
   - Missing rows for **Inclusions / Exclusions**, **Caveats**, and **Preparation / Season**.
   - No **individual `"Enquire about this trip"`** action per column once a traveler picks a favorite.
   - No **"Clear shortlist"** button and no **shareable URL** (`?trips=slug1,slug2`) for sending a shortlist to travel companions.
   - No link to the **1-page printable Group Planning Sheet PDF** (`/planning-brief.pdf`)—ironic because `collateral/planning-brief.html` literally starts with **"Pick two routes to compare"**!
   - Clicking `"Compare by email"` hands off to `/plan?shortlist=1`, which populates the lowercase bug `"comparing these trips"` into the `Trip or destination` input.

### 4.7 Path G: About, Travel Guide & Discovery Pages -> `/plan`

_Files: `apps/web/src/cms/seed.ts`, `page-article.tsx`, `discover/[slug]/page.tsx`, `lib/company.ts`_

1. **`/pages/about` & `/pages/travel-guide` (`page-article.tsx:99-101`):** Both end with a generic `"Plan a trip ↗"` CTA (`/plan`).
   - On `/pages/travel-guide`, the copy explicitly compares _Poon Hill vs. Langtang Valley_ (10 days), _Annapurna vs. Manaslu circuits_ (2–3 weeks), and _Upper Mustang_ (rain shadow), yet **none of those route or region names are clickable links**! A traveler persuaded by the guide cannot click straight into those routes or filtered views—they have to remember the names and go search for them.
2. **`/discover/team` (`company.ts:13-42`):** Good purpose-specific handoff (`"Ask about your guide"` -> `/plan?purpose=guide`), which pre-fills a thoughtful guide-vetting prompt. Friction: `trip-planner.tsx:182-186` **omits** `"Could you send a suggested itinerary, available dates and a quote?"` for `purpose="guide"` (good), but still requires `Travel dates` and `Group size`—what if a visitor is just researching whether Frontier Treks has a French/German-speaking guide before picking dates? (Making dates clearly accept `"Flexible"` helps, which the placeholder `"October or flexible"` already hints at.)
3. **`/discover/community` (`company.ts:44-77`):** Responsibly keeps Frontier Treks and Reaching Himalayas Center (RHC) distinct and avoids unverified percentage claims. Handoff (`"Ask about community work"` -> `/plan?purpose=community`) appropriately hides `Travel dates` and `Group size` (`trip-planner.tsx:240`). Friction: `Project or topic` is required (`maxLength={90}`), and `"Your question"` is marked `(Optional)`—so a visitor who just types `"Bhotkhola"` gets a bare one-line email `"I would like to learn more about Bhotkhola."`
4. **`/discover/partnerships` (`company.ts:79-108`):** Thoughtful B2B/club/church framing (`"Start a partner enquiry"` -> `/plan?purpose=partner`). Friction: (a) the **Group planning sheet PDF** is _hidden_ for `purpose="partner"` (`plan/page.tsx:171`: `{(!purpose || purpose.key === "custom") && ...}`), even though walking clubs, agencies, and fellowships are prime users for a printable group planning brief; (b) B2B partners often paste multi-paragraph group briefs, making them the #1 group exposed to the `mailto:` 2,000-character truncation hazard!
5. **`/discover/beyond-nepal` (`company.ts:110-139`) & `/discover/planning-notes` (`company.ts:141-178`):** Both link to `/plan?purpose=custom` **without passing context** (e.g., `?purpose=custom&idea=Beyond+Nepal` or destination-specific links for India, Tibet, Bhutan, Pakistan, Bhotkhola, Mardi Himal, Homestay, or Kathmandu Valley walk). A visitor reading the Bhutan section and clicking `"Enquire about a destination"` lands on a completely blank `"Plan a custom trip"` form with zero memory of what they were just reading!

### 4.8 Path H: Trip Planner (`/plan`) & Printable Group Planning Sheet (`collateral/planning-brief.html`)

_Files: `apps/web/src/app/(site)/plan/page.tsx`, `trip-planner.tsx`, `collateral/planning-brief.html`_

1. **Disconnect between `planning-brief.html` and `/plan`:** Look at the fields in `collateral/planning-brief.html`:
   - _Pick two routes to compare_ (`First choice or region`, `Another option`, `What would you most like to see or do?`)
   - _Count your days in Nepal_ (`Earliest arrival`, `Latest departure`, `Days available for the route`, `Days to keep free for changes`)
   - _Describe your group_ (`Your name`, `Number of travellers`, `Recent walks or climbs, including the longest day on foot`, `Preferred pace, rest days and any support`)
   - _What would help you decide?_ This worksheet asks **dramatically sharper qualification questions** than `/plan` (especially **buffer days for flight/weather delays** and **recent walks/climbs + longest day on foot**), yet:
   - It is only linked in one low-key spot on `/plan` (hidden on mobile until below the form, and hidden completely on `/saved`, `/trips`, `/pages/travel-guide`, and `/discover/partnerships`).
   - It has **no contact details** (no Frontier Treks email, phone, or website URL!) printed inside `collateral/planning-brief.html` (`lines 191-198`)! If someone prints the 1-page PDF to fill out around a kitchen table or club meeting, they have to go back online to look up how to contact Frontier Treks!
2. **All Step 1 / Step 2 `/plan` issues:** Summarized in Section 3.2 (uneditable `<pre>`, `"Review & send"` mismatch, webmail friction, missing copy-email & subject, `mailto:` 2,000-char overflow, generic subject line, `"comparing these trips"` pre-fill, silent `defaultValue="2"`, mobile layout inversion pushing `.next-steps` below the form).

---

## 5. Concrete Recommendations (Architecture-Compatible, Zero Fabricated Claims)

Every recommendation below fits Frontier Treks' **existing Next.js App Router + UI SDK + static TypeScript catalogue + `localStorage` + Payload CMS architecture**. None requires a payment gateway, booking database, backend email service, invented prices, invented reviews, or fabricated SLAs. All strictly obey the truthfulness and protected-wording boundaries in [`00-verified-context-brief.md`](./00-verified-context-brief.md).

### Priority P0 — High-Impact Fixes (Pure Copy, Logic & Existing UI Components)

1. **Fix the `RelatedTrips` ranking algorithm (`apps/web/src/app/(site)/trips/[slug]/page.tsx:40-50`):**
   - Score candidates in order: (1) explicit sister/variant routes (e.g., same peak/valley slug prefix or lightweight optional `variants?: string[]` field in `trip-model.ts`), (2) same `region` **and** same `activity`, (3) same `activity` sorted by closest `days`, (4) same `region`.
   - Result: Immediately fixes all 19 affected climb/expedition pages and surfaces direct comparison pairs (`Island Peak` <-> `Island Peak via EBC & Kongma La`, `Lobuche East` <-> `Lobuche East via Gokyo & Cho La`, `Nar Phu Valley` <-> `Nar Phu Valley via Chame`).

2. **Make Step 2 of `TripPlanner` genuinely editable, webmail-safe, and truncation-safe (`apps/web/src/components/trip-planner.tsx` & `plan/page.tsx`):**
   - Rename progress steps from `1. Details / 2. Review & send` to **`1. Build your draft / 2. Check & open in email`**, and Step 1 CTA from `"Review enquiry"` to **`"Preview email draft"`**.
   - Move a concise 1–2 line explanation (_"Nothing is sent from this website—this creates a draft you send from your own inbox"_) **above** the form on both desktop and mobile (fixing the `<=960px` `.next-steps` inversion in `site.css:1555-1563`).
   - Replace the read-only `<pre>{message}</pre>` in Step 2 with an **editable `<Textarea>`** (paired with explicit `To:` + **`Copy email`** button and dynamic `Subject:` + **`Copy subject`** button).
   - Build **dynamic subject lines** from user inputs (e.g., `Trip enquiry: Everest Base Camp — October, 2 travellers` instead of generic `"Trip enquiry"`).
   - Replace curly apostrophe `’` with plain ASCII `'` inside the generated `mailto:` string (saving 8 encoded bytes per apostrophe) and **detect encoded `mailto:` length > 1,800 characters**: when exceeded, display an honest inline alert recommending **`Copy full message`** so Outlook/Gmail cannot silently truncate long climbing CVs or partner briefs.
   - Add optional client-side webmail compose links (**`Open in Gmail`** / **`Open in Outlook web`**) alongside **`Open in email app`** and **`Copy full message`**, eliminating the #1 desktop `mailto:` dead end with zero backend code.
   - Fix the `/plan?shortlist=1` lowercase `"comparing these trips"` pre-fill: display a clean list of the imported shortlisted routes and pre-fill `Trip or destination` with the actual route names (e.g., `"Comparing: Everest Base Camp & Gokyo Lakes"`), plus a graceful note if `localStorage` is empty.
   - Remove silent `defaultValue="2"` on `Group size` (use placeholder `"e.g. 2 (or 1 for solo)"`) and add helper text above `notes` whenever a starter question is pre-filled so the prompt to share experience/pace is never hidden.
   - Reframe `.next-steps` from `"What to ask"` to **`"How planning works"`** + **`"What to include"`**, describing the actual human Kathmandu workflow cleanly without inventing any response-time guarantee.

3. **Prevent zero-result dead ends in `TripFinder` and expand search aliases (`trip-finder.tsx`, `trips/page.tsx`, `layout.tsx`):**
   - Pass the lightweight static trip metadata (54 objects — tiny client payload) into `TripFinder` so dropdown options show **live cross-filtered counts** (e.g., `Everest (16)`, `Peak climbing (5)`) and **disable zero-count options**—eliminating the 54%–84% empty-state trap while keeping progressive `<Form action="/trips">` fallback intact.
   - On `/trips`, submit/update automatically on desktop filter change (or show a live match count inside the button: **`Show 4 trips`**) and render individually removable **applied-filter chips** above results.
   - Expand `RouteSearch` aliases (`layout.tsx:26-102`) to include `"India"`, `"Bhutan"`, `"Mardi Himal"`, `"Bhotkhola"`, `"safari"`, `"wildlife"`, `"fellowship"`, `"Phurpu"`, `"Jenjen"`, `"Dawa"`, `"RHC"`, `"Business As Mission"`, and add `"EBC"` / `"ABC"` aliases to all matching routes.
   - Expand `/trips` search (`trips/page.tsx:56-68`) to also match `elevation?.feature` (so `"Imja Tse"`, `"Tharpu Chuli"`, `"Thorong La"`, `"Larkya La"`, `"Kala Patthar"` all work), `summary`, and normalized pass names (fixing `"Cho La"`).

4. **Fix `"Shortest first"` highlight distortion and clarify directory controls (`trip-directory.tsx`, `catalogue-views.tsx`, `trip-card.tsx`):**
   - Add an explicit **Sort selector** (`Featured / Classic first`, `Shortest first`, `Longest first`, `Region A–Z`) so flagship `Everest Base Camp (15d)` and `Annapurna Base Camp (12d)` aren't buried behind `VIP Everest Base Camp (11d)` and `Muztagh Ata (25d)` isn't the #1 featured expedition card.
   - Rename the layout toggle from `"Highlights / List"` to **`"Cards / Compact list"`** (eliminating ambiguity over whether `"Highlights"` filters trips).
   - Add **`trip.region`** and a **concise 1-line route differentiator** (using existing `summary` first sentence or a verified short `angle` phrase like _"Shared helicopter return from Pheriche"_ / _"Adds Gokyo Lakes & Cho La pass"_ / _"Loops back to Chame — does not visit ABC"_) to `TripCard` and `directory-list` rows so visitors can distinguish overlapping routes without pogo-sticking.

5. **Add contact details to `collateral/planning-brief.html` and link it where groups actually decide:**
   - Add Frontier Treks' verified office address (`Boudha-6, Kathmandu, Nepal`), email (`frontiertreks4@gmail.com`), phone (`+977 9851245346`), and website URL to the footer/aside of `collateral/planning-brief.html` so printed copies remain actionable offline.
   - Link `/planning-brief.pdf` on **`/saved`**, **`/discover/partnerships`**, **`/pages/travel-guide`**, and **`/plan` (including `purpose="partner"`)**—not just default/custom `/plan`.

### Priority P1 — Stronger Comparison, Suitability & Trust UX (Within Existing UI SDK)

6. **Make `<SaveTrip>` self-explanatory and upgrade `/saved` into a decision-ready comparison sheet:**
   - On Trip Detail pages and `JourneyPrints`, label the button **`Save to compare`** / **`Saved`** alongside the heart icon (fixing NN/g Icon Usability ambiguity); on dense directory cards, add a tooltip or subtle text label where layout permits.
   - Expand `/saved` (`saved-list.tsx`) to include rows for **`Listed inclusions`**, **`Usually extra`**, **`Before you go / Notes`** (surfacing `caveat` directly!), and a **per-column `"Enquire about this route"`** link alongside the top `"Compare saved trips by email"` CTA.
   - Add a **"Copy shortlist link"** button using URL query params (`/saved?trips=everest-base-camp,gokyo-lakes`) so one person can share a 2–3 trip comparison with partners, family, or a walking club without requiring user accounts or a backend database!
   - Add a `"Clear shortlist"` control (with Undo toast).

7. **Contextualize grades & surface honest `"Ask for route height"` explanations:**
   - Add a compact, accessible **Grade guide disclosure/dialog** (`@ui-sdk/react` Dialog or Popover) on `/trips`, `/saved`, and `/trips/[slug]` explaining clearly:
     - First compare **Activity** (`Trekking` = walking trails/passes; `Peak climbing` = glacier/snow/rope summits; `Expedition` = multi-week 6,800–8,800 m climbs; `Helicopter tour` = scenic flight).
     - Legacy labels (`Moderate` / `Difficult`) are broad operator groupings—always verify daily walking hours, sleeping elevations, rest days, and trail vs. tented camping with Kathmandu.
   - Replace the bar-chart icon on `By air` and `Confirm` with an appropriate icon (`Plane`/`HelpCircle`) or label.
   - On the 12 routes showing `Ask for route height`, add a brief note on the trip detail page explaining that exact high-point elevation depends on the confirmed viewpoints/camps for the traveler's dates.

8. **Turn `/pages/travel-guide` and `/regions/[region]` into interactive decision bridges:**
   - Add inline links in `apps/web/src/cms/seed.ts` (Travel Guide) from mentioned routes (_Poon Hill_, _Langtang Valley_, _Annapurna Circuit_, _Manaslu Circuit_, _Upper Mustang_) directly to their trip/region pages or filtered `/trips` views.
   - On `Everest` and `Annapurna` regional guides, add 1-click **"Compare popular routes"** links (using the shareable `/saved?trips=...` route or filtered directory view) and upgrade `"Start with this question"` inside `.guide-question` to a clear `.cta` button with email-draft scent.
   - Pass contextual query params from `/discover/beyond-nepal` (`?purpose=custom&idea=Beyond+Nepal`) and `/discover/planning-notes` (`?purpose=custom&idea=Custom+Nepal+itinerary`) into `/plan` so the planner remembers what the user was just reading.
   - Keep a compact **"Plan a trip"** CTA visible on small mobile viewports (`<=500px`)—either as a condensed header action or a clean contextual CTA at the top of the mobile menu rather than the bottom.

9. **Reconcile the two enquiry CTAs on `/trips/[slug]` and add `"Price: On request"` visibility above the fold:**
   - Keep `"Enquire about this trip"` (or `"Plan this trip — email draft"`) in the hero and display a subtle line directly beneath `detail-actions`: _"Price on request · Prepares an email draft to our Kathmandu team (no online payment)."_
   - Distinguish the sidebar's `"Ask the team"` prompt visually as a route-specific starter question (`"Or start with this route question →"`), so visitors see _why_ that question gets pre-filled into Step 1.

### Priority P2 — Operator-Dependent Inputs & Future Upgrades (Require Operator Sign-Off First)

_Do **not** ship these until confirmed in writing by Frontier Treks (`docs/build-handoff.md` / `00-verified-context-brief.md`):_

1. **Domain-matched business email (`@frontiertreks.com`):** Transitioning from `frontiertreks4@gmail.com` to a verified custom-domain address (e.g., `plan@frontiertreks.com` or `info@frontiertreks.com`) with proper SPF/DKIM/DMARC authentication directly eliminates the 75%–85% free-email trust gap and reduces spam-folder risk on replies.
2. **Verified structured suitability metadata for all 54 routes:** Obtain operator sign-off to populate verified fields for: (a) **Best seasons** (Spring / Autumn / Monsoon rain-shadow / Winter), (b) **Accommodation style** (Teahouse lodges / Tented camping / Mixed), (c) **Recalibrated 4- or 5-tier difficulty scale** separating trekking stamina from technical climbing skill (resolving `Three Passes` / `Muztagh Ata` / `ABC via Poon Hill` / `Kanchenjunga` inconsistencies), (d) **12 unresolved route heights** (`docs/elevations.md`), and (e) **typical daily walking hours & acclimatization nights**. Once verified, add Season, Accommodation Style, and calibrated Difficulty filters to `TripFinder` and `/saved`.
3. **Optional authenticated backend enquiry delivery (future phase):** If Frontier Treks later approves a server-side transactional email provider (with automatic copy-to-sender email and anti-spam protection), offer **both** direct one-click submission ("Send now & email me a copy") **and** the editable `mailto:` / copy option—preserving user record-keeping while removing `mailto:` friction completely.

---

## 6. Limitations & Conflicting Evidence

1. **E-commerce / OTA UX benchmarks vs. bespoke Kathmandu guiding:** Baymard Institute's quantitative statistics (e.g., 80% PLP flaws, 20%–28% missing applied filters, 15% single-select failure) and Expedia's _Path to Purchase_ (71 days / 303 minutes) come primarily from large-scale e-commerce, OTAs, and mass-market tour booking sites. Bespoke Himalayan operators carry smaller catalogues (54 routes vs. thousands of SKUs) and rely far more heavily on direct human trust than on algorithmic ratings or instant availability tickers. Applying OTA patterns blindly (such as aggressive urgency banners or fake review stars) would **harm** Frontier Treks' credibility.
2. **Conflicting evidence on `mailto:` usability across devices:** While desktop usability research highlights high breakage for webmail users relying on `mailto:` links, **mobile** usability testing shows `mailto:` often performs smoothly because iOS and Android bind default mail apps cleanly—and Litmus data confirms Apple Mail and mobile apps represent a large share of opens (though Apple Mail Privacy Protection inflates open-share percentages). This conflict is precisely why a **hybrid Step 2** (editable text + `mailto:` + one-click Copy + direct Gmail/Outlook web compose links + plain-text address) is safer than either pure `mailto:` or removing `mailto:` altogether.
3. **Multi-step wizard vs. short single-screen form:** Bespoke travel agencies often use 3–4 step interactive wizards ("Vibe -> Logistics -> Budget -> Contact") to lower initial intimidation, whereas Baymard and NN/g warn that unnecessary pagination adds interaction cost when a form only asks for 4–5 fields. For Frontier Treks' **client-side draft builder**, keeping Step 1 to a compact 4–5 field single screen (plus optional 1-line experience/pace field) and Step 2 to an editable review/send screen strikes the optimal balance—avoiding wizard bloat while keeping the GOV.UK "Check answers" safety net.
4. **Multi-select vs. single-select filters on a 54-trip catalogue:** Baymard recommends multi-select `'OR'` filters across large catalogues, yet on a 54-trip catalogue where 84% of 3-filter combinations already yield zero results, overly complex multi-select filter drawers can clutter mobile screens. The highest-ROI compromise for Frontier Treks' current catalogue size is **cross-filtered single-selects with live counts + zero-count disabling** (and allowing `"Any"` / `"All"` clearly), reserving multi-select checkboxes for Activity or Duration only if verified Season/Style filters are added later.
5. **Unresolved operator source gaps:** Twelve routes lack verified high-point elevations (`null`), 41 routes carry active caveats due to legacy itinerary/cost contradictions, and no route currently has operator-verified pricing, fixed dates, certified guide credentials, or live availability. No UX redesign can fully substitute for operator sign-off on those underlying trip facts; until confirmed, transparent caveats and honest _"Ask Kathmandu"_ microcopy remain essential safeguards rather than mere stopgaps.

---

## References

### UX Research & Design Standards

- **Baymard Institute — Travel Accommodations & Travel Tours UX:** [Travel UX Research Overview](https://baymard.com/research/travel) & [Travel Tours & Experience Booking UX](https://baymard.com/blog/travel-tours)
- **Baymard Institute — Product Lists, Filtering & Forms:** [Product Lists & Filtering UX](https://baymard.com/research/product-lists), [How to Design 'Applied Filters'](https://baymard.com/blog/how-to-design-applied-filters), [Allow Combining Multiple Filter Values ('OR' Logic)](https://baymard.com/blog/allow-combining-multiple-filter-values)
- **Nielsen Norman Group (NN/g) — Decision-Making & Comparison:** [Comparison Tables for Products, Services, and Features](https://www.nngroup.com/articles/comparison-tables/), [Choice Overload](https://www.nngroup.com/articles/choice-overload/), [Simplicity Wins over Abundance of Choice](https://www.nngroup.com/articles/simplicity-wins/), [Pogo-Sticking](https://www.nngroup.com/articles/pogo-sticking/), [Clean the Sludge from Decision-Making Workflows](https://www.nngroup.com/articles/decision-making-workflows/)
- **Nielsen Norman Group (NN/g) — Contact, Icons & Shortlists:** ['Contact Us' Page Guidelines](https://www.nngroup.com/articles/contact-us-pages/), [Icon Usability](https://www.nngroup.com/articles/icon-usability/), [Save for Later & Wishlists](https://www.nngroup.com/articles/wishlist-save-for-later/)
- **GOV.UK Design System:** [Check Answers Pattern](https://design-system.service.gov.uk/patterns/check-answers/)
- **IETF Standards Track:** [RFC 6068 — The 'mailto' URI Scheme](https://www.rfc-editor.org/rfc/rfc6068) (obsoleting [RFC 2368](https://www.rfc-editor.org/rfc/rfc2368))

### Travel Market, Email & Trust Research

- **Expedia Group (with Luth Research):** [Path to Purchase: Uncovering How Travelers Plan and Book](https://advertising.expediagroup.com/en-us/resources/research-insights/)
- **Adventure Travel Trade Association (ATTA):** [Adventure Travel Research & Market Insights](https://www.adventuretravel.biz/)
- **Litmus:** [Email Client Market Share](https://www.litmus.com/email-client-market-share/)
- **Email Domain Credibility Studies:** Verisign / 451 Research Small Business Email Credibility Survey (85% custom-domain credibility / 82% higher reply likelihood) and GoDaddy Small Business Consumer Trust Surveys (~75% domain-email trust baseline).

### Adventure & Bespoke Travel Operator Benchmarks

- **Himalayan Trekking & Mountaineering Grading / Comparison:** [KE Adventure Travel — Trip Grades](https://www.keadventure.com/trip-grades), [Mountain Kingdoms — Trek Grades](https://www.mountainkingdoms.com/trek-grades), [Exodus Adventure Travels — Activity Levels](https://www.exodus.co.uk/activity-levels), [Jagged Globe — Expedition & Trek Grades](https://www.jagged-globe.co.uk/exp/grades), [World Expeditions](https://www.worldexpeditions.com/), [Much Better Adventures](https://www.muchbetteradventures.com/), [Intrepid Travel](https://www.intrepidtravel.com/), [Adventure Consultants](https://www.adventureconsultants.com/)
- **Consultative / Non-Instant-Checkout Bespoke Travel Flows:** [Audley Travel](https://www.audleytravel.com/), [Jacada Travel](https://www.jacadatravel.com/), [Scott Dunn](https://www.scottdunn.com/), [Wild Frontiers](https://www.wildfrontierstravel.com/)

### Frontier Treks Repository Sources Audited

- [`docs/research/00-verified-context-brief.md`](./00-verified-context-brief.md)
- `apps/web/src/app/(site)/page.tsx`, `layout.tsx`, `site.css`, `field-guide.css`, `journeys.css`
- `apps/web/src/app/(site)/trips/page.tsx`, `trips/[slug]/page.tsx`, `regions/[region]/page.tsx`, `saved/page.tsx`, `plan/page.tsx`, `discover/[slug]/page.tsx`, `pages/[slug]/page.tsx`
- `apps/web/src/components/trip-hero.tsx`, `trip-finder.tsx`, `journey-prints.tsx`, `region-index.tsx`, `trip-directory.tsx`, `catalogue-views.tsx`, `trip-card.tsx`, `route-facts.tsx`, `saved-trips.tsx`, `saved-list.tsx`, `trip-planner.tsx`, `site-navigation.tsx`, `route-search.tsx`, `page-article.tsx`
- `apps/web/src/lib/regions.ts`, `trips.ts`, `treks.ts`, `climbs.ts`, `expeditions.ts`, `route-elevation.ts`, `company.ts`, `apps/web/src/cms/seed.ts`
- `collateral/planning-brief.html`
