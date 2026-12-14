# Frontier Treks — Russian (`ru`) Localization Style Guide

## 1. Language Variety & Register

- **Target variety:** Natural, idiomatic contemporary standard Russian (`ru-RU`) tailored to trekking and mountaineering travellers across the Russian-speaking world.
- **Form of address:** Polite lowercase **`вы` / `ваш` / `вам` / `вас`** throughout all marketing, editorial, policy, and UI copy (never uppercase `Вы` mid-sentence; capitalize only at sentence start per standard Russian orthography).
- **Voice & tone:** Calm, plain-spoken, trustworthy mountain expertise from a Kathmandu-based team. Never exaggerate, hype, or convert cautious operational caveats into guarantees.
- **UI brevity:** Keep navigation items, filter labels, badges, and buttons crisp and natural so Russian expansion stays clean in compact layouts (e.g. _Спланировать поездку_, _Все маршруты_, _Сохранённые маршруты_, _Средний_, _Сложный_, _По воздуху_).

## 2. Mountaineering & Trekking Terminology

| English | Preferred Russian (`ru`) | Notes |
| --- | --- | --- |
| Trekking | Треккинг | Natural in UI and prose; _трек_ for concise references |
| Peak climbing | Восхождение на пики | _Треккинговые пики_ / _шеститысячники (6 000 м)_ in prose |
| Expedition | Экспедиция | Always keep digits (`8 000 м`, `7 000 м`) alongside _восьмитысячник_ / _семитысячник_ |
| Helicopter tour | Вертолётный тур | Preserve `ё` consistently (`вертолёт`, `полёт`, `перелёт`) |
| Base camp | Базовый лагерь | Keep `EBC` / `ABC` recognizable where used in source and search |
| Acclimatisation | Акклиматизация | Keep principle _«ходи высоко, спи низко»_ idiomatic |
| Teahouse / Lodge | Лоджи / чайные домики | Use _лоджи_ (pl. of _лодж_) or _лоджи (чайные домики)_; avoid _лоджии_ («balconies») |
| High pass | Высокогорный перевал | Keep pass names in conventional Russian transcription (_Ларкья-Ла_, _Торонг-Ла_, _Чо-Ла_, _Конгма-Ла_) |
| Itemised written quote | Подробная письменная смета | Also _постатейная письменная смета_ where emphasizing line-by-line detail |
| Buffer days | Запасные дни | Especially around Lukla / Manthali / Jomsom / Juphal flights |
| Restricted Area Permit (RAP) | Разрешение на посещение закрытой зоны (RAP) | Always preserve protected acronym `RAP` |
| Guarantee of Payment (GoP) | Гарантия оплаты (GoP) | Always preserve protected acronym `GoP` |
| Daylight visual flight rules (VFR) | Правила визуальных полётов в светлое время суток (VFR) | Always preserve protected acronym `VFR` |
| Moderate / Difficult / By air | Средний / Сложный / По воздуху | Paired with `gradeLabel: "Уровень"` for grammatical agreement |

## 3. Numbers, Dates & Typography

- **Thousands separator:** Standard space (`5 545 м`, `6 000 м`, `8 849 м`, `USD 100 000`).
- **Decimal separator:** Comma `,` (`3,5%–4,0%`).
- **Percentages:** Keep tight `%` with no preceding space (`10%`, `20%–35%`, `3,5%–4,0%`, `100%`) for clean line breaks and automated validator compatibility.
- **Currency & figures:** Preserve `USD` and all numeric facts, years (`1989`, `2018`, `2029`, BS/CE statute years), day counts, and elevations verbatim in Western digits (`0-9`). Never spell out numbers >= 20 in words when source uses numerals.
- **Approximations:** Preserve approximation markers whenever source uses `about` or `~` (`около {metres} м`, `около 5 420 м`).
- **Quotation marks:** Russian guillemets `«…»` (e.g. `«Business As Mission»`, `«Средний»`, `«Сложный»`).
- **Dashes:** Em dash with spaces `—` for clauses and attributions; en dash without spaces `–` for numeric and month ranges (`13–17 дней`, `март–май`).
- **Letter `ё`:** Use `ё` consistently in standard Russian words (`вертолётный`, `полёт`, `всё`, `ещё`, `подъём`, `отчёт`).
- **404 title:** `NotFound.title` = `"Страница не найдена"`.

## 4. Protected Terms, Acronyms & Fact Integrity

- **Verbatim proper nouns & contacts:** Preserve `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, `Boudha-6, Kathmandu, Nepal` verbatim.
- **Protected acronyms:** Always retain `OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF` wherever present in the English source.
- **Verification honesty:** Translate `"Pending Kathmandu record"` strictly as `"Ожидает подтверждения из Катманду"` (`"Pending Kathmandu upload"` → `"Ожидает загрузки из Катманду"`, `"Pending issuer verification"` → `"Ожидает подтверждения выдающего органа"`, `"Pending guide confirmation"` → `"Ожидает подтверждения гида"`). Never imply verified membership, issued licences, or active badges where pending.
- **Office reply language:** Clearly state that the Boudha, Kathmandu office replies in English (`Наш офис в Боудхе (Катманду) отвечает на английском языке`) and never imply 11-language office or guiding staff.
- **Business As Mission:** Retain `«Business As Mission»` in guillemets alongside clear Russian framing, emphasizing that travellers of all backgrounds and beliefs are warmly welcomed with zero religious expectation.
- **Forbidden claims:** Never state fixed donation percentages (`30% of income`), guaranteed summits/landings, or 100% safety.

## 5. ICU MessageFormat & Technical Rules

- **Full 4-Category CLDR Plurals (`ru`):** Every `{count, plural, ...}` block MUST include all four CLDR categories: **`one`**, **`few`**, **`many`**, and **`other`**:
  - `"{count, plural, one {# день} few {# дня} many {# дней} other {# дней}}"`
  - `"{count, plural, one {# маршрут} few {# маршрута} many {# маршрутов} other {# маршрутов}}"`
- **Placeholders & rich tags:** Preserve all `{variable}` names and `<em>`/`<strong>` tag pairs identically to `en.json`.
- **One-page PDF (`collateral.json`):** Keep `planningBrief` concise and scannable so the Russian group planning sheet fits cleanly on one A4 page.
- **Search (`search.json`):** Preserve route `href` values untouched, keep protected acronyms aligned by array index, and provide rich Russian search aliases (`Эверест`, `базовый лагерь`, `Аннапурна`, `Манаслу`, `Мустанг`, `Лангтанг`, `Мера-Пик`, `акклиматизация`, `пермиты`, `разрешения`, `гиды`, `портеры`, `цены`, `отмена`, `страховка`, `эвакуация`, `лицензии`, `сезоны`, `Катманду`) alongside `EBC`/`ABC`.
