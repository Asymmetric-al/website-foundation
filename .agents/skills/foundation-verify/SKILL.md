---
name: foundation-verify
description: Verify this website foundation from a clean local checkout, including the CMS publishing flow, UI SDK, SEO and the OKF bundle.
---

# Verify the website foundation

1. Read repository `AGENTS.md`, `README.md` and `docs/build-handoff.md`. Use an isolated checkout and the pinned runtimes. Record the revision and runtime versions.
2. Run `bun install --frozen-lockfile`, `bun run check`, `bun run check:enforcement`, `bun run doctor`, `bun run i18n:verify`, `bun run test:unit`, and `node apps/web/src/cms/verify.ts` (isolated mode). Run the lint rejection probe separately from the full check.
3. Run `bun run setup`, `bun run typecheck`, `bun run build`, `bun run test:install` and `bun run test`. Read the production browser failures if any, including the generated traces. Verify the shadcn base with `bun run --cwd apps/web shadcn info --json`.
4. Run the local editorial loop in `docs/cms.md`. Check the actual public status and HTML, private preview, the admin preview link, and the effect of publishing a changed revision.
5. For a production-view inspection, start the build on loopback on port 3100 and run `bun run seo:routes` and `bun run seo:audit -- --multilingual`. Inspect a desktop and narrow browser. Exercise focus, Escape, reduced motion, route prompts and saved comparisons. Check both fillable downloads at `/plan#enquiry-forms` and the former worksheet redirects. Repeat the indexed sweep with the two origins in docs/seo.md on a separate seed. Keep Lighthouse lab results distinct from field metrics.
6. Install `scripts/knowledge/requirements.txt` and run `python -B scripts/knowledge/check.py`. Starting at the OKF index, find the authority and protected-text status, available assets and missing sources without assuming the reference site's identity.
7. Check `docs/skills-and-tools.md` for actual client discovery and available project tools. Report demonstrated behavior, exact failures and pending external access. Record evidence in the handoff or verification note.
