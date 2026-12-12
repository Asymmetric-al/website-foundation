# Website build handoff

Start with the [README](../README.md), [knowledge index](../knowledge/index.md), and [design guide](design.md). The foundation is published on `main` at [Asymmetric-al/website-foundation](https://github.com/Asymmetric-al/website-foundation). Core and GF-SITE are reference projects. The target website's identity, brand and content sources, existing site, locale requirements, and external account ownership require confirmation.

## Run and review the foundation

Use Node 24.22.3 and Bun 1.4.5, then run `bun install --frozen-lockfile`, `bun run setup`, and `bun run dev`. Go to [the local review home](http://127.0.0.1:3000), [the CMS-backed sample](http://127.0.0.1:3000/pages/foundation) or [the CMS editor](http://127.0.0.1:3000/admin). Initialize a local editor. The [CMS runbook](cms.md) covers the schema, migration, preview and publishing loop. For production-mode review, run `bun run build` then `bun run start --port 3100`.

The [stack and compatibility record](stack.md) contains exact pins, release channels, compiler coverage and peer requirements. Run the checks in the README. The [operations runbook](operations.md) covers the CI workflow, possible hosting, isolated data, backup and restore. The [skills and tools catalog](skills-and-tools.md) provides upstream provenance, pinned import commands, tool status and access limits. Skills for a future council are documentation and optional resources. No roster, model or delivery authority was given for that council.

The [verification notes](verification.md) record checks demonstrated during preparation.

## What can drive the next phase

- The [OKF bundle](../knowledge/index.md) documents scope, authority, provisional participation questions, content and collateral intake, and reference history. Its [source coverage register](../knowledge/references/source-coverage.csv) records what is available and where missing materials affect the build.
- Obtain an authorized organizational brief with exact protected wording, a source owner, approved brand and asset files, editorial provenance, and a target URL inventory. The reference site's prior content and brand are historical inputs for that repository. The representative sample uses labeled local fixtures. No mission, commitments, endorsements, statistics or brand approvals have been inferred.
- Validate actual visitor purposes such as learning, reaching an owner, joining or contributing before selecting page families. Confirm any contact, giving, subscription, account, media, email or payment integration and its owner. The [SEO brief](seo.md) describes the route inventory, search integrity, redirect design and inputs required to rehearse a migration.
- Define creative direction, information architecture and responsive behavior with the follow-up. Build the real page families, journeys and editorial constraints. Complete production copy, licensed assets, templates and relevant collateral once the source requirements are confirmed. Approve the new canonical site and activate search and measurement with project-owned access.
- Establish a permanent content and media owner before choosing remote hosting or replacing the local database. Rehearse production publishing, data migration, rollback, consent and accessibility before delivery.

Source publication is authorized under the [MIT License](../LICENSE). Website hosting, production release, and live search activation require separate project decisions and access. The later website build and its council require their follow-up prompt.

## Record future reviews

Each review record should identify the full Git SHA and cleanliness, Payload schema migration plus a content snapshot or published revision set, the governing OKF revision or concept IDs, and the environment and preview build ID or URL. Include the check commands and outcomes and approved exceptions. Keep long-term organizational decisions and their source in the relevant OKF concept. Update the design guide for technical changes to the UI system. Keep hosted credentials out of review records.
