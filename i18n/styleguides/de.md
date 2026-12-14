# Frontier Treks — German (`de`) Localization Style Guide

## 1. Language Variety & Register

- **Target variety:** Standard DACH German (Germany, Austria, Switzerland), avoiding regionalisms while sounding natural to alpine-experienced German-speaking travellers.
- **Form of address:** Consistent formal **Sie** (`Sie`, `Ihr`, `Ihnen`) throughout all customer-facing prose, guidance, policies, and email draft hints.
- **Voice & tone:** Calm, plain-spoken, trustworthy mountain expertise from a Kathmandu-based operator. Never hype, exaggerate, or turn cautious caveats into guarantees.
- **UI brevity:** Keep navigation items, buttons, badges, and filters concise so German text expansion does not wrap or break compact layouts (e.g. _Reise planen_, _Merkliste_, _Reiseziele_, _Moderat_, _Anspruchsvoll_, _Per Flug_).

## 2. Alpine & Trekking Terminology

| English | Preferred German (`de`) | Notes |
| --- | --- | --- |
| Trekking | Trekking | Use _Trek_ / _Trekkingtour_ in prose |
| Peak climbing | Gipfelbesteigung | Use _6.000er-Gipfelbesteigung_ / _Trekkinggipfel_ as context fits |
| Expedition | Expedition | Use _8.000er_ / _7.000er_ where idiomatic |
| Helicopter tour | Helikopterflug | _Helikopter_ preferred over _Hubschrauber_ in alpine contexts |
| Base camp | Basislager | Keep _Everest Base Camp (EBC)_ / _Annapurna Base Camp (ABC)_ recognizable in names and search aliases |
| Acclimatisation | Akklimatisierung / Höhenanpassung | Both idiomatic; keep _Akklimatisierung_ primary |
| High pass | Hochpass / Pass | Keep proper pass names (_Larkya La_, _Thorong La_, _Cho La_, _Kongma La_) |
| Teahouse trek | Lodge-Trekking / Lodge-Trek | Clarify _Lodge (Teahouse)_ only when helpful |
| Restricted Area Permit (RAP) | Sperrgebietsgenehmigung (RAP) | Always keep protected acronym `RAP` |
| Itemised written quote | Detailliertes schriftliches Angebot | Concrete, no hidden fees |
| Buffer days | Puffertage | Especially for Lukla / Manthali / Jomsom / Juphal flights |
| Guarantee of Payment (GoP) | Kostenübernahmegarantie (GoP) | Always keep protected acronym `GoP` |
| Daylight visual flight rules (VFR) | Sichtflugregeln bei Tageslicht (VFR) | Always keep protected acronym `VFR` |
| Moderate / Difficult / By air | Moderat / Anspruchsvoll / Per Flug | Clear mountain-grade hierarchy |

## 3. Numbers, Dates & Typography

- **Thousands separator:** Period `.` (`5.545 m`, `6.000 m`, `8.849 m`, `100.000 USD`).
- **Decimal separator:** Comma `,` (`3,5%–4,0%`).
- **Percentages:** Keep tight `%` without space (`10%`, `15%`, `20%–35%`, `3,5%–4,0%`) for clean wrapping and automated validator compatibility.
- **Currency:** Preserve `USD` and all numeric bands/figures verbatim; use German number formatting (`USD 750–1.250`, `USD 15.000`).
- **Approximations:** Preserve approximation markers whenever source uses `about` or `~` (`ca. {metres} m`, `ca. 5.420 m`).
- **Quotation marks:** German typographic quotes `„…“` (e.g. `„Business As Mission“`, `„Moderat“`).
- **Dashes:** En dash `–` with spaces for parenthetical clauses (`–`) and without spaces for numeric/month ranges (`13–17 Tage`, `März–Mai`).
- **404 title:** `NotFound.title` = `"Seite nicht gefunden"`.

## 4. Protected Terms, Acronyms & Fact Integrity

- **Verbatim proper nouns & contacts:** Never alter `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, `Boudha-6, Kathmandu, Nepal`.
- **Protected acronyms:** Always retain `OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF` wherever present in the English source. Use hyphenated German compounds where natural (e.g. `NMA-Trekkinggipfel`, `DoT-Lizenz`, `CTMA-Genehmigung`).
- **Verification honesty:** Translate `"Pending Kathmandu record"` strictly as `"Nachweis aus Kathmandu ausstehend"` (and `"Pending Kathmandu upload"` as `"Upload aus Kathmandu ausstehend"`). Never imply verified membership, issued licences, or active badges where pending.
- **Office reply language:** Clearly state that the Boudha, Kathmandu office replies in English (`Unser Büro in Boudha, Kathmandu antwortet auf Englisch`) and that guide spoken languages are confirmed prior to booking.
- **Business As Mission:** Retain `„Business As Mission“` in quotes alongside clear German framing, emphasizing that travellers of all backgrounds and beliefs are warmly welcome with zero religious expectation.
- **Forbidden claims:** Never state fixed donation percentages, guaranteed summits/landings, or 100% safety.

## 5. ICU MessageFormat & Technical Rules

- **CLDR Plurals (`de`):** Every `{count, plural, ...}` block MUST provide both `one` and `other` categories (e.g. `"{count, plural, one {# Tag} other {# Tage}}"`).
- **Placeholders & rich tags:** Preserve all `{variable}` names and `<em>`/`<strong>` tag pairs verbatim.
- **PDF planning brief (`collateral.json`):** Keep phrasing crisp and scannable so the German group planning sheet fits cleanly on one A4 page.
- **Search (`search.json`):** Align core aliases (including protected acronyms) with source indices and append German discovery terms (`Basislager`, `Akklimatisierung`, `Höhenkrankheit`, `Bergführer`, `Träger`, `Genehmigungen`, `Stornierung`, `Versicherung`, `Lizenzen`, `Preise`, `Reisezeit`) alongside `EBC`/`ABC`.
