---
type: Website Intake
title: Migration and search
description: Records existing-site and search evidence gaps and the steps needed for a safe migration or first launch.
status: draft
tags: [seo, migration, locales, urls]
generated: { by: "codex/gpt-6.2-sol", at: "2026-12-12T08:41:07Z" }
sources:
  - id: brief
    resource: /references/preparation-brief.txt
    title: Website foundation preparation brief record
  - id: coverage
    resource: /preparation/source-coverage.md
    title: Source coverage
---

# Migration and search

The existence of an earlier target site is unconfirmed. The canonical domain, live URL inventory, navigation, redirect and alias history, locales, CMS exports, ownership, traffic, queries, rankings, and Search Console or analytics evidence are unavailable. No current URL should be assumed from a reference-project domain or a local development route.[^brief][^coverage]

## If an existing target site is confirmed

1. Obtain an authorized copy of the site inventory and archives. Record the origin, owner, collection date, and method for CMS exports, sitemaps, crawls, URL records, and search evidence.[^brief]
2. Map individual legacy URLs to their current intent, language, status, canonical, aliases, assets, relationships, publication state, access restrictions, and successor. Preserve stable content identifiers where possible. Explicitly identify URLs with no successor and decisions that affect external links or indexability.[^brief]
3. Rehearse the import with deterministic IDs and reconcile content and media counts, live links, redirect behavior, content visibility, and metadata. Record rollback and rollback ownership before any cutover.[^brief]

## If the target confirms a first launch

Use the approved canonical domain, route inventory, metadata, localization needs, and publishing boundaries to establish an initial crawl baseline. Review audience questions against available research and the actual page purposes. Record search and analytics baselines when an authorized live property and data become available. Current preparation can establish local checks and technical defaults.[^brief]

See [audience and content discovery](audiences-and-content.md) for how to brief page purposes and [build brief](build-brief.md) for release prerequisites.

[^brief]: [Preparation brief record](../references/preparation-brief.txt).

[^coverage]: [Coverage of available sources](../preparation/source-coverage.md).
