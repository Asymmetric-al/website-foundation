# Local Payload CMS

The foundation uses Payload 4.0.0-beta.14 inside the Next.js app. The admin is mounted at `/admin` and Payload REST at `/api`.

## Set up a local database

Run these commands from the repository root.

```sh
bun run setup
bun run dev
```

Setup creates `apps/web/.env.local` with a generated `PAYLOAD_SECRET` if the file is missing. Keep the secret at least 32 characters long. The SQLite file defaults to `apps/web/.data/payload.sqlite`. To use a different database, set `PAYLOAD_DATABASE_URL` to an absolute file URL such as `file:///C:/local-data/foundation.sqlite` on Windows or `file:///home/me/local-data/foundation.sqlite` on Linux.

Setup runs `bun run cms:migrate` and `bun run cms:seed`. Apply migrations before starting Next.js against a new database. The same database can be used with `bun run build` and `bun run start`. On a blank database seeding publishes About and the travel guide with their illustrations and reciprocal links. It creates the published `foundation` fixture once and preserves any edits on repeat runs.

Open `/admin` at the address printed by Next.js and use Payload’s first-user form to create a local editor.

## Pages, localization and preview

Payload localization is configured across all 11 site locales (`en`, `zh`, `de`, `fr`, `es`, `da`, `sv`, `fi`, `pt`, `ru`, `ar`) with `defaultLocale: "en"`, `fallback: false`, and `rtl: true` for Arabic (`ar`). Payload 4 automatically enables localized publication status (`localizeStatus`) on `Pages` because drafts and localized fields are both enabled.

Setup publishes localized About and travel guide entries across all 11 locales (`/pages/about`, `/{locale}/pages/about`, `/pages/travel-guide`, `/{locale}/pages/travel-guide`) when absent, plus the English-only `foundation` fixture. Arabic Lexical rich text is seeded with `direction: "rtl"`. Re-running setup preserves saved drafts and published edits across every locale. Update links before changing a live slug. The curated itinerary data lives in [trips.ts](../apps/web/src/lib/trips.ts) with localized copy in `apps/web/src/i18n/content/{locale}/*.json`.

For an existing pre-localization database, take a verified hot backup first, stop the app, and run `bun run cms:migrate` before restarting. Migration `20261213_163000_localize_pages` creates `pages_locales` and `_pages_v_locales`, copies every existing English page and version row (preserving `slug`, `illustration`, `related_reading_id`, and `is_fixture`), and updates status indexes. Note that a schema `down` migration restores only English (`en`) columns; recovering multilingual edits created after migration requires restoring a hot backup snapshot via `bun run cms:backup`.

