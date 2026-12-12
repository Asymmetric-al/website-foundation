# Search and migration brief

The new site addresses English-speaking visitors comparing routes in Nepal and neighbouring regions. The operator’s public site informed fact-checking. Production domain authority, field data, conversion tracking and a verified URL inventory are pending. [Frontier Treks](https://frontiertreks.com/)

## Starting inventory

| Route | Purpose and eligible audience | Search treatment |
| --- | --- | --- |
| `/` | Discover a featured trip and start filtering | Eligible at the root when indexing is enabled |
| `/trips` and `/trips/[slug]` | Find and compare routes, then review one route | Self-canonical. Search and filter combinations canonicalize to the catalog. |
| /discover/[slug] | Guide profiles, partnerships, community work, other countries and custom planning | Self-canonical with a WebPage entity |
| /regions/[region] | Choose between twelve destinations and reach matching routes | Self-canonical with a regional introduction and planning question |
| `/plan` | Prepare an email enquiry or reach the office directly | Canonicalize trip, guide, region, partner, custom, community and shortlist requests to the planner |
| `/saved` | Browser-local route comparison | Noindex, excluded from the sitemap |
| `/pages/foundation` | Labeled, editable CMS fixture | Noindex, absent from the sitemap, unavailable on an indexing-enabled build |
| `/pages/[slug]` | Published About and travel guide articles | A self-canonical HTTPS URL, route metadata and sitemap inclusion with indexing enabled |
| `/preview/[slug]` | A signed-in editor reviews a saved draft | Authenticated, noindex, absent from sitemap. Anonymous request returns 404. |
| `/admin`, `/api` | Editor interface and content API | Noindex. Payload enforces access. |
| `/sample` | Local demonstration of a permanent route migration | HTTP 308 to the sample during local review |
| `/robots.txt`, `/sitemap.xml` | Crawler discovery | Preview allows crawlers to see noindex. Sitemap is empty in preview. |

Route intent includes comparing trip duration, identifying a high point, reading a route overview and asking for a quote. The travel guide links planning questions to the enquiry form. The About page explains the operator’s work. Review actual search demand and completed enquiries with the owner once measurements are available.

## Technical and editorial rules

- The app uses Next.js route metadata, robots and sitemap files. Explicit `SITE_INDEXABLE=true` plus a valid HTTPS `SITE_URL` enables public eligibility. Vercel preview or development disables eligibility even when the flag is inherited. Rebuild when changing deployment indexing mode.
- The homepage uses an explicit title and description. Article metadata uses the CMS title and summary with optional editor overrides. The preview reports noindex in HTML and HTTP. Private URLs use access control. Review social and icon assets with the operator before enabling sharing on the live domain.
- Sharing images use the configured HTTPS site origin or a validated loopback origin and its actual review port. Preview requests with other hosts require a configured site origin to emit absolute sharing image URLs.
- The public route reads fresh published content. Route-level cache stays off so publishing updates visible text and metadata on the next request. Sitemap output omits drafts and fixtures. Add last-modified only after identifying a timestamp that accurately reflects the published revision. Keep language alternatives pending until locale inventory and domain strategy exist.
- The home page identifies the TravelAgency with its visible contact details. Eligible articles, regions, catalog and trips expose `WebPage` structured data built from the visible title, summary and canonical URL. Any additional schema type requires corresponding visible, governed content. Test JSON parsing plus the canonical and entity consistency before production. [Google structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- Write distinct titles and descriptions for the user's purpose, use descriptive internal links and image alternatives, and avoid adding unsupported statements for rankings. Structured data, snippet appearance and indexing are separate. [Search Essentials](https://developers.google.com/search/docs/essentials)
- Preview stays crawlable enough for Google to observe noindex. Restrict remote previews with hosting authentication as well. [Google indexing controls](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## Local audit

Run `bun run build && bun run test` after setup and Chromium installation. The Playwright suite checks raw HTTP plus JavaScript-rendered output, redirects, missing routes, extraction of actual internal links, icon/social responses, and page/sitemap indexing. Use the [route sweep](../scripts/check-routes.mjs) on a clean seed with `bun run seo:routes` at port 3100. For an index-enabled loopback build, supply both the local HTTP URL and the configured HTTPS canonical origin as arguments. The sweep expects exactly 76 eligible pages in public mode and none in review mode. Update its inventory and the [source crosswalk](source-routes.csv) with every new publication. The English register is independent of app data. Only matched content is redirected. Testimonial spam has no equivalent. [Permanent redirects](../apps/web/src/lib/redirects.ts) cover selected matching routes, regional introductions, enquiry and booking intent and previous share artwork. A historic booking URL opens an enquiry, with no transaction implied. The crawler requires absolute canonical links and compares parsed URLs so an origin and its root slash are equivalent. It verifies the planner email fallback and the group PDF with scripting disabled.

Start the production build on `127.0.0.1:3100` and run `bun run seo:audit`. Lighthouse uses the installed Chromium binary and writes `artifacts/lighthouse.json`. CI asserts deterministic page title, description, viewport and HTTP status audits. Performance measurements are recorded for comparison. The intentional preview noindex affects SEO scoring. Repeat runs under the same conditions when evaluating a change. [Lighthouse overview](https://developer.chrome.com/docs/lighthouse/overview)

## Migration and activation

1. Obtain a source crawl and CMS export, preserving clean URLs, redirect chains, locale, source IDs, publication state, relationships, author/owner and approved rights. Reconcile differences with analytics and search exports. Retain the raw source in an authorized location.
2. Assign a destination and owner to each in-scope URL. Prefer preserving URLs where practical; use one-hop permanent redirects to the closest equivalent for moved content. Verify unchanged, redirected, retired and private samples independently. Require evidence for any bulk rule. Rehearse imports against a snapshot with deterministic source IDs, journaled media and relationship resolution, and counts by publication state.
3. Confirm DNS, TLS, canonical host, crawl access, consent and analytics. Run production-mode staging checks with test routes before enabling indexing on the authorized host. Verify Search Console and Bing with project-owned accounts, submit the real sitemap, and establish access to any historical property. Evaluate live URL inspection and indexed-state reports separately. [Search Console API](https://developers.google.com/webmaster-tools), [Bing Webmaster Tools](https://www.bing.com/webmasters/)
4. Monitor server errors, redirected and missing URLs, indexed canonical selection, sitemap errors and useful visitor actions after release. Use PageSpeed Insights and CrUX once the site has sufficient field data. Establish a baseline and investigate meaningful changes by page family. [CrUX](https://developer.chrome.com/docs/crux)

Account access, production data, external crawl and migration approval remain open. No keyword service, analytics host, campaign, or production deployment is configured.
