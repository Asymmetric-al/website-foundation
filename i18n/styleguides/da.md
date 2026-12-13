# Frontier Treks — Danish (`da`) Localization Style Guide

## 1. Language Variety & Register

- **Target variety:** Natural, idiomatic modern Danish (`da-DK`), suitable for Danish travellers and mountain enthusiasts comparing Himalayan operators directly in Kathmandu.
- **Form of address:** Warm, direct informal **du / I** (`du`, `dig`, `din` for an individual reader; `I`, `jer`, `jeres` when addressing a group or companions). Never use archaic formal `De`.
- **Voice & tone:** Plain-spoken, grounded Boudha field-guide voice — practical, calm, honest mountain judgment. Never exaggerate, hype, or convert cautious operational caveats into promises or guarantees.
- **UI brevity:** Keep navigation items, buttons, filter labels, and badges crisp and scannable so layouts stay clean without awkward wrapping (e.g. _Planlæg en rejse_, _Gemte ture_, _Destinationer_, _Moderat_, _Krævende_, _Fra luften_).

## 2. Alpine & Trekking Terminology

| English | Preferred Danish (`da`) | Notes |
| --- | --- | --- |
| Trekking | Trekking / vandring | Use _Trekking_ as activity label; _vandring_ / _vandretur_ / _trek_ naturally in prose |
| Peak climbing | Topbestigning | Use _6.000 m-topbestigning_ / _trekkingtop_ where natural |
| Expedition | Ekspedition | Use _7.000 m-_ / _8.000 m-ekspedition_ where idiomatic |
| Helicopter tour | Helikoptertur | _Helikopterflyvning_ / _helikoptercharter_ in flight details |
| Base camp | Basecamp | Retain established route names (_Everest Base Camp_, _Annapurna Base Camp_) alongside Danish _basecamp_ in prose |
| Acclimatisation | Akklimatisering | Primary term throughout |
| High pass / pass | Bjergpas / højt pas / pas | Preserve proper pass names (_Larkya La_, _Thorong La_, _Cho La_, _Kongma La_) |
| Teahouse trek | Tehus-trekking / tehus-vandring | _Tehus_ / _tehuse_ for mountain lodges; _bjerghytter_ or _lodges_ only when clarifying |
| Restricted Area Permit (RAP) | Tilladelse til lukket område (RAP) / særtilladelse (RAP) | Always preserve protected acronym `RAP` |
| Itemised written quote | Udspecificeret skriftligt tilbud | Concrete, transparent breakdown |
| Buffer days | Bufferdage | Especially around Lukla / Manthali / Jomsom / Juphal flights |
| Guarantee of Payment (GoP) | Betalingsgaranti (GoP) | Always preserve protected acronym `GoP` |
| Daylight visual flight rules (VFR) | Visuelle flyveregler i dagslys (VFR) | Always preserve protected acronym `VFR` |
| Moderate / Difficult / By air | Moderat / Krævende / Fra luften | Clear hierarchy across activity tiers |

## 3. Numbers, Dates & Typography

- **Thousands separator:** Period `.` (`5.545 m`, `6.000 m`, `8.849 m`, `100.000 USD`).
- **Decimal separator:** Comma `,` (`3,5%–4,0%`).
- **Percentages:** Keep tight `%` with no space (`10%`, `15%`, `20%–35%`, `3,5%–4,0%`) for consistent wrapping and automated validator compatibility.
- **Currency:** Preserve `USD` and all numeric figures/bands verbatim (`USD 750–1.250`, `USD 15.000`, `USD 100`).
- **Approximations:** Preserve approximation markers whenever the source uses `about` or `~` (`ca. {metres} m`, `ca. 5.420 m`, `~5.360 m`).
- **Quotation marks:** Danish guillemets `»…«` (e.g. `»Business As Mission«`, `»Moderat«`).
- **Dashes:** En dash `–` with spaces for parenthetical clauses (`–`) and without spaces for numeric or month ranges (`13–17 dage`, `marts–maj`).
- **Months & dates:** Lowercase Danish month names (`marts–maj`, `september–november`, `13. maj 2018`, `3. maj 2012`).
- **404 title:** `NotFound.title` = `"Siden blev ikke fundet"`.

## 4. Protected Terms, Acronyms & Fact Integrity

- **Verbatim proper nouns & contacts:** Never alter `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, `Boudha-6, Kathmandu, Nepal`.
- **Exonyms:** Use `Nepal`, `Kathmandu`, `Himalaya`, `Everest`, `Annapurna`, `Tibet`, `Pakistan`, `Kina`, `Indien`, `Bhutan`, `Kirgisistan`. Include `Katmandu` in search aliases.
- **Protected acronyms:** Always retain `OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF` wherever they appear in the English source. Form Danish compounds with a hyphen (`NMA-tilladelse`, `DoT-licens`, `RAP-tilladelse`, `IFMGA-guide`) so acronym token boundaries stay intact.
- **Verification honesty:** Translate `"Pending Kathmandu record"` strictly as `"Afventer dokumentation fra Kathmandu"` and `"Pending Kathmandu upload"` as `"Afventer upload fra Kathmandu"`. Never imply approved licences, verified memberships, or active badges where pending.
- **Office reply language:** Clearly state that our Boudha, Kathmandu office replies in English (`Vores kontor i Boudha, Kathmandu svarer på engelsk`) and that guide spoken languages are confirmed prior to booking.
- **Business As Mission:** Retain `»Business As Mission«` in quotes alongside natural Danish framing, explicitly stating that travellers of all backgrounds and beliefs are warmly welcome with zero religious expectation.
- **Forbidden claims:** Never state fixed donation percentages, guaranteed summits/landings, or 100% safety.

## 5. ICU MessageFormat & Technical Rules

- **CLDR Plurals (`da`):** Every `{count, plural, ...}` block MUST include both `one` and `other` categories (e.g. `"{count, plural, one {# dag} other {# dage}}"`).
- **Placeholders & rich tags:** Preserve all `{placeholder}` variable names and `<em>`/`<strong>` tag pairs verbatim.
- **One-page PDF (`collateral.json`):** Keep `planningBrief` copy concise and scannable so the Danish group planning sheet fits cleanly on a single A4 page.
- **Search (`search.json`):** Align core alias slots with English indices (preserving protected acronyms) and include rich Danish aliases (`basecamp`, `akklimatisering`, `tilladelser`, `guider`, `bærere`, `priser`, `afbestilling`, `forsikring`, `evakuering`, `licenser`, `sæsoner`, `Katmandu`) alongside `EBC` and `ABC`.
