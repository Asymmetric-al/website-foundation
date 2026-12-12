---
type: Project Guidance
title: Authority and use
description: Explains which sources govern preparation, organizational content, technical design, and the later build.
tags: [authority, provenance, verification]
generated: { by: "codex/gpt-6.2-sol", at: "2026-12-12T08:41:07Z" }
sources:
  - id: brief
    resource: /references/preparation-brief.txt
    title: Website foundation preparation brief record
  - id: spec
    resource: https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/SPEC.md
    title: OKF v0.3 specification, provenance and trust
---

# Authority and use

## Authority by question

| Question | Governing evidence |
| --- | --- |
| What did the preparation task authorize? | [Preparation scope](scope.md) and the [brief record](../references/preparation-brief.txt). The original user prompt governs. |
| What can be asserted about the organization or quoted on its behalf? | Use its identified, approved source and any usage restrictions. [Identity and protected wording](../organization/identity-and-wording.md#protected-wording) records the current gap. |
| What assets or voice can be used? | [Brand, assets, and collateral](../organization/brand-and-assets.md) records coverage and the required evidence to approve use. |
| What governs application design? | Repository file `docs/design.md` is the canonical technical design guide. Approved organizational brand sources will govern public identity when received. |
| What is implemented, and how does the next agent start? | Repository files, runnable checks, and the repository handoff `docs/build-handoff.md`. Repository-level links are available from `docs/knowledge.md`. |
| What is inherited from Core and GF-SITE? | [Source coverage](source-coverage.md#reference-audit) points to read-only examples of practices and capabilities from separate projects. |

## Trust and lifecycle

OKF derives its trust tier from current verification events. This preparation capture has no recorded responsible human verification. A `stable` concept can describe an observed project fact or record the preparation brief; `draft` identifies provisional or incomplete material. Neither lifecycle state grants public, editorial, or asset-use authority.[^spec]

The bundle contains no target historical or superseded decisions. External reference material is historical precedent within this task. When a future decision replaces a governing target concept, follow the [maintenance procedure](maintenance.md#revise-or-retire) and retain the recorded rationale.[^brief]

[^brief]: [Preparation scope and reference boundaries](../references/preparation-brief.txt).

[^spec]: [Official OKF provenance, trust, and lifecycle rules](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/SPEC.md#5-provenance-trust-and-lifecycle).
