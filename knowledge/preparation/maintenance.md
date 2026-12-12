---
type: Project Guidance
title: Knowledge maintenance
description: Describes how to add, revise, and retire knowledge while preserving source evidence and approvals.
tags: [maintenance, provenance, lifecycle]
generated: { by: "codex/gpt-6.2-sol", at: "2026-12-12T08:41:07Z" }
sources:
  - id: producer
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/skills/okf-generate/SKILL.md
    title: Official OKF producer guidance
  - id: trust
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/skills/okf-consume/references/trust.md
    title: Official OKF consumer trust guidance
---

# Knowledge maintenance

Use the bundle for enduring knowledge and the evidence behind it. Keep published/draft pages in the selected content system, executable settings with the code, and technical design authority in repository file `docs/design.md`. Keep approval receipts and rights records in the authorized source system when disclosure is restricted.

## Add a source

1. Establish the source's owner, intended scope, exact revision or approval receipt, which claims it supports, and whether the file or a pointer may be shared. Record the disposition in the [source coverage inventory](source-coverage.md).
2. Keep one concept per topic with a stable path, non-empty `type`, and source IDs for material claims. For protected wording, preserve the exact approved text or identify the access-controlled source when redistribution is restricted. Preserve boundaries, examples, exceptions, and rationale that help a later reader act.[^producer]
3. Update the directory index and [change log](../log.md) for meaningful changes. Use file-relative Markdown links and bundle-root frontmatter paths for local resources. Use a public or authorized absolute URI for followable external sources. For an offline or restricted source, record a precise scope descriptor and access route permitted for readers.[^producer]

## Revise or retire

- Revisit source authority and rights before changing any claim. Change `generated.at` only when meaning changes. Preserve prior `verified` entries and add a human event only after the owner actually confirms the relevant revision and authorizes recording their actor ID. A verification before the latest meaning change no longer counts toward the current trust tier.[^producer][^trust]
- Use `draft` for incomplete or owner-review material. Set `stale_after` only when an actual update requirement exists. Retain a deprecated concept's history and point `superseded_by` to the replacement when one exists.[^producer][^trust]
- Update concept indexes, the coverage record, and any relevant retrieval fixtures when the meaningful inventory changes. Open repository file `docs/knowledge.md` for the validation and discovery commands. Review claims and rights against their source independently of conformance.[^producer][^trust]

[^producer]: [Official producer guidance](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/skills/okf-generate/SKILL.md).

[^trust]: [Official consumer trust guidance](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/skills/okf-consume/references/trust.md).
