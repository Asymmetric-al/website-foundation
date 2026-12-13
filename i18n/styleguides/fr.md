# Guide de style français (`fr`) — Frontier Treks

## 1. Variété, ton et registre

- **Variété :** français international soigné, naturel et directement compréhensible en France, en Suisse romande, en Belgique et au Québec.
- **Vouvoiement systématique (_vous_)** dans toute l’interface, les fiches itinéraires, les guides et les conditions.
- **Ton éditorial :** direct, mesuré, chaleureux et montagnard — jamais grandiloquent ni commercialement exagéré. Parler franchement de la météo, de l’acclimatation, des aléas de vols de montagne et des exigences techniques.
- **Concision UI :** libellés courts et actifs pour les boutons et la navigation (`Préparer un voyage`, `Tous les voyages`, `Voyages enregistrés`, `Tarifs et conditions`, `Accréditations et licences`).
- **Pages d’erreur :** `NotFound.title` = `"Page introuvable"`.

## 2. Glossaire alpin et métier

| Anglais | Français retenu | Remarques |
| --- | --- | --- |
| Trekking | Trekking / trek | Utiliser _trek_ au singulier pour un itinéraire donné |
| Peak climbing | Ascension de sommets | Sommets de trekking NMA de 5 500–6 500 m |
| Expedition | Expédition | Sommets techniques de 6 800 m à 8 849 m |
| Helicopter tour | Vol en hélicoptère | Préciser _affrètement privé_ ou _siège partagé_ |
| Base camp | Camp de base | `EBC` et `ABC` conservés dans les alias et abréviations usuelles |
| Acclimatisation | Acclimatation | Toujours privilégier la réalité des altitudes de sommeil |
| Teahouse | Lodge / lodges | _Maison de thé_ acceptable dans un contexte culturel |
| High pass | Col d’altitude | Ne pas redoubler « col du … La » quand le contexte suffit (`le Thorong La`, `le Larkya La`) |
| Itemised written quote | Devis écrit détaillé | Forme courte UI : `devis détaillé` |
| Moderate / Difficult / By air | Modéré / Difficile / Par les airs | Toujours contextualiser dans la catégorie d’activité |
| Viewpoint / Temple stop | Belvédère / Sanctuaire | Pour les types de points culminants |
| Field guide | Guide régional | `Guides régionaux` au pluriel |
| Group planning sheet (PDF) | Fiche de préparation en groupe (PDF) | Doit tenir confortablement sur 1 page A4 |

## 3. Nombres, unités et typographie française

- **Séparateur de milliers :** espace insécable (`\u00A0`) — ex. `5 545 m`, `6 000 m`, `100 000 USD`.
- **Unités et devises :** espace insécable devant `m`, `km`, `USD` (`5 416 m`, `63 km`, `1 650 USD`).
- **Pourcentages :** conserver `%` accolé au chiffre (`10%`, `15%`, `20%`, `3,5%–4,0%`, `100%`) afin d’assurer l’uniformité des barèmes et la détection fiable des faits numériques `< 20` par `scripts/i18n/verify.ts`.
- **Ponctuation haute :** espace insécable (`\u00A0`) avant `:`, `;`, `?`, `!` (hors horaires `09:00`, ratios `1:1`, fuses horaires `UTC+5:45` et URL).
- **Guillemets et apostrophes :** guillemets français avec espaces insécables (`« … »`), apostrophe typographique (`’`), points de suspension (`…`), tiret cadratin espacé (`—`) pour les incises et tiret demi-cadratin (`–`) pour les intervalles (`13–17 jours`, `mars–mai`).
- **Exonymes (`i18n/glossary.json`) :** `Népal`, `Katmandou`, `Himalaya`, `Everest`, `Annapurna`, `Tibet`, `Pakistan`, `Chine`, `Bhoutan`, `Inde`, `Kirghizistan`, `Bichkek`, `Lhassa`.

## 4. Pluriels CLDR et syntaxe ICU

- En français (`fr`), chaque bloc `{count, plural, ...}` **doit** contenir exactement les catégories `one` et `other` : `"{count, plural, one {# jour} other {# jours}}"`
- Préserver à l’identique tous les noms de variables `{placeholder}` et toutes les balises riches (`<em>`, `<strong>`).
- Utiliser systématiquement l’apostrophe courbe `’` dans les messages ICU pour éviter tout conflit d’échappement avec `'`.

## 5. Termes protégés, statuts et intégrité factuelle

- **Conserver à l’identique :** `Frontier Treks`, `Frontier Treks & Expedition Pvt. Ltd.`, `Phurpu AB`, `Jenjen Lama`, `Dawa Phinjo Bhote`, `Reaching Himalayas Center (RHC)`, `rhcnepal.org`, `frontiertreks4@gmail.com`, `+977 9851245346`, ainsi que tous les sigles protégés dès qu’ils apparaissent dans la source anglaise (`OCR`, `IRD`, `PAN`, `VAT`, `NRB`, `DoT`, `NTB`, `TIMS`, `TAAN`, `NMA`, `KEEP`, `HRA`, `NNMGA`, `IFMGA`, `UIAGM`, `NATHM`, `CTMA`, `XMA`, `DTS`, `SDF`, `RAP`, `VFR`, `GoP`, `SWIFT`, `NPT`, `USD`, `NPR`, `RHC`, `PDF`). Accompagner si besoin d’une glose française (`TVA (VAT)`, `permis de zone réglementée (RAP)`, `garantie de paiement (GoP)`).
- **`« Business As Mission »` :** conserver l’expression anglaise entre guillemets français et préserver explicitement l’accueil ouvert à tous les voyageurs sans aucune attente religieuse.
- **Statuts en attente :** traduire `Pending Kathmandu record` par `En attente du dossier de Katmandou` (et `Pending Kathmandu upload` par `En attente de mise en ligne par Katmandou`). Ne jamais suggérer une vérification acquise, un agrément actif ou un logo autorisé.
- **Altitudes approximatives :** toujours conserver `environ` lorsque la source porte `about` ou `~`.
- **Langue du bureau :** préciser systématiquement que le bureau de Boudha, à Katmandou, répond en anglais, et que les langues parlées par chaque guide restent en attente de confirmation.
- **Allégations interdites :** ne jamais mentionner de pourcentage de revenus reversé (`30%`), de sécurité absolue (`100%`) ni de garantie de sommet.

## 6. Recherche et document PDF une page

- **`search.json` :** préserver les indices de sigles protégés et enrichir les alias avec les termes recherchés par un public francophone (`camp de base`, `acclimatation`, `permis`, `guides`, `porteurs`, `tarifs`, `annulation`, `assurance`, `évacuation`, `licences`, `saisons`, `Katmandou`, `lodges`, `devis détaillé`) aux côtés de `EBC` et `ABC`.
- **`collateral.json` (`planningBrief`) :** garder des intitulés brefs et scannables pour tenir proprement sur une seule page A4 sans débordement.
