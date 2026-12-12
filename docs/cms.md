# Local Payload CMS

The foundation uses Payload 4.0.0-beta.14 inside the Next.js app. The admin is mounted at `/admin` and Payload REST at `/api`.

## Set up a local database

Run these commands from the repository root.

```sh
bun run setup
bun run dev
```

Setup creates `apps/web/.env.local` with a generated `PAYLOAD_SECRET` if the file is missing. Keep the secret at least 32 characters long. The SQLite file defaults to `apps/web/.data/payload.sqlite`. To use a different database, set `PAYLOAD_DATABASE_URL` to an absolute file URL such as `file:///C:/local-data/foundation.sqlite` on Windows or `file:///home/me/local-data/foundation.sqlite` on Linux.

Setup runs `bun run cms:migrate` and `bun run cms:seed`. Apply migrations before starting Next.js against a new database. The same database can be used with `bun run build` and `bun run start`. Seeding creates the published `foundation` fixture once and preserves any edits on repeat runs.

Open `/admin` at the address printed by Next.js and use Payload’s first-user form to create a local editor.

## Pages and preview

- `src/cms/pages.ts` exposes `getPublicPage(slug)`, `getPreviewPage(slug, headers)` and `listPublicPages()`. The single-page queries return a generated `Page` or `null`. The list returns published, non-fixture pages for the sitemap.
- A page has a lowercase, hyphenated `slug`, `title`, `summary`, Lexical rich-text `body`, optional grouped `seo.title` and `seo.description`, an `isFixture` checkbox, and Payload's draft and publishing controls.
- `/pages/[slug]` shows the current published revision. In local development the `foundation` fixture is visible at `/pages/foundation`, with `isFixture` excluding it from the sitemap.
- Save a draft and select **Preview** in the editor to open `/preview/[slug]`. The server authenticates the current Payload session before reading the latest saved draft. The private preview is excluded from search indexing.
- Select **Publish** to make a revision public. Later draft saves remain private while the published revision stays visible.

## Verify the editorial workflow

With the app running against a local test database, set `CMS_VERIFY_EMAIL` and `CMS_VERIFY_PASSWORD` in the shell for a local editor. Set `CMS_VERIFY_ORIGIN` if the app uses a different address from `http://127.0.0.1:3000`.

```sh
node apps/web/src/cms/verify.ts
```

The script signs in with Payload, creates and removes a disposable fixture, and checks the admin preview link, draft privacy, and what public HTML and REST show before and after publishing.

## Change the schema

Update the collections in `apps/web/src/cms/collections`, generate a migration with `bun run payload migrate:create <name>` from `apps/web`, and apply it locally. Regenerate the Payload types and admin import map from the repository root.

```sh
bun run --filter @site/web cms:types
bun run --filter @site/web cms:importmap
```
