# Frontier Treks — Internal Media Register

This internal register tracks all 32 visual assets currently stored in `apps/web/public/images/`, separates existing atmospheric illustrations from temporary photorealistic stand-in photography, sets strict truthfulness and captioning guardrails, and documents the pre-launch replacement checklist for Frontier Treks & Expedition Pvt. Ltd. (Boudha-6, Kathmandu, Nepal).

> **Cross-references:** Brand and evidentiary guardrails live in [brand-and-messaging.md](brand-and-messaging.md), layout and visual system rules in [design.md](design.md), and source-level asset intake status in [knowledge/organization/brand-and-assets.md](../knowledge/organization/brand-and-assets.md). Decorative SVGs (`apps/web/public/contours.svg`, `apps/web/public/kathmandu-stamp.svg`) and the downloadable PDF (`apps/web/public/planning-brief.pdf`) are tracked separately in `knowledge/references/asset-and-collateral-inventory.csv`.

---

## 1. Strict Truthfulness, Attribution & Replacement Rules

1. **Temporary design stand-ins — replace before public launch:** All 7 generated `.webp` photographs (`guide-lead.webp`, `guide-mountain.webp`, `guide-instructor.webp`, `guide-trekking.webp`, `guide-operations.webp`, `trek-trail-group.webp`, `trek-briefing.webp`) are **temporary photorealistic design stand-ins**. They exist to hold realistic editorial framing, scale, and documentary warmth while verified photography from Boudha, Kathmandu is gathered. Replace all 7 with verified Frontier Treks photography prior to public launch.
2. **Never caption stand-in portraits as named staff:** None of the generated portraits are verified photographs of real Frontier Treks team members.
   - **Never** caption, label, `alt`-tag, credit, or imply that `guide-lead.webp` is a verified photo of **Phurpu AB**.
   - **Never** caption, label, `alt`-tag, credit, or imply that `guide-mountain.webp` is a verified photo of **Jenjen Lama**.
   - **Never** caption, label, `alt`-tag, credit, or imply that `guide-instructor.webp` is a verified photo of **Dawa Phinjo Bhote**.
   - **Never** present `trek-trail-group.webp` or `trek-briefing.webp` as documented past clients, confirmed Frontier Treks departures, or real-time trail/weather conditions.
   - **Open pre-launch item:** the `/discover/team` showcase currently shows the three stand-in portraits beside the named staff profiles, and pairs `guide-trekking.webp` and `guide-operations.webp` with the placeholder profiles **Pemba Sherpa** (Senior Trekking Guide) and **Tshering Lama** (Operations & Logistics Coordinator). Those two profiles are filler copy, not Frontier Treks staff. Before public launch, replace the portraits with consent-cleared photographs and the placeholder profiles with confirmed staff, or remove them.
