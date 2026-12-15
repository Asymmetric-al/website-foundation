---
type: Website Intake
title: Audience and content discovery
description: Frames the evidence needed to choose visitor journeys, page purposes, copy, and content ownership.
status: draft
tags: [audiences, content, visitor-purpose]
generated: { by: "codex/gpt-6.3-astra", at: "2026-12-12T18:21:29Z" }
sources:
  - id: brief
    resource: /references/preparation-brief.txt
    title: Website foundation preparation brief record
  - id: coverage
    resource: /preparation/source-coverage.md
    title: Source coverage
---

# Audience and content discovery

This build serves people comparing trips in Nepal and groups planning a custom route. A first-time trekker can filter by region and length, a climber can compare approaches and named elevations, and a group can save options on a shared device. A visitor can review an enquiry and choose how to send it. These are working audience assumptions inferred from trip listings. Audience research, locale priorities and offers need confirmation.[^coverage]

## Implemented journeys

- First visit. Explore twelve destinations from the home page or use the trip finder. The header search links directly to named routes, regional guides and planning pages. Each regional guide explains a route choice, leads to actual trips and offers a question to edit.
- Individual route. Read length, the named summit, viewpoint, pass or base camp where supported, grade and route highlights. The feature height does not establish a route maximum. Consult the repository’s docs/elevations.md for the comparison of sources and unresolved points. The route question asks about a specific decision. Confirm the itinerary, fitness expectations and cost with the operator.
- Group decision. Heart two or more routes on one device. Saved trips aligns their facts, descriptions and suggested questions in columns before the traveller decides whether to draft an email. For Nepal, the one-page Quick Enquiry lets travellers compare routes and give approximate dates. The four-page Trip Enquiry starts with essentials, adds group pace, support and costs, and reserves page 4 for climbing. The planner offers either English form as an optional email attachment. Business and community contacts use their own prompts. Sharing the planner URL does not share the local list.
- Contact. Edit the draft and send it in an email app or copy it. The website makes no reservation. The office contact links remain usable without JavaScript.[^coverage]
- Beyond the catalogue. Start with the team, community or partner articles under /discover. Guide, community, custom and business questions open different drafts. The business flow asks for an organisation, role and country. The community flow leaves out dates, pricing and party size. Ask about homestays, Bhotkhola, Mardi Himal, wildlife, city visits and fellowship in the context of a tailored itinerary. Obtain local agreement before any visit.[^coverage]

## Questions for operator validation

These prompts identify evidence still needed before public release.[^brief]

| Visitor purpose to test | Evidence needed | Content preparation |
| --- | --- | --- |
| Understand who the organization is and whether it's relevant | Approved name, description, scope, differentiators, and priority visitor questions | Capture the governing identity and establish an introductory page purpose. |
| Understand a relevant offering or action | Approved description, availability, eligibility, accessibility needs, and workflow owner | Brief the specific questions and completion point before choosing an interaction. |
| Evaluate trust or find a factual answer | Approved statements, policies, documentation, or supporting evidence | Match each claim to a source and identify disclosures or expiry conditions. |
| Reach the organization or complete a verified handoff | Approved destination, consent and retention requirements, escalation process, and accountable owner | Document which tasks can use a link, a form, or an existing external service. |

For each confirmed purpose, record the audience and supporting evidence, visitor question, decision or outcome, content owner, required facts and assets, candidate URL or existing equivalent, locale and accessibility requirements, and any dependencies. A form, account, payment, or other service needs explicit ownership and purpose before configuration.[^brief]

The owner of the target production content and editorial workflow is unknown. Record that ownership before content import or live publication. See [migration and search](migration-and-search.md) for how to establish whether existing material needs preservation.[^coverage]

[^brief]: [Preparation brief record](../references/preparation-brief.txt).

[^coverage]: [Coverage of available sources](../preparation/source-coverage.md).
