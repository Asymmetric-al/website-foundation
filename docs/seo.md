# Search and migration brief

The site serves visitors comparing Himalayan routes across **11 languages** — English as the unprefixed default plus Simplified Chinese (`/zh`, `zh-Hans`), German (`/de`), French (`/fr`), Spanish (`/es`), Danish (`/da`), Swedish (`/sv`), Finnish (`/fi`), Brazilian Portuguese (`/pt`, `pt-BR`), Russian (`/ru`), and Modern Standard Arabic (`/ar`, RTL). The operator’s public site informed fact-checking. Production domain authority, field data, conversion tracking, native-speaker publication sign-off, and a verified live domain cutover remain pending. [Frontier Treks](https://frontiertreks.com/)

## Starting inventory (11 locales · 869 eligible public URLs)

The 79 public routes share canonical ASCII slugs. English has no prefix. Each of the ten other languages uses `/{locale}/...`, giving 869 URLs with the seeded articles.

| Route | Purpose and eligible audience | Search treatment |
| --- | --- | --- |
| `/` & `/{locale}` | Discover a featured trip and start filtering | Self-canonical (`https://origin` / `https://origin/{locale}`) with reciprocal 11-locale `hreflang` + `x-default` and `TravelAgency` JSON-LD (`inLanguage`) |
| `/trips` & `/trips/[slug]` (+ `/{locale}/...`) | Find and compare 54 routes, then review one route | Self-canonical with reciprocal `hreflang`. Search/filter queries canonicalize to the catalogue; trip pages emit `TouristTrip` `mainEntity` JSON-LD. |
| `/discover/[slug]` (+ `/{locale}/...`) | Guide profiles, partnerships, community work, Beyond Nepal and custom planning | Self-canonical with `WebPage` JSON-LD and reciprocal `hreflang` |
| `/regions/[region]` (+ `/{locale}/...`) | Choose between twelve destinations and reach matching routes | Self-canonical with regional introduction, planning question and reciprocal `hreflang` |
| `/privacy` (+ `/{locale}/privacy`) | Visitor storage, contact, retention and rights | Self-canonical with `WebPage` and reciprocal language links |
| `/credentials` & `/policies` (+ `/{locale}/...`) | Company verification register and proposed commercial/safety policies | Self-canonical with `WebPage` JSON-LD and reciprocal `hreflang` |
| `/plan` (+ `/{locale}/plan`) | Prepare an email enquiry or reach the office directly | Self-canonical `ContactPage` JSON-LD; query parameters canonicalize to the planner |
| `/saved` (+ `/{locale}/saved`) | Browser-local route comparison | `noindex`, excluded from sitemap |
| `/pages/foundation` | Labeled, editable English CMS fixture | `noindex`, absent from sitemap, returns `404` on an indexing-enabled build |
| `/pages/[slug]` (+ `/{locale}/pages/[slug]`) | Published About and travel guide articles | Self-canonical HTTPS URL, localized `og:image`/`og:image:alt`, and `hreflang` restricted strictly to published locales for that slug |
| `/preview/[slug]` (+ `/{locale}/preview/[slug]`) | Signed-in editor reviews a saved locale draft | Authenticated, `noindex`, absent from sitemap; anonymous request returns `404` |
| `/admin`, `/api` | Editor interface and content API | `noindex`. Payload enforces access and blocks cross-locale anonymous probes. |
| `/en` & `/en/...` | Redundant English prefix | Temporary redirect (`307`) to unprefixed English URL, stripping internal `_rsc` |
| `/robots.txt`, `/sitemap.xml` | Crawler discovery | Preview allows crawlers to see `noindex` with an empty sitemap. Production emits 869 URLs with `xhtml:link` alternates matching HTML `hreflang`. |

## Multilingual SEO & indexing rules

- **English-default lock:** `/` and unprefixed URLs always serve English regardless of `Accept-Language`, cookies, or IP (`localeDetection: false`, `localeCookie: false`, `alternateLinks: false`).
- **Standard tags:** `hreflang` uses `en`, `zh-Hans` (for `/zh`), `de`, `fr`, `es`, `da`, `sv`, `fi`, un-regioned `pt` (for `/pt`, while `<html lang="pt-BR">` and `og:locale="pt_BR"` identify Brazilian Portuguese), `ru`, `ar`, and `x-default` pointing to the unprefixed English URL (omitted if English is unpublished on a CMS slug).
- **Exact URL parity:** `toAbsoluteCanonicalUrl` normalizes root URLs to `origin` (matching Next.js 16 `trailingSlash: false`) across HTML `<link rel="canonical">`, HTML `<link rel="alternate" hrefLang>`, `sitemap.xml` `<loc>` / `<xhtml:link>`, `og:url`, and JSON-LD `url`.
- **Single-brand titles & localized social assets:** Homepage titles use `{ absolute: title }` so the `"Frontier Treks"` brand suffix never duplicates. Each locale serves its own `1200×630` social share image (`/frontier-share.png`, `/frontier-share-{locale}.png`) with localized `og:image:alt` and `og:locale`/`og:locale:alternate`.
- **Indexing gate:** Explicit `SITE_INDEXABLE=true` plus a valid HTTPS `SITE_URL` enables public indexing and full SSG prerendering (861 static routes). Vercel preview or development disables eligibility even when inherited. Keep `SITE_INDEXABLE` unset until native-speaker and Kathmandu launch gates in [build-handoff.md](build-handoff.md) are signed off.
- **Structured data:** Home pages emit `TravelAgency` (`inLanguage` set to each locale's BCP 47 tag); `/plan` emits `ContactPage`; `/trips/[slug]` emits `WebPage` with `TouristTrip` `mainEntity`; all other eligible routes emit `WebPage`. JSON-LD is omitted in preview mode.

## Local audit

Run `bun run build && bun run test` after setup and Chromium installation. Use the [two-tier route sweep](../scripts/check-routes.mjs) on a clean seed with `bun run seo:routes http://127.0.0.1:3101`. For an index-enabled loopback build, supply both the local HTTP URL and the configured HTTPS canonical origin (`bun run seo:routes http://127.0.0.1:3102 https://website.example.test`). The crawler checks all **869 localized public routes** (status, `<html lang>`, `dir`, distinct single-brand titles, `og:image`, `og:locale`, canonical, reciprocal `hreflang`, and `inLanguage` JSON-LD), all **11 `/saved` routes**, all **11 search indexes**, both **original fillable enquiry PDFs** and all **11 OG PNGs**, the **English-default `Accept-Language` lock**, **229 permanent redirects**, and a **5-locale no-JS Playwright tier** (`/`, `/zh`, `/de`, `/ru`, `/ar`). The former `/planning-brief.pdf` and ten localized worksheet URLs redirect to the corresponding language’s `/plan#enquiry-forms`. The downloads themselves are English in every locale.

Start the production build on `http://127.0.0.1:3101` and run `bun run seo:audit -- --multilingual http://127.0.0.1:3101/` to audit five script archetypes (`en` homepage, `de` directory, `zh` trip detail, `ru` policies, `ar` RTL homepage) and write `artifacts/lighthouse-multilingual.json`. The intentional preview `noindex` affects only the SEO crawlability audit. [Lighthouse overview](https://developer.chrome.com/docs/lighthouse/overview)

## Migration and activation

1. Obtain a source crawl and CMS export, preserving clean URLs, redirect chains, locale, source IDs, publication state, relationships, author/owner and approved rights. Reconcile differences with analytics and search exports. Retain the raw source in an authorized location.
2. Assign a destination and owner to each in-scope URL. Prefer preserving URLs where practical; use one-hop permanent redirects to the closest equivalent for moved content. Verify unchanged, redirected, retired and private samples independently. Require evidence for any bulk rule. Rehearse imports against a snapshot with deterministic source IDs, journaled media and relationship resolution, and counts by publication state.
3. Confirm DNS, TLS, canonical host, crawl access, consent and analytics. Run production-mode staging checks with test routes before enabling indexing on the authorized host. Verify Search Console and Bing with project-owned accounts, submit the real sitemap, and establish access to any historical property. Evaluate live URL inspection and indexed-state reports separately. [Search Console API](https://developers.google.com/webmaster-tools), [Bing Webmaster Tools](https://www.bing.com/webmasters/)
4. Monitor server errors, redirected and missing URLs, indexed canonical selection, sitemap errors and useful visitor actions after release. Use PageSpeed Insights and CrUX once the site has sufficient field data. Establish a baseline and investigate meaningful changes by page family. [CrUX](https://developer.chrome.com/docs/crux)

Account access, production data, external crawl and migration approval remain open. No keyword service, analytics host, campaign, or production deployment is configured.
