# Frontier Treks build handoff

This local branch builds a new English-language Nepal travel site on the [website foundation](https://github.com/Asymmetric-al/website-foundation). The supplied reconstruction informed trip discovery and enquiry use cases. All public templates, artwork and copy here are new. Keep original capture files and third-party assets outside this project.

Read the [current catalogue register](catalogue.md), [path map](source-routes.csv), [journey comparisons](design.md#comparing-journeys), [motion coverage](design.md#view-transitions), [elevation audit](elevations.md) and [verification record](verification.md). For earlier work see the [first assessment and implementation](pass-1.md), [second assessment and final evidence](pass-2.md) and [communications kit](../collateral/README.md). No council is part of this work.

## Start the site

Use Node 24.22.3 and Bun 1.4.5. Run `bun install --frozen-lockfile`, `bun run setup` and `bun run dev`. Open [Frontier Treks](http://127.0.0.1:3000/). For a production-mode review, run `bun run build` then `bun run start --port 3100`. The [README](../README.md#verify) lists the checks.

## Edit and review

- Edit [trip data](../apps/web/src/lib/trips.ts) for destinations, grades, durations, elevations, image keys and route descriptions. Each slug supplies one detail page, saved reference, enquiry selection and sitemap entry. The 54 listings come from [treks](../apps/web/src/lib/treks.ts), [climbs and helicopter tour](../apps/web/src/lib/climbs.ts) and [expeditions](../apps/web/src/lib/expeditions.ts). Their type is [Trip](../apps/web/src/lib/trip-model.ts). The five [discovery articles](../apps/web/src/lib/company.ts) cover the team, community, partnerships, custom planning and other destinations. Editing these files requires a rebuild. The [source register](../knowledge/references/source-coverage.csv) distinguishes business facts and review materials.
- Keep the twelve [regional guides](../apps/web/src/lib/regions.ts), catalog region names and [redirects](../apps/web/src/lib/redirects.ts) aligned. The planning prompt is editable in the enquiry.
- Edit About and the travel guide through the [Payload admin](http://127.0.0.1:3000/admin). [The seed](../apps/web/src/cms/seed.ts) creates only missing entries. Keep the two linked slugs published. Use the [CMS runbook](cms.md) for draft previews, publication, migrations and verification.
- Test changing the featured route and journey print, opening a named route with header search, filtering, returning from a detail page, recovering from no results, saving a route and reopening it after refresh. The shortlist uses local storage. Compare saved trips on screen, open the email comparison, remove a trip by keyboard and exercise Undo. Check the complete planner handoff including the [printable brief](../apps/web/public/planning-brief.pdf). Each trip’s question comes from the catalog. The comparison link passes a flag and reconstructs the list locally. Enquiry details stay in the current page until the visitor opens their email app or copies the text. Verify the recipient in [contact configuration](../apps/web/src/lib/contact.ts) with the operator before release.
- The [design guide](design.md) records interface research, artwork and conventions. See [the stack](stack.md), [skills](skills-and-tools.md), [search](seo.md), [verification](verification.md) and [operations](operations.md) for their respective checks.

## Release decisions

Confirm the operator’s brand and editorial authority, grade definitions, elevation data, actual daily itineraries, seasonal departures, accessibility arrangements, quotes and inclusions. Verify the new identity and illustrations, or supply approved photography. Check claims and unresolved details against [purpose evidence](purpose-evidence.md), [trek notes](trek-evidence.md) and [expedition notes](expedition-evidence.md). The enquiry flow gives visitors a draft for their own email client. A reservation service, online payment, activation of the proposed redirects, hosting, indexing and publication require their own owner decisions. Keep the CMS on loopback pending the operational review.

## Record future reviews

Each review record should identify the full Git SHA and cleanliness, Payload schema migration plus a content snapshot or published revision set, the governing OKF revision or concept IDs, and the environment and preview build ID or URL. Include the check commands and outcomes and approved exceptions. Keep long-term organizational decisions and their source in the relevant OKF concept. Update the design guide for technical changes to the UI system. Keep hosted credentials out of review records.
