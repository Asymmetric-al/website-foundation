# Guía de estilo de localización al español (`es`) — Frontier Treks

## 1. Variedad lingüística y registro

- **Variedad:** Español internacional neutro (panhispánico), natural y accesible tanto en España como en América Latina.
- **Evitar regionalismos marcados:** No usar _vosotros_ ni formas posesivas (_vuestro_), ni coloquialismos locales (_coger_, _ordenador_, _acá_, _che_, _órale_). Preferir léxico neutro (_computadora/dispositivo_, _aquí_, _tomar_, _reservar_, _costo_ o _precio_).
- **Tratamiento:** Trato directo, cálido y respetuoso de **tú** (_Cuéntanos_, _Planifica tu viaje_, _tu grupo_), coherente en toda la interfaz, los artículos editoriales y los documentos descargables.
- **Tono editorial:** Honesto, sobrio, práctico y experto en montaña; sin exageraciones comerciales ni promesas garantizadas de cumbre o rescate.

## 2. Terminología de montaña y producto

| Inglés | Español (`es`) | Notas |
| --- | --- | --- |
| Trekking | Trekking | Usar _trekking_ en etiquetas y categorías; _caminata_ / _travesía_ en prosa donde resulte natural. |
| Peak climbing | Ascensión de picos | Evitar calcos como _escalada de picos_ en navegación principal. |
| Expedition | Expedición | — |
| Helicopter tour | Vuelo en helicóptero | — |
| Base camp | Campo base | Con mayúscula en nombres propios de rutas (_Campo Base del Everest_). |
| Teahouse | Lodge / lodges | Término estándar entre viajeros hispanohablantes del Himalaya; _casa de té_ en contexto cultural. |
| High pass | Paso de alta montaña | También _paso_ o _collado_ (para _col_). |
| Acclimatisation | Aclimatación | — |
| Itemised written quote | Presupuesto desglosado por escrito | — |
| Buffer days | Días de margen | — |
| Fixed lines / crampons / ice axe | Cuerdas fijas / crampones / piolet | — |
| Shortlist / saved trips | Selección / viajes guardados | — |
| Enquiry forms (PDF) | Formularios de consulta (PDF) | Consulta rápida (PDF en inglés, 1 página) / Consulta detallada (PDF en inglés, 4 páginas) |

## 3. Términos protegidos, exónimos y precisión factual

- **Sin traducir (literales):** `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, `Boudha-6, Kathmandu, Nepal` (en prosa española: `Boudha-6, Katmandú` / `Boudha, Katmandú`).
- **Acrónimos protegidos:** Conservar siempre los códigos exactos presentes en inglés: `OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF`. Cuando el equivalente español aporte claridad (p. ej., `IVA`), mantener la sigla inglesa junto a él: `IVA (VAT)`, `Garantía de Pago (GoP)`.
- **Exónimos de `i18n/glossary.json`:** `Nepal`, `Katmandú`, `Himalaya`, `Everest`, `Annapurna`, `Tíbet`, `Pakistán`, `China` (además de `Bután`, `Karakórum`, `Pamir`, `Xinjiang`).
- **Conceptos protegidos:**
  - **“Business As Mission”:** Mantener la expresión inglesa entre comillas en su primera mención acompañada de explicación localizada y la bienvenida explícita a viajeros de todos los orígenes sin expectativa religiosa alguna.
  - **Registros pendientes:** Traducir `Pending Kathmandu record` como `Pendiente de registro de Katmandú` (y `Pending Kathmandu upload` como `Pendiente de carga desde Katmandú`), sin implicar nunca aprobación ni membresía activa.
  - **Idioma de atención:** Dejar siempre claro que la oficina de Boudha, Katmandú responde a las consultas en inglés y que los idiomas de los guías quedan pendientes de confirmación.
  - **Afirmaciones prohibidas:** Nunca incluir porcentajes de donación sin auditar, garantías de cumbre ni promesas de seguridad total.

## 4. Ortografía, puntuación, números e ICU

- **Signos dobles:** Usar siempre signos de apertura y cierre (`¿…?`, `¡…!`).
- **Comillas y rayas:** Usar comillas tipográficas `“…”` y rayas `—…—` con ortografía española. Meses y días de la semana en minúscula (`marzo–mayo`, `domingo a viernes`).
- **Números y medidas:**
  - Usar dígitos arábigos occidentales (`0–9`), punto para millares en altitudes y cifras monetarias (`5.545 m`, `6.000 m`, `USD 100.000`), coma para decimales (`3,5%–4,0%`), sin punto en años (`1989`, `2018`).
  - Escribir porcentajes pegados al número (`10%`, `20%–35%`, `100%`) para compatibilidad con la validación automática de cifras protegidas.
  - Conservar todas las altitudes, rangos en `USD`, días y referencias aproximadas (`aprox.`, `~`). Traducir _8,000er_ como `pico de 8.000 m` para preservar el dato numérico `8000`.
- **Plurales ICU (`es`) y etiquetas enriquecidas:** Todos los bloques `{count, plural, ...}` deben incluir exactamente las categorías CLDR `one` y `other` (p. ej., `"{count, plural, one {# día} other {# días}}"`). Conservar intactos todos los nombres de variables `{placeholder}` y todas las etiquetas `<em>` y `<strong>`.
- **Página 404:** `NotFound.title` = `"Página no encontrada"`.
