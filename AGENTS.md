# Repository entry

Start with [README.md](README.md) and [the website build handoff](docs/build-handoff.md). Use the [knowledge index](knowledge/index.md) to locate governing sources, working decisions and missing organizational information.

- Use the pinned Bun and Node versions. Installation, SQLite migration and the fixture seed are documented in the README.
- Run `bun run check`, `bun run typecheck`, and the affected production tests for app changes. `bun run check:enforcement` verifies that workspace policy rejects an intentionally bad temporary file. Use Ultracite for formatting and linting.
- Read [the design guide](docs/design.md), the [catalog](docs/skills-and-tools.md), and the installed `apps/web/node_modules/@ui-sdk/react/docs/llms.txt` before changing interactive components. Follow the UI SDK skill at `apps/web/node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md` and the relevant component docs. For new primitives, search by heading in `core.md` and consult `rendering.md`. Prefer shadcn's `ui-sdk` base and UI SDK's notification primitive. Document any component-specific Base UI exception.
- Consult [the CMS runbook](docs/cms.md) before changes to content visibility, admin configuration, generated types or migrations. Public reads must use explicit published status, `draft: false`, and `overrideAccess: false`. Keep private preview authenticated.
- Consult [the SEO brief](docs/seo.md) before changing routes, canonical policy, redirects or indexing, and [the OKF runbook](docs/knowledge.md) before updating organizational knowledge.
- Preserve protected wording and source history. Development fixtures stay clearly labeled and outside production content.
- The foundation source is published at [Asymmetric-al/website-foundation](https://github.com/Asymmetric-al/website-foundation). The handoff records decisions needed before any follow-up council, authenticated service setup or website deployment.
