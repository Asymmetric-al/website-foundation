# Frontier Treks — Verified Business Context & Evidence Brief

This shared brief establishes the verified facts, unconfirmed operator accounts, unresolved gaps, and live website structure for all independent research, StoryBrand, Donald Miller, and geographic fact-checking workstreams.

## 1. Organization & Verified Public Baseline

- **Legal / Listed Name:** Frontier Treks & Expedition Pvt. Ltd. (public brand: **Frontier Treks**).
- **Base & Contact (confirmed consistent across live `frontiertreks.com` contact page and footer as of 12 Dec 2026):**
  - Office: Boudha-6, Kathmandu, Nepal
  - Email: `frontiertreks4@gmail.com`
  - Phone: `+977 9851245346`
  - Note: Public release still requires operator confirmation of recipient inbox, current registration/licence documentation, and formal editorial approval.
- **Core Offerings (54 published catalogue routes in the English site):**
  - **21 Treks** across Everest/Khumbu, Annapurna (including Poon Hill, Sanctuary/ABC, Circuit, Nar Phu), Langtang (Valley and Gosaikunda-Helambu), Manaslu (Circuit and Tsum Valley), Mustang (Upper and Lower), Makalu (Base Camp and Sherpani Col), Dhaulagiri Circuit, Dolpo, and Kanchenjunga Circuit.
  - **12 Peak Climbs** across Everest/Khumbu (Lobuche East direct & via Gokyo/Cho La, Island Peak/Imja Tse direct & via EBC/Kongma La, Mera Peak), Annapurna (Tent Peak/Tharpu Chuli, Chulu East, Chulu West, Pisang Peak, Singu Chuli), and Langtang (Naya Kanga, Yala Peak).
  - **1 Helicopter Tour** (Everest by helicopter — 1 day; flight routing/landings cannot be guaranteed and inclusion list was empty on legacy page).
  - **20 High-Altitude Expeditions** across Nepal (Everest, Lhotse, Kanchenjunga, Makalu, Dhaulagiri, Manaslu, Annapurna I, Annapurna III, Pumori, Nuptse, Baruntse, Ama Dablam), Pakistan/Karakoram & Western Himalaya (K2, Nanga Parbat, Gasherbrum I, Broad Peak, Gasherbrum II), China/Tibet (Cho Oyu, Shisha Pangma), and China/Xinjiang Pamirs (Muztagh Ata).
- **Additional Listed Capabilities & Custom Planning Interests (from About & Outbound pages, treated as enquiry topics rather than guaranteed fixed programmes):**
  - Custom trips, private groups, day hikes, Kathmandu Valley cultural walks, homestays, wildlife safaris, mountain flights, Bhotkhola or Mardi Himal walks, fellowship treks, and treks involving health/medical camps (requiring separate host invitation and medical/professional oversight).
  - Outbound enquiry destinations beyond Nepal: India, Tibet, Bhutan, Pakistan (requiring verification of local operators, border/entry permits, and handovers).
  - B2B / group partnerships: agencies, walking clubs, churches/fellowships, and visiting groups (`/discover/partnerships`, `/plan?purpose=partner`).

## 2. People, Purpose, and Protected-Wording Boundaries

- **Named Team Profiles (operator accounts requiring current confirmation before treating as certified assurances):**
  - **Phurpu AB:** Presented as founder, chair, and international managing director; traces guiding career and first Island Peak ascent to 1989; describes helping families in Bhotkhola with schooling and skills training and working with international partners.
  - **Jenjen Lama:** Senior mountain guide from the Makalu region of Sankhuwasabha; describes guiding in Arun Valley, Dolpa, and Rolwaling, and working on the Everest rope-fixing team on 13 May 2018. (Summit counts, licences, and training are personal claims requiring issuer verification before publishing as certified credentials.)
  - **Dawa Phinjo Bhote:** Single-line operator description as mountain guide, instructor, and long-line rescue specialist. (IFMGA/UIAGM credentials and rescue capabilities cannot be promised without independent verification.)
- **Faith, Mission, and Community Work ("Business As Mission"):**
  - Frontier Treks describes its approach as **"Business As Mission"** and links to **Reaching Himalayas Center (RHC)** (`rhcnepal.org`).
  - **Critical boundary:** The published vision and mission statements on the legacy Social Services page belong to **RHC**, not formally approved Frontier Treks protected wording. Keep Frontier Treks and RHC distinct.
  - RHC's described activities include schooling support in Linggam, Bhotkhola (Arun Top English School fees/warm clothes/school bags; scholarships at Arunodaya Higher Secondary School), livelihood training/seed capital (tailoring, agriculture, potato farming, goat herd, yak transport), care for widows/children, travel/expense help for families seeking cleft lip/palate care, and earthquake relief.
  - **Critical financial-claim boundary:** Legacy pages mention "30% of income" without a dated accounting basis, definition of income, or audited transfer record. **Do NOT publish a percentage transfer claim or imply a fixed per-booking donation** in public copy; explain the connection honestly and invite travelers to ask the Kathmandu team for current project accounts.