- `src/cms/pages.ts` exposes `getPublicPage(slug, locale)`, `getPreviewPage(slug, headers, locale)`, `getRelatedReading(page, locale)`, `getPagePublishedLocales(slug)`, `listPublicPagesByLocale()`, `listPublishedCmsSlugsForLocale(locale)`, and `isCmsTranslationStale(page)`. Every public read passes `fallbackLocale: false` and `overrideAccess: false`.
- **Localized vs. shared fields:** `title`, `summary`, `illustrationAlt`, `body`, `seo.title`, `seo.description`, `syncedEnglishHash`, and `_status` are localized per locale. `slug`, `illustration`, `relatedReading`, `isFixture`, and `englishSourceHash` are shared across locales.
- **Draft vs. explicit unpublish:** Saving a new draft in one locale keeps that locale's previously published revision live while the signed-in preview renders the draft. Explicitly unpublishing a locale (using `publishAllLocales: false` / per-locale unpublish) removes **only** that locale from public routes (`404`), `getRelatedReading`, `LocaleSwitcher` availability (`@header/pages/[slug]`), `/search-index/{locale}.json`, `hreflang` alternates, and `sitemap.xml` while leaving other published locales live.
- **Live English freshness tracking:** `syncTranslationFreshness` (`beforeChange` hook on `Pages`) hashes canonical English translatable fields (`title`, `summary`, `illustrationAlt`, `body`, `seo.title`, `seo.description`) into `englishSourceHash` when English is published. An English draft keeps its own fingerprint without changing the published reference. Publishing all locales from another language promotes the English draft and updates the reference in the same transaction. Changing only `illustration` or `relatedReading` leaves the fingerprint unchanged. Non-English locales carry `syncedEnglishHash` in the sidebar and are flagged stale by `isCmsTranslationStale(page)` until their translated content is updated or explicitly synced.
- **REST access hardening:** Anonymous reads on `Pages` are restricted to published non-fixture documents in a single explicit locale. `Pages.access.read` rejects anonymous `draft=true`, `locale=all|*`, explicit empty `locale=`, `flattenLocales=false`, `fallback-locale`/`fallbackLocale`, `POST` `X-HTTP-Method-Override` bypasses, and cross-locale `where`/`sort` paths (such as `where[title.de]`, `where[title__de]`, `where[_status.de]`, `where[relatedReading.title.de]`, and `sort=title.de`) with HTTP `403`. A `beforeOperation` hook defaults omitted REST `req.locale` values to `"en"` to work around Payload `4.0.0-beta.14` setting `req.locale = null` when `localization.fallback` is `false`.
- **Preview:** Save a draft and select **Preview** in the editor (`PagePreviewButton` reads active `useLocale()`) to open `/preview/[slug]` (for `en`) or `/{locale}/preview/[slug]`. The server authenticates the current Payload session before reading the latest saved draft for that locale. Private previews return `X-Robots-Tag: noindex, nofollow`.

## Hot backup and recovery

Run `scripts/cms-backup.ts` from the repository root before schema migrations or bulk editorial imports:

```sh
bun run cms:backup create --out backups/payload-2026-12-13.sqlite
bun run cms:backup restore --in backups/payload-2026-12-13.sqlite
```

`create` uses SQLite's live `VACUUM INTO` (safe while the server is running in WAL mode), verifies `PRAGMA integrity_check`, and writes a `.sha256` sidecar file. `restore` verifies the SHA-256 checksum and SQLite integrity before removing stale `-wal`/`-shm` files and atomically swapping the restored database into place.

## Verify the editorial workflow

Run the isolated proof (no running server required; uses a disposable SQLite file in the OS temp directory):

```sh
node apps/web/src/cms/verify.ts
```

Isolated mode proves pre-migration English row preservation across `20261213_163000_localize_pages` `up` → `down` → `up`, 11-locale seed and Arabic RTL Lexical direction, per-locale draft vs. explicit unpublish isolation, anonymous REST hardening, live English CMS freshness detection, and hot backup/restore fidelity.

To run the live HTTP editorial proof against a running server on a disposable test database, set `CMS_VERIFY_BOOTSTRAP=1` (or `CMS_VERIFY_EMAIL`/`CMS_VERIFY_PASSWORD`) and `CMS_VERIFY_ORIGIN`:

```powershell
$env:CMS_VERIFY_BOOTSTRAP = '1'
$env:CMS_VERIFY_ORIGIN = 'http://127.0.0.1:3101'
node apps/web/src/cms/verify.ts
Remove-Item Env:CMS_VERIFY_BOOTSTRAP,Env:CMS_VERIFY_ORIGIN
```

To exercise the indexing-enabled path, use an isolated database and build with `SITE_INDEXABLE=true` and `SITE_URL=https://website.example.test`. Start that build on loopback with the same variables and run the proof with `CMS_VERIFY_CANONICAL_ORIGIN=https://website.example.test`. Rebuild with indexing off to return to local review.

## Schema boundaries

The editorial site uses a bounded 11-locale page schema with Lexical text and link content, an editor account collection (`versions: false`), and an embedded SQLite adapter. Media uploads, page-builder blocks, and navigation globals remain out of scope until an approved storage owner and content model exist.

## Change the schema

Update the collections in `apps/web/src/cms/collections`, generate a migration with `bun run payload migrate:create <name>` from `apps/web`, and apply it locally. Regenerate the Payload types and admin import map from the repository root.

```sh
bun run --filter @site/web cms:types
bun run --filter @site/web cms:importmap
```
