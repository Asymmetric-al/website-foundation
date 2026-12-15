# Frontier Treks collateral

The enquiry forms are supplied originals. Other materials are working proposals for operator review. The [identity record](../knowledge/organization/identity-and-wording.md) and [asset register](../knowledge/organization/brand-and-assets.md) explain the open approvals. Confirm wording, current trip details, rights, channel and recipient before distribution. Record approval against the reviewed revision.

## Choose a file

| Use | Editable source | Output |
| --- | --- | --- |
| Light paper or white background | [Slate wordmark](identity/wordmark-slate.svg) | Transparent SVG |
| Dark slate or shaded image | [White wordmark](identity/wordmark-white.svg) | Transparent SVG |
| Small space beside the printed name | [Mountain](identity/mountain.svg) | Transparent SVG |
| Website link previews (11 locales) | [Share artwork](share.html), `#site` | [1200 × 630 PNGs](../apps/web/public/frontier-share.png) (`frontier-share.png` + `frontier-share-{locale}.png`) |
| Trip post | [Share artwork](share.html), `#trip` | [1080 × 1350 JPEG](everest-base-camp.jpg) |
| First contact or route comparison | Supplied English form | [Quick enquiry, 1 page](../apps/web/public/Frontier_Treks_Quick_Enquiry.pdf) |
| Route, group or climbing details | Supplied English form | [Trip enquiry, 4 pages](../apps/web/public/Frontier_Treks_Trip_Enquiry.pdf) |
| First reply | [Plain-text email](enquiry-reply.txt) | Copy into a reply and replace every bracketed prompt. Keep only unanswered questions. |
| Guide or social caption | [Editorial template and example](editorial.md) | Copy the relevant fields into a draft. Keep the review record internal. |

## Enquiry forms

Use **one** PDF or the web planner. The Quick Enquiry accepts rough dates and alternative routes. The Trip Enquiry can start with page 1 alone. Pages 2 and 3 cover group pace, support and costs. Page 4 is for climbs and expeditions. The planner offers both at `/plan#enquiry-forms` for Nepal trips. Partnership, community, overseas and helicopter enquiries have their own email prompts.

Both originals are fillable in English. Download, fill in a PDF reader, save a copy and reopen it to check the answers. Attach that copy to an email to the Kathmandu office. The site receives no form answers through a download. An enquiry makes no reservation. Keep completed copies outside the repository and omit passport, payment and medical records.

No authoring templates were supplied. Preserve the blank files and filenames when exporting artwork. For a replacement, check the contact information against the site, test filling and saving a copy, then run the [download tests](../tests/enquiry-pdfs.spec.ts). The original Quick and Trip forms have 19 and 79 fields respectively. Update the page counts and instructions in every language if the forms change.

## Adapt the artwork

The [website wordmark](../apps/web/src/components/site-navigation.tsx) supplies the mountain geometry. The SVGs have separate editable paths for the mountain, sun and outlined lettering. Use slate `#142e37` or white with sun `#ff723c`. Leave at least one sun diameter clear on each side, preserve proportions and keep the mark off busy ridgelines. To reset lettering, use DM Sans at 800 for Frontier and 430 for Treks, with tracking of −0.062 em. See the [design guide](../docs/design.md).

Both graphics use the [Khumbu illustration](../apps/web/public/images/khumbu.webp). The Nepal link preview keeps its generation credit in the template caption outside the exported `#site` image. Retain that provenance in the source and keep the separate trip post’s credit and caption together. The scene cannot establish current conditions, a precise location or anyone’s identity.

For a different trip, check the [catalogue](../apps/web/src/lib/trips.ts) and [source register](../knowledge/references/source-coverage.csv). Change the picture, alt text, heading, footer and focal position in `#trip`, then change the JPEG filename in [the exporter](export.mjs). Verify the route link, caption and image description together. Use the approved public origin for links.

## Rebuild locally

From the repository root, use the [pinned setup](../README.md#run-locally). The templates use the existing web font package and Playwright Chromium. No running site or CMS is needed.

```sh
bun install --frozen-lockfile
bun run test:install
bun run collateral:export
bun run check collateral
```

The script regenerates all 11 localized `1200 × 630` link-preview PNGs and the English `#trip` JPEG (`collateral/everest-base-camp.jpg`), verifying pixel dimensions automatically. Inspect the actual files for type, contrast, focal point and disclosure. Check the final crop on the destination channel before posting.

## Rights

Project source and documentation follow the repository [MIT license](../LICENSE). The [shared type stylesheet](type.css) loads self-hosted variable fonts from `@fontsource-variable/dm-sans` (DM Sans, © 2014 The DM Sans Project Authors, SIL Open Font License 1.1), `@fontsource-variable/onest` (Onest, SIL Open Font License 1.1, for Cyrillic), and `@fontsource-variable/noto-sans-arabic` (Noto Sans Arabic, SIL Open Font License 1.1, for Arabic) in the installed web workspace. Preserve each font package’s `LICENSE` with any redistributed font files. The SVGs contain outlines. The enquiry PDFs were supplied for this website. No separate redistribution rights were documented. Brand approval and permission to publish the generated illustrations remain open. See the [asset inventory](../knowledge/references/asset-and-collateral-inventory.csv).