- **What Must NEVER Be Invented or Promised:**
  - No fabricated testimonials, client quotes, review ratings, success rates, or summit counts/guarantees.
  - No invented prices, fixed departure calendars, guaranteed availability, 24-hour response-time promises, safety/rescue guarantees, or unverified accreditation badges (TAAN/NMA/KEEP/IFMGA/payment logos).
  - No claiming illustrations are photographs of real guides, real route conditions, or official navigation maps.
  - No promising online booking or payment — the actual working website workflow builds an editable email enquiry draft (plus copy-to-clipboard, direct `mailto:` / `tel:` office links, and a 1-page printable A4 group planning PDF).

## 3. Current Website Architecture & Implemented Visitor Journeys

Running locally at `http://127.0.0.1:3150/` (production build) and in repository `apps/web/src/`:

- **Homepage (`/` — `apps/web/src/app/(site)/page.tsx`, `trip-hero.tsx`, `trip-finder.tsx`, `journey-prints.tsx`, `region-index.tsx`):**
  - Full-bleed 4-slide hero carousel (Everest Base Camp, Annapurna Base Camp, Mera Peak, Upper Mustang) with `sr-only` H1 ("Trekking and climbing in Nepal with Frontier Treks"), filmstrip thumbnails, and per-slide CTA ("Explore trek" / "Explore climb").
  - Trip Finder form (Destination, Activity, Duration -> `/trips`).
  - "Three ways into the Himalayas" interactive tabbed prints (High passes -> Manaslu Circuit, Glacial lakes -> Gokyo Lakes & Everest, Expeditions -> Ama Dablam).
  - "Choose your region" expanding 5-panel shelf (Everest, Annapurna, Langtang, Manaslu, Mustang) + 7 links (Makalu, Dolpo, Kanchenjunga, Dhaulagiri, Pakistan, Tibet, China) + Beyond Nepal.
  - "Meet us in Kathmandu" story band with Boudhanath illustration, founder/Business As Mission summary, and links to About, Our team, Faith and community work, Partner with us.
  - "Before you set out" dark promo strip linking to `/pages/travel-guide`.
  - Global header: Wordmark, Destinations / Activities / About us dropdown menus, Travel guide link, Site search modal (Command menu with trips/regions/editorial), Saved trips heart counter, "Plan a trip" primary CTA.
  - Global footer: "Where will you go next?" -> "Design a custom trip", office address, Explore links, Plan a trip / Custom itineraries / email / phone, Business partnerships link.
- **Trip Directory (`/trips`):** Search input + Destination/Activity/Duration filters, Highlights vs List view toggle, grouped by Activity (shortest first), save-to-shortlist hearts with toast Undo/Compare, empty-state custom trip handoff.
- **Individual Trip Pages (`/trips/[slug]` — 54 pages):** Breadcrumb to All trips, region link, H1, RouteFacts (Length, named Feature Elevation or honest "Ask for route height", Grade), Summary, "Enquire about this trip" CTA + Save heart, expandable landscape viewer, jump nav (Route highlights, Preparation, Costs, More trips), "Along the route" stages, "Before you go" preparation + optional caveat, "What to check in your quote" (Listed inclusions / Usually extra), sidebar "Planning your trip" (Region, Price: On request, grade caveat, trip-specific "Ask the team" question link -> `/plan?trip=...`, Google Maps landmark search, Region field guide, Travel guide), "More to explore" 3 related trips.
- **Regional Guides (`/regions/[region]` — 12 pages):** Panoramic header, `headline`, `intro`, `choice`, trips list, "Ask a guide" question box -> `/plan?region=...`.
- **Saved Trips Comparison (`/saved`):** Browser-local shortlist with side-by-side comparison columns (Length, Elevation, Grade, Along the way, Ask the team) and "Compare by email" -> `/plan?shortlist=1`.
- **CMS Editorial Pages (`/pages/about`, `/pages/travel-guide` via `apps/web/src/cms/seed.ts`):** Managed in Payload CMS with illustration, Lexical body, links to `/discover/*`, reciprocal related reading, and "Plan a trip" CTA.
- **Discovery Pages (`/discover/team`, `/discover/community`, `/discover/partnerships`, `/discover/beyond-nepal`, `/discover/planning-notes` via `apps/web/src/lib/company.ts`):** Narrative + practical questions + purpose-specific CTA to `/plan?purpose=...`.
- **Trip Planner / Enquiry (`/plan` via `plan/page.tsx` and `trip-planner.tsx`):** 2-step form (1. Details -> 2. Review & send), adapts to trip, region, shortlist, custom, guide, partner, and community purposes; generates editable email draft with "Open email app" (`mailto:`) and "Copy message" buttons, direct email/phone/Boudha address, and 1-page printable A4 Group Planning Sheet PDF (`/planning-brief.pdf`).

## 4. Key Unresolved Inputs (Recorded in OKF & Docs)

- Operator sign-off on brand voice, visual identity, AI-generated landscape illustrations, current team roles/qualifications, registration/licence proofs, current prices/inclusions, and exact daily itineraries for all 54 trips.
- 12 of 54 routes currently show `"Ask for route height"` / `"Ask for flight profile"` in `docs/elevations.md` due to unresolved source contradictions or undefined endpoints; several other treks/expeditions contain legacy itinerary inconsistencies documented in `docs/trek-evidence.md` and `docs/expedition-evidence.md`.
- No online checkout, payment gateway, live departure inventory, or authenticated customer portal exists yet.
