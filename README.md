# Frontier Treks

This is the website for **Frontier Treks & Expedition Pvt. Ltd.** in Boudha, Kathmandu. Travellers can explore 54 treks, climbs, expeditions and helicopter tours, read 12 regional guides and compare itineraries in 11 languages.

[Run locally](#run-locally) · [Edit content](#edit-content) · [Verify](#verify) · [Review for launch](#review-for-launch)

![Frontier Treks — A trekker in an orange jacket looks towards a sunlit Himalayan peak.](apps/web/public/frontier-share.png)

> [!NOTE]
> **Pre-launch review.** The planner prepares an enquiry in the browser. Travellers send it from their own email account. The site takes no payments and makes no reservations. See the [build handoff](docs/build-handoff.md) for items awaiting operator approval.

## Run locally

Use [Node.js 24.22.3](.node-version) and [Bun 1.4.5](.bun-version). Bun installs the workspace and runs scripts. Node runs Next.js, Payload and the test tools.

```sh
git clone https://github.com/Asymmetric-al/website-foundation.git
cd website-foundation
bun install --frozen-lockfile
bun run setup
bun run dev
```

If you already have a checkout, skip the first two lines. Run all commands from the repository root. Open [Frontier Treks](http://127.0.0.1:3000/) or [Payload admin](http://127.0.0.1:3000/admin). On a fresh database, Payload prompts you to create the first local editor.

`bun run setup` creates `apps/web/.env.local` from [the example](apps/web/.env.example) with a random CMS secret, applies SQLite migrations and seeds missing pages. It preserves an existing environment file and edited pages. The default database is `apps/web/.data/payload.sqlite`. Keep both files local.

### Try a traveller’s journey

1. Open the [Everest guide](http://127.0.0.1:3000/regions/everest) and follow a route to its itinerary. Check the duration, grade and elevation before opening the planning question.
2. [Compare Everest Base Camp and Poon Hill](http://127.0.0.1:3000/saved?trips=everest-base-camp,poon-hill). Save the list to this browser, switch languages and reopen [saved trips](http://127.0.0.1:3000/saved).
3. Try the [custom trip planner](http://127.0.0.1:3000/plan?purpose=custom). Preview the email with sample details. Stop before sending. [Partner enquiries](http://127.0.0.1:3000/plan?purpose=partner) and [community questions](http://127.0.0.1:3000/plan?purpose=community) use different prompts.

English uses unprefixed paths. The other languages use `/zh`, `/de`, `/fr`, `/es`, `/da`, `/sv`, `/fi`, `/pt` and `/ar` with the same slugs. Try the [Chinese catalogue](http://127.0.0.1:3000/zh/trips) or [Arabic homepage](http://127.0.0.1:3000/ar) to review typography and right-to-left navigation.

## Edit content

**Edit trips in Git and articles in Payload.** The [catalogue register](docs/catalogue.md) and [knowledge index](knowledge/index.md) give the sources behind the copy.

| What you want to change | Where to start |
| --- | --- |
| Trip facts, route stages and enquiry prompts | [Treks](apps/web/src/lib/treks.ts), [climbs and helicopter tours](apps/web/src/lib/climbs.ts) and [expeditions](apps/web/src/lib/expeditions.ts) feed the [catalogue](apps/web/src/lib/trips.ts). Check the [elevation record](docs/elevations.md) before changing a height. |
| Destinations and company information | [Regional guides](apps/web/src/lib/regions.ts), [discovery stories](apps/web/src/lib/company.ts), [credentials](apps/web/src/lib/credentials.ts) and [proposed policies](apps/web/src/lib/policies.ts) |
| About, travel guide and other articles | Open [Pages in Payload](http://127.0.0.1:3000/admin/collections/pages), select a language, save a draft and use Preview. Publish the reviewed language and check its public URL. See the [CMS runbook](docs/cms.md). |
| Interface text and privacy notice | [Message files](apps/web/messages) hold labels, validation messages and the `Privacy` section in each language. |
| Layout, components and motion | Follow the [design guide](docs/design.md). Use [UI SDK-backed shadcn components](apps/web/src/components/ui) and the shared [Tailwind tokens](<apps/web/src/app/(site)/site.css>). |
| Images and social cards | Check the [media register](docs/media-register.md), edit the [collateral sources](collateral/README.md) and regenerate exports with `bun run collateral:export`. |
| Enquiry PDFs | The [two original English forms](collateral/README.md#enquiry-forms) are served unchanged. Translate the labels and instructions in the site messages. |
| URLs and redirects | Keep the [source URL map](docs/source-routes.csv), [redirects](apps/web/src/lib/redirects.ts) and [sitemap](apps/web/src/app/sitemap.ts) aligned. Trip slugs also appear in saved lists and shared links. |

### Translate a change

After editing an English catalogue source, run `bun run i18n:extract` to regenerate the [English content files](apps/web/src/i18n/content/en). For interface copy, edit [English messages](apps/web/messages/en.json) directly. Run `bun run i18n:status` to see which translations need attention.

To update German, export the pending entries.

```sh
bun run i18n:export-pending --locale de --out artifacts/de.json
```

Translate the values in `artifacts/de.json`. Keep the keys, placeholders and source hashes intact. Import the completed translation and check it.

```sh
bun run i18n:import --locale de --in artifacts/de.json
bun run i18n:verify
```

Review the [translated content](apps/web/src/i18n/content), messages and [manifest](i18n/manifest.json) together. The importer protects human-locked entries. Payload articles have their own per-language publication and review process.

## Verify

Run these commands from the repository root after setup. Leave port **3100** free for Playwright. It starts a production server with a disposable database and runs desktop and mobile Chromium tests.

```sh
bun run check
bun run check:enforcement
bun run doctor
bun run i18n:verify
bun run test:unit
node apps/web/src/cms/verify.ts
bun run typecheck
bun run build
bun run test:install
bun run test
```

- `check` runs Ultracite with Oxlint and Oxfmt. The enforcement probe deliberately prints errors for a temporary file. A successful probe exits with code 0.
- `typecheck` generates Next.js route types and checks the project with TSRS and TypeScript.
- For the knowledge checks, use Python 3.10 or newer and follow the [isolated setup instructions](docs/knowledge.md). With that environment active, run `python -B scripts/knowledge/check.py`.
- On Linux, `bun run test:install --with-deps` also installs Chromium’s system dependencies. See the [verification record](docs/verification.md) for additional motion and browser checks.

### Review a production build

After `bun run build`, start a local preview backed by your development database.

```sh
bun run start --port 3101
```

Open [the preview](http://127.0.0.1:3101/). In a second terminal, run the route and Lighthouse audits against that server.

```sh
bun run seo:routes http://127.0.0.1:3101
bun run seo:audit -- --multilingual http://127.0.0.1:3101/
```

An empty sitemap and `noindex` are expected in local review. [GitHub Actions](.github/workflows/verify.yml) also builds an indexable site against a disposable database and test domain. See the [SEO runbook](docs/seo.md) for the checks that depend on a live domain.

## Review for launch

- **Operator approval.** Use the [launch checklist](docs/build-handoff.md#kathmandu-review-checklist-pre-launch-approval) for photographs, staff profiles, credentials, commercial terms, permits and translation review. Follow the [brand and messaging guide](docs/brand-and-messaging.md) when revising claims.
- **Privacy.** Saved trips expire 90 days after the last change. Drafts stay in the current tab until reload or close. Follow the [privacy runbook](docs/privacy.md) to configure log and inbox retention and confirm the applicable legal requirements.
- **Hosting and recovery.** Keep the CMS admin on loopback while the [editor dependency advisory](docs/operations.md#maintenance) remains open. SQLite requires persistent storage. Rehearse [backup and recovery](docs/cms.md#hot-backup-and-recovery) before migrating a database with editorial changes.
- **Publication.** Leave `SITE_URL` empty and `SITE_INDEXABLE=false` for local work. Set the approved HTTPS origin and enable indexing only for an authorized release. Merging to `main` runs verification without deploying the site.

## Contribute

The [web workspace](apps/web/package.json) runs React and Payload together in the Next.js App Router. [Turborepo](turbo.json) coordinates builds and type checks. [Routing](apps/web/src/i18n/routing.ts) and [message loading](apps/web/src/i18n/request.ts) use `next-intl`. See the [stack record](docs/stack.md) for version and compatibility decisions.

Read the [repository instructions](AGENTS.md) and [web workspace guidance](apps/web/AGENTS.md) before editing. The [skill catalog](docs/skills-and-tools.md) lists optional tools. Include the affected routes, languages and check results in a pull request. Report security issues [privately](SECURITY.md).

Source code and documentation use the [MIT License](LICENSE). The [UI components](apps/web/src/components/ui/LICENSE.md), [OKF tools](scripts/knowledge/vendor/okf/LICENSE.md) and imported skills retain their upstream notices. Check rights and permissions separately for branding, imagery and third-party material.
