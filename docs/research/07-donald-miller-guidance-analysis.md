# Frontier Treks — Independent Messaging, Architecture & Conversion Analysis via Donald Miller’s Broader Published Guidance

**Role:** Independent Donald Miller Messaging Analyst  
**Scope:** Full brand messaging, website architecture, CTA hierarchy, cognitive load, trust/authority, transitional asset, and enquiry-experience audit of Frontier Treks (`frontiertreks.com` foundation codebase and collateral) evaluated through Donald Miller’s broader published guidance beyond SB7 alone — specifically _Marketing Made Simple_ (with Dr. J.J. Peterson, 2020), _Business Made Simple_ (2021), _How to Grow Your Small Business_ (2023), _Coach Builder_ (2024), and official StoryBrand / Business Made Simple publications.  
**Baseline Grounding:** All factual claims strictly obey [00-verified-context-brief.md](./00-verified-context-brief.md). No testimonials, ratings, prices, summit counts, licences, response-time promises, or donation percentages are invented.

---

## Executive Summary

Frontier Treks’ website foundation has unusually strong visual restraint, honest route data, and practical mountain sensibility — qualities most Nepal trekking sites lack. Evaluated through Donald Miller’s broader published guidance, however, **the site currently functions as an understated editorial field catalogue rather than a clear, reassuring path from curiosity to enquiry.**

Five structural findings stand out:

