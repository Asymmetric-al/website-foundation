# Frontier Treks

Multilingual website and embedded CMS for **Frontier Treks & Expedition Pvt. Ltd.** (Boudha, Kathmandu), built with `next-intl` across **11 languages** — English as the unprefixed default plus Simplified Chinese (`/zh`, `zh-Hans`), German (`/de`), French (`/fr`), Spanish (`/es`), Danish (`/da`), Swedish (`/sv`), Finnish (`/fi`), Brazilian Portuguese (`/pt`, `pt-BR`), Russian (`/ru`), and Modern Standard Arabic (`/ar`, full RTL with Western numerals). Visitors can explore [54 Himalayan treks, 6,000 m peak climbs, expeditions and helicopter flights](docs/catalogue.md) across 12 regional guides, filter and search routes in their chosen language, save and share a side-by-side comparison shortlist, review company verification slots and proposed commercial policies, download localized 1-page planning briefs, and build editable email enquiries directly on their device.

See the [build handoff](docs/build-handoff.md) for the Kathmandu pre-launch sign-off checklist covering native-speaker translation review, stand-in photography replacements, company registration and licence IDs, proposed pricing and policy terms, and seasonal cross-border permits.

Read the [visitor privacy runbook](docs/privacy.md) before connecting a host or inbox. The localized `/privacy` notice covers saved trips and enquiries.

## Architecture & stack

| Layer | Implementation |
| --- | --- |
| Framework & i18n | Next.js 16.5.1 (App Router, Turbopack, `next/root-params`), React 19.3.1 (native `<ViewTransition>` and `<Activity>`), `next-intl` 4.17.2 (`localePrefix: "as-needed"`, `localeDetection: false`, `localeCookie: false`, `alternateLinks: false`) |
| UI, RTL & typography | Tailwind CSS 4.3.5, `ui-sdk-nova` shadcn wrappers built on `@ui-sdk/react` 0.1.0-beta.25 (zero Radix, zero Base UI), logical CSS & script-isolated self-hosted `@fontsource-variable/*` subsets (`DM Sans`, `Newsreader`, `Onest`, `Lora`, `Noto Sans Arabic`, `Noto Naskh Arabic`; zero webfonts on `zh`) |
| CMS & database | Payload 4.0.0-beta.14 with 11-locale field & status localization (`fallback: false`), SQLite (`@payloadcms/db-sqlite`), Lexical rich text with strict converter/URL allowlists, live CMS English-source hash freshness, and `VACUUM INTO` hot backups (`bun run cms:backup`) |
| Quality gates | Ultracite (Oxlint + Oxfmt + anti-slop), TSRS + TypeScript 7.1, native Node 24 unit tests (`bun run test:unit`), `bun run i18n:verify`, Playwright + axe-core, 5-archetype multilingual Lighthouse, OKF bundle validator |
| Security & SEO | Route-scoped CSP (`font-src 'self'`) and security headers, Payload CSRF/cookie/draft-oracle/cross-locale-query guards, 218 permanent redirects, 861 static/SSG routes and 869 reciprocal `hreflang` sitemap URLs under `SITE_INDEXABLE=true` |

## Supported locales & URL contract

- **English (`en`)** remains the default at `/` and all existing unprefixed public URLs. Browser `Accept-Language`, IP/geolocation, and cookies never silently redirect English URLs.
- **10 prefixed locales** share canonical ASCII slugs under `/{locale}/...`: `/zh` (`zh-Hans`, `og:locale=zh_CN`), `/de`, `/fr`, `/es`, `/da`, `/sv`, `/fi`, `/pt` (`<html lang="pt-BR">`, un-regioned `hreflang="pt"`, `og:locale=pt_BR`), `/ru`, and `/ar` (`dir="rtl"`, forced Western digits via `ar-u-nu-latn`). Explicit `/en/...` redirects cleanly to unprefixed equivalents.
- **Content ownership:** UI strings live in `apps/web/messages/{locale}.json`; factual catalogue/region/policy/credential models stay canonical in `apps/web/src/lib/*` with localized copy projected from `apps/web/src/i18n/content/{locale}/*.json`; editorial articles (`about`, `travel-guide`) live in Payload with independent per-locale draft/publish state. All stored translations are pre-built (zero visitor-time AI translation).