3. **Honest descriptive `alt` text only:** Every stand-in photograph must use accurate, general descriptive `alt` text describing the visible Himalayan guiding or trekking scene without attributing real individual names or specific client identities (exact approved strings are provided in Section 2).
4. **No visible watermarks or footer AI notices:** Per [design.md](design.md#assets) and [brand-and-assets.md](../knowledge/organization/brand-and-assets.md), images contain zero embedded text, logos, or watermarks, and no AI-generation disclaimer is placed in the website footer. Provenance, consent status, and release gates are maintained strictly in this internal register and the OKF asset records.

---

## 2. New Temporary Photorealistic Stand-In Photography (7 Files)

> **Status for all 7 assets below:** **Temporary design stand-in — replace with verified Kathmandu photography before public launch.**  
> **Production specs:** Generated in a cohesive 35mm/50mm natural-daylight documentary Nepal palette (warm morning light, slate/pine/stone/terracotta tones), converted to WebP (`method=6`), visually inspected at full resolution and zoomed detail crops for natural anatomy, authentic Nepal geography, and zero text/logo artifacts.

| File (`apps/web/public/images/`) | Dimensions & Ratio | File Size | Status | Recommended Page Placements | Visual QA Notes |
| :-- | :-- | --: | :-- | :-- | :-- |
| `guide-lead.webp` | `864 × 1080` (`4:5`) | `117.8 KB` (`120,588 B`) | **Temporary design stand-in** (replace before launch) | `/discover/team` (leadership visual companion, never captioned as Phurpu AB); homepage Kathmandu guide band; `/pages/about` (use `object-top` if cropped to `4:3` or `1:1`). | Late-50s/early-60s Nepali/Sherpa trekking leader in unbranded dark charcoal-slate down jacket over off-white collared shirt on sunlit Kathmandu brick-and-carved-timber courtyard with hazy valley hills behind. Warm, understated expression; balanced headroom; clean 4:5 crop; zero artifacts/text. |
| `guide-mountain.webp` | `1152 × 864` (`4:3`) | `169.4 KB` (`173,480 B`) | **Temporary design stand-in** (replace before launch) | `/discover/team` (mountain guiding visual companion, never captioned as Jenjen Lama); `/pages/travel-guide` (guide matching / pacing); homepage team strip. | Late-30s approachable Nepali Sherpa guide in unbranded muted olive/charcoal weather shell and dark slate daypack beside dry-stacked stone trail steps, terraced hillside village houses, and snow-fluted Himalayan peaks in morning light. Natural hand on pack strap; authentic Nepal setting; zero artifacts/text. |
| `guide-instructor.webp` | `1152 × 864` (`4:3`) | `162.6 KB` (`166,520 B`) | **Temporary design stand-in** (replace before launch) | `/discover/team` (alpine & climbing instruction visual companion, never captioned as Dawa Phinjo Bhote); peak climbing / expedition overview sections. | Mid-30s capable Nepali alpine guide in dark slate technical softshell with glacier sunglasses clipped to chest strap and subtle terracotta-trimmed climbing pack beside a granite boulder on a high-altitude Nepal moraine above a deep valley and jagged snow ridges. Calm, steady gaze; clean anatomy on both hands; zero logos/text. |
| `guide-trekking.webp` | `864 × 1152` (`3:4`) | `144.4 KB` (`147,842 B`) | **Temporary design stand-in** (replace before launch) | `/discover/team` showcase portrait for the placeholder profile Pemba Sherpa (filler, not a staff member). | Nepali trekking guide in a charcoal and rust-terracotta weather shell with a daypack beside a dry-stacked stone trail wall, pine slopes and snow-dusted peaks behind. Matches the 3:4 team-showcase crop; zero text/logos. |
| `guide-operations.webp` | `864 × 1152` (`3:4`) | `167.8 KB` (`171,872 B`) | **Temporary design stand-in** (replace before launch) | `/discover/team` showcase portrait for the placeholder profile Tshering Lama (filler, not a staff member). | Nepali operations coordinator in a dark slate outdoor jacket over a cream knit sweater holding a folded topographic map on a sunlit brick-and-timber courtyard terrace in Kathmandu. Matches the 3:4 team-showcase crop; zero text/logos. |
| `trek-trail-group.webp` | `1248 × 832` (`3:2`) | `202.7 KB` (`207,528 B`) | **Temporary design stand-in** (replace before launch) | `/discover/team` feature image; homepage guided-experience band; `/discover/partnerships` (group trail pacing). | Candid morning documentary scene of a Nepali guide (early 40s) pausing on a stone-paved Khumbu-style trail to point out a distant snow massif to two international trekkers (30s–40s) in modern rust-terracotta and slate-navy layers with packs and trekking poles. Zoom-checked hands, faces, poles, and shadows; zero text/logos. |
| `trek-briefing.webp` | `1248 × 832` (`3:2`) | `161.4 KB` (`165,272 B`) | **Temporary design stand-in** (replace before launch) | `/plan` (route consultation header/aside); homepage "How planning works" / guide band; `/discover/partnerships` & `/discover/planning-notes`. | Candid natural-light scene of a Nepali guide (40s) and two trekkers (30s–40s) at a rustic wooden teahouse terrace table with three stoneware tea mugs and a folded contour-only topographic map, terraced Nepal hills and snow peaks behind. Zoom-checked fingers, map (zero gibberish text), and mugs; zero logos. |

### Approved Honest `alt` Text (Use Verbatim)

- **`guide-lead.webp`:**  
  `Experienced Nepali trekking leader in a dark quilted down jacket standing in a sunlit brick-and-timber courtyard in the Kathmandu Valley with misty foothill ridges behind`
- **`guide-mountain.webp`:**  
  `Nepali mountain guide in an olive-and-charcoal weather shell and daypack paused beside a dry-stacked stone trail wall overlooking terraced Himalayan hillsides and distant snow peaks`
- **`guide-instructor.webp`:**  
  `Nepali alpine guide in a dark slate softshell jacket with glacier sunglasses clipped to the strap, standing beside a granite boulder on a high-altitude Himalayan moraine above a deep mountain valley`
- **`guide-trekking.webp`:**  
  `Nepali trekking guide in a charcoal and rust-terracotta weather shell with a daypack beside a dry-stacked stone trail wall overlooking pine slopes and snow-dusted Himalayan peaks`
- **`guide-operations.webp`:**  
  `Nepali trekking operations coordinator in a dark slate outdoor jacket over a cream knit sweater holding a folded topographic trail map on a sunlit brick-and-timber courtyard terrace in Kathmandu`
- **`trek-trail-group.webp`:**  
  `A Nepali trekking guide pausing on a stone-paved Himalayan mountain trail to point out a distant snow-capped ridge to two trekkers carrying daypacks and trekking poles in clear morning light`
- **`trek-briefing.webp`:**  
  `A Nepali mountain guide and two trekkers seated around a weathered wooden teahouse terrace table with mugs of tea, reviewing a folded topographic map with terraced foothills and distant Himalayan peaks behind`

---

## 3. Existing Atmospheric Illustrations (25 Files)

All 25 pre-existing files in `apps/web/public/images/` are **generated atmospheric illustrations** depicting regional landscapes and editorial settings. Per [design.md](design.md#assets) and [brand-and-assets.md](../knowledge/organization/brand-and-assets.md), they illustrate regional character only—they are **not** documentary route maps, evidence of current trail/snow conditions, or photographs of named staff. All remain pending formal operator review and progressive replacement where verified Kathmandu/trail originals become available.

| File (`apps/web/public/images/`) | Dimensions | File Size | Category | Current Usage in `apps/web/src/` | Provenance & Status |
| :-- | :-- | --: | :-- | :-- | :-- |
| `alpine.webp` | `762 × 506` | `146.7 KB` (`150,236 B`) | Editorial / Regional illustration | `company.ts` (`beyond-nepal`), `regions.ts`, `treks.ts`, `expeditions.ts` | Generated atmospheric illustration; operator review pending |
| `ama-dablam.webp` | `764 × 508` | `100.7 KB` (`103,116 B`) | Regional / Peak illustration | `journey-prints.tsx`, `trip-directory.tsx`, `expeditions.ts` | Generated atmospheric illustration; operator review pending |
| `annapurna.webp` | `764 × 508` | `155.7 KB` (`159,438 B`) | Regional illustration | `treks.ts`, `climbs.ts`, `expeditions.ts`, `redirects.ts` | Generated atmospheric illustration; operator review pending |
| `boudha.webp` | `764 × 508` | `104.1 KB` (`106,592 B`) | Kathmandu / CMS illustration | `page.tsx`, `layout.tsx`, `cms/illustrations.ts`, `cms/seed.ts`, `cms/verify.ts` | Generated atmospheric illustration; operator review pending |
| `canyon.webp` | `760 × 504` | `171.8 KB` (`175,922 B`) | Editorial / Regional illustration | `site-navigation.tsx`, `company.ts` (`planning-notes`), `treks.ts` | Generated atmospheric illustration; operator review pending |
| `everest.webp` | `764 × 508` | `91.8 KB` (`94,022 B`) | Regional / Peak illustration | `climbs.ts`, `expeditions.ts`, `redirects.ts` | Generated atmospheric illustration; operator review pending |
| `gokyo.webp` | `764 × 508` | `133.1 KB` (`136,314 B`) | Regional / CMS illustration | `cms/illustrations.ts`, `regions.ts`, `treks.ts` | Generated atmospheric illustration; operator review pending |
| `island-peak.webp` | `764 × 508` | `98.9 KB` (`101,274 B`) | Regional / Peak illustration | `trips/page.tsx`, `trip-directory.tsx`, `climbs.ts` | Generated atmospheric illustration; operator review pending |
| `khumbu-mobile.avif` | `960 × 827` | `48.2 KB` (`49,323 B`) | Hero mobile crop (AVIF) | `trip-hero.tsx` | Generated atmospheric illustration (mobile hero crop); review pending |
| `khumbu.webp` | `1902 × 827` | `237.0 KB` (`242,734 B`) | Hero panoramic illustration | `trip-hero.tsx`, `site.css`, `trips/[slug]/page.tsx`, `treks.ts`, `climbs.ts`, `expeditions.ts` | Generated atmospheric illustration (desktop hero); review pending |
| `lakes.webp` | `760 × 504` | `136.0 KB` (`139,214 B`) | Editorial / Regional illustration | `treks.ts`, `climbs.ts` | Generated atmospheric illustration; operator review pending |
| `langtang.webp` | `764 × 508` | `159.2 KB` (`162,974 B`) | Regional / CMS illustration | `cms/illustrations.ts`, `cms/seed.ts`, `cms/verify.ts`, `regions.ts`, `treks.ts`, `climbs.ts`, `redirects.ts` | Generated atmospheric illustration; operator review pending |
| `manaslu.webp` | `764 × 508` | `168.3 KB` (`172,384 B`) | Regional illustration | `trip-directory.tsx`, `regions.ts`, `treks.ts`, `expeditions.ts`, `redirects.ts` | Generated atmospheric illustration; operator review pending |
| `map.webp` | `760 × 504` | `135.5 KB` (`138,724 B`) | Editorial still-life illustration | `layout.tsx`, `plan/page.tsx`, `company.ts` (`partnerships`) | Generated atmospheric illustration (tabletop map & tea); review pending |
| `mera-wide.webp` | `1086 × 476` | `106.9 KB` (`109,454 B`) | Hero wide crop illustration | `climbs.ts` | Generated atmospheric illustration; operator review pending |
| `mera.webp` | `764 × 508` | `104.7 KB` (`107,184 B`) | Regional / Peak illustration | `climbs.ts` | Generated atmospheric illustration; operator review pending |
| `mustang-wide.webp` | `1086 × 476` | `192.1 KB` (`196,666 B`) | Hero wide crop illustration | `treks.ts` | Generated atmospheric illustration; operator review pending |
| `mustang.webp` | `764 × 508` | `169.2 KB` (`173,300 B`) | Regional / CMS illustration | `layout.tsx`, `cms/illustrations.ts`, `regions.ts`, `treks.ts`, `redirects.ts` | Generated atmospheric illustration; operator review pending |
| `plateau.webp` | `762 × 506` | `114.5 KB` (`117,278 B`) | Editorial / Regional illustration | `layout.tsx`, `regions.ts`, `treks.ts`, `expeditions.ts` | Generated atmospheric illustration; operator review pending |
| `poon-hill.webp` | `764 × 508` | `168.7 KB` (`172,742 B`) | Regional illustration | `trip-directory.tsx`, `regions.ts`, `treks.ts` | Generated atmospheric illustration; operator review pending |
| `ridge.webp` | `762 × 506` | `77.7 KB` (`79,604 B`) | Editorial / Regional illustration | `layout.tsx`, `site-navigation.tsx`, `regions.ts`, `treks.ts`, `climbs.ts`, `expeditions.ts` | Generated atmospheric illustration; operator review pending |
| `sanctuary-wide.webp` | `1086 × 476` | `140.5 KB` (`143,890 B`) | Hero wide crop illustration | `treks.ts` | Generated atmospheric illustration; operator review pending |
| `sanctuary.webp` | `764 × 508` | `135.2 KB` (`138,464 B`) | Regional illustration | `treks.ts`, `climbs.ts` | Generated atmospheric illustration; operator review pending |
| `valley.webp` | `762 × 506` | `145.4 KB` (`148,908 B`) | Editorial / Regional illustration | `layout.tsx`, `company.ts` (`community`), `regions.ts`, `treks.ts` | Generated atmospheric illustration; operator review pending |
| `walking.webp` | `760 × 504` | `145.8 KB` (`149,288 B`) | Editorial trail illustration | `layout.tsx`, `site-navigation.tsx`, `company.ts` (`team`), `treks.ts`, `climbs.ts` | Generated atmospheric illustration (people do not represent named guides); review pending |

---

## 4. Kathmandu Replacement Guide (Pre-Launch Photo Brief)

Before launching publicly, Frontier Treks & Expedition Pvt. Ltd. (Boudha-6, Kathmandu) should supply genuine, consent-cleared originals to replace the 7 temporary stand-ins directly (matching the same filenames or updating references cleanly):

| Target File to Replace | What to Shoot in Kathmandu / Nepal | Technical Target | Required Consent & Verification |
| :-- | :-- | :-- | :-- |
| `guide-lead.webp` | Natural daylight portrait of **Phurpu AB** (or confirmed founder/managing director) outdoors near Boudha / Kathmandu office courtyard or foothills. Natural expression, everyday modern trekking jacket or shirt, no flash. | Vertical `4:5` (`≥ 900 × 1125 px`) with comfortable headroom above head | Signed personal likeness consent, confirmed role title, photographer credit/ownership. |
| `guide-mountain.webp` | Natural outdoor portrait of **Jenjen Lama** (or another confirmed senior trekking guide) on a Nepal stone trail or valley viewpoint in everyday modern guiding layers. | Horizontal `4:3` (`≥ 1200 × 900 px`) | Signed personal likeness consent, confirmed current role & region bio, photographer credit. |
| `guide-instructor.webp` | Natural outdoor portrait of **Dawa Phinjo Bhote** (or another confirmed climbing guide/instructor) in alpine/high-valley terrain with clean contemporary gear. | Horizontal `4:3` (`≥ 1200 × 900 px`) | Signed personal likeness consent, confirmed current role/credentials (only state verified certifications), photographer credit. |
| `guide-trekking.webp` | Natural outdoor portrait of a confirmed Frontier Treks trekking guide on a Nepal trail, replacing the placeholder Pemba Sherpa profile. | Vertical `3:4` (`≥ 900 × 1200 px`) with headroom above the bio card | Signed personal likeness consent, confirmed name, role and region bio, photographer credit. |
| `guide-operations.webp` | Natural portrait of the confirmed operations or logistics lead at the Boudha-6 office, replacing the placeholder Tshering Lama profile. | Vertical `3:4` (`≥ 900 × 1200 px`) with headroom above the bio card | Signed personal likeness consent, confirmed name and role, photographer credit. |
| `trek-trail-group.webp` | Candid real-world photo of a Frontier Treks guide walking with consenting guests along a Nepal mountain trail (e.g., Khumbu, Annapurna, Langtang, or Manaslu). | Horizontal `3:2` (`≥ 1400 × 933 px`) | Written likeness consent from guide and every identifiable trekker; route & approximate season noted. |
| `trek-briefing.webp` | Candid photo of a pre-trek briefing in the Boudha-6 office or at a teahouse table over a trail map and tea. | Horizontal `3:2` (`≥ 1400 × 933 px`) | Written likeness consent from all identifiable people; verify no private client documents/passport details appear on the table. |

**Export rules when replacing:** Convert approved originals to sRGB `.webp` (`quality 78–86`, stripping GPS/private EXIF metadata), keep file sizes roughly `80–220 KB`, update `alt` text to name verified individuals _only_ once signed consent is logged in `knowledge/organization/brand-and-assets.md`, and re-check visual framing on desktop and `320px` mobile viewports.

---

## 5. Testimonials & Client Reviews Status (Zero Verified Sources)

- **Verified count in repository sources:** **0**
- **Evidence basis:** As documented in [purpose-evidence.md](purpose-evidence.md), [catalogue.md](catalogue.md), [brand-and-messaging.md](brand-and-messaging.md), and [knowledge/website/build-brief.md](../knowledge/website/build-brief.md):
  - The legacy `frontiertreks.com/testimonials.html` archive contains only a test entry, endorsements referencing a different entity (_Trek to Nepal_), a 2018 review describing a 2019 trip, and a corrupted date (`−0001`).
  - The legacy homepage contained unrelated third-party payment spam.
  - The visual reference reconstruction contained fictional reviews and ratings, which were deliberately excluded.
- **Policy enforced in this build:** **No fake testimonials, fabricated star ratings, synthetic review counts, or invented client portraits** are generated or published anywhere on the site or in this media register.
- **Current traveler path & pre-launch intake:** Travelers and group organizers are invited to request verifiable past-client references directly from the Boudha-6 office alongside their written proposal. Before publishing any future client quotes, Frontier Treks must collect dated, attributable written consent (name/initials as permitted, trip route, season/year, and explicit web publication permission) and log those records in the OKF asset register.
