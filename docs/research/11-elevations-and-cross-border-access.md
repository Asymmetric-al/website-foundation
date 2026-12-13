# Elevations Resolution & Cross-Border Access Research

**Date Checked:** 13 December 2026  
**Prepared for:** Frontier Treks & Expedition Pvt. Ltd. (Boudha-6, Kathmandu, Nepal)  
**Scope:**

1. Resolve all **12 catalogue trips** currently holding `elevation: null` (`"Ask for route height"` / `"Ask for flight profile"`), recommending exact typed `TripElevation` values, `TripElevation["kind"]` schema updates, copy/caveat refinements, `docs/elevations.md` register rows, and `tests/elevations.spec.ts` updates.
2. Audit all **42 remaining catalogue trips** to verify **zero** `"Ask for route height"`, `"Ask for flight profile"`, or `"Confirm"` elevation placeholders remain across all **54 trips** (plus flag minor consistency items).
3. Verify **2025–2026 cross-border access, permit, visa, and operating constraints** for **Tibet (China)**, **Pakistan**, **Xinjiang (China)**, **Bhutan**, and **India**, with exact recommended copy updates for `apps/web/src/lib/regions.ts` and `apps/web/src/lib/company.ts` (`beyond-nepal`) and a Kathmandu operator verification checklist.

**Ownership Boundary:** Research and specification only — no source files (`treks.ts`, `climbs.ts`, `expeditions.ts`, `trip-model.ts`, `route-elevation.ts`, `regions.ts`, `company.ts`, `docs/elevations.md`, or `tests/*`) have been edited directly by this pass.

---

## 1. Schema, Formatter & Test Contract Recommendations

### 1.1 `TripElevation["kind"]` in `apps/web/src/lib/trip-model.ts`

Currently:

```ts
export interface TripElevation {
  kind: "Base camp" | "Pass" | "Summit" | "Viewpoint";
  feature: string;
  metres: number;
  approximate?: true;
}
```

**Recommended additions (2 new literals, keeping labels concise and feature-specific):**

```ts
export interface TripElevation {
  kind:
    | "Base camp"
    | "Pass"
    | "Scenic overflight"
    | "Summit"
    | "Temple stop"
    | "Viewpoint";
  feature: string;
  metres: number;
  approximate?: true;
}
```

- **`"Scenic overflight"`** (used by `everest-helicopter`): Accurately describes the upper Khumbu aerial viewing corridor (`EBC & Kala Patthar · about 5,400 m`) without falsely asserting Mount Everest's 8,849 m summit, an unverified 7,010 m flight ceiling, or a guaranteed landing at Everest Base Camp or Kala Patthar. _(Alternative if the coordinator prefers landing-only semantics: `"Highest landing"` for Syangboche ~3,880 m or Pheriche ~4,371 m — rejected as primary because Frontier's flight enters the high Khumbu valley above Pheriche for close Everest views, and a 3,880 m label understates the actual upper-valley scenic flight profile.)_
- **`"Temple stop"`** (used by `lower-mustang`): Accurately classifies Muktinath (`Muktinath · about 3,800 m`), which is a pilgrimage shrine precinct rather than a pass, base camp, summit, or purely scenic viewpoint. _(Alternative if a general label is preferred: `"High point"`, though `docs/elevations.md` intentionally moved away from generic `"High point"` to feature-specific labels.)_

### 1.2 Eliminating `null` Elevation Fallbacks (`trip-model.ts`, `route-elevation.ts`, `tests/elevations.spec.ts`)

- Once all 12 trips below are populated, **all 54 trips** carry a verified numeric `TripElevation`.
- **Type tightening:** Narrow `Trip["elevation"]` from `TripElevation | null` to `TripElevation` in `apps/web/src/lib/trip-model.ts` (making a missing elevation a compile-time error), and simplify `routeElevation` in `apps/web/src/lib/route-elevation.ts` (removing the dead `"Ask for route height"` / `"Ask for flight profile"` branches — or keeping a defensive guard only if tests explicitly cover fallback formatting).
- **`tests/elevations.spec.ts` alignment (critical):**
  1. `tests/elevations.spec.ts` lines 48–76 strictly require column 3 (`After`) of every row in `docs/elevations.md` to equal:
     ```ts
     `${label} — ${value.replace(" · ", ", ")}`;
     ```
     Every `docs/elevations.md` `"After"` value specified in Section 2 below obeys this exact string contract.
  2. Update the explicit assertions on lines 15–16 of `tests/elevations.spec.ts` (`upper-mustang` and `everest-helicopter`) to assert their resolved values:
     - `["upper-mustang", "Pass", "Chogo La (Marang La) · about 4,280 m"]`
     - `["everest-helicopter", "Scenic overflight", "EBC & Kala Patthar · about 5,400 m"]`
  3. Add a regression assertion: `expect(trips.every((trip) => trip.elevation !== null)).toBe(true)` (and verify neither `"Ask for route height"` nor `"Ask for flight profile"` appears in the directory output).
  4. If Dolpo's `feature` is updated to `"Kang La (Ngadra La)"` (see Section 3.2), also update line 14 of `tests/elevations.spec.ts`.

---

## 2. Resolution of All 12 Trips Currently Missing Elevations (`elevation: null`)

Every resolution below is anchored to **Frontier Treks' exact published stages** in `treks.ts`, `climbs.ts`, and `expeditions.ts` — never substituted with a competitor's itinerary. Where credible topographic sources span a small range or route turnarounds vary seasonally, `approximate: true` (`about X,XXX m`) is applied.

### 2.1 Master Resolution Table (12 Trips)

| # | Slug & File | Activity / Region / Days | Exact Proposed `elevation` Object | Rendered UI (`label` / `value`) | Exact `docs/elevations.md` "After" Column | Primary Evidence Basis |
| :-: | :-- | :-- | :-- | :-- | :-- | :-- |
| **1** | `upper-mustang`<br>`treks.ts` | Trekking · Mustang · 16d | `{ kind: "Pass", feature: "Chogo La (Marang La)", metres: 4280, approximate: true }` | `Pass`<br>`Chogo La (Marang La) · about 4,280 m` | `Pass — Chogo La (Marang La), about 4,280 m` | Highest pass on the Lo Manthang–Ghar Gompa–Drakmar return loop (Mapcarta/OSM: 4,280 m; route guides: 4,230–4,280 m; outbound Nyi La ~4,010 m; Lo Manthang town ~3,806–3,840 m). |
| **2** | `langtang-valley`<br>`treks.ts` | Trekking · Langtang · 10d | `{ kind: "Viewpoint", feature: "Tserko Ri", metres: 4985, approximate: true }` | `Viewpoint`<br>`Tserko Ri · about 4,985 m` | `Viewpoint — Tserko Ri, about 4,985 m` | Day 6 Kyanjin walk towards Tserko Ri (Tsergo Ri); OSM/Mapcarta & trekker cairn ~4,984–4,985 m (ridge geodetic point 5,033 m; Frontier header 5,000 m). Shorter Kyanjin Ri (~4,773 m) distinguished in copy. |
| **3** | `abc-via-nar-phu-valley`<br>`treks.ts` | Trekking · Annapurna · 19d<br>_(Nar Phu Valley via Chame)_ | `{ kind: "Pass", feature: "Kang La", metres: 5320, approximate: true }` | `Pass`<br>`Kang La · about 5,320 m` | `Pass — Kang La, about 5,320 m` | Highest crossing on the actual Chame-return loop (`Koto -> Phu -> Nar -> Kang La -> Ngawal -> Chame`). Matches Frontier's 5,320 m heading and digital topo guides; `approximate: true` covers 5,306 m Survey/Nepa Map contours. |
| **4** | `lower-mustang`<br>`treks.ts` | Trekking · Mustang · 12d | `{ kind: "Temple stop", feature: "Muktinath", metres: 3800, approximate: true }` | `Temple stop`<br>`Muktinath · about 3,800 m` | `Temple stop — Muktinath, about 3,800 m` | Upper turnaround of the `Marpha -> Kagbeni -> Jharkot -> Muktinath` route. NTB official pilgrimage guides cite 3,800 m; topo/Wikipedia & Frontier header cite 3,760–3,762 m; Ranipauwa bazaar sits at ~3,710 m. |
| **5** | `makalu-sherpani-col`<br>`treks.ts` | Trekking · Makalu · 26d | `{ kind: "Pass", feature: "West Col", metres: 6135, approximate: true }` | `Pass`<br>`West Col · about 6,135 m` | `Pass — West Col, about 6,135 m` | Highest pass on the Makalu–Hongu–Khumbu traverse. Erwin Schneider _Khumbu Himal_ / HMG survey mapping records West Col at 6,135 m (Frontier Day 17: 6,135 m; overview: 6,143 m; twin Sherpani Col ~6,110–6,146 m; Amphu Laptsa ~5,845 m). |
| **6** | `langtang-gosaikunda-helambu`<br>`treks.ts` | Trekking · Langtang · 16d | `{ kind: "Pass", feature: "Lauribina La", metres: 4610 }` | `Pass`<br>`Lauribina La · 4,610 m` | `Pass — Lauribina La, 4,610 m` | Mandatory on-route pass connecting Gosaikunda (~4,380 m) to Helambu, consistently listed at 4,610 m by NTB, Langtang NP guides, and Frontier's header. Optional Kyanjin viewpoints (Kyanjin Ri ~4,773 m / Tserko Ri ~4,985 m) clearly separated in copy. |
| **7** | `kanchenjunga-circuit`<br>`treks.ts` | Trekking · Kanchenjunga · 23d | `{ kind: "Base camp", feature: "Pangpema North Base Camp", metres: 5143, approximate: true }` | `Base camp`<br>`Pangpema North Base Camp · about 5,143 m` | `Base camp — Pangpema North Base Camp, about 5,143 m` | Unambiguous northern high point on the full circuit (`Ghunsa -> Kambachen -> Lhonak ~4,780 m -> Pangpema ~5,143 m`; Sele Le/Sinelapche passes ~4,480–4,660 m; Oktang south viewpoint ~4,730 m). |
| **8** | `chulu-east`<br>`climbs.ts` | Peak climbing · Annapurna · 22d | `{ kind: "Summit", feature: "Chulu East", metres: 6584 }` | `Summit`<br>`Chulu East · 6,584 m` | `Summit — Chulu East, 6,584 m` | Official NMA & Nepal DoT permit register elevation (`28°44′10″N, 84°02′05″E`; _Himalayan Database_: Chulu Central). Caveat clearly distinguishes Frontier's 6,429 m SE point and Chulu Far East (6,038–6,059 m). |
| **9** | `yala-peak`<br>`climbs.ts` | Peak climbing · Langtang · 14d | `{ kind: "Summit", feature: "Yala Peak", metres: 5732 }` | `Summit`<br>`Yala Peak · 5,732 m` | `Summit — Yala Peak, 5,732 m` | Official Nepal DoT register (`28°14′24″N, 85°37′33″E`) and Frontier Day 9 both record 5,732 m. Caveat distinguishes the lower southern trekking top (~5,500–5,520 m) commonly climbed commercially and sub-5,800 m royalty waiver rules. |
| **10** | `everest-helicopter`<br>`climbs.ts` | Helicopter tour · Everest · 1d | `{ kind: "Scenic overflight", feature: "EBC & Kala Patthar", metres: 5400, approximate: true }` | `Scenic overflight`<br>`EBC & Kala Patthar · about 5,400 m` | `Scenic overflight — EBC & Kala Patthar, about 5,400 m` | Typical upper Khumbu scenic overflight corridor (~5,300–5,500 m above EBC ~5,364 m / Kala Patthar ~5,545 m). Rejects 8,849 m summit and unverified 7,010 m claim; copy distinguishes Syangboche (~3,880 m) & Pheriche (~4,371 m) landings under CAAN rules. |
| **11** | `broad-peak`<br>`expeditions.ts` | Expedition · Pakistan · 50d | `{ kind: "Summit", feature: "Broad Peak", metres: 8051 }` | `Summit`<br>`Broad Peak · 8,051 m` | `Summit — Broad Peak, 8,051 m` | Universally accepted modern Main Summit elevation (8000ers.com, China national sport standard). Caveat notes PTDC (8,047 m) / GB brochure (8,057 m) variance, legacy Day 41 typo (8,068 m), and Foresummit (~8,028–8,030 m) vs Main Summit. |
| **12** | `nuptse`<br>`expeditions.ts` | Expedition · Everest · 44d | `{ kind: "Summit", feature: "Nuptse I", metres: 7861 }` | `Summit`<br>`Nuptse I · 7,861 m` | `Summit — Nuptse I, 7,861 m` | Standard international / AAC elevation for Nuptse I (Main Summit), matching Frontier's own ridge description (rejecting erroneous 7,884/7,885 m headers). Caveat notes DoT (7,855 m) & HDB (7,864 m) spread plus lower ridge sub-peaks (7,732–7,827 m). |