## Key routes

| Route | Purpose |
| --- | --- |
| `/` & `/{locale}` | Homepage with decoupled destination hero showcase, trip finder, regional guides and illustrated journey prints |
| `/trips` & `/trips/[slug]` (+ `/{locale}/...`) | Filterable 54-trip catalogue (Highlights and List views) and route detail pages with sourced elevations and quote guidance |
| `/regions/[region]` (+ `/{locale}/...`) | Twelve regional field guides across Nepal and cross-border Himalayan destinations |
| `/discover/[slug]` (+ `/{locale}/...`) | Team, community work, travel partnerships, custom planning notes and Beyond Nepal guides |
| `/saved` (+ `/{locale}/saved`) | Device-local shortlist comparison rail (canonical slugs shared across languages) with shareable `?trips=` links, keyboard navigation and Undo |
| `/privacy` (+ `/{locale}/privacy`) | Data use, storage limits, managing saved trips and contacting the controller |
| `/plan` (+ `/{locale}/plan`) | Client-side email draft builder with RAM-only draft retention across language switches (zero PII in browser storage/cookies), optional English-header or local-language draft mode, and UTF-8 `mailto:` or recipient-only webmail links |
| `/credentials` (+ `/{locale}/credentials`) | Structured statutory registrations, government licences, industry affiliations, document slots and guide credentials |
| `/policies` (+ `/{locale}/policies`) | Complete proposed pricing bands, deposits, cancellations, weather disruptions, insurance and evacuation policies |
| `/pages/[slug]`, `/preview/[slug]` (+ `/{locale}/...`), `/admin` | Payload-managed 11-locale editorial articles (`/pages/about`, `/pages/travel-guide`), editor-only per-locale draft previews and local CMS admin |
| `/search-index.json`, `/search-index/{locale}.json`, `/planning-brief*.pdf`, `/frontier-share*.png`, `/sitemap.xml`, `/robots.txt` | Per-locale lazy search indexes, 11 localized 1-page planning briefs and 1200×630 share images, and `SITE_INDEXABLE`-gated multilingual sitemap/robots endpoints |

## Run locally

Use Node `24.22.3` (`.node-version`) and Bun `1.4.5` (`.bun-version`). Check with `node --version`, `bun --version` and `bun --revision`.

```sh
bun install --frozen-lockfile
bun run setup
bun run dev
```

