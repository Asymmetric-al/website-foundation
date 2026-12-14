# Frontier Treks — Finnish (`fi`) Localization Style Guide

## 1. Language Variety & Register

- **Target variety:** Natural, idiomatic standard Finnish (_yleiskieli_), plain-spoken and trustworthy without marketing hype.
- **Form of address:** Warm, direct singular **sinä** (_kerro meille_, _matkasi_, _ryhmäsi_) throughout customer-facing prose, policies, and trip notes, with natural plural (_te_, _ryhmänne_) where explicitly addressing a group or committee.
- **Voice & tone:** Honest Boudha field-guide voice from our Kathmandu office—transparent about walking hours, sleeping heights, weather buffers, and scope boundaries. Never exaggerate or convert cautious caveats into guarantees.
- **UI brevity:** Keep Finnish navigation labels, buttons, tabs, and filter pills compact so long Finnish compounds do not wrap or overflow layouts (e.g. _Suunnittele matka_, _Kaikki matkat_, _Tallennetut_, _Kohteet_, _Lajit_, _Meistä_, _Matkaopas_, _Keskivaativa_, _Vaativa_, _Ilmateitse_, _Nostot_, _Luettelo_).

## 2. Mountain & Trekking Terminology

| English | Preferred Finnish (`fi`) | Notes |
| --- | --- | --- |
| Trekking | Vaellus | Use _teehuonevaellus_, _telttavaellus_ in context |
| Peak climbing | Huippukiipeily | Use _vaellushuippu_ for NMA trekking peaks |
| Expedition | Retkikunta | Use _6 800–8 849 m retkikunta_ / _8 000 m huippu_ |
| Helicopter tour | Helikopterilento | Use _tilauslento_ (charter) / _jaettu paikka_ (shared seat) |
| Base camp | Perusleiri | Use _Everestin perusleiri_, _Annapurnan perusleiri_; keep `EBC`/`ABC` in aliases & acronyms |
| Acclimatisation | Sopeutuminen / akklimatisaatio | Both idiomatic; use _sopeutumispäivät_, _akklimatisaatioyöt_ |
| High pass | Vuoristosola / korkea sola | Preserve proper pass names (_Larkya La_, _Thorong La_, _Cho La_, _Kongma La_) |
| Teahouse trek | Teehuonevaellus | _Teehuone_ / _majatalo_ for mountain lodges |
| Restricted Area Permit (RAP) | Erityisaluelupa (RAP) | Always keep protected acronym `RAP` |
| Itemised written quote | Eritelty kirjallinen tarjous | Concrete, transparent pricing language |
| Buffer days | Puskuripäivät / varapäivät | Especially for Lukla / Manthali / Jomsom / Juphal flights |
| Guarantee of Payment (GoP) | Maksusitoumus (GoP) | Always keep protected acronym `GoP` |
| Daylight visual flight rules (VFR) | Päivänvalon näkölentosäännöt (VFR) | Always keep protected acronym `VFR` |
| Moderate / Difficult / By air | Keskivaativa / Vaativa / Ilmateitse | Clear activity-scoped difficulty labels |

## 3. Numbers, Dates & Typography

- **Thousands separator:** Space (`5 545 m`, `6 000 m`, `8 849 m`, `USD 100 000`). Do not insert spaces in 4-digit calendar years (`1989`, `2006`, `2018`, `2029`) or Bikram Sambat years (`2063 BS`, `2035 BS`).
- **Decimal separator:** Comma `,` (`3,5%–4,0%`).
- **Percentages:** Keep `%` tight without a preceding space (`10%`, `15%`, `20%–35%`, `3,5%–4,0%`, `100%`) for crisp wrapping and exact automated numeric validation.
- **Currency:** Preserve `USD` and all numeric ranges/amounts faithfully (`USD 750 – 1 250`, `USD 15 000`).
- **Approximations:** Always preserve approximation markers whenever the English source uses `about` or `~` (`noin {metres} m`, `~5 420 m`).
- **Quotation marks:** Standard Finnish right double quotes `”…”` on both sides (e.g. `”Business As Mission”`, `”Keskivaativa”`).
- **Dashes:** En dash `–` with spaces for parenthetical clauses (`–`) and numeric ranges containing spaced thousands (`USD 750 – 1 250`); tight en dash for compact ranges (`13–17 päivää`, `maaliskuu–toukokuu`).
- **Exonyms (`glossary.json`):** `Nepal`, `Katmandu` (keep `Kathmandu` verbatim only inside the exact address `Boudha-6, Kathmandu, Nepal` and add both `Katmandu`/`Kathmandu` in search aliases), `Himalaja`, `Everest`, `Annapurna`, `Tiibet`, `Pakistan`, `Kiina`, `Karakorum`.
- **404 title:** `NotFound.title` = `"Sivua ei löytynyt"`.

## 4. Protected Terms, Acronyms & Fact Integrity

- **Verbatim proper nouns & contacts:** Never alter `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, `Boudha-6, Kathmandu, Nepal`.
- **Protected acronyms:** Always preserve `OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF` wherever present in the English source. Use standard Finnish colon inflection (`NMA:n`, `DoT:n`, `RHC:n`, `TAAN:n`) or hyphenated compounds (`NMA-vaellushuippu`, `DoT-toimilupa`, `RAP-lupa`, `TIMS-kortti`).
- **Verification honesty:** Translate `"Pending Kathmandu record"` strictly as `"Odottaa Katmandun asiakirjaa"` and `"Pending Kathmandu upload"` as `"Odottaa Katmandun latausta"`. Never imply verified status, issued licences, or active badges where records are pending.
- **Office reply language:** Clearly state that the Boudha office replies in English (`Boudhan toimistomme Katmandussa vastaa englanniksi`) and that guide spoken languages are confirmed separately before booking.
- **Business As Mission:** Retain `”Business As Mission”` verbatim in Finnish quotation marks with clear explanation emphasizing that travellers of all backgrounds and beliefs are welcome with zero religious expectation.
- **Forbidden claims:** Never state unaudited donation percentages, guaranteed summits/pass crossings/landings, or 100% safety.

## 5. ICU MessageFormat & Technical Rules

- **CLDR Plurals (`fi`):** Every `{count, plural, ...}` block MUST include both `one` and `other` categories (e.g. `"{count, plural, one {# päivä} other {# päivää}}"`).
- **Placeholders & rich tags:** Preserve every `{variable}` placeholder name and every `<em>`/`<strong>` tag pair identically to `en.json`.
- **One-page PDF (`collateral.json`):** Keep `planningBrief` fields concise and scannable so the Finnish group planning sheet fits cleanly on a single A4 page.
- **Search (`search.json`):** Keep core aliases aligned with English source indices (preserving protected acronyms at matching positions) and append rich Finnish search aliases (`perusleiri`, `akklimatisaatio`, `sopeutuminen`, `luvat`, `oppaat`, `kantajat`, `hinnat`, `peruutus`, `vakuutus`, `evakuointi`, `lisenssit`, `kaudet`, `Katmandu`, `Kathmandu`) alongside `EBC`/`ABC`.
