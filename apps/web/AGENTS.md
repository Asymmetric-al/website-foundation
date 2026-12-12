<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Web workspace

Follow the [repository instructions](../../AGENTS.md) for setup and checks. Inspect the affected route, server boundary, or component before looking up framework APIs. Leave the managed blocks above to Next.js.

## Next.js documentation

For Next.js work, read the matching documentation bundled with the installed version before editing. Search `node_modules/next/dist/docs/llms.txt` from this workspace. The paths below are relative to `node_modules/next/dist/docs/`.

| When changing | Read |
| --- | --- |
| Layouts, pages, or route handlers | `app/getting-started/layouts-and-pages.md`, `app/getting-started/route-handlers.md` |
| Server and client boundaries or data reads | `app/getting-started/server-and-client-components.md`, `app/getting-started/fetching-data.md` |
| Caching or revalidation | `app/guides/caching-without-cache-components.md` |
| Metadata, request headers, or draft mode | `app/api-reference/functions/generate-metadata.md`, `app/api-reference/functions/headers.md`, `app/guides/draft-mode.md` |
| Runtime diagnostics or browser tests | `app/guides/mcp.md`, `app/guides/testing/playwright.md` |

## UI, content, and search

- Before changing interactive components, read the [design guide](../../docs/design.md), relevant [skill catalog](../../docs/skills-and-tools.md#engineering-and-testing) entry, and installed `node_modules/@ui-sdk/react/docs/llms.txt`. Follow `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md` and the relevant component docs. For a new primitive, search by heading in `core.md` and consult `rendering.md` in the React docs directory.
- Load the shadcn skill for generator or registry work. Inspect the active configuration with `bun run shadcn info --json` from `apps/web`. Prefer the shadcn `ui-sdk` base and UI SDK notifications. Record any component-specific Base UI exception in the [design guide](../../docs/design.md).
- For content visibility, admin configuration, generated types, or migrations, read the [CMS runbook](../../docs/cms.md) and use the installed Payload skill at `node_modules/payload/skills/payload/SKILL.md`. Public reads must use explicit published status, `draft: false`, and `overrideAccess: false`. Keep private preview authenticated.
- Before changing routes, canonical policy, redirects, or indexing, check the [SEO brief](../../docs/seo.md).
