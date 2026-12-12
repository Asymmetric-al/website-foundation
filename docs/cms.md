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

## Pages and preview

Setup publishes new About and travel guide entries at `/pages/about` and `/pages/travel-guide` when absent. Re-running setup preserves saved drafts and published edits. Update links before changing a live slug. The curated itinerary data lives in [trips.ts](../apps/web/src/lib/trips.ts).

For an existing database, stop the app and run `bun run cms:migrate` before restarting. The illustration migration fills only the new fields on the non-fixture About and travel guide pages and their latest versions. It carries over the Boudha and Langtang artwork and links each page to the other if the destination is published and non-fixture. Older revisions keep their original content. Clearing either field in the editor is permanent across repeat seeds.

- `src/cms/pages.ts` exposes `getPublicPage(slug)`, `getPreviewPage(slug, headers)` and `listPublicPages()`. The single-page queries return a generated `Page` or `null`. The list returns published, non-fixture pages for the sitemap.
- A page has a lowercase, hyphenated `slug`, `title`, `summary`, Lexical rich-text `body`, optional grouped `seo.title` and `seo.description`, an `isFixture` checkbox, and Payload's draft and publishing controls.
- **Illustration** is optional. Pick Boudha stupa, Langtang Valley, Gokyo lakes or Upper Mustang from the [local list](../apps/web/src/cms/illustrations.ts). Describe the scene in **Illustration alt text**. Publishing rejects unknown choices and missing or blank descriptions for selected images. Preview omits incomplete artwork. Clear the selection for a text-only page.
- **Related reading** links to one other Page by ID. Choose a non-fixture page or clear the field. Both the public article and editor preview use a separate anonymous read of the destination's published title and slug. A newer draft of that destination stays private. A missing, draft-only or fixture destination hides the link.
- `/pages/[slug]` shows the current published revision. In local development the `foundation` fixture is visible at `/pages/foundation`, with `isFixture` excluding it from the sitemap.
- Save a draft and select **Preview** in the editor to open `/preview/[slug]`. The server authenticates the current Payload session before reading the latest saved draft. The private preview is excluded from search indexing.
- Select **Publish** to make a revision public. Later draft saves remain private while the published revision stays visible.

## Verify the editorial workflow

With the app running against a local test database, set `CMS_VERIFY_EMAIL` and `CMS_VERIFY_PASSWORD` in the shell for a local editor. Set `CMS_VERIFY_ORIGIN` if the app uses a different address from `http://127.0.0.1:3000`.

```sh
node apps/web/src/cms/verify.ts
```

The script signs in with Payload and creates two disposable pages. It checks slug and illustration validation, the admin preview link, image paths and alt text, published related reading, fixture exclusion and draft privacy in HTML and REST. The related page briefly becomes public on the test server. The script removes both pages when it finishes.

For a disposable database with zero users, set `CMS_VERIFY_BOOTSTRAP=1` instead of supplying credentials. The proof will create a test editor. Use a separate database and discard it after the check.

For example, with a fresh disposable server on port 3100 in PowerShell:

```powershell
$env:CMS_VERIFY_BOOTSTRAP = '1'
$env:CMS_VERIFY_ORIGIN = 'http://127.0.0.1:3100'
node apps/web/src/cms/verify.ts
Remove-Item Env:CMS_VERIFY_BOOTSTRAP,Env:CMS_VERIFY_ORIGIN
```

To exercise the indexing-enabled path, use an isolated database and build with `SITE_INDEXABLE=true` and `SITE_URL=https://website.example.test`. Start that build on loopback with the same variables. Run the proof with `CMS_VERIFY_CANONICAL_ORIGIN=https://website.example.test` and the loopback origin. The proof checks sitemap eligibility, the canonical URL, parseable WebPage JSON-LD and fixture exclusion. Rebuild with indexing off to return to local review.

## Schema boundaries

The editorial site uses a bounded page schema with Lexical text and link content, an editor account collection, and an embedded SQLite adapter. Media uploads, page-builder blocks, navigation globals, and localization depend on the target's approved content model. Before accepting uploads, confirm the storage owner and model descriptions, meaningful alt text, decorative use, source, rights and image dimensions. Document recovery for both database and file storage. Plan public link validation and redirects against the real URL inventory.

## Change the schema

Update the collections in `apps/web/src/cms/collections`, generate a migration with `bun run payload migrate:create <name>` from `apps/web`, and apply it locally. Regenerate the Payload types and admin import map from the repository root.

```sh
bun run --filter @site/web cms:types
bun run --filter @site/web cms:importmap
```