1. **The homepage fails the 5-Second Grunt Test.** The only brand-level positioning statement on `/` is hidden from sighted users inside `<h1 className="sr-only">` ([trip-hero.tsx](../../apps/web/src/components/trip-hero.tsx#L91-L93)). Above the fold, visitors see a rotating 4-slide single-trip carousel (`Everest Base Camp`, `Annapurna Base Camp`, `Mera Peak`, `Upper Mustang`) whose primary hero button (`Explore trek →`) sends them to one trek rather than explaining what Frontier Treks offers, what planning headaches it removes, or how to start a trip conversation.
2. **Primary CTA dilution is site-wide.** At least **13 distinct inquiry labels** and **5 non-inquiry navigation/search actions** share the exact same `.cta` pill styling ([site.css](<../../apps/web/src/app/(site)/site.css#L116-L134>)). In Miller’s _Marketing Made Simple_ hierarchy, when `"Explore trek"`, `"Search trips"`, `"Read the travel guide"`, `"Design a custom trip"`, and `"Plan a trip"` look identical, the visitor’s eye cannot identify the single decisive action.
3. **Two critical trust-building wireframe sections are absent on `/`:** **Stakes** (what goes wrong when a Himalayan route is poorly paced, mismatched to experience, or quoted opaquely) and **The Plan** (a simple 3-step **Process Plan** showing how an `"On request"` enquiry becomes a confirmed trek, paired with an honest **Agreement Plan** removing fear of spam, hidden costs, or high-pressure sales).
4. **Frontier Treks already owns three strong Transitional CTA assets — but hides or undersells all three.** The 1-page printable **Group Planning Sheet PDF** ([planning-brief.html](../../collateral/planning-brief.html)) is buried exclusively on `/plan` (where visitors are _already_ filling out an enquiry form) and lacks Frontier Treks’ contact details on the printed sheet itself. Meanwhile, **Saved Trips Comparison** (`/saved`) is tucked behind an unlabeled heart icon, and the **Travel Guide** promo strip (`"Before you set out"`) gives zero reason to click.
5. **Cognitive load spikes from two opposite copy habits:** poetic/insider geography (e.g., `"If you had an extra day, would you spend it in Ghandruk..."` and `"Imja Tse"`) and detached third-person "reporter voice" (`"Frontier Treks describes..."`, `"He recalls..."`, `"Check that the company named on the agreement matches..."`) that makes the company sound wary of itself instead of speaking as a steady, transparent Guide.

At the same time, **Donald Miller’s commercial playbook requires deliberate restraint here.** High-altitude trekking and mountaineering cannot be sold with manufactured scarcity, aggressive 6-email drip pressure, gated PDF lead traps (with no CRM backend), or generic American SaaS copy. The goal is to **graft Miller’s clarity, hierarchy, and risk-reducing structure onto Frontier Treks’ quiet Himalayan craft** — without turning a principled Kathmandu guiding team into an infomercial.

---

## 1. Donald Miller’s Broader Published Framework: Primary-Source Synthesis

While _Building a StoryBrand_ (2017) introduced the 7-part narrative framework (SB7), Donald Miller’s subsequent books and Business Made Simple / StoryBrand teachings operationalize those ideas into concrete website architecture, sales funnels, positioning statements, and inquiry conversations:

| Concept | Primary Published Source(s) | Core Operational Rule |
| :-- | :-- | :-- |
| **Survival, Calorie Conservation & "If You Confuse, You Lose"** | _Building a StoryBrand_ (Miller, HarperCollins Leadership, 2017); _Business Made Simple_ (Miller, HarperCollins Leadership, 2021); [Business Made Simple](https://businessmadesimple.com) | The human brain filters every website for survival/thriving while conserving mental calories. Fighting the **"curse of knowledge"** means replacing insider terminology and cleverness with plain-spoken clarity ("Cute and clever language is almost always the enemy of clarity"). |
| **The Bowling Ball Analogy** | _Building a StoryBrand_ (2017); _Business Made Simple_ / StoryBrand talks | Handing a visitor too many competing facts, links, or messages at once is like tossing them multiple bowling balls — they drop everything and leave. Sequence one clear idea per visual band. |
| **The 5-Second Grunt Test** | _Building a StoryBrand_ (2017); _Marketing Made Simple_ (Miller & J.J. Peterson, HarperCollins Leadership, 2020, Ch. 5); [StoryBrand](https://storybrand.com) | Within 5 seconds above the fold, a stranger must answer: **(1) What do you offer? (2) How will it make my life better? (3) What do I need to do to buy it / get started?** |
| **The Brand One-Liner** | _Marketing Made Simple_ (2020, Ch. 4: _Create Your One-Liner_); _How to Grow Your Small Business_ (Miller, HarperCollins Leadership, 2023); [Business Made Simple](https://businessmadesimple.com) | A concise, repeatable 3-part narrative (**Problem -> Solution -> Result**) answering _"What do you do?"_ Naming the customer’s friction first opens a story loop; the solution and positive outcome close it. |
| **The 3-Stage Relationship & 5-Part Sales Funnel** | _Marketing Made Simple_ (2020, Part I Ch. 2 & Part II Ch. 4–9) | Maps buyer trust across **Curiosity -> Enlightenment -> Commitment** via five assets: (1) One-Liner, (2) Wireframed Website, (3) Lead Generator / Transitional Asset, (4) Nurture Emails, (5) Sales Emails. |
| **The Website Wireframe & Anti-Distraction Rules** | _Marketing Made Simple_ (2020, Ch. 5: _A Wireframed Website That Works_) | Treat the homepage as a structured narrative path, not an art gallery. **Keep top navigation minimal; avoid auto-rotating hero carousels/sliders** that fragment the headline. Sequence: **Header/Hero -> Stakes -> Value Proposition (3-item Value Stack) -> Guide (Empathy + Authority) -> The Plan -> Explanatory Paragraph -> (Optional Video / Price Choices) -> Lead Generator -> Junk Drawer Footer.** |
| **Direct vs. Transitional CTAs & Consistent Repetition** | _Building a StoryBrand_ (2017); _Marketing Made Simple_ (2020, Ch. 5–6) | Separate the **Direct CTA** ("Marry me" — explicit action verb, contrasting high-visibility style, placed top-right in header, center above the fold, and repeated down the page with **identical wording**) from **Transitional CTAs** ("Date me" — low-commitment, value-first guides/worksheets for the majority not ready to commit on visit one). Avoid vague primary labels like _"Learn more"_. |
| **Process Plan vs. Agreement Plan** | _Building a StoryBrand_ (2017); _Marketing Made Simple_ (2020, Ch. 5); _Coach Builder_ (Miller, HarperCollins Leadership, 2024) | Buying high-stakes services requires crossing a gap of fear and risk. A **3-step Process Plan** removes logistical fog; an **Agreement Plan** explicitly neutralizes buyer anxieties (no hidden costs, no pressure, clear written terms). Showing a clear plan is itself a powerful signal of authority. |
| **Guide Posture (Empathy + Competence) & Consultative Conversations** | _How to Grow Your Small Business_ (2023); _Coach Builder_ (2024, [coachbuilder.com](https://coachbuilder.com)); _Marketing Made Simple_ (2020, Ch. 7–9) | Insecure brands brag about themselves; confident Guides diagnose the customer’s problem first, summarize their goals back accurately, offer a clear path, and follow up with helpful clarity rather than ambiguity. |

---

## 2. Comprehensive Audit of Frontier Treks Through Donald Miller’s Lens

### 2.1 The 5-Second Grunt Test on `/` (Above the Fold)

**Evidence inspected:** [page.tsx](<../../apps/web/src/app/(site)/page.tsx#L25-L44>), [trip-hero.tsx](../../apps/web/src/components/trip-hero.tsx#L20-L121), [site-navigation.tsx](../../apps/web/src/components/site-navigation.tsx#L211-L243).

What a sighted first-time visitor sees in the first viewport on `/`:

- **Header:** `Frontier Treks` wordmark, `Destinations ▾`, `Activities ▾`, `About us ▾`, `Travel guide`, Search icon, Heart icon, and a white pill button: **`Plan a trip ↗`**.
- **Hero slide 1 (default):** Full-bleed illustration of Khumbu; eyebrow `Everest region, Nepal`; oversized visual heading `Everest / Base Camp`; 3 metadata pills (`15 days`, `5,545 m`, `Moderate`); one small line: `"Guided journeys in Nepal, planned in Kathmandu."`; dark pill button: **`Explore trek →`**; bottom-left filmstrip of 4 trips (`Everest Base Camp`, `Annapurna Base Camp`, `Mera Peak`, `Upper Mustang`) + Previous/Next arrows.
- **Hidden H1:** `<h1 className="sr-only">Trekking and climbing in Nepal with Frontier Treks</h1>` ([trip-hero.tsx](../../apps/web/src/components/trip-hero.tsx#L91-L93)) — invisible to sighted visitors!
- **Slides 2–4:** Even the single brand-level fallback line (`"Guided journeys in Nepal, planned in Kathmandu."`) **disappears** on Annapurna Base Camp, Mera Peak, and Upper Mustang, replaced by route-only captions (`"Walk from terraced hillsides into the Annapurna Sanctuary."`, `"Climb out of the Hinku Valley onto the Mera Glacier."`, `"Follow the Kali Gandaki north to the walls of Lo Manthang."`).

| Grunt Test Question | Grade | Diagnostic Finding |
| :-- | :-: | :-- |
| **1. What do you offer?** | **Fail / Partial** | Sighted visitors see a single route (`Everest Base Camp`) styled like a travel magazine feature, not a clear brand-level offer covering **54 guided treks, peak climbs, and Himalayan expeditions** planned directly in Kathmandu (plus custom private/group trips). Hiding the real `<h1>` in `.sr-only` strips the page of its brand anchor. |
| **2. How will it make my life better?** | **Fail** | Nowhere above the fold does Frontier Treks state the problem it solves or the benefit to the traveler — e.g., planning a realistic, well-paced itinerary directly with a Kathmandu guiding team instead of guessing at altitude profiles, permits, or fixed-group schedules. |
| **3. What do I need to do to get started?** | **Split / Confused** | Header top-right says **`Plan a trip ↗`** (strong placement!), while the center-stage hero button says **`Explore trek →`** (which opens only the EBC page, not `/plan` or `/trips`), and directly below the hero sits **`Search trips`**. Three distinct `.cta` buttons compete inside the opening 900px of scroll. |

**Carousel critique (_Marketing Made Simple_, Ch. 5):** Miller specifically warns against homepage hero sliders because rotating slides force visitors to process multiple unrelated offers in the highest-value real estate. While Frontier Treks’ hero carousel is manual rather than aggressively auto-advancing, it still commits the core messaging error: **putting four individual products where the company’s single clear value proposition belongs.**

---

### 2.2 Homepage (`/`) Wireframe Audit vs. _Marketing Made Simple_

Comparing the current band order on [page.tsx](<../../apps/web/src/app/(site)/page.tsx>) against Donald Miller & J.J. Peterson’s _Marketing Made Simple_ wireframe reveals clear structural gaps:

| _Marketing Made Simple_ Section | Current Status on Frontier Treks `/` | Assessment |
| :-- | :-- | :-- |
| **1. Clean Header + Single Direct CTA** | `SiteNavigation` has 3 mega-menus (`Destinations`: 14 links + image card; `Activities`: 6 links + card; `About us`: 5 links + card), `Travel guide`, Search, Saved heart, and `Plan a trip ↗`. | **Mixed.** Top-right `Plan a trip ↗` is in the exact right position. However, putting `"All trips ↗"` inside the **`About us`** dropdown ([site-navigation.tsx](../../apps/web/src/components/site-navigation.tsx#L116-L120)) is a clear structural slip, and 14 items in `Destinations` creates unnecessary calorie burn. |
| **2. Hero / Above the Fold** | 4-slide single-trip carousel (`TripHero`), `sr-only` H1, route-specific CTA (`Explore trek`). | **Weak.** Fails Grunt Test; no visible brand headline, no One-Liner/benefit subhead, no Direct CTA in the hero. |
| **3. Stakes (The Problem / Cost of Getting It Wrong)** | **Missing on `/`.** (Stakes only appear indirectly inside `/pages/travel-guide` and trip caveats.) | **Major gap.** Travelers planning a Nepal trek or 6,000m+ climb carry real anxieties: bad acclimatization schedules, opaque pricing/exclusions, mismatched group pace, and uncertainty over who will actually guide them. Naming these calmly creates instant empathy and relevance. |
| **4. Value Proposition / 3-Item Value Stack** | **Missing as a benefit band.** Followed immediately by `TripFinder` and `"Three ways into the Himalayas"` ([journey-prints.tsx](../../apps/web/src/components/journey-prints.tsx)) — 3 poetic route spotlights (`"Around the range"`, `"Between two valleys"`, `"Up the southwest ridge"`). | **Missed opportunity.** `JourneyPrints` shows 3 specific routes, not 3 clear customer benefits (e.g., _Direct Kathmandu planning_, _Paced around your group_, _Written, itemised quotes before you commit_). |
| **5. The Guide (Empathy + Authority)** | `"Meet us in Kathmandu"` ([page.tsx](<../../apps/web/src/app/(site)/page.tsx#L122-L166>)) appears near the bottom. Opens with: _"If you had an extra day, would you spend it in Ghandruk or use it to break up a long walk?"_ Paragraph 2 mentions Phurpu AB (1989 Island Peak), Bhotkhola schooling/training, and _"Business As Mission"_. | **Underperforming.** Opens with an insider place-name riddle (`Ghandruk`) instead of plain empathy; buries the 1989 founding/guiding roots in paragraph 2; contains **no Direct CTA** (only 4 text links taking visitors _away_ from enquiring). |
| **6. The Plan (3-Step Process + Agreement Plan)** | **Completely missing on `/`.** | **Highest-leverage gap on the entire site.** Because every route shows `Price: On request` and there is no online checkout, visitors need a visible 3-step roadmap showing how simple, transparent, and low-pressure it is to plan with Frontier Treks. |
| **7. Explanatory Paragraph** | **Absent on `/`.** Spread across `/pages/about`, `/discover/*`, and meta descriptions. | **Moderate gap.** A concise, grounded 1-paragraph summary lower on `/` would anchor SEO (Nepal trekking, peak climbing, Himalayan expeditions, Kathmandu team, private/group planning) and reassure methodical readers. |
| **8. Lead Generator / Transitional CTA** | `"Before you set out"` -> `"Read the travel guide →"` ([page.tsx](<../../apps/web/src/app/(site)/page.tsx#L167-L180>)). | **Undersold & misallocated.** Gives zero preview of what the Travel Guide solves, while the actual 1-page **Group Planning Sheet PDF** is hidden exclusively on `/plan` and the **Saved Shortlist** is never introduced on `/`. |
| **9. Junk Drawer Footer** | `"Where will you go next?"` -> `"Design a custom trip ↗"` (`/plan?purpose=custom`), followed by address, Explore nav, `Plan a trip ↗` (`/plan`), `Custom itineraries` (`/discover/planning-notes`), email/phone, and `Business partnerships ↗`. | **Good foundation, inconsistent CTAs.** Clean layout, real Boudha address/phone/email, and restrained links — marred by three overlapping planning labels (`Design a custom trip`, `Plan a trip`, `Custom itineraries`) stacked together. |

---

### 2.3 Full-Site CTA Consistency & Visual Hierarchy Audit

Donald Miller teaches two strict CTA rules (_Building a StoryBrand_; _Marketing Made Simple_, Ch. 5):

1. **Repeat the same Direct CTA phrasing consistently** so the customer builds instant muscle memory for how to buy or start.
2. **Visually separate your Direct CTA from browsing and Transitional CTAs** so every page has one unmistakable primary button.

Currently, Frontier Treks uses **at least 18 distinct CTA button/link labels** across the site, and applies the **same primary `.cta` dark/inverted pill class** to browsing actions, search submits, editorial reading, custom enquiries, guide enquiries, community enquiries, and form previews:

| Page / Component | Current Label | Target Route | Current Class | Miller Role Conflict |
| :-- | :-- | :-- | :-- | :-- |
| Header ([site-navigation.tsx](../../apps/web/src/components/site-navigation.tsx#L232-L238)) | `Plan a trip ↗` | `/plan` | `.cta .header-cta` | **Good Direct CTA** — right spot, clear verb. |
| Homepage Hero ([trip-hero.tsx](../../apps/web/src/components/trip-hero.tsx#L75-L82)) | `Explore trek →` / `Explore climb →` | `/trips/[slug]` | `.cta .hero-cta` | **Conflict:** Primary pill used for single-route browsing instead of Direct CTA. |
| Homepage Trip Finder ([trip-finder.tsx](../../apps/web/src/components/trip-finder.tsx#L98-L101)) | `Search trips` | `/trips?...` | `.cta .finder-submit` | Utility filter submit styled identically to primary Direct CTA. |
| Homepage Journey Prints ([journey-prints.tsx](../../apps/web/src/components/journey-prints.tsx#L68-L75)) | `Explore trek ↗` / `Explore expedition ↗` | `/trips/[slug]` | `.cta` | Route-browsing link styled identically to Direct CTA. |
| Homepage Travel Guide strip ([page.tsx](<../../apps/web/src/app/(site)/page.tsx#L172-L178>)) | `Read the travel guide →` | `/pages/travel-guide` | `.cta` | **Transitional CTA** disguised as a Direct CTA. |
| Global Footer Invite ([layout.tsx](<../../apps/web/src/app/(site)/layout.tsx#L167-L173>)) | `Design a custom trip ↗` | `/plan?purpose=custom` | `.cta` | **Label drift:** Implies _only_ custom trips (narrower than `Plan a trip`), while column 3 repeats `Plan a trip ↗` right below it. |
| Footer Col 3 ([layout.tsx](<../../apps/web/src/app/(site)/layout.tsx#L211-L223>)) | `Plan a trip ↗` + `Custom itineraries` | `/plan` & `/discover/planning-notes` | `.footer-plan` & link | Competes with `Design a custom trip` right above it. |
| Trip Directory Empty State ([trips/page.tsx](<../../apps/web/src/app/(site)/trips/page.tsx#L130-L136>)) | `Plan a custom trip →` | `/plan?purpose=custom&...` | `.text-link` | Third variation of `"Plan / Design a custom trip"`. |
| Trip Detail Hero ([trips/[slug]/page.tsx](<../../apps/web/src/app/(site)/trips/[slug]/page.tsx#L81-L87>)) | `Enquire about this trip ↗` | `/plan?trip=[slug]` | `.cta` | Shifts verb from `"Plan"` to `"Enquire about"`. |
| Trip Detail Sidebar ([trips/[slug]/page.tsx](<../../apps/web/src/app/(site)/trips/[slug]/page.tsx#L180-L189>)) | `Ask the team ↗` (+ trip question) | `/plan?trip=[slug]` | `.route-question` | Great contextual prompt, but opens the _exact same_ `/plan?trip=[slug]` URL as `"Enquire about this trip"` with a completely different label. |
| Regional Guide Aside ([regions/[region]/page.tsx](<../../apps/web/src/app/(site)/regions/[region]/page.tsx#L118-L124>)) | `Start with this question →` | `/plan?region=[name]` | `.text-link` | Clever/gentle, but weak visual contrast and different phrasing again. |
| Saved Shortlist ([saved-list.tsx](../../apps/web/src/components/saved-list.tsx#L60-L67)) | `Ask about this trip →` / `Compare by email →` | `/plan?shortlist=1` | `.cta` | `"Compare by email"` is actually quite clear mechanically, though inconsistent with `"Plan a trip"`. |
| CMS Pages ([page-article.tsx](../../apps/web/src/components/page-article.tsx#L99-L101)) | `Plan a trip ↗` | `/plan` | `.cta` | Matches Header — good! |
| Discovery: Team ([company.ts](../../apps/web/src/lib/company.ts#L40-L41)) | `Ask about your guide ↗` | `/plan?purpose=guide` | `.cta` | 5 discovery pages use 5 completely different button verbs (`Ask about...`, `Start a...`, `Enquire about...`, `Request a...`), all routing into `/plan`. |
| Discovery: Community ([company.ts](../../apps/web/src/lib/company.ts#L75-L76)) | `Ask about community work ↗` | `/plan?purpose=community` | `.cta` | Same. |
| Discovery: Partnerships ([company.ts](../../apps/web/src/lib/company.ts#L106-L107)) | `Start a partner enquiry ↗` | `/plan?purpose=partner` | `.cta` | Same. |
| Discovery: Beyond Nepal ([company.ts](../../apps/web/src/lib/company.ts#L137-L138)) | `Enquire about a destination ↗` | `/plan?purpose=custom` | `.cta` | Same. |
| Discovery: Planning Notes ([company.ts](../../apps/web/src/lib/company.ts#L176-L177)) | `Request a custom plan ↗` | `/plan?purpose=custom` | `.cta` | Same. |
| Planner Form ([trip-planner.tsx](../../apps/web/src/components/trip-planner.tsx#L312-L336)) | `Review enquiry →` -> `Open email app` | client state -> `mailto:` | `.cta` | Clear step verbs, though `"Review enquiry"` could tell users more plainly they are building an email draft (`Preview email draft`). |

**Key takeaway:** In Miller’s terms, Frontier Treks has a **brand palette accent already defined in CSS (`--orange: #ce4514` / `--sun: #ff723c`)** that is barely used for conversion hierarchy, while `--primary: #142e37` is applied uniformly to every action from `"Search trips"` to `"Read the travel guide"` to `"Enquire about this trip"`. Standardizing the **Direct CTA label family** and giving Direct CTAs one unmistakable visual treatment (distinct from secondary outline/ghost browsing buttons and Transitional CTA cards) is a high-impact, zero-hype improvement.

---

### 2.4 Transitional CTAs & Value-First Assets Audit

In _Marketing Made Simple_ (Ch. 2 & Ch. 6), Miller notes that the overwhelming majority of website visitors — especially for high-consideration purchases like an international trek or mountaineering expedition — are in the **Curiosity** or **Enlightenment** stage, not yet ready to commit. Transitional CTAs earn trust by helping the visitor solve an immediate planning problem for free.

Frontier Treks already built **three unusually thoughtful transitional assets**, yet none of them are positioned where undecided visitors need them:

1. **Group Planning Sheet PDF ([planning-brief.html](../../collateral/planning-brief.html) -> `/planning-brief.pdf`):**
   - **What it actually is:** A crisp, 1-page printable A4 worksheet (`"Plan your trek in Nepal"`) helping a group pick two routes to compare, count real days in Nepal (arrival, departure, route days, buffer days), align on pace/experience, and list deciding questions _before_ asking for a quote. This is a **textbook Donald Miller Lead Generator / Transitional Asset** — genuinely useful, zero fluff, directly solving the messy pre-enquiry group-coordination problem.
   - **Current placement bug:** In [plan/page.tsx](<../../apps/web/src/app/(site)/plan/page.tsx#L171-L179>), it is shown **ONLY on `/plan`**, and ONLY when `!purpose || purpose.key === "custom"` (so it disappears on partner, guide, and community enquiries — even though walking clubs and fellowship groups on `/discover/partnerships` would love a 1-page group planning sheet!). Worse, visitors on `/`, `/trips`, `/trips/[slug]`, `/regions/[region]`, and `/pages/travel-guide` **never know it exists.**
   - **Missing return path on the PDF itself:** [planning-brief.html](../../collateral/planning-brief.html#L191-L198) ends with `"When you write to Frontier Treks..."`, **without printing Frontier Treks’ email (`frontiertreks4@gmail.com`), phone (`+977 9851245346`), Boudha office address, or website URL (`frontiertreks.com/plan`)!** Anyone who prints the sheet for a club meeting or family dinner has no contact details on the page to write back.
2. **Nepal Travel Guide ([seed.ts](../../apps/web/src/cms/seed.ts#L42-L72) -> `/pages/travel-guide`):**
   - **What it actually is:** Concise, practical advice on matching routes to available days (10 days vs 2–3 weeks), seasonal windows (spring, autumn, rain-shadow Mustang), reading beyond broad difficulty grades, and what to check in a written quote.
   - **Current framing weakness:** On `/`, it is reduced to a two-element dark band: `"Before you set out"` + `"Read the travel guide →"` ([page.tsx](<../../apps/web/src/app/(site)/page.tsx#L167-L180>)). A visitor scanning quickly has no idea whether it’s generic tourist fluff ("pack sunscreen and get a visa") or a genuinely useful decision guide for choosing between Himalayan routes.
3. **Saved Trips Side-by-Side Comparison ([saved-list.tsx](../../apps/web/src/components/saved-list.tsx) -> `/saved`):**
   - **What it actually is:** A frictionless browser-local shortlist that compares Length, named Feature Elevation, Grade, Summary, and a route-specific `"Ask the team"` prompt side-by-side, then auto-drafts a comparison enquiry to Kathmandu (`/plan?shortlist=1`).
   - **Current discoverability weakness:** Introduced only in one sentence on `/trips` (`"Save trips to compare them."`) and via unlabeled heart icons. Never highlighted on `/` as a practical way to narrow 54 routes down to 2 or 3 favorites before writing to Kathmandu.

---

### 2.5 Cognitive Load, Curse of Knowledge, Editorial Detachment & Planner Experience

#### A. Curse of Knowledge & Poetic Friction (Calorie-Burn Audit)

Miller’s calorie-conservation rule asks: _does a smart outsider have to pause and decode local jargon or literary phrasing?_ Several prominent copy spots fail this check:

- **Homepage Guide section ([page.tsx](<../../apps/web/src/app/(site)/page.tsx#L135-L139>)):**  
  _"If you had an extra day, would you spend it in Ghandruk or use it to break up a long walk?"_  
  Unless the visitor already knows Annapurna villages, `"Ghandruk"` triggers an immediate "Wait, what is that?" speed bump in the very first sentence introducing Frontier Treks!
- **Homepage Region intro ([page.tsx](<../../apps/web/src/app/(site)/page.tsx#L68-L72>)):**  
  _"From the stone steps of Ghorepani to the ice of the Baltoro Glacier..."_  
  Evocative for seasoned Himalayan readers, opaque for a first-time Nepal trekker comparing Annapurna vs. Everest.
- **Homepage Journey Prints ([journey-prints.tsx](../../apps/web/src/components/journey-prints.tsx#L11-L27)):**  
  Sub-labels `"Around the range"`, `"Between two valleys"`, and `"Up the southwest ridge"` prioritize atmospheric poetry over visitor clarity (who is this best for? trekking vs. high-pass challenge vs. technical mountaineering?).
- **About page ([seed.ts](../../apps/web/src/cms/seed.ts#L29)):**  
  _"A photographer who wants to wait for morning light and a climber heading for Imja Tse might start on the same trail."_  
  Most trekkers know `"Island Peak"`, not `"Imja Tse"`. Using `"Island Peak (Imja Tse)"` preserves authenticity without burning calories.
- **Route cards & detail facts (honesty vs. clarity):**  
  12 of 54 routes honestly display `"Ask for route height"` / `"Ask for flight profile"` due to unresolved source contradictions (per [00-verified-context-brief.md](./00-verified-context-brief.md)). Keep that honesty — never invent numbers — but ensure on trip detail pages that a brief plain note explains _why_ (`"Confirmed with your final itinerary"`), rather than leaving visitors wondering if a field is broken.

#### B. The "Detached Reporter Voice" Problem (Trust Eroder)

An unusual and crucial finding emerges when reading [company.ts](../../apps/web/src/lib/company.ts), [trips/[slug]/page.tsx](<../../apps/web/src/app/(site)/trips/[slug]/page.tsx>), and [expeditions.ts](../../apps/web/src/lib/expeditions.ts) side by side:

- On `/pages/about` ([seed.ts](../../apps/web/src/cms/seed.ts#L25)): Warm first-person Guide voice — _"We’re a team of trekking and climbing guides based in Boudha, Kathmandu."_
- On `/discover/team`, `/discover/community`, `/discover/beyond-nepal`, and `/discover/planning-notes` ([company.ts](../../apps/web/src/lib/company.ts)): Sudden shift to skeptical third-person journalism —
  - _"Frontier Treks describes Dawa’s work as a mountain guide, instructor and long-line rescue specialist."_ (line 29)
  - _"Check that the company named on the agreement matches the records you receive."_ (line 37)
  - _"Frontier Treks calls its approach 'Business As Mission'... RHC describes a vision... RHC describes supporting pupils... Frontier Treks describes setting aside part of its income..."_ (lines 48–68)
  - _"Frontier Treks lists India, Tibet, Bhutan and Pakistan as destinations for enquiries."_ (line 114)
  - _"Frontier asks about extensive climbing experience above 7,000 m."_ ([expeditions.ts](../../apps/web/src/lib/expeditions.ts#L34))
  - _"These are examples from the published itinerary. Confirm the full list and price for your departure."_ ([trips/[slug]/page.tsx](<../../apps/web/src/app/(site)/trips/[slug]/page.tsx#L134-L135>))

**Why this matters in Donald Miller’s framework:** We understand the legitimate origin of this phrasing — disciplined source attribution during foundation staging while waiting for Kathmandu operator sign-off. **However, if shipped publicly in this voice, it actively destroys Guide authority.** Customers look for a Guide who is steady, accountable, and fluent in their own operation. Reading `"Frontier Treks describes..."` on Frontier Treks’ own website creates subconscious cognitive dissonance (_"Wait — who wrote this website? Do they even trust this company?"_).

- **Fix:** Maintain strict factual boundaries (do not certify unverified licences, summit counts, or donation percentages), **while writing in a transparent, accountable first-person Guide voice** once operator confirmation is obtained — and even _before_ full credential verification, frame transparency as _our commitment to you_ (`"Happy to share current company registration, guide licences, and references with any group or club before you book"`) rather than a third-party consumer warning (`"Check that the company named on the agreement matches the records you receive"`).

#### C. Planner (`/plan`) & Email Follow-Up (`collateral/enquiry-reply.txt`) Audit

**1. The Planner Page ([plan/page.tsx](<../../apps/web/src/app/(site)/plan/page.tsx>) & [trip-planner.tsx](../../apps/web/src/components/trip-planner.tsx)):**

- **What works very well:**
  - Context carry-over! Coming from a trip, region, shortlist, or discovery purpose pre-populates the route and a genuinely intelligent starter question (e.g., _"How do you split the walk from Namche to base camp, and is there time for Kala Patthar?"_). This reduces blank-page anxiety brilliantly.
  - Direct contact fallback (email, phone, Boudha-6 address) is visible immediately alongside the form — great for travelers who prefer calling or emailing directly.
  - Clean 2-step progress indicator (`1. Details` -> `2. Review & send`).
- **Friction points through Miller’s lens:**
  - **Homework framing instead of Outcome framing:** The left column heading `"What to ask"` ([plan/page.tsx](<../../apps/web/src/app/(site)/plan/page.tsx#L162>)) tells the customer what _they_ have to remember to interrogate the operator about. Reframing this around **"How your enquiry works"** (what you share -> what our Kathmandu team reviews with you -> no commitment until you confirm) lowers cognitive load and projects calm Guide competence.
  - **Deflated pre-submit microcopy:** `"You can edit your draft after reviewing it. Nothing is sent here."` ([trip-planner.tsx](../../apps/web/src/components/trip-planner.tsx#L309-L310)). The phrase `"Nothing is sent here"` sounds slightly like a broken prototype! Framing the exact same honest mechanism as a traveler benefit — _"Next, we’ll assemble an editable email draft you send directly from your own inbox — nothing is submitted or shared automatically"_ — preserves 100% accuracy while feeling intentional and reassuring.
  - **`mailto:` friction for webmail users:** On Step 2, `"Open email app"` relies on `mailto:`. Many travelers on desktop Chrome/Edge using Gmail or Outlook Web do not have a default OS mail handler configured, so clicking `Open email app` either launches an unconfigured desktop Mail app or does nothing obvious. Providing clear secondary copy next to `"Copy message"` (e.g., _"Using Gmail or webmail? Copy the message and paste it into a new email to `frontiertreks4@gmail.com` — Subject: `Trip enquiry`"_ — plus copying or displaying the subject line explicitly!) prevents drop-off at the final inch of the funnel.
  - **Missing subject line visibility on Step 2:** The `mailto:` link sets `subject=${fields.subject}` (`Trip enquiry`, `Custom trip`, etc.), which is generic (doesn't even include the trip name!), and users who click `Copy message` don't see a suggested subject line to paste. Including the route/destination in the subject (e.g., `Planning Everest Base Camp — Frontier Treks`) aligns Step 2 directly with `collateral/enquiry-reply.txt` line 1!

**2. The Enquiry Reply Template ([collateral/enquiry-reply.txt](../../collateral/enquiry-reply.txt)):**

- **Assessment:** This 19-line template is **surprisingly well-aligned** with Donald Miller’s consultative sales guidance in _Coach Builder_ and _How to Grow Your Small Business_:
  - Mirrors back group size, dates, and the traveler’s priority in their own words (line 5 — genuine **Empathy**).
  - Answers their main question first with a specific verified detail or honest open-check note (line 7 — **Authority through competence & candor**).
  - Asks short, high-signal diagnostic questions (line 9: Kathmandu arrival/departure days, comfortable daily walking length, last long walk/climb).
  - Reduces decision paralysis with a binary fork (line 11: _"Would you prefer [first option] or [second option]..."_).
  - States the exact next step and honest non-binding boundary (lines 13–15).
- **What’s missing (Miller’s inquiry-bridge gaps):**
  1. **No clear 3-step expectation of the path to a confirmed trip** (so the traveler knows how many emails/steps stand between today and a finalized itinerary).
  2. **No explicit attachment/mention of the 1-page Group Planning Sheet** when someone is still coordinating with companions.
  3. **No gentle single-action closing prompt** (e.g., _"Reply with a quick note on those two points whenever it suits you, and I’ll put together a day-by-day outline and itemised quote for your group"_).
  4. **No lightweight, respectful follow-up protocol** if a traveler gets busy and forgets to reply (Miller notes in _Marketing Made Simple_ Ch. 7–9 that silence rarely means "no" — life interrupts — though follow-ups here must remain courteous and non-pushy, never automated spam).

---

### 2.6 Trust & Authority Without Inventing Proof

In _Building a StoryBrand_ and _Marketing Made Simple_, Donald Miller highlights four classic authority markers: **testimonials, statistics, awards, and client logos**. Under Frontier Treks’ verified boundaries ([00-verified-context-brief.md](./00-verified-context-brief.md)), **none of these can be fabricated** — no invented quotes, no made-up review scores, no unverified summit counts, and no unverified TAAN/NMA/KEEP/IFMGA badges.

Can Frontier Treks still build strong Donald Miller Guide Authority today? **Yes — through five verified, non-fabricated authority mechanisms** emphasized across _Marketing Made Simple_, _How to Grow Your Small Business_, and _Coach Builder_:

1. **Authority Through Accurate Diagnosis (Empathy = Competence):** When a brand articulates the customer’s exact hidden planning problem better than the customer could (e.g., _"A route’s maximum elevation doesn't tell you how hard the walking days feel — sleeping heights, rest days, and trail transfers do"_), the brain instinctively assigns authority to that guide.
2. **Authority Through a Clear Plan:** In Miller’s framework, chaos signals incompetence; a calm 3-step Process Plan and transparent Agreement Plan signal an experienced, trustworthy operator.
3. **Authority Through Real, Traceable Ground Presence:** A physical office in **Boudha-6, Kathmandu**, a direct Nepal phone number (`+977 9851245346`), a named founder (**Phurpu AB**, guiding career traced to Island Peak in 1989), named mountain guides (**Jenjen Lama**, **Dawa Phinjo Bhote** — pending operator confirmation of wording), and **54 documented regional routes** spanning Nepal and the greater Himalaya.
4. **Authority Through Radical Commercial Transparency ("Agreement Plan"):** Turning Frontier Treks’ existing candor into an explicit trust promise:
   - Written day-by-day outline showing sleeping heights, walking rhythm, and buffer days before you confirm.
   - Itemised written quote clearly separating inclusions and extras in a named currency.
   - Company registration, guide licences, and past references shared on request for any individual, club, or partner review.
   - Honest disclosure when route details, flights, or cross-border permits require current confirmation.
5. **Operator Proof Collection Checklist (Pre-Launch Gate — Do Not Publish Until Supplied):** To layer Miller’s traditional social proof legitimately later, the Kathmandu operator should be asked for:
   - 3–6 authentic, named client testimonials (with permission, route taken, and year — ideally covering a classic trek, a peak climb, and a custom/fellowship group).
   - Scanned copies / licence numbers for current Nepal company registration, TAAN/NMA/government tourism registrations, and guide certifications (to verify before displaying any credential claim or badge).
   - Authentic team portraits and real trail photographs (so illustrations are clearly distinguished or complemented by real people and places).
   - Verified office inbox monitoring and realistic reply-window norm (only state a response window if the team genuinely commits to it).

---

## 3. Concrete, Source-Grounded Recommendations

All draft copy below adheres strictly to verified facts in [00-verified-context-brief.md](./00-verified-context-brief.md). Items marked **[Requires operator confirmation]** must be signed off by the Kathmandu team before public launch.

### 3.1 Proposed Brand One-Liner Options (Problem -> Solution -> Result)

Following Donald Miller’s _Marketing Made Simple_ (Ch. 4) formula — **Problem -> Solution -> Result** — tailored for Frontier Treks’ restrained, authentic voice:

#### Option A — Core Brand One-Liner (Recommended Primary for Website, Bio & Team Alignment)

> **Problem:** Planning a trek or climb in the Himalayas from abroad can feel overwhelming — with unclear pacing, hidden costs, and rigid group schedules.  
> **Solution:** At Frontier Treks, our Kathmandu-based guides plan treks, peak climbs, and expeditions directly around your dates, pace, and experience.  
> **Result:** So you arrive in Nepal with a realistic itinerary, an itemised quote, and a steady local team walking beside you.

_Compact Hero Subheadline Version (19 words, fits cleanly above the fold):_

> **Guided treks, peak climbs, and Himalayan expeditions planned directly with our Kathmandu team — paced around your group, quoted clearly before you commit.**

#### Option B — Calm / Editorial Variant (Closest to Current Voice, Lower Sales Cadence)

> **Problem:** Most Himalayan itineraries look the same on paper, leaving you guessing about daily walking hours, acclimatisation days, and what a quote actually covers.  
> **Solution:** Frontier Treks connects you directly with our office in Boudha, Kathmandu to shape a Nepal trek, peak climb, or expedition around your group.  
> **Result:** You get a clear day-by-day plan and an honest local guide before you book a single flight.

#### Option C — Group, Club, Agency & Fellowship Partner One-Liner (For `/discover/partnerships` & Outreach)

> **Problem:** Organising a Himalayan journey for a club, agency, or fellowship carries high logistical stakes when ground support and responsibilities are unclear.  
> **Solution:** Frontier Treks works directly from Kathmandu to coordinate routes, permits, local guides, and written group proposals tailored to your party.  
> **Result:** So your leaders can focus on their people while every stage on the ground is agreed clearly in advance.

---

### 3.2 CTA Standardization Map (Site-Wide Visual & Copy Hierarchy)

To eliminate label drift and make the conversion path effortless across all 70+ routes, divide every interactive link into **three visually distinct tiers**:

- **Tier 1 — Direct CTA (High-Contrast Brand Accent Pill, e.g., `--orange` `#ce4514` or dedicated primary accent with white text):** Reserved **strictly** for initiating or advancing an enquiry with Kathmandu. Consistent verb root: **`Plan a trip`** (site-wide) / **`Plan this trip`** (on a specific trip/shortlist).
- **Tier 2 — Transitional CTA (Secondary Outlined Pill or Distinct Surface Card, e.g., slate border on warm paper):** Reserved for low-friction value assets (**Group Planning Sheet PDF**, **Travel Guide**, **Save & Compare Shortlist**).
- **Tier 3 — Browsing & Navigation (`.text-link`, subtle slate button, or card link):** Route exploration (`View route`, `Browse all trips`, `Search trips`) — never visually competing with Tier 1.

| Location | Current Label & Style | Recommended Tier | Recommended Label | Destination |
| :-- | :-- | :-: | :-- | :-- |
| **Global Header (Top-Right)** | `Plan a trip ↗` (`.cta`) | **Tier 1 (Direct)** | **`Plan a trip ↗`** | `/plan` |
| **Homepage Hero Primary** | `Explore trek →` (`.cta`) | **Tier 1 (Direct)** | **`Plan a trip ↗`** | `/plan` |
| **Homepage Hero Secondary** | _(none)_ | **Tier 2 / Tier 3** | **`Browse 54 routes →`** (outline/ghost) | `/trips` |
| **Homepage Trip Finder** | `Search trips` (`.cta`) | **Tier 3 (Utility)** | `Find routes` (slate secondary button, not accent pill) | `/trips?...` |
| **Homepage Journey Prints** | `Explore trek ↗` (`.cta`) | **Tier 3 (Browse)** | `View route details →` (outlined/text-link) | `/trips/[slug]` |
| **Homepage Guide / Plan Band** | _(none — only text links)_ | **Tier 1 (Direct)** | **`Plan a trip ↗`** | `/plan` |
| **Homepage Transitional Band** | `Read the travel guide →` (`.cta`) | **Tier 2 (Transitional)** | **`Download Group Planning Sheet (PDF)`** + `Read the Nepal Travel Guide →` | `/planning-brief.pdf` & `/pages/travel-guide` |
| **Global Footer Invite** | `Design a custom trip ↗` (`.cta`) | **Tier 1 (Direct)** | **`Plan a trip ↗`** (with subline: _"Catalogue route, custom itinerary, or group enquiry"_) | `/plan` |
| **Global Footer Col 3** | `Plan a trip ↗` + `Custom itineraries` | **Tier 3 (Links)** | `Custom & short trips` (`/discover/planning-notes`), `Group planning sheet (PDF)` (`/planning-brief.pdf`), email & phone _(removes duplicate `Plan a trip` right under the footer invite)_ | respective paths |
| **Trip Detail Hero** | `Enquire about this trip ↗` (`.cta`) | **Tier 1 (Direct)** | **`Plan this trip ↗`** | `/plan?trip=[slug]` |
| **Trip Detail Sidebar Box** | `Ask the team ↗` + question | **Tier 2 (Contextual prompt)** | `Ask about this route →` _(pre-fills the specific question cleanly)_ | `/plan?trip=[slug]` |
| **Regional Guide Aside** | `Start with this question →` (`.text-link`) | **Tier 1 (Direct)** | **`Plan a [Region] trip ↗`** _(with the guide question shown above as a pre-filled starter)_ | `/plan?region=[name]` |
| **Saved Shortlist (`/saved`)** | `Ask about this trip →` / `Compare by email →` (`.cta`) | **Tier 1 (Direct)** | **`Plan with this shortlist ↗`** _(subnote: "Drafts one email comparing your saved routes")_ | `/plan?shortlist=1` |
| **CMS Articles (`/pages/*`)** | `Plan a trip ↗` (`.cta`) | **Tier 1 (Direct)** | **`Plan a trip ↗`** (paired with Tier 2 PDF link on Travel Guide) | `/plan` |
| **Discovery Pages (`/discover/*`)** | 5 different `.cta` verbs | **Tier 1 (Direct)** | Standardize prefix: **`Plan a trip with our guides ↗`** (`guide`), **`Plan a partner trip ↗`** (`partner`), **`Plan a custom trip ↗`** (`planning-notes` & `beyond-nepal`), **`Ask about community work ↗`** (`community` — legitimately distinct from trip booking) | `/plan?purpose=...` |
| **Planner Submit (`/plan`)** | `Review enquiry →` -> `Open email app` | **Tier 1 (Direct)** | **`Preview email draft →`** -> **`Open in email app`** _(paired with prominent `Copy email text` button + visible subject line)_ | client state -> `mailto:` |

---

### 3.3 Homepage (`/`) Section-by-Section Wireframe Blueprint

This blueprint preserves Frontier Treks’ warm editorial design tokens (`#faf9f5` paper, `#142e37` slate, `#ce4514` terracotta/orange accent, DM Sans + Newsreader italic typography, and landscape illustrations) while fixing every Grunt Test and wireframe gap:

#### Section 1 — Clean Header Navigation

- Keep `Wordmark`, streamlined `Destinations` (group Nepal’s 9 regions cleanly from `Beyond Nepal` — or top 5 regions + `All 12 regions`), `Activities` (Trekking, Peak climbing, Expeditions, Custom & short trips), `About us` (**remove** the stray `"All trips ↗"` link from the About dropdown!), `Travel guide`, Search, Saved heart (with subtle tooltip/label `"Saved"` on desktop so visitors realize it’s a comparison shortlist), and top-right Tier 1 **`Plan a trip ↗`**.

#### Section 2 — Above-the-Fold Hero (Passes the 5-Second Grunt Test)

- **Replace the rotating single-trip carousel with a calm, static, high-craft Himalayan hero** (keeping the Khumbu panoramic illustration, or gently offering a compact "Featured routes" strip _below_ the hero rather than letting individual routes hijack the H1).
- **Visible `<h1>` (no longer `sr-only`!):**
  > **Guided treks & climbs in the _Himalayas_**  
  > _(or: **Trek and climb in Nepal, planned with guides in *Kathmandu***)_
- **Subheadline (Compact One-Liner):**
  > Tell us your dates, pace, and experience. Our team in Boudha, Kathmandu shapes a realistic day-by-day route and an itemised quote before you commit.
- **Primary + Secondary Actions:**
  - **Tier 1 Button:** **`Plan a trip ↗`** (`/plan`)
  - **Tier 3 Secondary Link/Button:** `Browse 54 routes →` (`/trips`)
- **Micro-reassurance line underneath (tiny, calm, grounded):**
  > 54 routes across Nepal & the wider Himalaya · Private, custom & group enquiries · Direct Kathmandu office

#### Section 3 — Integrated Trip Finder Bar (Retained — Practical Discovery)

- Keep [trip-finder.tsx](../../apps/web/src/components/trip-finder.tsx) tucked cleanly beneath the hero for visitors who already know their destination/activity/duration, using Tier 3 slate styling on `"Find routes"` so it doesn’t fight the hero’s Tier 1 CTA.

#### Section 4 — Stakes + 3-Pillar Value Stack _(NEW — Compact Editorial Band)_

- **Headline:** _Good mountain trips are won in the planning_
- **Short Stakes lead (2 sentences, plain empathy — no fearmongering):**
  > Too many Himalayan itineraries compress acclimatisation days, hide what a quote excludes, or lock diverse groups onto one rigid pace. We plan directly from Kathmandu so you know what each day asks of you before you book flights.
- **3-Column Value Stack (clean minimal icons + 2-line customer outcomes):**
  1. **Paced for your group** — Daily walking hours, sleeping elevations, and rest days discussed around your experience and schedule.
  2. **Clear, itemised quotes** — Written breakdown of permits, lodges, transfers, guide/porter support, and extras before you confirm.
  3. **Direct local team** — Speak directly with our office in Boudha, Kathmandu — whether you’re planning a classic trek, a 6,000 m climb, or a custom visit.

#### Section 5 — "Three Ways Into the Himalayas" + "Choose Your Region" _(Refined Discovery)_

- Keep both signature visual modules ([journey-prints.tsx](../../apps/web/src/components/journey-prints.tsx) & `RegionIndex`) — they are visually compelling and match how adventure travelers actually dream and explore.
- **Copy tweaks to cut calorie burn:**
  - In `JourneyPrints`, change the opaque poetic kicker labels (`"Around the range"`, `"Between two valleys"`, `"Up the southwest ridge"`) to clear, scannable orientation cues paired with authentic place character (e.g., `Classic high-pass circuit · 17 days`, `Glacial lakes & viewpoints · 16 days`, `Technical Himalayan expedition · 30 days`), and switch the button to Tier 3 (`View route details →`) alongside the `Save` heart.
  - Add a subtle 1-line prompt above/beside the directory link: _"Save any route with the heart icon to compare length, elevation, and grade side by side."_
  - In `RegionIndex` intro, replace insider geography (`"From the stone steps of Ghorepani to the ice of the Baltoro Glacier"`) with plain clarity: _"Compare foothill walks, high-pass circuits, climbing peaks, and Karakoram or Tibetan expeditions across 12 regions."_

#### Section 6 — How Planning Works: 3-Step Process Plan + Agreement Plan _(NEW — Highest-Impact Conversion Band)_

- **Headline:** _How we plan your trip_
- **3-Step Process Plan:**
  1. **1. Share your outline** — Pick a route, compare a shortlist, or simply tell us your travel window, group size, and walking or climbing experience.
  2. **2. Review a written plan & quote** — Our Kathmandu team replies with a day-by-day outline, overnight elevations, and an itemised quote showing what’s included and what’s extra.
  3. **3. Confirm when you’re ready** — Refine the pace, ask about your guide and company records, and confirm only once the plan fits your group.
- **Compact Agreement Plan strip ("Our planning commitments" — 100% factually grounded today):**
  - _No payment or deposit required to enquire._
  - _Itemised inclusions and change/cancellation terms confirmed in writing before booking._
  - _Company registration, guide licences, and references available on request._
- **Tier 1 CTA directly beneath:** **`Plan a trip ↗`** (`/plan`) + Tier 2 link: **`Download 1-page Group Planning Sheet (PDF)`** (`/planning-brief.pdf`).

#### Section 7 — The Guide: "Based in Boudha, Kathmandu" _(Reframed Empathy + Grounded Authority)_

- Keep the Boudhanath illustration and calm editorial tone, but fix the opening curse-of-knowledge riddle (`"Ghandruk"`) and elevate the Guide story:
  - **Headline:** _Planned by guides who know these valleys_
  - **Paragraph 1 (Empathy + Direct Planning):** _Whether you want an unhurried village trek with extra rest days or a climbing objective above 6,000 metres, a good route starts with an honest conversation about your group’s pace, experience, and the places you want time to see._
  - **Paragraph 2 (Grounded Authority + Business As Mission — respecting RHC separation):** _From our office in Boudha, Kathmandu, founder Phurpu AB traces his guiding career back to his first ascent of Island Peak in 1989. Alongside guiding, we call our commitment to serving mountain families in Bhotkhola “Business As Mission”, supporting the work of Reaching Himalayas Center._ **[Confirm exact phrasing of RHC relationship with operator]**
  - **Links:** Keep clean links to `About Frontier Treks`, `Meet the team`, `Community work`, and `Partner with us`.

#### Section 8 — Transitional CTA Band: "Not Ready to Enquire Yet?" _(Upgraded From Bare Promo Strip)_

- Replace the cryptic `"Before you set out"` -> `"Read the travel guide"` strip with a clear two-card **Preparation & Planning Toolkit** band:
  - **Card A — Group Planning Sheet (Free 1-Page PDF):** _"Planning with friends, a walking club, or a fellowship? Print this 1-page worksheet to agree on routes, travel days, buffer days, and key questions before asking for a quote."_ -> **Tier 2 CTA:** `Download Group Planning Sheet (PDF, 1 page)` (`/planning-brief.pdf`).
  - **Card B — Nepal Travel Guide:** _"Compare 10-day vs. three-week routes, seasonal weather windows, how to read beyond route grades, and what to check in any operator’s quote."_ -> **Tier 2 CTA:** `Read the Travel Guide →` (`/pages/travel-guide`).
  - _(Note: Intentionally **ungated** — no fake newsletter form without a real CRM/email backend; see Section 4.)_

#### Section 9 — Concise Explanatory Paragraph + Clean Junk Drawer Footer

- Optionally include a brief, plain-spoken 4-line paragraph above or inside the top of the footer summarizing Frontier Treks’ full scope (trekking, peak climbing, high-altitude expeditions, custom private/group and partner planning from Boudha-6, Kathmandu) for methodical readers and search clarity.
- Simplify the footer invite:
  - **Headline:** _Ready to talk through a route?_
  - **Subline:** _Catalogue treks, peak climbs, expeditions, or custom itineraries — planned directly with our Kathmandu team._
  - **Single Tier 1 CTA:** **`Plan a trip ↗`** (`/plan`).
  - Remove the redundant `Plan a trip ↗` link from column 3 so the footer has one clear primary button plus clean utility links (including direct PDF download, email, phone, and Boudha address).

---

### 3.4 Transitional CTA & Collateral Upgrades

#### A. Group Planning Sheet PDF ([collateral/planning-brief.html](../../collateral/planning-brief.html))

1. **Surface it everywhere undecided visitors browse:**
   - Homepage Transitional CTA band (`/`).
   - Travel Guide (`/pages/travel-guide`) right beside `"What to ask for in a quote"`.
   - Partnerships page (`/discover/partnerships`) and Planning Notes (`/discover/planning-notes`).
   - Saved Shortlist (`/saved`) when a visitor has saved 2+ trips (_"Want to discuss this shortlist offline with your group? Print the 1-page Group Planning Sheet."_).
   - Planner (`/plan`) across **all** purposes (remove the `(!purpose || purpose.key === "custom")` restriction on `plan/page.tsx` line 171 so partners and guide enquirers see it too!).
2. **Add missing contact return path to the printed sheet itself:**
   - In the `<aside>` footer of [planning-brief.html](../../collateral/planning-brief.html#L191-L198), print:
     - `Email: frontiertreks4@gmail.com`
     - `Phone: +977 9851245346`
     - `Office: Boudha-6, Kathmandu, Nepal`
     - `Online draft tool: frontiertreks.com/plan` _(once canonical domain is confirmed)_
   - That way, when a printed PDF travels to a family table or club committee, the path back to Frontier Treks travels with it.

#### B. Voice Harmonization (Replacing "Reporter Voice" Without Breaking Factual Boundaries)

Once the Kathmandu operator signs off on profiles and descriptions, shift detached third-person phrasing into warm, accountable Guide voice — while keeping every unverified boundary honest:

| Current Live Copy (Detached / Insider) | Recommended Guide Copy (Clear, Honest, Grounded) | Operator Gate? |
| :-- | :-- | :-: |
| _"If you had an extra day, would you spend it in Ghandruk or use it to break up a long walk?"_ ([page.tsx](<../../apps/web/src/app/(site)/page.tsx#L136>)) | _"If you have an extra day in Nepal, would you rather linger in a quiet hillside village or add a gentle acclimatisation rest day?"_ | No (pure clarity edit) |
| _"A climber heading for Imja Tse might start on the same trail."_ ([seed.ts](../../apps/web/src/cms/seed.ts#L29)) | _"A climber heading for Island Peak (Imja Tse) might start on the same trail."_ | No |
| _"These are examples from the published itinerary. Confirm the full list and price for your departure."_ ([trips/[slug]/page.tsx](<../../apps/web/src/app/(site)/trips/[slug]/page.tsx#L134>)) | _"Typical inclusions and extras for this route are listed below. We confirm the exact line-by-line list and price in writing for your dates and group size."_ | No (matches verified workflow) |
| _"Check that the company named on the agreement matches the records you receive."_ ([company.ts](../../apps/web/src/lib/company.ts#L37)) | _"Planning for a club, agency, or group? Tell us which documents your review needs — such as company registration, guide licences, or references — and your deadline, and our office will share current copies alongside your written agreement."_ | Light review by operator |
| _"Frontier Treks describes Dawa’s work as a mountain guide, instructor and long-line rescue specialist."_ ([company.ts](../../apps/web/src/lib/company.ts#L29)) | _"Dawa Phinjo Bhote works with our climbing team as a mountain guide and instructor."_ _(Add confirmed specialist/rescue wording only after operator verifies current role & credentials.)_ | **Yes — operator confirmation required** |
| _"Frontier Treks lists India, Tibet, Bhutan and Pakistan as destinations for enquiries."_ ([company.ts](../../apps/web/src/lib/company.ts#L114)) | _"Alongside Nepal, our Kathmandu team handles route enquiries for India, Tibet, Bhutan, and Pakistan — confirming current permits, border access, and local partner arrangements for your dates before you commit."_ | Light review by operator |

---

### 3.5 Planner (`/plan`) & Email Follow-Up (`collateral/enquiry-reply.txt`) Improvements

#### A. Planner (`/plan`) Copy & Friction Fixes

1. **Replace `"What to ask"` with `"What happens next"`** ([plan/page.tsx](<../../apps/web/src/app/(site)/plan/page.tsx#L162>)):
   > **What happens next**
   >
   > 1. Fill in the brief below — even rough dates or an open idea are plenty.
   > 2. Preview your editable draft, then send it from your own email app (or copy it into webmail).
   > 3. Our Kathmandu office reviews your route, pacing, and group details and replies with a tailored outline and itemised quote. _(No payment is needed to enquire.)_
2. **Replace `"Nothing is sent here."` microcopy** ([trip-planner.tsx](../../apps/web/src/components/trip-planner.tsx#L309-L310)):
   > _Next, you’ll preview your message before sending it from your own email — nothing is transmitted automatically._
3. **Improve Step 2 (`Your enquiry`) for webmail users** ([trip-planner.tsx](../../apps/web/src/components/trip-planner.tsx#L320-L355)):
   - Include the chosen route/destination dynamically in the email `subject` (e.g., `Planning Everest Base Camp — Frontier Treks` instead of generic `Trip enquiry`).
   - Display **To:** `frontiertreks4@gmail.com` and **Subject:** `<generated subject>` cleanly above the message box so Gmail/Outlook Web users who click `Copy message` don’t have to invent a subject line or hunt for the address.
   - Make `Copy message` visually clear alongside `Open in email app`, with a small caption: _"Using Gmail or browser email? Click Copy message and paste it into a new email."_
4. _(Future infrastructure note — not for current copy):_ Once the Kathmandu office confirms recipient inbox monitoring and hosting requirements, adding an optional direct server-side enquiry submission (with instant email copy to the traveler) would remove the `mailto:` failure mode entirely while preserving the editable preview!

#### B. Upgraded Consultative Enquiry Reply Template (`collateral/enquiry-reply.txt`)

Building directly on the strong diagnostic bones already in [enquiry-reply.txt](../../collateral/enquiry-reply.txt), here is a refined Donald Miller–aligned consultative version (respecting all factual boundaries — no fabricated turnaround promises or unverified claims):

```text
Subject: Planning [route or region] in [month] — Frontier Treks

Hello [first name],

Thank you for writing to our Kathmandu office about [route or shortlist]. I have noted [group size] people looking at [date window], and that [restate their priority in their own words].

[Answer their main question first with one specific, verified fact — or state plainly what we are checking locally before confirming.]

To put together a realistic day-by-day outline and an itemised quote for your group, three quick details would help:
1. Does [date window] include your arrival and departure days in Kathmandu?
2. How many hours of walking feels comfortable on a typical day, and what was your last long walk or climb?
3. Between [first option] and [second option], which feels closer to the trip you have in mind?

How we go from here:
- Once you reply, we’ll send a suggested day-by-day itinerary (with overnight stops and transfer timing) and a written quote showing what is included and what you pay separately.
- We can adjust rest days, pacing, or accommodation until the plan fits your group.
- Nothing is booked or charged until you review the final written itinerary and terms and choose to confirm.

If you’re still talking dates over with your group, you’re welcome to use our 1-page Group Planning Sheet [link or attach PDF] — and just reply whenever you’re ready, even with rough answers.

Warm regards,
[sender’s name]
Frontier Treks & Expedition Pvt. Ltd.
Boudha-6, Kathmandu, Nepal | +977 9851245346
```

**Respectful Follow-Up Cadence (Adapting _Marketing Made Simple_ Ch. 8–9 for Ethical Guiding):**  
Instead of Miller’s aggressive 6-email automated sales sequence, use a simple, human **2-touch courtesy follow-up** if an enquirer goes quiet:

- **Touch 2 (7–10 days after initial reply, manual & personal):** Short 4-line check-in answering one practical seasonal or logistical consideration relevant to _their_ route (e.g., Lukla flight buffer days or Mustang permit lead time) and asking if their dates have shifted.
- **Touch 3 (3–4 weeks later, final check-in):** Calm, zero-pressure close-the-loop note (_"Just checking in once more in case you’re still comparing routes for [season]. Happy to send an updated outline whenever your plans take shape — no need to reply if your plans have changed."_).

---

## 4. Critical Assessment & Uncertainties: Where Donald Miller’s Playbook Needs Restraint

Applying Donald Miller mechanically would damage Frontier Treks. A thoughtful executive rollout must draw bright lines where the commercial StoryBrand / _Marketing Made Simple_ playbook does **not** fit an ethical Himalayan guiding operator:

1. **Reject Manufactured Urgency, Scarcity, & Pushy Sales Drips.**  
   Miller’s _Marketing Made Simple_ sales email sequence relies on "last chance" deadlines and frequent direct pitches. For a 12-to-59-day Himalayan trek or 8,000 m expedition, pressure tactics destroy trust and invite under-prepared clients onto serious mountains. Real seasonal logistics (permit lead times, monsoon/winter windows, Lukla flight congestion) are **factual planning constraints**, not countdown timers.
2. **Do Not Collapse a 54-Route Exploration Experience Into a Single-Offer SaaS Funnel.**  
   Miller’s anti-navigation rule assumes a simple service business with 1–3 offers. Trekking and climbing travelers _need_ to explore regions, filter by duration and activity, inspect route stages, and compare options before talking to an operator. Keep the Trip Finder, Regional Field Guides, Trip Detail route breakdowns, and Saved Shortlist — fix **messaging hierarchy and visual CTA clarity**, not exploration depth.
3. **Preserve Restrained Editorial Craft Over Formulaic Copy.**  
   Miller is right that cleverness should never obscure _what you offer_ or _how to start_. Yet Frontier Treks’ calm, unhurried editorial tone is a genuine competitive differentiator against loud, badge-plastered Nepal trekking aggregators. Keep grounded Himalayan specificity in route descriptions and regional guides; apply Miller’s blunt clarity to **headlines, value propositions, plans, and buttons**.
4. **Never Turn Mountain Stakes Into Fearmongering — or Safety Guarantees.**  
   A Stakes section on `/` should focus strictly on **planning and transparency stakes** (rushed acclimatisation, surprise exclusions, mismatched pacing, unclear ground responsibilities) — never lurid warnings about mountain danger and never implying guaranteed summit success, weather, or rescue outcomes.
5. **Do Not Gate the Group Planning Sheet Behind an Email Wall Today.**  
   Miller’s _Marketing Made Simple_ funnel gates the Lead Generator PDF behind an email opt-in to trigger automated nurture sequences. Frontier Treks currently has **no CRM, no marketing-automation stack, no confirmed privacy/consent workflow, and unconfirmed office email capacity**. Gating a 1-page planning worksheet would add friction without delivering automated value. Keeping `/planning-brief.pdf` **freely downloadable** (with office contact details printed cleanly on the sheet) builds immediate goodwill today. Revisit optional email delivery only if the operator later approves a CRM and genuine nurture content.
6. **Keep Faith & "Business As Mission" Authentic and Non-Transactional.**  
   Do not plug Reaching Himalayas Center (RHC) into a Miller-style "philosophical stakes" sales pitch (_"Book with us to change lives in Bhotkhola!"_). Keep Frontier Treks and RHC clearly distinct, never reintroduce unverified percentage-transfer claims, and let the community story stand with quiet dignity on `/pages/about` and `/discover/community`.

### Summary of Implementation Gates & Open Uncertainties

| Change Category | Ready to Implement Immediately (Factually Safe) | Gated on Kathmandu Operator Sign-Off |
| :-- | :-- | :-- |
| **Structure & Hierarchy** | Visible hero `<h1>` + concise One-Liner; remove `All trips` from `About us` nav; CTA standardization & visual tiering; add Stakes, Value Stack, and 3-Step Process Plan on `/`; elevate Group Planning Sheet PDF across `/`, `/pages/travel-guide`, `/discover/partnerships`, `/saved`, and all `/plan` purposes; add contact details to `planning-brief.html`; add Subject line + webmail instructions to Step 2 of `/plan`. | Confirming canonical production domain URL (e.g., `frontiertreks.com/plan`) for printed PDF; confirming recipient inbox (`frontiertreks4@gmail.com`) and whether a future server-side enquiry form is wanted. |
| **Copy & Voice** | Plain-English replacements for insider terms (`Ghandruk` -> village/rest-day phrasing; `Imja Tse` -> `Island Peak (Imja Tse)`); reframing `"Nothing is sent here"` and `"What to ask"` on `/plan`; reframing `"These are examples from the published itinerary"`. | Full transition from cautious third-person attribution (`"Frontier Treks describes..."`) to confirmed first-person bios for Phurpu AB, Jenjen Lama, and Dawa Phinjo Bhote; exact approved wording describing the Frontier Treks / RHC relationship; brand-voice sign-off. |
| **Trust & Proof Assets** | Transparent Agreement Plan commitments (no payment to enquire, written itemised quote, documents on request); diagnostic mountain guidance in Travel Guide & route pages. | Real client testimonials (with named consent); verified registration/TAAN/NMA/guide licence proofs; authentic team & trail photography; realistic response-time expectation; verified heights/itineraries for the 12 routes currently marked `"Ask for route height"`. |

---

## Primary & Official Sources Referenced

1. **Miller, Donald & Peterson, Dr. J.J.** _Marketing Made Simple: A Step-by-Step StoryBrand Guide for Any Business._ HarperCollins Leadership, March 2020 — specifically Part I (Curiosity, Enlightenment, Commitment) and Part II Ch. 4 (_Create Your One-Liner_), Ch. 5 (_A Wireframed Website That Works_), Ch. 6 (_Lead Generator_), and Ch. 7–9 (_Email, Nurture & Sales Campaigns_). Publisher listing: [HarperCollins Leadership](https://www.harpercollinsleadership.com).
2. **Miller, Donald.** _Building a StoryBrand: Clarify Your Message So Customers Will Listen._ HarperCollins Leadership, 2017 — Grunt Test, calorie conservation / survival brain, Process Plan vs. Agreement Plan, Direct vs. Transitional CTAs, Empathy + Authority Guide posture. Official hub: [StoryBrand](https://storybrand.com).
3. **Miller, Donald.** _Business Made Simple: 60 Days to Master Leadership, Sales, Marketing, Execution, Management, Personal Productivity and More._ HarperCollins Leadership, 2021 — messaging clarity, fighting the curse of knowledge, customer-centered communication. Official hub: [Business Made Simple](https://businessmadesimple.com).
4. **Miller, Donald.** _How to Grow Your Small Business: A 6-Step Plan to Help Your Business Take Off._ HarperCollins Leadership, March 2023 — positioning clarity, structured planning frameworks, consultative sales posture.
5. **Miller, Donald.** _Coach Builder: How to Turn Your Expertise Into a Profitable Coaching Career._ HarperCollins Leadership, March 2024 — diagnostic sales conversations, building trust through clear plans and value-first assets. Official hub: [Coach Builder](https://coachbuilder.com).
6. **Repository & Verified Context Sources Inspected:** [00-verified-context-brief.md](./00-verified-context-brief.md), [layout.tsx](<../../apps/web/src/app/(site)/layout.tsx>), [site-navigation.tsx](../../apps/web/src/components/site-navigation.tsx), [page.tsx](<../../apps/web/src/app/(site)/page.tsx>), [trip-hero.tsx](../../apps/web/src/components/trip-hero.tsx), [journey-prints.tsx](../../apps/web/src/components/journey-prints.tsx), [trip-finder.tsx](../../apps/web/src/components/trip-finder.tsx), [trips/page.tsx](<../../apps/web/src/app/(site)/trips/page.tsx>), [trips/[slug]/page.tsx](<../../apps/web/src/app/(site)/trips/[slug]/page.tsx>), [regions/[region]/page.tsx](<../../apps/web/src/app/(site)/regions/[region]/page.tsx>), [regions.ts](../../apps/web/src/lib/regions.ts), [saved/page.tsx](<../../apps/web/src/app/(site)/saved/page.tsx>), [saved-list.tsx](../../apps/web/src/components/saved-list.tsx), [discover/[slug]/page.tsx](<../../apps/web/src/app/(site)/discover/[slug]/page.tsx>), [company.ts](../../apps/web/src/lib/company.ts), [seed.ts](../../apps/web/src/cms/seed.ts), [page-article.tsx](../../apps/web/src/components/page-article.tsx), [plan/page.tsx](<../../apps/web/src/app/(site)/plan/page.tsx>), [trip-planner.tsx](../../apps/web/src/components/trip-planner.tsx), [site.css](<../../apps/web/src/app/(site)/site.css>), [planning-brief.html](../../collateral/planning-brief.html), and [enquiry-reply.txt](../../collateral/enquiry-reply.txt).
