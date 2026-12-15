# Operations

## Environment and deployment

In this Windows workspace, Bun 1.4.5 is also installed side by side with the older standalone executable. If `bun --version` in your shell returns the older release, select the pinned binary for that shell:

```powershell
$env:Path = (Join-Path $env:USERPROFILE '.bun/versions/1.4.5') + ';' + $env:Path
bun --revision
```

Development and local review use a single Next.js web server bound to loopback and a project-local SQLite file. Bun installs workspaces and drives scripts. Node executes Next.js, Payload and the browser tooling. Use the verified Windows sequence in the [stack record](stack.md) if an existing Bun installation is locked. On other machines, follow the official pinned installation route. [Bun installation](https://bun.com/docs/installation)

The CI workflow performs a frozen install, OKF checks, lint/format and negative enforcement probe, doctor, `i18n:verify`, unit tests, isolated CMS verification, setup, type checks, a production build, Playwright browser tests, review-mode and `SITE_INDEXABLE=true` HTTP CMS/route audits (`cms/verify.ts` and `seo:routes`), and multilingual Lighthouse checks (`seo:audit -- --multilingual`). It uploads browser failure traces and the Lighthouse JSON reports. The build task caches framework outputs by code, environment input files and public indexing settings. Remote caching is disabled. Server database files, browser profiles, local credentials and logs belong outside source control and remote caches.

The local production build is the preview path. A remote preview requires a destination and permission plus a Node runtime with persistence for SQLite, or a tested hosted database adapter and its own credentials. This app's local file adapter needs a persistent, writable volume. Before choosing a serverless host, agree on a different production data boundary and rehearse its migrations. Choose staging and production separately with distinct credentials, database and media. Apply host access controls to preview deployments and retain noindex.

## Maintenance

- GitHub secret scanning and push protection are enabled for the source repository. Use [private reporting](../SECURITY.md) for security concerns.
- Keep the workspace on the recorded runtimes. Verify official requirements before a compiler, framework, UI or CMS update, then rerun the fixture editorial loop, both compilers, and the browser/SEO checks.
- Apply migrations against a restored test copy before staging. Snapshot content and database state, record the migration and code revisions, and verify both restore and application startup. Back up SQLite with a consistent snapshot that accounts for its WAL. Roll back application and database together when schema changes require it. Preserve content history and migration audit information separately.
- Set hosted logging and retention with the service owner. With no SITE_URL, the local review adapter reports an email attempt without recording the address or message. It sends nothing. Visitor enquiry drafts still open in the traveller’s own email client. Before remote use configure the approved delivery and recovery path, address sensitive log handling, initialize the authorized editor, and review account permissions. Extend access controls when editors need separate roles.
- Run `bun audit --audit-level high` as dependencies change. At preparation, Payload's admin dependency chain resolved Monaco 0.58.0 with pinned DOMPurify 3.4.17. The registry reported one high advisory. Monaco's current development release also pins 3.4.17, and Monaco bundles DOMPurify, so an install-only override would not demonstrate a fix. Keep the admin on loopback until the affected dependency chain can be upgraded and reverified before remote exposure. [GitHub advisory](https://github.com/advisories/GHSA-hrxw-jjj6-2g2j), [Monaco bundling discussion](https://github.com/microsoft/monaco-editor/issues/5517)