Open the [homepage](http://127.0.0.1:3000), [Arabic RTL homepage](http://127.0.0.1:3000/ar), [Chinese homepage](http://127.0.0.1:3000/zh), [trip finder](http://127.0.0.1:3000/trips), [planner](http://127.0.0.1:3000/plan), [credentials](http://127.0.0.1:3000/credentials), [policies](http://127.0.0.1:3000/policies) or [local CMS](http://127.0.0.1:3000/admin). First use of `/admin` prompts for a local editor account. `bun run setup` generates `.env.local` if missing, runs Payload SQLite migrations (`bun run cms:migrate`), and seeds the 11-locale About and Travel guide articles plus the isolated English `foundation` fixture (`bun run cms:seed`) without overwriting existing revisions.

For a production-mode local review (retaining default preview `noindex` protection):

```sh
bun run build
bun run start --port 3100
```

## Verify

Run checks from the repository root:

```sh
bun run check
bun run check:enforcement
bun run doctor
bun run i18n:verify
bun run test:unit
bun run typecheck
bun run build
bun run test:install
bun run test
python -m pip install -r scripts/knowledge/requirements.txt
python -B scripts/knowledge/check.py
```

- **Translation workflow & collateral:** Run `bun run i18n:extract` after editing English source files, `bun run i18n:status` to inspect freshness and review status (`i18n/manifest.json`), `bun run i18n:export-pending` / `bun run i18n:import` for safe human-locked batch updates, `bun run i18n:verify` for strict key/ICU/CLDR-plural/fact validation across all 10 target languages, and `bun run collateral:export` to regenerate all 11 localized PDFs and OG share cards.
- **CMS backup & recovery:** Run `bun run cms:backup create --out <path.sqlite>` for a live `VACUUM INTO` hot backup with SHA-256 checksum verification and `bun run cms:backup restore --in <path.sqlite>` to restore multilingual revisions atomically.
- **Playwright & cross-browser motion:** On Linux CI, install browsers with `bun run test:install --with-deps`. `bun run test` boots a production server against a fresh local SQLite database and runs desktop and mobile Chromium checks (including WCAG 2.2 AA axe scans, Arabic RTL, script font isolation, payload transfer budgets, language switching, search/enquiry continuity, and security headers). To verify view transitions across Chromium, Firefox, WebKit and iPhone 13 profiles, install those browsers and run `MOTION_BROWSERS=all npx playwright test tests/transitions.spec.ts`.
- **Route crawl, multilingual Lighthouse & CMS workflow:** With a production build serving on `http://127.0.0.1:3101`, run `bun run seo:routes http://127.0.0.1:3101` (crawling all 869 localized public routes, 11 PDFs/OGs/search indexes, 218 redirects, English-default lock, and no-JS fallback), `bun run seo:audit -- --multilingual http://127.0.0.1:3101/` (5 script archetypes), and `node apps/web/src/cms/verify.ts` (isolated migration up/down, 11-locale seed, draft/unpublish, REST hardening, live freshness, and hot backup/restore). Set `SITE_INDEXABLE=true` and `SITE_URL=https://...` against a disposable SQLite DB to verify 861 SSG routes, 869 reciprocal `hreflang` sitemap URLs, HSTS, `Secure` cookies, CSRF enforcement, and live HTTP REST hardening as run in [`.github/workflows/verify.yml`](.github/workflows/verify.yml).
- **Pinned agent skills:** Inspect or verify optional upstream skill packages under `.agents/skills/` with `python scripts/skills/import.py list` and `python scripts/skills/import.py verify`.

## Documentation & registers

- **Handoff & verification:** [Build handoff](docs/build-handoff.md) · [Verification record](docs/verification.md) · [Earlier two-pass delivery](docs/pass-2.md#delivery-evidence)
- **Brand, content & research:** [Brand and messaging guide](docs/brand-and-messaging.md) · [Independent research archive](docs/research/README.md) · [Media register](docs/media-register.md) · [Elevation audit](docs/elevations.md) · [Catalogue register](docs/catalogue.md) · [Source route map](docs/source-routes.csv) · [Collateral templates](collateral/README.md)
- **Engineering & operations:** [Design guidance](docs/design.md) · [CMS runbook](docs/cms.md) · [SEO and migration](docs/seo.md) · [Stack and compatibility](docs/stack.md) · [Operations](docs/operations.md) · [Skills and tools](docs/skills-and-tools.md) · [Knowledge bundle](knowledge/index.md)

## Contributing

Open a GitHub issue for proposals or reproducible bugs. For code changes, include the affected verification checks in your pull request. Keep example content marked as fixtures and remove credentials or private data from submissions. See [SECURITY.md](SECURITY.md) for private security reporting.

## License

Project source and documentation are available under the [MIT License](LICENSE). The [shadcn components](apps/web/src/components/ui/LICENSE.md), [vendored OKF tools](scripts/knowledge/vendor/okf/LICENSE.md) and pinned upstream skill packages in `.agents/skills/` retain their upstream notices. Reference websites and external materials have their own terms.