---

### 2.2 Detailed Route-by-Route Specifications, Wording Updates & Sources

#### 1. `upper-mustang` (`apps/web/src/lib/treks.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Jomsom -> Kagbeni`), Stage 2 (`Ghami, Tsarang and Drakmar` via cairned passes), Stage 3 (`Lo Manthang`).
- **Proposed `elevation`:**
  ```ts
  elevation: {
    kind: "Pass",
    feature: "Chogo La (Marang La)",
    metres: 4280,
    approximate: true,
  },
  ```
- **Revised `caveat` (recommended):**
  > `"Chogo La / Marang La (~4,230–4,280 m) is the highest pass on the Lo Manthang–Ghar Gompa–Drakmar walking loop, while outbound Nyi La sits around 4,010 m and Lo Manthang itself lies near 3,806–3,840 m. Exact pass crossings depend on your foot-versus-jeep routing; we send a dated day-by-day plan confirming nights in Lo Manthang and whether both Jomsom flights are included."`
- **Proposed `docs/elevations.md` row:** `| \`upper-mustang\` | 3,806 m | Pass — Chogo La (Marang La), about 4,280 m | Nepal, Mustang. On the Chhusang–Ghami–Tsarang–Lo Manthang–Drakmar loop, the return leg from Lo Manthang past Ghar Gompa to Drakmar crosses Chogo La / Marang La (~4,230–4,280 m; OSM/Mapcarta 4,280 m), above outbound Nyi La (~4,010 m) and Lo Manthang settlement (~3,806–3,840 m; NTB rounds to 4,000 m). Confirm exact footpath passes vs road sections. [NTB Mustang][mustang], [Mapcarta Marang La][marangla]. |`
- **Consequential assumptions:** Assumes the written itinerary uses the classic western return trail via Ghar Gompa (Lo Gekar) and Drakmar as described in `treks.ts` Stage 2 (if a road-assisted variant bypasses Drakmar/Chogo La, Nyi La ~4,010 m becomes the high pass; Kora La at ~4,660 m on the Tibet border is a separate jeep excursion, not part of this walking loop).
- **Sources (checked 13 Dec 2026):**
  - Nepal Tourism Board — Lo Manthang, Mustang: https://ntb.gov.np/lo-manthang-monastery--mustang
  - UNESCO Tentative List — Medieval Earthen Walled City of Lo Manthang: https://whc.unesco.org/en/tentativelists/5256/
  - Mapcarta / OpenStreetMap — Morang La / Marang La (4,280 m, Mustang): https://mapcarta.com/ (via OSM Mustang pass dataset)

#### 2. `langtang-valley` (`apps/web/src/lib/treks.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Syabrubesi -> Langtang Khola`), Stage 2 (`Langtang village`), Stage 3 (`Kyanjin Gompa` with Day 6 ridge walk towards Kyanjin Ri or Tserko Ri).
- **Proposed `elevation`:**
  ```ts
  elevation: {
    kind: "Viewpoint",
    feature: "Tserko Ri",
    metres: 4985,
    approximate: true,
  },
  ```
- **Revised `caveat` (recommended):**
  > `"Tserko Ri’s main cairn viewpoint sits near 4,985 m (with higher ridge surveys citing up to 5,033 m), while the shorter Kyanjin Ri ridge above Kyanjin Gompa (~3,870 m) reaches about 4,773 m. Your exact Day 6 turnaround depends on pace and weather; we confirm trek lodges and Kathmandu hotel nights in writing."`
