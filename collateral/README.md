# Frontier Treks collateral

Working proposals for operator review. The [identity record](../knowledge/organization/identity-and-wording.md) and [asset register](../knowledge/organization/brand-and-assets.md) explain the open approvals. Confirm wording, current trip details, rights, channel and recipient before distribution. Record approval against the reviewed revision.

## Choose a file

| Use | Editable source | Output |
| --- | --- | --- |
| Light paper or white background | [Slate wordmark](identity/wordmark-slate.svg) | Transparent SVG |
| Dark slate or shaded image | [White wordmark](identity/wordmark-white.svg) | Transparent SVG |
| Small space beside the printed name | [Mountain](identity/mountain.svg) | Transparent SVG |
| Website link previews (11 locales) | [Share artwork](share.html), `#site` | [1200 × 630 PNGs](../apps/web/public/frontier-share.png) (`frontier-share.png` + `frontier-share-{locale}.png`) |
| Trip post | [Share artwork](share.html), `#trip` | [1080 × 1350 JPEG](everest-base-camp.jpg) |
| Group planning sheets (11 locales) | [Planning brief](planning-brief.html) | [One-page A4 PDFs](../apps/web/public/planning-brief.pdf) (`planning-brief.pdf` + `planning-brief-{locale}.pdf`) |
| First reply | [Plain-text email](enquiry-reply.txt) | Copy into a reply and replace every bracketed prompt. Keep only unanswered questions. |
| Guide or social caption | [Editorial template and example](editorial.md) | Copy the relevant fields into a draft. Keep the review record internal. |

Print the PDF for handwriting. To type first, open the HTML in the installed checkout, keep answers short and print to PDF at A4, 100%, with browser headers and footers off. Check that each answer fits its line. The HTML has no submit or save action. Store completed copies outside the repository.

## Adapt the artwork

The [website wordmark](../apps/web/src/components/site-navigation.tsx) supplies the mountain geometry. The SVGs have separate editable paths for the mountain, sun and outlined lettering. Use slate `#142e37` or white with sun `#ff723c`. Leave at least one sun diameter clear on each side, preserve proportions and keep the mark off busy ridgelines. To reset lettering, use DM Sans at 800 for Frontier and 430 for Treks, with tracking of −0.062 em. See the [design guide](../docs/design.md).

Both graphics use the existing [Khumbu illustration](../apps/web/public/images/khumbu.webp). Keep the AI disclosure visible in the final crop and caption. The scene is illustrative. It cannot establish current conditions, a precise location or anyone’s identity. Suggested link preview alt text is “Frontier Treks. Treks, climbs and expeditions in Nepal. AI illustration of a trekker facing a sunlit mountain.”

For a different trip, check the [catalogue](../apps/web/src/lib/trips.ts) and [source register](../knowledge/references/source-coverage.csv). Change the picture, alt text, heading, footer and focal position in `#trip`, then change the JPEG filename in [the exporter](export.mjs). Verify the route link, caption and image description together. Use the approved public origin for links.

## Rebuild locally

From the repository root, use the [pinned setup](../README.md#run-locally). The templates use the existing web font package and Playwright Chromium. No running site or CMS is needed.

```sh
bun install --frozen-lockfile
bun run test:install
bun run collateral:export
bun run check collateral
```

The script regenerates all 11 localized `1200 × 630` link-preview PNGs, all 11 localized one-page A4 planning-brief PDFs, and the English `#trip` JPEG (`collateral/everest-base-camp.jpg`), verifying pixel dimensions and one-page PDF fit automatically. Inspect the actual files for type, contrast, focal point, disclosure and one-page fit. Check the final crop on the destination channel before posting.

## Rights

Project source and documentation follow the repository [MIT license](../LICENSE). The [shared type stylesheet](type.css) loads self-hosted variable fonts from `@fontsource-variable/dm-sans` (DM Sans, © 2014 The DM Sans Project Authors, SIL Open Font License 1.1), `@fontsource-variable/onest` (Onest, SIL Open Font License 1.1, for Cyrillic), and `@fontsource-variable/noto-sans-arabic` (Noto Sans Arabic, SIL Open Font License 1.1, for Arabic) in the installed web workspace. Preserve each font package’s `LICENSE` with any redistributed font files. The SVGs contain outlines and the print export embeds only the lettering it uses. Brand approval and permission to publish the generated illustrations remain open. See the [asset inventory](../knowledge/references/asset-and-collateral-inventory.csv).
