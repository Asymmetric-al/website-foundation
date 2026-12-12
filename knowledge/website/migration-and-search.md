---
type: Website Intake
title: Migration and search
description: Records existing-site and search evidence gaps and the steps needed for a safe migration or first launch.
status: draft
tags: [seo, migration, locales, urls]
generated: { by: "codex/gpt-6.3-astra", at: "2026-12-12T17:01:00Z" }
sources:
  - id: brief
    resource: /references/preparation-brief.txt
    title: Website foundation preparation brief record
  - id: coverage
    resource: /preparation/source-coverage.md
    title: Source coverage
---

# Migration and search

The existing target site is [frontiertreks.com](https://frontiertreks.com/). The new English-language build uses original URLs. The earlier reconstruction is an inspiration source only. No traffic, rankings, authorized redirect inventory, production domain decisions or multilingual content were supplied.[^coverage]

The local proposal in apps/web/src/lib/redirects.ts maps matching public paths to trips, regions, articles, contact and enquiry destinations. Historic booking intent leads to a request for details. The English clean seed has 76 eligible pages, including twelve destination introductions, five discovery articles and 54 trips. Regional, trip and shortlist query parameters resolve to the planner canonical. The shortlist flag reads selections on the same device only. Keep the saved list, development fixture and private preview out of the sitemap. See docs/seo.md for the repeatable crawl. The reviewed English source paths are recorded in docs/source-routes.csv. Booking and enquiry aliases for each trip are generated from its original filename. Old notices and placeholder posts point to fresh planning guidance. The mappings carry no launch approval.[^coverage]

## Before any cutover

1. Obtain an authorized copy of the site inventory and archives. Record the origin, owner, collection date, and method for CMS exports, sitemaps, crawls, URL records, and search evidence.[^brief]
2. Map individual legacy URLs to their current intent, language, status, canonical, aliases, assets, relationships, publication state, access restrictions, and successor. Preserve stable content identifiers where possible. Explicitly identify URLs with no successor and decisions that affect external links or indexability.[^brief]
3. Rehearse the import with deterministic IDs and reconcile content and media counts, live links, redirect behavior, content visibility, and metadata. Record rollback and rollback ownership before any cutover.[^brief]

See [audience and content discovery](audiences-and-content.md) for how to brief page purposes and [build brief](build-brief.md) for release prerequisites.

[^brief]: [Preparation brief record](../references/preparation-brief.txt).

[^coverage]: [Coverage of available sources](../preparation/source-coverage.md).