- **Proposed `docs/elevations.md` row:** `| \`langtang-valley\` | 5,000 m | Viewpoint — Tserko Ri, about 4,985 m | Nepal, Rasuwa. Day 6 climbs from Kyanjin Gompa (~3,870 m) towards Tserko Ri (also Tsergo Ri). OpenStreetMap/Mapcarta and trekker GPS traces place the prayer-flag cairn near 4,984–4,985 m, while regional geodetic sheets cite 5,033 m on the ridge high point. Shorter Kyanjin Ri (~4,773 m) is a separate optional walk. [Mapped summit][tserko], [operator evidence](trek-evidence.md). |`
- **Consequential assumptions:** Treats Tserko Ri (referenced in Frontier's Day 6 outline and 5,000 m legacy header) as the route's headline viewpoint while explicitly distinguishing Kyanjin Ri (~4,773 m; lower bench ~4,300 m) as a lower turnaround option.
- **Sources (checked 13 Dec 2026):**
  - Mapcarta / OSM — Tserko Ri (`N632393142`, ~4,985 m): https://mapcarta.com/N632393142
  - DNPWC — Langtang National Park: https://dnpwc.gov.np/en/conservation-area-detail/72/

#### 3. `abc-via-nar-phu-valley` (`apps/web/src/lib/treks.ts` — display title: _Nar Phu Valley via Chame_)

- **Existing itinerary stages verified:** Stage 1 (`Besisahar -> Chamje -> Bagarchhap -> Koto`), Stage 2 (`Khyang -> Phu -> Nar Phedi -> Nar`), Stage 3 (`Kang La -> Ngawal -> Chame -> Tal -> Besisahar`).
- **Proposed `elevation`:**
  ```ts
  elevation: {
    kind: "Pass",
    feature: "Kang La",
    metres: 5320,
    approximate: true,
  },
  ```
- **Revised `caveat` (recommended):**
  > `"Although historically catalogued under an ABC alias, this walking loop crosses Manang’s Kang La (~5,306–5,320 m, distinct from Dolpo’s Kang La) and returns via Chame without visiting Annapurna Base Camp. We send a verified stage map with pass heights and roadhead transfers before booking."`
- **Proposed `docs/elevations.md` row:** `| \`abc-via-nar-phu-valley\` | Confirm | Pass — Kang La, about 5,320 m | Nepal, Manang. The advertised Chame return via Ngawal crosses Nar Phu’s Kang La (distinct from Dolpo’s Kang La / Ngadra La) and does not visit Annapurna Base Camp. Frontier’s 5,320 m heading matches modern digital route profiles, while Nepal Survey / Himalayan Maphouse contours record 5,306 m. Reconfirm stage heights and transfers. [Operator evidence](trek-evidence.md). |`
- **Consequential assumptions:** Evaluates the actual advertised walking stages (Nar Phu loop returning through Chame) rather than the misnamed legacy URL alias (`abc-via-nar-phu-valley`).
- **Sources (checked 13 Dec 2026):**
  - Frontier Treks trek evidence (`docs/trek-evidence.md` line 21)
  - DNPWC — Annapurna Conservation Area: https://dnpwc.gov.np/en/conservation-area-detail/78/
  - Wikipedia / Nepa Maps reference — Kang La Pass, Nar Phu (5,306–5,320 m): https://en.wikipedia.org/wiki/Nar_Phu_Valley

#### 4. `lower-mustang` (`apps/web/src/lib/treks.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Jomsom -> Marpha -> Kagbeni`), Stage 2 (`Jharkot -> Muktinath -> return to Jomsom`).
- **Proposed `elevation`:**
  ```ts
  elevation: {
    kind: "Temple stop",
    feature: "Muktinath",
    metres: 3800,
    approximate: true,
  },
  ```
- **Revised `caveat` (recommended):**
  > `"Muktinath’s temple precinct sits near 3,760–3,800 m (with Ranipauwa village just below at ~3,710 m). We confirm your exact starting point (Jomsom fly-in vs. Nayapul overland), village footpaths off the motor road, and which Pokhara flights are covered in writing."`
- **Proposed `docs/elevations.md` row:** `| \`lower-mustang\` | 3,760 m | Temple stop — Muktinath, about 3,800 m | Nepal, Mustang. Route visits Marpha, Kagbeni, Jharkot and the Muktinath pilgrimage complex. Nepal Tourism Board official guides round Muktinath Temple to 3,800 m; topographic databases and Frontier’s heading record ~3,760–3,762 m at the shrine and ~3,710 m at Ranipauwa bazaar below. Confirm exact start point and upper walk turnaround. [NTB pilgrimage][pilgrimage], [operator evidence](trek-evidence.md). |`
- **Consequential assumptions:** Assumes the itinerary turns around at the Muktinath shrine precinct and does not climb higher onto Thorong La (5,416 m) or enter restricted Upper Mustang north of Kagbeni.
- **Sources (checked 13 Dec 2026):**
  - Nepal Tourism Board — Pilgrimage Sites (Muktinath, 3,800 m): https://trade.ntb.gov.np/tourist-destination/pilgrimage-sites-2/
  - Wikipedia / Geographic reference — Muktinath (3,710–3,800 m): https://en.wikipedia.org/wiki/Muktinath

#### 5. `makalu-sherpani-col` (`apps/web/src/lib/treks.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Tumlingtar -> Khandbari -> Num -> Tashigaon -> Makalu Base Camp`), Stage 2 (`Sherpani Col, West Col and Amphu Laptsa` into Chhukung), Stage 3 (`Tengboche -> Namche -> Lukla`).
- **Proposed `elevation`:**
  ```ts
  elevation: {
    kind: "Pass",
    feature: "West Col",
    metres: 6135,
    approximate: true,
  },
  ```
- **Revised `caveat` (recommended):**
  > `"West Col (~6,135–6,143 m) and neighbouring Sherpani Col (~6,110–6,146 m; historical East Col ~6,180 m) are twin glaciated crossings above the Barun–Hongu plateau, followed by steeper Amphu Laptsa (~5,845 m). Exact crossing points, fixed-line rope support and full mountaineering gear lists are confirmed in writing."`
- **Proposed `docs/elevations.md` row:** `| \`makalu-sherpani-col\` | Confirm | Pass — West Col, about 6,135 m | Nepal, Makalu–Khumbu. Traverses three glaciated cols: Sherpani Col (~6,110–6,146 m; historical East Col 6,180 m on Schneider’s map), West Col (6,135 m on Erwin Schneider’s _Khumbu Himal_ map and Frontier day 17; 6,143 m in Frontier’s overview), and Amphu Laptsa (~5,845 m). Confirm seasonal glacier routing and technical support. [Department register, Chago approach][dot], [Schneider map archive][schneider], [operator evidence](trek-evidence.md). |`
- **Consequential assumptions:** Adopts West Col (`about 6,135 m`) because Erwin Schneider's authoritative _Khumbu Himal_ / HMG survey mapping explicitly gives 6,135 m for West Col (agreeing with Frontier's own Day 17 figure) whereas "Sherpani Col" in modern trekking usage varies across the East Col / Sherpani Col glacier saddle (~6,110–6,180 m). Both twin cols sit in the ~6,135 m band and are named together in the caveat.
- **Sources (checked 13 Dec 2026):**
  - Nepal Department of Tourism — _Mountaineering in Nepal: Facts & Figures 2025_: https://giwmscdntwo.gov.np/media/pdf_upload/Facts%202025%20Final_jktttlf.pdf
  - Erwin Schneider _Khumbu Himal_ / Himalaya-Info cartographic reference (West Col 6,135 m; East Col 6,180 m): https://www.himalaya-info.org/
  - Wikipedia — Amphu Lapcha (5,845 m): https://en.wikipedia.org/wiki/Amphu_Lapcha

#### 6. `langtang-gosaikunda-helambu` (`apps/web/src/lib/treks.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Syabrubesi -> Mundu -> Kyanjin Gompa` with side-walk options `-> Lama Hotel`), Stage 2 (`Thulo Syabru -> Sing Gompa -> Gosaikunda ~4,380 m`), Stage 3 (`Lauribina La ~4,610 m -> Ghopte -> Tarkeghyang -> Shermathang -> Melamchi Bazaar`).
- **Proposed `elevation`:**
  ```ts
  elevation: { kind: "Pass", feature: "Lauribina La", metres: 4610 },
  ```
- **Revised `caveat` (recommended):**
  > `"Lauribina La (4,610 m) is the mandatory pass crossing between Gosaikunda and Helambu; optional acclimatisation walks above Kyanjin Gompa reach higher — Kyanjin Ri (~4,773 m) or Tserko Ri (~4,985 m) — if included. We confirm your chosen side walks, lodges and Melamchi exit transfer in writing."`
- **Proposed `docs/elevations.md` row:** `| \`langtang-gosaikunda-helambu\` | Confirm | Pass — Lauribina La, 4,610 m | Nepal, Rasuwa into Helambu. Lauribina La (also Laurebina La) at 4,610 m is the mandatory on-route pass beyond Gosaikunda (~4,380 m) and matches Frontier’s headline. Separate optional side walks above Kyanjin Gompa (Kyanjin Ri ~4,773 m; Tserko Ri ~4,985 m, cited as 5,050 m on Frontier day 6) are distinguished in route notes. [DNPWC Langtang][langtangnp], [operator evidence](trek-evidence.md). |`
- **Consequential assumptions:** Separates the mandatory on-route pass (`Lauribina La, 4,610 m`) from optional day-walk viewpoints above Kyanjin (`Kyanjin Ri ~4,773 m` / `Tserko Ri ~4,985 m`), matching the exact editorial phrasing already in `treks.ts` lines 816 and 828 (`"side-walk options"` / `"optional viewpoints"`).
- **Sources (checked 13 Dec 2026):**
  - DNPWC — Langtang National Park: https://dnpwc.gov.np/en/conservation-area-detail/72/
  - Ramsar Sites Information Service — Gosaikunda and Associated Lakes: https://rsis.ramsar.org/
  - Frontier Treks trek evidence (`docs/trek-evidence.md` line 27)

#### 7. `kanchenjunga-circuit` (`apps/web/src/lib/treks.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Bhadrapur -> Ilam -> Taplejung -> Chirwa -> Lelep -> Gyabla -> Ghunsa`), Stage 2 (`Kambachen -> Lhonak -> Pangpema North Base Camp -> Ghunsa`), Stage 3 (`Sele Le pass complex -> Cheram -> Ramche -> Oktang south viewpoint -> Torongding`).
- **Proposed `elevation`:**
  ```ts
  elevation: {
    kind: "Base camp",
    feature: "Pangpema North Base Camp",
    metres: 5143,
    approximate: true,
  },
  ```
- **Revised `caveat` (recommended):**
  > `"Pangpema North Base Camp (~5,143 m, visited from Lhonak ~4,780 m) is the circuit’s highest point, ahead of the Sele Le / Sinelapche pass complex (~4,480–4,660 m; legacy text cites 4,830 m) and the southern Oktang viewpoint (~4,730 m above Ramche ~4,580 m). We confirm exact turnarounds, lodge vs. tent nights and Kathmandu hotel nights in writing."`
- **Proposed `docs/elevations.md` row:** `| \`kanchenjunga-circuit\` | Confirm | Base camp — Pangpema North Base Camp, about 5,143 m | Nepal, Taplejung. Standard Kanchenjunga Conservation Area maps place Pangpema (North Base Camp) at 5,140–5,143 m above Lhonak (~4,780 m), well above the Sele Le / Sinelapche pass complex (~4,480–4,660 m; Frontier day 15 cites 4,830 m) and the Oktang south viewpoint (~4,730 m above Ramche ~4,580 m). The Film Development Board cites 5,400 m for an upper overlook, while Frontier day 12 misassigned Lhonak’s 4,785 m height to Pangpema. [Operator evidence](trek-evidence.md), [local guide][kanchcamp], [government filming sites][kanchgov]. |`
- **Consequential assumptions:** Assumes the full north-and-south circuit reaches Pangpema North Base Camp as explicitly stated in `treks.ts` Stage 2 (if snow/weather turns a group back at Lhonak, maximum height is ~4,780 m).
- **Sources (checked 13 Dec 2026):**
  - DNPWC — Kanchenjunga Conservation Area: https://dnpwc.gov.np/en/conservation-area-detail/79/
  - Film Development Board, Nepal — Kanchenjunga destination sheet: https://www.film.gov.np/destination/5
  - Kanchenjunga Base Camp elevation breakdown (Pangpema 5,143 m / Lhonak 4,780 m / Oktang 4,730 m): https://accessnepaltour.com/kanchanjunga-base-camp-elevation/

#### 8. `chulu-east` (`apps/web/src/lib/climbs.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Koto -> Nar & Phu -> Kang La -> Chulu climbing camps`), Stage 2 (`Chulu climb -> Tilicho Lake ~4,919 m -> Mesokanto La -> Jomsom`).
- **Proposed `elevation`:**
  ```ts
  elevation: { kind: "Summit", feature: "Chulu East", metres: 6584 },
  ```
- **Revised `caveat`:** Existing `climbs.ts` line 286 is already exemplary — keep as is (minor polish to reference the primary 6,584 m permit height first):
  > `"NMA and Nepal Department of Tourism permit registers list Chulu East at 6,584 m (labeled Chulu Central in The Himalayan Database), while some maps label the 6,429 m southeast point as Chulu East and Chulu Far East sits separately at 6,038–6,059 m. We confirm exact summit coordinates, NMA permit peak and the Thorong La fallback if Mesokanto La is snowbound."`
