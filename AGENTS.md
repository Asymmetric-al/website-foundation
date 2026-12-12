# Repository guidance

This repository is a Next.js and Payload website foundation. Use the [README](README.md) for setup and the [build handoff](docs/build-handoff.md) for project decisions and open inputs. Read [the web instructions](apps/web/AGENTS.md) before changing files in `apps/web`, including when your agent session starts at the repository root.

## Work and verify

- Run the commands below from the repository root. Use the Bun and Node versions in [`.bun-version`](.bun-version) and [`.node-version`](.node-version).
- Use Ultracite through `bun run check` and `bun run fix`. For app changes, run `bun run check`, `bun run typecheck`, and the affected production tests. Run `bun run check:enforcement` when changing lint configuration or the rejection probe. See the [verification commands](README.md#verify) for setup and test prerequisites.
- Use the [knowledge index](knowledge/index.md) to locate organizational sources. Follow the [OKF runbook](docs/knowledge.md) when updating them. Preserve protected wording and source history. Keep development fixtures labeled and out of production content.
- Check the [build handoff](docs/build-handoff.md) before starting a follow-up council, configuring an authenticated service, or deploying the website. A skill invocation does not expand the authorization for the task.

## Choose and use skills

A skill has a `SKILL.md` entry point, with optional references and scripts. Select it when its description matches the task or the user requests it. Open the entry point, then read the references relevant to this change. Respect explicit-invocation settings and review scripts before running them.

- In Codex, use `/skills` to discover installed skills or `$foundation-verify` to request that skill directly. In Claude Code, use `/skill-name` for a skill the client exposes. If the client does not discover a documented skill, open its `SKILL.md` at the documented path and follow its invocation rules.
- For a clean-checkout or release-readiness pass, use the committed [`foundation-verify` skill](.agents/skills/foundation-verify/SKILL.md). For UI, CMS, and Next.js work, see the task-specific references in [the web instructions](apps/web/AGENTS.md).
- For optional skills, run `python scripts/skills/import.py list` from the root with Python 3.12 or newer. Install a matching pinned package with `python scripts/skills/import.py install shadcn`, for example, then run `python scripts/skills/import.py verify shadcn`. The [skill catalog](docs/skills-and-tools.md) covers other packages, client-specific setup, and discovery checks.
