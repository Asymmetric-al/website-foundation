# Frontier Treks — Swedish (`sv`) Localization Style Guide

## 1. Language Variety & Register

- **Target variety:** Modern, idiomatic standard Swedish (_rikssvenska_), natural to Nordic hikers, mountaineers, and group organizers.
- **Form of address:** Natural modern Swedish **du** (`du`, `din`, `ditt`, `dina`) for the individual reader, and lowercase **ni** (`ni`, `er`, `ert`, `era`) when addressing a group or travelling companions. Never use archaic formal capitalized `Ni`.
- **Voice & tone:** Warm, plain-spoken, honest field-guide expertise direct from Boudha, Katmandu. Never exaggerate, hype, or convert cautious operational caveats into promises.
- **UI brevity:** Keep navigation items, filters, buttons, and badges concise so Swedish text fits cleanly without awkward wrapping (e.g., _Planera en resa_, _Alla resor_, _Sparade resor_, _Vandring_, _Toppbestigning_, _Medelsvår_, _Krävande_, _Med flyg_).

## 2. Mountain, Trekking & Operational Terminology

| English | Preferred Swedish (`sv`) | Notes |
| --- | --- | --- |
| Trekking | Vandring | Use _vandring_ / _tehusvandring_ in prose (_trekkingtopp_ for NMA trekking peaks) |
| Peak climbing | Toppbestigning | Use _6 000-meterstopp_ / _NMA-trekkingtopp_ where context fits |
| Expedition | Expedition | Use _7 000-meters-_ / _8 000-meterstopp_ where idiomatic |
| Helicopter tour | Helikoptertur | _Helikopterflygning_ / _utsiktsflygning_ in prose |
| Moderate / Difficult / By air | Medelsvår / Krävande / Med flyg | Never translate _Moderate_ as _Moderat_ in Swedish |
| Base camp | Basläger | Keep _Everest Base Camp_ / _Annapurna Base Camp_ / _Makalu Base Camp_ recognizable as route names; use _basläger_ in UI labels, prose, and search aliases |
| Acclimatisation | Acklimatisering | _Höjdanpassning_ as secondary synonym / search alias |
| High pass | Bergspass / högpass | Keep proper pass names (_Larkya La_, _Thorong La_, _Cho La_, _Kongma La_, _Renjo La_, _French Pass_, _Dhampus Pass_); _Torugartpasset_ for Torugart Pass |
| Teahouse trek | Tehusvandring | _Tehus_ / _enkla bergslodger_ in prose |
| Restricted Area Permit (RAP) | Tillstånd för begränsat område (RAP) | Always keep protected acronym `RAP` (`RAP-tillstånd`) |
| Itemised written quote | Specificerad skriftlig offert | Concrete, transparent breakdown |
| Buffer days | Buffertdagar | Especially for Lukla / Manthali / Jomsom / Juphal flights |
| Guarantee of Payment (GoP) | Betalningsgaranti (GoP) | Always keep protected acronym `GoP` |
| Daylight visual flight rules (VFR) | Visuella flygregler i dagsljus (VFR) | Always keep protected acronym `VFR` |
| Sustainable Development Fee (SDF) | Hållbarhetsavgift (SDF) | Always keep protected acronym `SDF` |
| Climbing Sherpa | Klättersherpa | Plural: _klättersherpor_ |
| Crampons / Ice axe / Fixed lines | Stegjärn / Isyxa / Fasta rep | Standard Swedish alpine terminology (_dubbelpjäxor_, _repklämmor_, _sprickstegar_) |

## 3. Numbers, Exonyms & Typography

- **Exonyms (per `i18n/glossary.json`):** `Nepal`, `Katmandu`, `Himalaya` (singular!), `Everest`, `Annapurna`, `Tibet`, `Pakistan`, `Kina` (plus `Indien`, `Kirgizistan`, `Östpamir`, `Katmandudalen`). Retain `Boudha-6, Kathmandu, Nepal` verbatim only when quoting the full official postal address.
- **Thousands separator:** Standard Swedish space (`5 545 m`, `6 000 m`, `8 849 m`, `USD 750–1 250`, `USD 100 000`).
- **Decimal separator:** Comma `,` (`3,5%–4,0%`).
- **Percentages:** Keep tight `%` without space (`10%`, `15%`, `20%–35%`, `3,5%–4,0%`, `100%`) for clean line wrapping and exact automated validation compatibility.
- **Approximations:** Preserve approximation markers whenever the source uses `about` or `~` (`ca {metres} m`, `ca 5 420 m`).
- **Quotation marks:** Swedish typographic double quotes `”…”` on both sides (e.g., `”Business As Mission”`, `”Medelsvår”`, `”OUR”`).
- **Dashes:** Spaced en dash `–` for parenthetical clauses; unspaced en dash `–` for ranges (`13–17 dagar`, `mars–maj`, `20%–35%`).
- **Possessives & compounds with acronyms:** Use Swedish `-s` without English apostrophe (`Nepals`, `Phurpus`, `Annapurna I:s`). Always separate acronyms with a hyphen in compounds (`NMA-toppar`, `DoT-licens`, `RAP-tillstånd`, `CTMA-tillstånd`) and a colon before genitive `-s` (`RHC:s`, `NMA:s`, `DoT:s`).
- **Months & weekdays:** Lowercase in Swedish (`mars–maj`, `söndag–fredag`, `13 maj 2018`).
- **404 title:** `NotFound.title` = `"Sidan hittades inte"`.

## 4. Protected Terms, Acronyms & Fact Integrity

- **Verbatim names & contacts:** Never alter `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, `Boudha-6, Kathmandu, Nepal`.
- **Protected acronyms:** Always preserve `OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF` wherever present in the English source.
- **Verification honesty:** Translate `"Pending Kathmandu record"` strictly as `"Uppgift från Katmandu inväntas"`, `"Pending Kathmandu upload"` as `"Uppladdning från Katmandu inväntas"`, `"Pending issuer verification"` as `"Verifiering från utfärdare inväntas"`, and `"Pending guide confirmation"` as `"Bekräftelse från guide inväntas"`. Never imply verified membership, issued licences, or active badges where pending.
- **Office reply language:** Always state clearly that the Boudha, Katmandu office replies in English (`Vårt kontor i Boudha, Katmandu svarar på engelska`) and that guide spoken languages are confirmed prior to booking.
- **Business As Mission:** Retain `”Business As Mission”` in quotes alongside plain Swedish explanation, always preserving the explicit welcome to travellers of all backgrounds and beliefs with zero religious expectation.
- **Forbidden claims:** Never state fixed donation percentages, summit/landing guarantees, or 100% safety.

## 5. ICU MessageFormat, PDF & Search Rules

- **CLDR Plurals (`sv`):** Every `{count, plural, ...}` block MUST include both `one` and `other` categories (e.g., `"{count, plural, one {# dag} other {# dagar}}"`).
- **Placeholders & rich tags:** Preserve all `{placeholder}` names and `<em>`/`<strong>` tag pairs identically to `apps/web/messages/en.json`.
- **Enquiry forms** — Translate the instructions and link labels. Keep the language and page count explicit for both English originals.
- **Search (`search.json`):** Align core aliases and protected acronyms with English source indices and append natural Swedish discovery terms (`basläger`, `EBC`, `ABC`, `acklimatisering`, `höjdsjuka`, `tillstånd`, `guider`, `bärare`, `priser`, `avbokning`, `försäkring`, `evakuering`, `licenser`, `säsonger`, `Katmandu`, `vandring`, `toppbestigning`).