- **Proposed `docs/elevations.md` row:** `| \`chulu-east\` | 6,429 m | Summit — Chulu East, 6,584 m | Nepal, Damodar Himal, Manang. Follows the official NMA and Nepal Department of Tourism permit register listing Chulu East at 6,584 m (28°44′10″N, 84°02′05″E; _Himalayan Database_: Chulu Central). Frontier’s summit day cites 6,429 m (the southeast subsidiary point on some maps), while Chulu Far East is registered separately at 6,038–6,059 m. Confirm summit coordinates and permit peak before booking. [Frontier day plan][chuluroute], [NMA][nma], [Himalayan Database guide][hdb], [Far East permit record][far]. |`
- **Consequential assumptions:** Follows the exact NMA / Nepal DoT permit-register authority hierarchy already applied to `lobuche-east` (6,090 m), `island-peak` (6,160 m), `mera-peak` (6,470 m), and `naya-kanga` (5,863 m), while preserving full transparency on the 6,429 m southeast point and 6,038–6,059 m Far East peak.
- **Sources (checked 13 Dec 2026):**
  - Nepal Mountaineering Association (NMA) — Official NMA Peaks: https://www.nepalmountaineering.org/nma-peaks
  - Nepal Department of Tourism — _Mountaineering in Nepal: Facts & Figures 2025_: https://giwmscdntwo.gov.np/media/pdf_upload/Facts%202025%20Final_jktttlf.pdf
  - The Himalayan Database Guide (p. 52, Chulu massif nomenclature): https://www.himalayandatabase.org/downloads/Himalayan%20Database%20Guide.pdf#page=52

#### 9. `yala-peak` (`apps/web/src/lib/climbs.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Syabrubesi -> Lama Hotel -> Kyanjin Gompa`), Stage 2 (`Yala Base Camp -> summit day -> return`).
- **Proposed `elevation`:**
  ```ts
  elevation: { kind: "Summit", feature: "Yala Peak", metres: 5732 },
  ```
- **Revised `caveat`:** Existing `climbs.ts` line 446 is already accurate — minor polish to align with sub-5,800 m royalty rule:
  > `"Nepal’s official Department of Tourism register lists Yala Peak at 5,732 m (28°14′24″N, 85°37′33″E), while many commercial climbs turn around on a lower southern trekking top near 5,500–5,520 m. We confirm your exact target summit, technical kit list and current sub-5,800 m permit/garbage-deposit rules in writing."`
