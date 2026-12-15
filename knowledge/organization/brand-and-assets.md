---
type: Asset and Editorial Register
title: Brand, assets, and collateral
description: Records which brand inputs and collateral are missing, what is retrievable, and the evidence required for use.
resource: /references/asset-and-collateral-inventory.csv
status: draft
tags: [assets, brand, collateral]
generated: { by: "codex/gpt-6.3-astra", at: "2026-12-12T18:21:29Z" }
sources:
  - id: inventory
    resource: /references/asset-and-collateral-inventory.csv
    title: Asset and collateral inventory
  - id: brief
    resource: /references/preparation-brief.txt
    title: Website foundation preparation brief record
  - id: coverage
    resource: /preparation/source-coverage.md
    title: Source coverage
---

# Brand, assets, and collateral

The [asset and collateral inventory](../references/asset-and-collateral-inventory.csv) is an editable register for intake. It records availability, intended purpose, audience evidence, governing source, usage restrictions, editable originals, exports, and next steps.[^inventory]

## Available to retrieve

The [source coverage inventory](../references/source-coverage.csv), [preparation brief record](../references/preparation-brief.txt), and [asset and collateral inventory](../references/asset-and-collateral-inventory.csv) are local project preparation artifacts. The brand handoff can start from these registers. No authorized, verified target photos, fonts, logos, illustrations, social imagery, editable collateral templates, or finished brand kit were supplied.[^inventory][^coverage]

Repository file `docs/design.md` governs the technical design foundation. Its tokens, typography, and component conventions provide implementation defaults while approved visual identity is being established. Target voice and protected wording are addressed in [identity and protected wording](identity-and-wording.md#messaging-and-editorial-evidence).[^brief]

## Build assets

This branch proposes a new mountain mark, slate and orange palette, DM Sans typography and original AI-generated landscape illustrations. The images are stored under repository path `apps/web/public/images/`. They illustrate trip settings and make no claims about route conditions or guide identities. Review the imagery with the operator before publication. The supplied reconstruction informed visitor needs only. Eight additional generated illustrations depict valleys, high camps, lakes, a ridge, walking, a planning table and arid landscapes. They remain illustrative even where used beside an individual biography. Keep this provenance in the register. The website footer carries no generation notice.[^coverage]

Use the repository’s collateral/README.md for the proposed SVG marks, email response, editorial copy and share graphics. The two user-supplied English forms, Frontier_Treks_Quick_Enquiry.pdf and Frontier_Treks_Trip_Enquiry.pdf, are served unchanged from apps/web/public. The planner at /plan#enquiry-forms explains how to choose one and email a saved copy. The site has no upload step. Keep completed copies outside the repository. Preserve AI disclosures, verify rights and obtain operator sign-off before distribution. In Payload choose one of four reviewed technical image keys, write a description for the selected image and check the preview. The register distinguishes these proposals from unavailable owner originals.[^inventory]

The field guide treatment adds locally hosted Newsreader italic for display accents alongside DM Sans. The editable contours in `apps/web/public/contours.svg` are decorative. Do not use them for navigation or elevation estimates. The site’s gallery, route list and tabbed journey prints use the existing illustrations. The original decorative Kathmandu postmark is stored at `apps/web/public/kathmandu-stamp.svg`. It carries no certification or approval. The operator has yet to approve this application of the identity.[^inventory]

## Asset intake

Record the owning organization, approval source, rights or license scope, consent when relevant, local canonical location, original editable file, approved export, and intended channel. Record crop limits, alt text requirements, credits, and access limits where applicable. Keep restricted originals with their owner and record an authorized reference. The GF-SITE inventory illustrates a way to organize such materials for its own brand. Use the [source coverage](../preparation/source-coverage.md#reference-audit) to trace that precedent.[^brief][^coverage]

[^inventory]: [Editable asset and collateral inventory](../references/asset-and-collateral-inventory.csv).

[^brief]: [Preparation brief record](../references/preparation-brief.txt).

[^coverage]: [Coverage of available sources](../preparation/source-coverage.md).
