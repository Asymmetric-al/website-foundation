# Frontier Treks

English-language website and embedded CMS for **Frontier Treks & Expedition Pvt. Ltd.** (Boudha, Kathmandu). Visitors can explore [54 Himalayan treks, 6,000 m peak climbs, expeditions and helicopter flights](docs/catalogue.md) across 12 regional guides, filter and search routes, save and share a side-by-side comparison shortlist, review company verification slots and proposed commercial policies, and build editable email enquiries directly on their device.

See the [build handoff](docs/build-handoff.md) for the Kathmandu pre-launch sign-off checklist covering stand-in photography replacements, company registration and licence IDs, proposed pricing and policy terms, and seasonal cross-border permits.

## Architecture & stack

| Layer | Implementation |
| --- | --- |
| Framework | Next.js 16.5.1 (App Router, Turbopack), React 19.3.1 (native `<ViewTransition>` and `<Activity>`) |
| UI & styling | Tailwind CSS 4.3.5, `ui-sdk-nova` shadcn wrappers built on `@ui-sdk/react` 0.1.0-beta.25 (zero Radix) |
| CMS & database | Payload 4.0.0-beta.14, SQLite (`@payloadcms/db-sqlite`), Lexical rich text with strict converter and URL allowlists |
| Quality gates | Ultracite (Oxlint + Oxfmt + anti-slop), TSRS + TypeScript 7.1, Playwright + axe-core, Lighthouse, OKF bundle validator |
| Security & SEO | Route-scoped CSP and security headers, Payload CSRF/cookie/draft-oracle guards, 218 permanent redirects, 76 static/SSG routes under `SITE_INDEXABLE=true` |

## Key routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage with decoupled destination hero showcase, trip finder, regional guides and illustrated journey prints |
| `/trips` & `/trips/[slug]` | Filterable 54-trip catalogue (Highlights and List views) and route detail pages with sourced elevations and quotes guidance |
| `/regions/[region]` | Twelve regional field guides across Nepal and cross-border Himalayan destinations |
| `/discover/[slug]` | Team, community work, travel partnerships, custom planning notes and Beyond Nepal guides |
| `/saved` | Device-local shortlist comparison rail with shareable `?trips=` links, keyboard navigation and Undo |
| `/plan` | Client-side email draft builder for trips, shared/saved shortlists, custom plans, guides, partners and community enquiries |
| `/credentials` | Structured statutory registrations, government licences, industry affiliations, document slots and guide credentials |
| `/policies` | Complete proposed pricing bands, deposits, cancellations, weather disruptions, insurance and evacuation policies |
| `/pages/[slug]`, `/preview/[slug]`, `/admin` | Payload-managed editorial articles (`/pages/about`, `/pages/travel-guide`), editor-only draft previews and local CMS admin |
| `/search-index.json`, `/sitemap.xml`, `/robots.txt` | Lazy-loaded quick search index and `SITE_INDEXABLE`-gated sitemap/robots endpoints |

## Run locally

Use Node `24.22.3` (`.node-version`) and Bun `1.4.5` (`.bun-version`). Check with `node --version`, `bun --version` and `bun --revision`.

```sh
bun install --frozen-lockfile
bun run setup
bun run dev
```

Open the [homepage](http://127.0.0.1:3000), [trip finder](http://127.0.0.1:3000/trips), [planner](http://127.0.0.1:3000/plan), [credentials](http://127.0.0.1:3000/credentials), [policies](http://127.0.0.1:3000/policies) or [local CMS](http://127.0.0.1:3000/admin). First use of `/admin` prompts for a local editor account. `bun run setup` generates `.env.local` if missing, runs Payload SQLite migrations (`bun run cms:migrate`), and seeds the About page, travel guide and isolated publishing fixture (`bun run cms:seed`) without overwriting existing revisions.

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
bun run typecheck
bun run build
bun run test:install
bun run test
python -m pip install -r scripts/knowledge/requirements.txt
python -B scripts/knowledge/check.py
```

- **Playwright & cross-browser motion:** On Linux CI, install browsers with `bun run test:install --with-deps`. `bun run test` boots a production server against a fresh local SQLite database and runs desktop and mobile Chromium checks (including WCAG 2.2 AA axe scans, OS dark-mode surface checks and security headers). To verify view transitions across Chromium, Firefox, WebKit and iPhone 13 profiles, install those browsers and run `MOTION_BROWSERS=all npx playwright test tests/transitions.spec.ts`.
- **Route crawl, Lighthouse & CMS workflow:** With a production build serving on `http://127.0.0.1:3100`, run `bun run seo:routes http://127.0.0.1:3100`, `bun run seo:audit http://127.0.0.1:3100/`, and an isolated CMS workflow proof via `CMS_VERIFY_BOOTSTRAP=1 CMS_VERIFY_ORIGIN=http://127.0.0.1:3100 node apps/web/src/cms/verify.ts` (pointing `PAYLOAD_DATABASE_URL` at a disposable file URL). Set `SITE_INDEXABLE=true` and `SITE_URL=https://...` to verify full static/SSG prerendering, HSTS, `Secure` cookies, CSRF enforcement and sitemap output as run in [`.github/workflows/verify.yml`](.github/workflows/verify.yml).
- **Pinned agent skills:** Inspect or verify optional upstream skill packages under `.agents/skills/` with `python scripts/skills/import.py list` and `python scripts/skills/import.py verify`.

## Documentation & registers

- **Handoff & verification:** [Build handoff](docs/build-handoff.md) · [Verification record](docs/verification.md) · [Earlier two-pass delivery](docs/pass-2.md#delivery-evidence)
- **Brand, content & research:** [Brand and messaging guide](docs/brand-and-messaging.md) · [Independent research archive](docs/research/README.md) · [Media register](docs/media-register.md) · [Elevation audit](docs/elevations.md) · [Catalogue register](docs/catalogue.md) · [Source route map](docs/source-routes.csv) · [Collateral templates](collateral/README.md)
- **Engineering & operations:** [Design guidance](docs/design.md) · [CMS runbook](docs/cms.md) · [SEO and migration](docs/seo.md) · [Stack and compatibility](docs/stack.md) · [Operations](docs/operations.md) · [Skills and tools](docs/skills-and-tools.md) · [Knowledge bundle](knowledge/index.md)

## Contributing

Open a GitHub issue for proposals or reproducible bugs. For code changes, include the affected verification checks in your pull request. Keep example content marked as fixtures and remove credentials or private data from submissions. See [SECURITY.md](SECURITY.md) for private security reporting.

## License

Project source and documentation are available under the [MIT License](LICENSE). The [shadcn components](apps/web/src/components/ui/LICENSE.md), [vendored OKF tools](scripts/knowledge/vendor/okf/LICENSE.md) and pinned upstream skill packages in `.agents/skills/` retain their upstream notices. Reference websites and external materials have their own terms.