- **Proposed `docs/elevations.md` row:** `| \`yala-peak\` | 5,732 m | Summit — Yala Peak, 5,732 m | Nepal, Langtang, Rasuwa. Matches Nepal’s Department of Tourism register (28°14′24″N, 85°37′33″E) and Frontier day 9 at 5,732 m. Trekking maps and Peakbagger distinguish a lower southern top near 5,500–5,520 m commonly climbed by commercial groups; caveat clarifies both points and sub-5,800 m royalty waiver rules. [Department register][dot], [summit and south point][yalamap], [Frontier day plan][yalaroute]. |`
- **Consequential assumptions:** Uses the exact Nepal Department of Tourism register figure (5,732 m, also printed in Frontier's Day 9 outline), while transparently flagging the ~5,500–5,520 m southern trekking top. Note: under Nepal tourism policy, peaks under 5,800 m carry a zero NMA climbing royalty fee, though Langtang National Park entry, licensed climbing guide, and agency-administered garbage deposit rules still apply.
- **Sources (checked 13 Dec 2026):**
  - Nepal Department of Tourism — _Mountaineering in Nepal: Facts & Figures 2025_: https://giwmscdntwo.gov.np/media/pdf_upload/Facts%202025%20Final_jktttlf.pdf
  - Peakbagger — Yala Peak (south point vs main summit): https://www.peakbagger.com/peak.aspx?pid=24756

#### 10. `everest-helicopter` (`apps/web/src/lib/climbs.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Kathmandu via Lukla -> Dudh Koshi & Imja valleys towards Pheriche for high-valley views`), Stage 2 (`Syangboche break -> Lukla refuelling -> Kathmandu`).
- **Regulatory check (CAAN / Sagarmatha National Park, checked 13 Dec 2026):**
  - In late 2024, Sagarmatha National Park and Khumbu Pasang Lhamu Rural Municipality attempted to ban commercial sightseeing flights starting 1 January 2025; the **Civil Aviation Authority of Nepal (CAAN)** overruled the blanket ban under national aviation jurisdiction.
  - Commercial helicopter tours operate under strict **CAAN AOC, VFR weather, payload/weight-balance, and shuttle rules**:
    - **Everest Base Camp (~5,364 m):** Direct sightseeing landings at EBC are **prohibited** (reserved for medical evacuation and authorized expedition cargo); sightseeing helicopters perform an **aerial scenic overflight** over the Khumbu Glacier / EBC corridor.
    - **Kala Patthar (~5,545 m ridge; ~5,340–5,545 m landing/flyover corridor):** Regulated brief landings may occur under CAAN safety/weather/weight minimums (typically via 2-passenger shuttles staged from Pheriche), or tours remain scenic overflight only.
    - **Pheriche (~4,371 m):** Standard high-altitude shuttle/staging stop for payload splitting when carrying more than 2–3 passengers.
    - **Syangboche / Hotel Everest View (~3,880 m; Guinness cites 3,962 m):** Standard designated sightseeing/breakfast helipad landing above Namche Bazaar.
    - **Lukla (~2,860 m):** Routine refuelling stop.
  - **Explicit rejections:** NEVER quote Mount Everest's summit (`8,849 m`) or Frontier's legacy unverified `7,010 m` ceiling as flight altitude.
- **Proposed `elevation`:**
  ```ts
  elevation: {
    kind: "Scenic overflight",
    feature: "EBC & Kala Patthar",
    metres: 5400,
    approximate: true,
  },
  ```
- **Revised `stages` and `caveat` (recommended for 100% alignment):**
  - Stage 1 (`"Kathmandu into the upper Khumbu"`):
    > `"Depart Kathmandu via Lukla (~2,860 m) and follow the Dudh Koshi and Imja valleys past Pheriche (~4,371 m, used for passenger shuttles when weight limits apply) for a scenic aerial overflight (~5,300–5,500 m) above the Khumbu Glacier, Everest Base Camp and Kala Patthar."`
  - Stage 2 (`"Syangboche stop and return"`):
    > `"Descend for a planned viewing or breakfast break near Syangboche / Hotel Everest View (~3,880 m) before return refuelling at Lukla and flight back to Kathmandu, subject to VFR weather and CAAN rules."`
  - `caveat`:
    > `"Sightseeing landings directly at Everest Base Camp are prohibited; scenic flights overfly EBC and Kala Patthar (~5,300–5,500 m) while landings at Syangboche (~3,880 m), Pheriche (~4,371 m) or regulated Kala Patthar shuttles depend on VFR weather, payload limits and current CAAN regulations. No specific landing or maximum flight ceiling is guaranteed."`
- **Proposed `docs/elevations.md` row:** `| \`everest-helicopter\` | Confirm | Scenic overflight — EBC & Kala Patthar, about 5,400 m | Nepal, Khumbu. Represents the typical upper-Khumbu scenic overflight corridor (~5,300–5,500 m above EBC ~5,364 m and Kala Patthar ~5,545 m), rejecting both Everest’s 8,849 m summit and the legacy unverified 7,010 m flight-ceiling claim. Routine landings are lower — Lukla (~2,860 m), Syangboche / Hotel Everest View (~3,880 m) and Pheriche (~4,371 m shuttle hub) — and any Kala Patthar touchdown remains subject to CAAN payload and VFR weather rules (sightseeing landings at EBC are prohibited). [CAAN / Kathmandu Post][heli-caan], [Operator evidence](catalogue.md). |`
- **Sources (checked 13 Dec 2026):**
  - Kathmandu Post / MyRepublica / OnlineKhabar (Dec 2024 – 2025) — Sagarmatha NP ban proposal overruled by CAAN; Khumbu helicopter rules: https://kathmandupost.com/ , https://myrepublica.nagariknetwork.com/ , https://english.onlinekhabar.com/
  - Everest Chronicle — AOAN & CAAN Khumbu pad-safety protocols: https://everestchronicle.com/
  - Hotel Everest View / Syangboche elevation (3,880 m / 3,962 m): https://hoteleverestview.com/

#### 11. `broad-peak` (`apps/web/src/lib/expeditions.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Skardu -> Askole -> Jhola -> Paiju`), Stage 2 (`Urdukas -> Goro II -> Concordia -> Broad Peak Base Camp`, 29 climbing days), Stage 3 (`Khuburtze -> Mundung -> Askole -> Skardu -> Islamabad`).
- **Proposed `elevation`:**
  ```ts
  elevation: { kind: "Summit", feature: "Broad Peak", metres: 8051 },
  ```
- **Revised `caveat` (recommended polish of line 186):**
  > `"Broad Peak’s Main Summit stands at 8,051 m under modern international surveys (older Pakistan brochures print 8,047 m [PTDC] or 8,057 m [Gilgit-Baltistan], while legacy Day 41 misprinted Gasherbrum I’s 8,068 m figure). Climbs must also distinguish the exposed ridge traverse from the Foresummit / Rocky Summit (~8,028–8,030 m) to the true Main Summit — we confirm target objective, DTS-licensed Pakistani ground partner, current GB individual royalty fees and Askole–Skardu vehicle transfers in writing."`
- **Proposed `docs/elevations.md` row:** `| \`broad-peak\` | Confirm | Summit — Broad Peak, 8,051 m | Pakistan–China border, Karakoram; Pakistan approach. Adopts the modern internationally accepted Main Summit elevation (8,051 m, matching China’s sport standard and 8000ers.com). PTDC prints 8,047 m (matching Frontier’s header), the Gilgit-Baltistan brochure prints 8,057 m, and Frontier day 41 erroneously prints 8,068 m (Pakistan’s Gasherbrum I figure). Caveat distinguishes Broad Peak’s Foresummit (~8,028–8,030 m) from the Main Summit (8,051 m). [PTDC][ptdc], [Gilgit-Baltistan brochure][gb], [Chinese sport standards][china], [8000ers.com][8000ers]. |`
- **Consequential assumptions:** Aligns Broad Peak with the modern international / China national sport standard (`8,051 m`), matching how `docs/elevations.md` already handled `makalu` (8,485 m) and `muztagh-ata` (7,546 m). (See Section 3.2 regarding optional harmonization of `gasherbrum-i` from 8,068 m to 8,080 m.)
- **Sources (checked 13 Dec 2026):**
  - General Administration of Sport of China — National Mountaineering Standards (8,051 m): https://www.sport.gov.cn/rlzx/n5633/c28294142/part/28294152.pdf#page=190
  - 8000ers.com (Eberhard Jurgalski) — Broad Peak Main (8,051 m) & Foresummit (~8,028–8,030 m): https://www.8000ers.com/
  - PTDC (8,047 m) & Gilgit-Baltistan Brochure (8,057 m): https://tourism.gov.pk/pakistan.html , https://tourism.gov.pk/publications/Brochure.pdf#page=3

#### 12. `nuptse` (`apps/web/src/lib/expeditions.ts`)

- **Existing itinerary stages verified:** Stage 1 (`Lukla -> Namche -> Tengboche -> Pangboche -> Dingboche`), Stage 2 (`Lobuche -> shared Khumbu Glacier base camp`), Stage 3 (`25-day climbing window -> return to Lukla`).
- **Proposed `elevation`:**
  ```ts
  elevation: { kind: "Summit", feature: "Nuptse I", metres: 7861 },
  ```
- **Revised `caveat` (recommended polish of line 778):**
  > `"Nuptse I (Main Summit) is widely listed at 7,861 m (Nepal’s Department of Tourism register records 7,855 m and The Himalayan Database records 7,864 m; legacy 7,884–7,885 m headers are outdated). Because the seven-kilometre ridge also holds lower sub-peaks — including Nuptse II (7,827 m), Nuptse East I (7,795–7,804 m) and Nuptse West II (7,732 m) — we confirm exact summit coordinates, permit peak and climbing line in writing."`
- **Proposed `docs/elevations.md` row:** `| \`nuptse\` | Confirm | Summit — Nuptse I, 7,861 m | Nepal, Khumbu. Adopts the standard international / AAC figure for Nuptse I (Main Summit, 7,861 m), which also matches Frontier’s own ridge description (discarding erroneous 7,884/7,885 m headings). Nepal’s Department of Tourism register lists 7,855 m and The Himalayan Database (`NUPT`) lists 7,864 m. Distinct lower ridge sub-peaks (Nuptse II 7,827 m, Nuptse East I / `NUPE` 7,795–7,804 m, Nuptse West II / `NUPW` 7,732 m) are flagged in the caveat. [Department register][dot], [AAC climbing record][nuptseaac], [Himalayan Database][nuptsehdb]. |`
- **Consequential assumptions:** Names `Nuptse I` explicitly as the feature so the 7,861 m height unmistakably attaches to the main summit while preserving the requirement to confirm target ridge peak, coordinates, and shared Khumbu Icefall / EBC logistics in writing.
- **Sources (checked 13 Dec 2026):**
  - Nepal Department of Tourism — _Mountaineering in Nepal: Facts & Figures 2025_ (7,855 m): https://giwmscdntwo.gov.np/media/pdf_upload/Facts%202025%20Final_jktttlf.pdf
  - American Alpine Club — Nuptse climbing record (7,861 m): https://publications.americanalpineclub.org/articles/12200440702/Asia-Nepal-Malahangur-Asia-Nepal-Khumbu-Nuptse-North-Face-The-Crystal-Snake
  - The Himalayan Database Guide (`NUPT` 7,864 m; `NUPE` 7,795 m; `NUPW` 7,732 m): https://himalayandatabase.org/downloads/Himalayan%20Database%20Guide.pdf#page=57

---

## 3. Audit Confirmation of the Remaining 42 Trips (Zero Remaining Elevation Placeholders)

### 3.1 Complete Codebase Placeholder Scan (Checked 13 December 2026)

Scanned `apps/web/src/lib/treks.ts`, `climbs.ts`, `expeditions.ts`, `route-elevation.ts`, `trip-model.ts`, and `docs/elevations.md`:

- **Elevation `null` / `"Ask for route height"` / `"Ask for flight profile"` count:** Currently **12** (all 12 resolved in Section 2 above) -> **0** once applied.
- **`"Confirm"` in elevation fields:** **0** across all 54 trips (none exist in `elevation`).
- **Incidental non-elevation `"Confirm"` placeholder found:** `apps/web/src/lib/expeditions.ts` line 334 (`kanchenjunga`, world's 3rd highest peak at 8,586 m) still has **`grade: "Confirm"`** — the **sole remaining `"Confirm"` string** in any trip metadata field across all 54 routes. Recommend confirming with Kathmandu and updating to `"Difficult"` (consistent with all other 8,000 m Nepal expeditions) alongside the north-vs-south base camp caveat.

### 3.2 Verification Inventory of All 42 Previously Resolved Trips

| # | Slug | Collection | Current `elevation` (Verified Accurate) | Audit Status & Minor Consistency Notes |
| :-: | :-- | :-- | :-- | :-- |
| 1 | `everest-base-camp` | `treks.ts` | `Viewpoint — Kala Patthar · 5,545 m` | **PASS** (Khumbu report; distinct from EBC ~5,356–5,364 m). |
| 2 | `annapurna-base-camp` | `treks.ts` | `Base camp — Annapurna Base Camp · 4,130 m` | **PASS** (NTB). |
| 3 | `manaslu-circuit` | `treks.ts` | `Pass — Larkya La · 5,160 m` | **PASS** (NTB 5,160 m; Nepal Survey 1:50k 5,106 m noted in `docs/elevations.md`). |
| 4 | `gokyo-lakes` | `treks.ts` | `Viewpoint — Kala Patthar · 5,545 m` | **PASS** (Gokyo Ri 5,357 m distinct). |
| 5 | `annapurna-circuit` | `treks.ts` | `Pass — Thorong La · 5,416 m` | **PASS** (NTB). |
| 6 | `poon-hill` | `treks.ts` | `Viewpoint — Poon Hill · 3,210 m` | **PASS** (Nepal Film Development Board). |
| 7 | `three-passes` | `treks.ts` | `Viewpoint — Kala Patthar · 5,545 m` | **PASS** (Kongma La ~5,535 m, Cho La ~5,420 m, Renjo La ~5,360 m noted in stages). |
| 8 | `vip-everest-base-camp` | `treks.ts` | `Viewpoint — Kala Patthar · 5,545 m` | **PASS** (Pheriche heli return ~4,371 m). |
| 9 | `annapurna-base-camp-via-poon-hill` | `treks.ts` | `Base camp — Annapurna Base Camp · 4,130 m` | **PASS** (Poon Hill 3,210 m noted). |
| 10 | `nar-phu-valley` | `treks.ts` | `Pass — Thorong La · 5,416 m` | **PASS** (Kang La ~5,320 m noted in Stage 2). |
| 11 | `manaslu-tsum-valley` | `treks.ts` | `Pass — Larkya La · 5,160 m` | **PASS** (NTB 5,160 m; Ganesh Himal BC ~4,200 m lower). |
| 12 | `makalu-base-camp` | `treks.ts` | `Base camp — Makalu Base Camp · about 4,870 m` | **PASS** (`approximate: true`; maps 4,850–4,870 m). |
| 13 | `dhaulagiri-circuit` | `treks.ts` | `Pass — French Pass · about 5,360 m` | **PASS** (`approximate: true`; Dhampus Pass ~5,244 m already added in Stage 3). |
| 14 | `dolpo` | `treks.ts` | `Pass — Kang La · 5,350 m` | **PASS — RECOMMENDED DISAMBIGUATION:** Now that `abc-via-nar-phu-valley` displays `Pass — Kang La · about 5,320 m`, updating Dolpo's `feature` to `"Kang La (Ngadra La)"` (matching `treks.ts` line 858 & `docs/elevations.md` line 32) prevents two distinct passes both rendering as `"Pass — Kang La"` at different elevations in `/trips?view=list`. _(Requires 1-line update in `tests/elevations.spec.ts` line 14 and `docs/elevations.md` line 32.)_ |
| 15 | `lobuche-east` | `climbs.ts` | `Summit — Lobuche East · 6,090 m` | **PASS** (NMA/DoT; caveat distinguishes 6,119 m true summit). |
| 16 | `lobuche-east-gokyo` | `climbs.ts` | `Summit — Lobuche East · 6,090 m` | **PASS** (NMA/DoT; Cho La ~5,420 m noted). |
| 17 | `island-peak` | `climbs.ts` | `Summit — Imja Tse · 6,160 m` | **PASS** (NMA/DoT). |
| 18 | `mera-peak` | `climbs.ts` | `Summit — Mera Peak · 6,470 m` | **PASS** (NMA/DoT; caveat already clarifies Mera Central 6,461 m, North 6,476 m, South 6,065 m). |
| 19 | `island-peak-kongma-la` | `climbs.ts` | `Summit — Imja Tse · 6,160 m` | **PASS** (NMA/DoT; Kongma La ~5,535 m noted). |
| 20 | `tent-peak` | `climbs.ts` | `Summit — Tharpu Chuli · 5,663 m` | **PASS** (DoT; distinct from Kirat Chuli). |
| 21 | `chulu-west` | `climbs.ts` | `Summit — Chulu West · 6,419 m` | **PASS** (NMA/DoT/HDB). |
| 22 | `naya-kanga` | `climbs.ts` | `Summit — Naya Kanga · 5,863 m` | **PASS** (NMA/DoT). |
| 23 | `pisang-peak` | `climbs.ts` | `Summit — Pisang Peak · 6,091 m` | **PASS** (NMA/DoT). |
| 24 | `singu-chuli` | `climbs.ts` | `Summit — Singu Chuli · 6,501 m` | **PASS** (NMA/DoT). |
| 25 | `everest-expedition` | `expeditions.ts` | `Summit — Everest · 8,849 m` (`8848.86`) | **PASS** (Joint 2020 Nepal–China snow height, rounded on display). |
| 26 | `cho-oyu` | `expeditions.ts` | `Summit — Cho Oyu · 8,188 m` | **PASS** (Nepal DoT / HDB / 8000ers.com; China standard 8,201 m documented). |
| 27 | `gasherbrum-i` | `expeditions.ts` | `Summit — Gasherbrum I · 8,068 m` | **PASS — OPTIONAL CONSISTENCY NOTE:** Retains Pakistan GB brochure figure (`8,068 m`) with `caveat` noting modern international/China/8000ers.com height (`8,080 m`). Now that `broad-peak` uses modern `8,051 m`, the coordinator may optionally harmonize `gasherbrum-i` to `8,080 m` (updating `caveat` & `docs/elevations.md`) for uniform 8,000er survey standards, or retain `8,068 m` with its existing caveat. |
| 28 | `shisha-pangma` | `expeditions.ts` | `Summit — Shishapangma · 8,027 m` | **PASS** (Tibet tourism inventory / HDB / 8000ers.com; Central 8,008 m vs Main 8,027 m distinguished). |
| 29 | `annapurna-i` | `expeditions.ts` | `Summit — Annapurna I · 8,091 m` | **PASS** (NTB/DoT; North Base Camp Miristi Khola ~4,050–4,190 m clearly distinguished from southern trekking ABC). |
| 30 | `k2` | `expeditions.ts` | `Summit — K2 · 8,611 m` | **PASS** (Consistent across all sources). |
| 31 | `kanchenjunga` | `expeditions.ts` | `Summit — Kanchenjunga · 8,586 m` | **PASS (elevation)** — _non-elevation flag:_ `grade: "Confirm"` on line 334 is the only remaining `"Confirm"` field in the catalogue. |
| 32 | `lhotse` | `expeditions.ts` | `Summit — Lhotse · 8,516 m` | **PASS** (NTB/DoT/China). |
| 33 | `makalu` | `expeditions.ts` | `Summit — Makalu · 8,485 m` | **PASS** (Dept. of Mines & Geology / HDB / 8000ers.com). |
| 34 | `dhaulagiri` | `expeditions.ts` | `Summit — Dhaulagiri I · 8,167 m` | **PASS** (NTB/DoT; Stage 2 already corrected to include Dhampus Pass ~5,244 m and barren Hidden Valley). |
| 35 | `manaslu` | `expeditions.ts` | `Summit — Manaslu · 8,163 m` | **PASS** (NTB/DoT). |
| 36 | `gasherbrum-ii` | `expeditions.ts` | `Summit — Gasherbrum II · 8,035 m` | **PASS** (PTDC/China/8000ers.com). |
| 37 | `nanga-parbat` | `expeditions.ts` | `Summit — Nanga Parbat · 8,126 m` | **PASS** (PTDC/GB brochure; 8000ers.com 8,125 m). |
| 38 | `ama-dablam` | `expeditions.ts` | `Summit — Ama Dablam · 6,814 m` | **PASS** (Nepal DoT 2025 register; SNP/older 6,812 m noted). |
| 39 | `pumori` | `expeditions.ts` | `Summit — Pumori · 7,161 m` | **PASS** (Nepal DoT). |
| 40 | `baruntse` | `expeditions.ts` | `Summit — Baruntse · 7,129 m` | **PASS** (Nepal DoT; Makalu Barun NP jurisdiction already clarified). |
| 41 | `annapurna-iii` | `expeditions.ts` | `Summit — Annapurna III · 7,555 m` | **PASS** (Nepal DoT; Sabche Khola spelling already updated). |
| 42 | `muztagh-ata` | `expeditions.ts` | `Summit — Muztagh Ata · 7,546 m` | **PASS** (China national sport standard & Falaschi et al. 2023). |

---

## 4. Cross-Border Access, Permits & Operating Constraints (Late 2025 / 2026 Audit)

> **Operational framing principle:** An open border or published government fee schedule does **not** establish a confirmed Frontier Treks departure, fixed local ground operator, or guaranteed permit approval. All copy below frames cross-border journeys honestly as bespoke, seasonal enquiries subject to current partner and official authority confirmation.

### 4.1 Tibet Autonomous Region (China) — Checked 13 December 2026

- **Core Permits & Visas (Nepal Entry):**
  - **Tibet Travel Permit (TTB Permit):** Mandatory for all foreign travelers; cannot be applied for independently and must be obtained in advance via a licensed Tibetan agency.
  - **China Group Visa (Kathmandu):** Foreigners entering Tibet overland or by air from Nepal must obtain a paper **China Group Visa** issued through the **Chinese Embassy / Visa Center in Kathmandu** (on a separate security sheet listing all group members; two originals for entry/exit).
    - **Critical visa-cancellation rule:** Issuing a China Group Visa in Kathmandu **automatically overrides and cancels** any existing individual Chinese tourist visa (L visa) or visa-free eligibility.
    - **Group-size, biometrics & lead-time constraints:** Under tightened Kathmandu procedures, Group Visas require a formed group (commonly enforced at a **minimum of 4–5 travelers** entering/exiting together on the same itinerary), **physical original passports**, **in-person biometric/fingerprint submission** at the Kathmandu embassy/visa center (unless specific age/policy exemptions apply), and **3–5 full working days** in Kathmandu on designated submission days.
  - **Aliens' Travel Permit & Military/Border Clearances:** Mandatory beyond Lhasa for restricted border prefectures (Shigatse, Tingri, Nyalam — including Cho Oyu and Shishapangma corridors).
- **Nepal–Tibet Border Crossings:**
  - **Gyirong (Kerung / Rasuwagadhi) Port:** Primary modern overland corridor for tourists and expeditions, yet subject to **intermittent flood, landslide, and bridge closures**.
  - **Zhangmu (Khasa / Kodari) Port:** Reopened selectively and periodically used as an alternative overland crossing, though mountain roads toward Nyalam experience monsoon/construction disruptions.
  - **Operational implication:** Never promise a specific overland port months ahead; confirm active port status shortly before departure and evaluate Kathmandu–Lhasa flights as a contingency.
- **CTMA Climbing Permits (`cho-oyu`, `shisha-pangma`):**
  - All 8,000 m climbs in Tibet require **China Tibet Mountaineering Association (CTMA)** permits (coordinated with CMA), official climbing royalties for members and Sherpa staff, and months of advance clearance.
  - **2025–2026 Access Reality:** Foreign commercial access to Tibet's 8,000 m peaks — including **Cho Oyu** and **Shishapangma** — experienced **severe restrictions and outright seasonal closures** through 2025–2026 amid administrative crackdowns following an unauthorized commercial fireworks incident near Shigatse and anti-corruption probes involving Tibetan sports/CTMA officials. Seasonal opening must be verified directly with a licensed Tibetan ground partner before purchasing international flights.
- **Sources (checked 13 Dec 2026):**
  - Chinese Embassy in Nepal (Kathmandu visa/biometric notices): https://np.china-embassy.gov.cn/
  - Tibet Tourism / Group Visa & Gyirong/Zhangmu port trackers: https://www.tibettravel.org/ , https://www.tibettour.org/
  - ExplorersWeb / Abenteuer Berg / India Times (2025–2026 CTMA closures on Cho Oyu & Shishapangma): https://explorersweb.com/ , https://abenteuer-berg.de/

### 4.2 Pakistan (Gilgit-Baltistan — Karakoram & Western Himalaya) — Checked 13 December 2026

- **Visas & Zone Classification:**
  - Foreign climbers and restricted-zone trekkers (Baltoro Glacier / Concordia / K2 / Broad Peak / Gasherbrum I & II; Diamir / Nanga Parbat) apply via the official **Pakistan Online Visa System (`visa.nadra.gov.pk`)** under the **Mountaineering and Trekking** category, supported by a sponsorship letter from a **Department of Tourist Services (DTS)-licensed Pakistani tour operator**.
  - Restricted zones (border-adjacent Baltoro/Karakoram glaciers and peaks above 6,500 m) require formal permit processing via the **Gilgit-Baltistan Directorate of Tourist Services / Tourism Department (`dtsgb.gog.pk`)** and GB Council frameworks; peaks under 6,500 m have generally been royalty-exempt to encourage alpine climbing.
- **2025–2026 Climbing Royalty Fee Overhaul (Major Update):**
  - Gilgit-Baltistan replaced Pakistan's older collective team royalty (which covered up to 7 climbers on one fee) with **individual per-climber royalty fees**.
  - Following an initial steep hike (to $5,000 per climber for K2), tour-operator petitions (PATO), and a **Gilgit-Baltistan Chief Court stay order**, the **Gilgit-Baltistan Cabinet (13 May 2025)** ratified revised individual rates for foreign climbers:
    - **K2 (8,611 m):** **USD 3,500** per foreign climber (Summer, April–September); **USD 2,000** (Autumn, Oct–Nov); **USD 1,000** (Winter, Dec–Mar).
    - **Other 8,000 m peaks (Broad Peak, Gasherbrum I, Gasherbrum II, Nanga Parbat):** approximately **USD 2,500** per foreign climber in the primary summer season (subject to current GB notification slips paid locally via National Bank of Pakistan).
  - **Restricted-zone trekking permits:** Approximately USD 60–150+ per trekker depending on zone/season, plus park fees.
- **Mandatory Liaison Officers & Environmental Fees:**
  - **Liaison Officer (LO):** Mandatory for 8,000 m / restricted-zone expeditions; teams cover official LO fees (commonly ~USD 1,800–2,500 on 8,000 m peaks), transport, rations/kit, and mandatory insurance (e.g., PKR 3 million statutory coverage threshold).
  - **Central Karakoram National Park (CKNP) & Waste Fees:** Mandatory per-member/team environmental and waste-management fees (commonly USD 300–500) plus compulsory high-altitude porter and rescue insurance slips.
- **Transport & Weather Risk:**
  - **Islamabad–Skardu flights** operate under strict visual conditions through the Indus gorge and cancel frequently; expeditions must budget **2-day overland contingencies along the Karakoram Highway (KKH)** via Chilas/Jaglot (and extra hotel nights in Islamabad/Skardu) before non-refundable international departures.
- **Sources (checked 13 Dec 2026):**
  - Pakistan Online Visa System (NADRA — Mountaineering & Trekking): https://visa.nadra.gov.pk/
  - Directorate of Tourist Services, Gilgit-Baltistan (`dtsgb.gog.pk`): https://dtsgb.gog.pk/
  - ExplorersWeb / The News Pakistan / Abenteuer Berg (May 2025 GB Chief Court stay & Cabinet royalty settlement): https://explorersweb.com/ , https://www.thenews.com.pk/ , https://abenteuer-berg.de/

### 4.3 Xinjiang Uyghur Autonomous Region (China — Muztagh Ata) — Checked 13 December 2026

- **Mountaineering Permits (XMA / CMA):**
  - Permits for **Muztagh Ata (7,546 m)** are strictly controlled by the **Xinjiang Mountaineering Association (XMA / CXMA, `cxma.org.cn`)** under the **Chinese Mountaineering Association (CMA)**.
  - **Lead time & authorization:** Standard travel agencies and independent clubs cannot file foreign climbing permits; applications must go through authorized expedition channels **at least 60–90 days (2–3 months) in advance** with climbing resumes and passport data. Unauthorized or informal attempts face immediate shutdown by authorities.
  - Permits bundle structured base-camp management, ecological/trash fees, and official liaison protocols.
- **Visas & Sub-Basin Frontier Clearances:**
  - **Chinese Visa:** Individual Chinese visa supported by official XMA/operator invitation documentation once peak clearance is accepted (distinct from the Kathmandu Tibet Group Visa).
  - **Kashgar / Karakoram Highway (G314) Border Pass:** Traveling south from Kashgar past **Karakul Lake (~3,600 m)** to **Subashi** and Taxkorgan (Tashkurgan) near the Tajik/Pakistani/Kyrgyz frontiers requires a **Frontier / Border Area Permit (Aliens' Travel Permit)** processed via the Kashgar Public Security Bureau (PSB) and checked at highway security posts.
- **Kyrgyzstan Overland Handover (Torugart Pass, 3,752 m):**
  - Frontier's `muztagh-ata` itinerary enters overland from **Bishkek -> Naryn -> Torugart Pass -> Kashgar**. Independent transit across Torugart Pass is restricted: travelers require **pre-arranged licensed vehicles and guides on both the Kyrgyz and Chinese sides** meeting at the border, and schedules must account for strict customs hours, weekend closures, and public holidays on both sides of the frontier.
- **Sources (checked 13 Dec 2026):**
  - Xinjiang Mountaineering Association (CXMA) / Chinese Mountaineering Association: https://www.cxma.org.cn/ , https://www.chinamountaineering.org/
  - Muztagh Ata permit & Kashgar/Karakoram Highway logistics references: https://expedreview.com/ , https://centralasia-travel.com/

### 4.4 Bhutan — Checked 13 December 2026

- **Sustainable Development Fee (SDF) — Official Extension Verified:**
  - **Current International Adult Rate:** **USD 100 per person, per night** (a 50% reduction from the statutory USD 200 rate), officially extended by the Royal Government of Bhutan and **Department of Tourism (DoT)** from the earlier August 2027 sunset all the way through **31 December 2029**.
  - **Child & Regional Rates:** Ages **6–11** pay **USD 50/night**; children **5 and under** are **exempt**. **Indian nationals** pay the regional SDF of **Nu./INR 1,200/adult/night** (Nu./INR 600 ages 6–11).
  - **Additional Visa Fee:** One-time non-refundable **USD 40** e-Visa application fee (processing typically up to 5 business days).
  - **Budget reality:** The SDF is a direct government levy collected for **every night in Bhutan — including camping nights on treks** — and is **separate from** hotels, meals, transport, guides, and trekking crews.
- **Mandatory Licensed Bhutanese Guide Rule (2026 Clarification!):**
  - While Bhutan's modernized portal (`bhutan.travel`) lets visitors apply for their e-Visa, pay SDF, and book DoT-certified hotels directly (without requiring a fixed daily all-inclusive package price), the Department of Tourism issued formal clarifying **Notification Ref. No. DOT/SCD-17/2026/8206** reaffirming that **all international tourists must be accompanied by a licensed Bhutanese guide at all times** — including in **Paro and Thimphu**, at all monuments/dzongs, and on **all trekking routes** (which also require a registered Bhutanese operator, trekking permits, and licensed support crews).
  - The **sole guide-free exception** applies to short stays restricted strictly inside designated southern border towns (Phuentsholing, Samtse, Gelephu, Samdrupjongkhar) up to the first immigration checkpoint.
- **Kathmandu–Paro Air Access:**
  - Direct flights (~75 minutes) connect **Kathmandu (KTM)** and **Paro International Airport (PBH)** exclusively via **Drukair** (Royal Bhutan Airlines) and **Bhutan Airlines**. Approved Bhutan e-Visa clearance is required before boarding, and flight schedules must match approved visa/SDF dates exactly.
- **Sources (checked 13 Dec 2026):**
  - Department of Tourism, Royal Government of Bhutan (`bhutan.travel`): https://bhutan.travel/
  - Kuensel Online (Bhutan national newspaper — SDF USD 100 extension through 31 Dec 2029): https://kuenselonline.com/
  - Department of Tourism Clarification (`DOT/SCD-17/2026/8206` — mandatory licensed guide in Paro, Thimphu & nationwide): https://omgexp.com/ , https://kingdomofhappinesstours.com/

### 4.5 India (Indian Himalaya) — Checked 13 December 2026

- **Indian e-Visa, e-Arrival Card & Overland Entry Constraints:**
  - Official portal: **`https://indianvisaonline.gov.in`** (plus mandatory online **e-Arrival Card** completed within 72 hours before arrival).
  - **Entry-port trap for Nepal–India itineraries:** An Indian e-Visa is valid **only for first entry through designated Immigration Check Posts (ICPs)** — major designated airports (including Delhi, Kolkata, **Bagdogra** near Darjeeling/Sikkim, Guwahati, Varanasi, Lucknow), designated seaports, and only selectively designated land ICPs listed live on the official portal (e.g., Raxaul and Rupaidiha). **Major tourist land crossings such as Sunauli (near Lumbini) do NOT accept e-Visa entry.** Exiting India is permitted through any authorized ICP (including land borders). Travelers crossing overland from Nepal at a non-designated checkpoint must secure a **regular physical sticker visa** from an Indian Embassy/Mission beforehand.
- **State & Border-Zone Permits (ILP / RAP / PAP):**
  - **ILP (Inner Line Permit):** Applies primarily to Indian citizens entering restricted states/border sectors (and specific Ladakh/Uttarakhand border rules).
  - **RAP / PAP (Restricted / Protected Area Permits for Foreign Nationals):**
    - **Sikkim:** Foreigners require a baseline **RAP/ILP** simply to enter the state, plus a **Protected Area Permit (PAP)** for interior/high-altitude trekking and border valleys (e.g., North Sikkim, Dzongri/Goechala, Green Lake). **Solo foreigners cannot obtain Sikkim PAPs** — regulations require a **minimum of 2 foreign travelers** booked through a registered Sikkim agency.
    - **Ladakh:** Mainstream corridors (Leh, Nubra Valley, Pangong Tso) have relaxed foreign restrictions, though sensitive inner border sub-sectors and certain border treks still require formal permits processed through Leh authorities/agents.
    - **Uttarakhand & Himachal Pradesh:** High border valleys near the Tibet/China frontier (e.g., Uttarakhand's Niti, Milam, Johar, and Vyas valleys; high border pockets of Kinnaur and Lahaul–Spiti in Himachal) require **Inner Line / Protected Area clearances** through district magistrates/authorized agencies, with deep pockets periodically closed to foreigners.
- **Indian Mountaineering Foundation (IMF) Expeditions:**
  - Climbing officially opened peaks in the Indian Himalaya requires booking through the **Indian Mountaineering Foundation (`https://www.indmount.org`)** in New Delhi.
  - **Advance lead time:** Applications must be submitted **at least 90 days (3 months) before arrival** (provisional bookings open up to 3 years ahead with 25% advance, naming 2–3 alternative peaks).
  - **Visa & Fees:** Climbers require a formal **"X" (Mountaineering) Visa** (not a standard tourist e-Visa). Published IMF base peak royalties scale by elevation band (e.g., **USD 500** up to 6,500 m; **USD 700** for 6,501–7,000 m; **USD 1,000** above 7,000 m, plus team-size handling charges and state forest/garbage deposits).
  - **Mandatory Liaison Officer (LO):** IMF assigns an Indian Liaison Officer to foreign expeditions, with mandatory LO equipment hire (**USD 500**) plus full team-member logistics/expenses.
- **Sources (checked 13 Dec 2026):**
  - Government of India — Official Indian e-Visa Portal: https://indianvisaonline.gov.in/
  - Indian Mountaineering Foundation (IMF — Foreign Expedition Guidelines & Booking): https://www.indmount.org/
  - Government of Sikkim Tourism / Official Portal (RAP/PAP rules): https://sikkim.gov.in/ , https://sikkimtourism.gov.in/

---

## 5. Exact Recommended Copy Updates (`regions.ts` & `company.ts`)

### 5.1 `apps/web/src/lib/regions.ts` — Pakistan, Tibet, and China (Xinjiang)

#### Pakistan (`regions.ts` lines 102–111)

- **Recommended `choice` replacement:**
  > `"These 8,000 m listings are bespoke high-altitude expedition enquiries coordinated through DTS-licensed Pakistani ground partners. Under Gilgit-Baltistan’s updated individual per-climber royalty structure, expeditions also require a Pakistan Mountaineering and Trekking visa, a mandatory government Liaison Officer, Central Karakoram National Park waste fees, and schedule buffers for weather-sensitive Skardu flights versus the two-day Karakoram Highway drive. Start with your target peak and prior 7,000–8,000 m history so we can confirm current season fees, ground partners and support above base camp."`

#### Tibet (`regions.ts` lines 113–122)

- **Recommended `choice` replacement:**
  > `"Tibet climbing permits (CTMA), Tibet Travel Permits, Aliens’ Travel Permits and overland border crossings (Gyirong/Kerung or Zhangmu/Kodari) open, close and shift by administrative and weather decision — and foreign permits for Cho Oyu and Shishapangma have seen strict recent seasonal closures. Entering from Nepal also requires a China Group Visa processed in Kathmandu (which requires physical passports, in-person biometrics, several working days and group-size compliance, and cancels any existing Chinese visa). Treat these listings as bespoke seasonal enquiries: write early with your climbing resume so we can verify current access and local reception before you book flights."`

#### China / Xinjiang (`regions.ts` lines 124–133)

- **Recommended `choice` replacement:**
  > `"Our Muztagh Ata itinerary starts overland in Bishkek, Kyrgyzstan, crosses Torugart Pass into Kashgar, and follows the Karakoram Highway to Subashi. Foreign climbs require official Xinjiang Mountaineering Association (XMA/CMA) approval applied for at least two to three months ahead, an individual Chinese visa, a Kashgar border-area pass for the Pamir highway checkpoints, and pre-arranged licensed vehicle handovers on both sides of Torugart Pass. Enquire early so we can confirm current seasonal access, local operators on each side of the border, and high-camp support."`

### 5.2 `apps/web/src/lib/company.ts` — `beyond-nepal` Story (lines 110–139)

- **Recommended `intro` (keep calm, accurate, add Xinjiang/China alignment):**
  > `"Alongside our nine regions inside Nepal, our Kathmandu office handles bespoke enquiries for India, Tibet, Bhutan, Pakistan and Xinjiang (China). Because border ports, permits, royalty rules and local operators shift by season, tell us where you want to start and finish — we’ll tell you plainly what is open, what we run directly and where we coordinate with vetted local partners."`
- **Recommended `sections` refinements:**
  - **`India`:**
    > `"Tell us which Indian Himalayan region or town you have in mind — whether a standalone mountain walk or guided days added onto a wider Indian trip. Keep in mind that Indian e-Visas are valid only at designated airports, seaports and select land crossings (not all Nepal overland borders such as Sunauli), restricted border valleys in Sikkim, Ladakh, Uttarakhand and Himachal require state Protected or Inner Line Permits (with minimum-two-foreigner rules in Sikkim), and peak climbs require Indian Mountaineering Foundation booking at least 90 days ahead with a mountaineering visa and Liaison Officer."`
  - **`Tibet`:**
    > `"Let us know whether you’re planning a cultural plateau journey or a mountain approach from Nepal. Foreign travel requires a Tibet Travel Permit through a licensed Tibetan operator, while entering from Nepal requires a China Group Visa issued in Kathmandu (involving physical passports, biometrics, 3–5 working days and group-entry rules — and overriding any existing Chinese visa). Because Gyirong and Zhangmu overland crossings and CTMA climbing permits for Cho Oyu and Shishapangma open and close by administrative decision, we verify live seasonal access before you book flights."`
  - **`Bhutan`:**
    > `"Share your preferred balance between monasteries, valleys, festivals and days on foot — plus whether you plan to connect on Drukair or Bhutan Airlines between Kathmandu and Paro. Bhutan’s Sustainable Development Fee is currently set at USD 100 per adult per night (extended through 2029, separate from hotels, transport and trekking crews, alongside a USD 40 visa fee), and Bhutan’s Department of Tourism requires international visitors to travel with a licensed Bhutanese guide throughout Paro, Thimphu and all trekking routes."`
  - **`Pakistan`:**
    > `"For the Karakoram and western Himalaya, let us know whether you’re walking to a base camp or planning an 8,000 m expedition, your prior altitude experience, and what ground support you need from Islamabad and Skardu or Chilas. Restricted-zone expeditions work through DTS-licensed Pakistani handling partners under Gilgit-Baltistan’s individual per-climber royalty fees, Liaison Officer mandates and park waste rules — with overland Karakoram Highway buffers recommended around weather-sensitive Skardu flights."`
  - **`Xinjiang (China)` _(optional 5th destination section before "Clear cross-border handovers")_:**
    > `"For Muztagh Ata in the Eastern Pamirs, foreign teams require Xinjiang Mountaineering Association (XMA/CMA) permit approval two to three months in advance, a Chinese visa, Kashgar border-area clearance along the Karakoram Highway, and pre-arranged operator handovers if crossing overland from Kyrgyzstan via Torugart Pass."`
  - **`Clear cross-border handovers`:** Keep existing strong wording intact.

---

## 6. Kathmandu Office Verification Checklist (Before Final Publication)

### A. Elevations & Route Identity Checks (12 Resolved + 2 Audit Flags)

1. **`upper-mustang`:** Confirm whether the standard 16-day walking loop returns from Lo Manthang via Ghar Gompa & Drakmar over **Chogo La / Marang La (~4,280 m)** or follows the eastern/jeep corridor (Nyi La ~4,010 m), and confirm whether both Pokhara–Jomsom flights are included.
2. **`langtang-valley`:** Confirm whether Day 6 routinely targets **Tserko Ri (~4,985 m)** or treats **Kyanjin Ri (~4,773 m)** as the default turnaround, plus exact Kathmandu hotel nights.
3. **`abc-via-nar-phu-valley`:** Confirm the route stays a Chame-return loop over **Kang La (~5,320 m)** (and retire the legacy ABC alias / unrelated Jomsom flight reference in internal templates).
4. **`lower-mustang`:** Confirm whether the trek begins in Jomsom or Nayapul and whether **Muktinath (~3,800 m)** is the highest point reached.
5. **`makalu-sherpani-col`:** Confirm current seasonal glacier crossing plan across **Sherpani Col**, **West Col (~6,135 m)**, and **Amphu Laptsa (~5,845 m)**, plus fixed-line guide ratios and mountaineering kit list.
6. **`langtang-gosaikunda-helambu`:** Confirm that **Lauribina La (4,610 m)** is the mandatory pass and whether **Kyanjin Ri / Tserko Ri** are optional add-ons on Days 5–6.
7. **`kanchenjunga-circuit`:** Confirm **Pangpema North Base Camp (~5,143 m)** and **Oktang (~4,730 m)** turnarounds, the exact Sele Le pass crossing height, tent vs. teahouse nights, and Kathmandu hotel count.
8. **`chulu-east`:** Confirm whether Frontier's NMA permit and summit day target **Chulu East / Central (6,584 m)**, the **6,429 m SE point**, or **Chulu Far East (6,038–6,059 m)**, plus the Mesokanto La -> Thorong La fallback.
9. **`yala-peak`:** Confirm whether groups climb to the **5,732 m** Nepal DoT coordinate or the **~5,500–5,520 m** southern trekking point, and confirm current sub-5,800 m garbage-deposit handling.
10. **`everest-helicopter`:** Confirm partnered CAAN-certified AOC helicopter operator(s), current flight path (**EBC & Kala Patthar scenic overflight ~5,300–5,500 m** vs. permitted **Syangboche ~3,880 m** / **Pheriche ~4,371 m** / regulated **Kala Patthar** shuttle stops), passenger weight limits, inclusions list (currently empty!), and written weather-cancellation refund policy.
11. **`broad-peak` & `gasherbrum-i`:** Confirm **Broad Peak Main Summit (8,051 m)** vs. Foresummit objective, correct the legacy Day 41 `8,068 m` typo and Day 46 Askole–Skardu "trek" wording, and decide whether `gasherbrum-i` stays at Pakistan's `8,068 m` or aligns with modern `8,080 m`.
12. **`nuptse`:** Confirm exact target peak (**Nuptse I, 7,861 m** vs. a ridge sub-peak), shared Khumbu Icefall / EBC fee structure, and base-camp site.
13. **Incidental flag (`kanchenjunga` expedition):** Confirm difficulty grade (currently `"Confirm"` on `expeditions.ts` line 334 — recommend `"Difficult"`) and resolve the North (Pangpema) vs. South (Yalung) Base Camp contradiction.

### B. Cross-Border Ground-Partner & Access Checks

14. **Tibet:** Confirm current-season **CTMA** open/closed status for Cho Oyu and Shishapangma, active Tibetan ground-handling partner, live Kathmandu embassy Group Visa minimum-party/biometric rules, and whether **Gyirong** or **Zhangmu** is open for foreign entry/exit.
15. **Pakistan:** Confirm active **DTS-licensed Pakistani handling partner**, exact current-season **Gilgit-Baltistan Cabinet individual royalty fee sheet** (K2 vs. Broad Peak / Gasherbrum I & II / Nanga Parbat), LO cost breakdown, CKNP fees, and Islamabad–Skardu flight vs. KKH hotel-buffer terms.
16. **Xinjiang (China):** Confirm active **XMA/CMA-authorized** Chinese expedition partner for Muztagh Ata (replacing legacy `"WYE"` reference), Kyrgyz partner for Bishkek–Torugart transfers, 90-day permit cutoff, and Kashgar frontier-pass procedures.
17. **Bhutan:** Confirm DoT-licensed Bhutanese partner agency, current SDF USD 100/night handling (extended through 31 Dec 2029), mandatory licensed guide arrangements for Paro/Thimphu/treks (`DOT/SCD-17/2026/8206`), and Drukair / Bhutan Airlines ticketing responsibility.
18. **India:** Confirm state-registered Indian partner agencies (Sikkim / Ladakh / Uttarakhand / Himachal), PAP/ILP lead times and 2-foreigner rules, IMF 90-day expedition partner coordination, and e-Visa entry-port verification for overland Nepal–India clients.
