# Website foundation

The app runs a representative publishing workflow with Next.js, Payload and UI SDK. The example pages contain development fixtures. The target organization and source materials are open in the [build handoff](docs/build-handoff.md).

## Run locally

Use Node 24.22.3 and Bun 1.4.5. Check with `node --version`, `bun --version` and `bun --revision`.

```sh
bun install --frozen-lockfile
bun run setup
bun run dev
```

Open [the local application](http://127.0.0.1:3000), [the sample page](http://127.0.0.1:3000/pages/foundation), or [the local CMS](http://127.0.0.1:3000/admin). First use of the CMS prompts for a local editor account. `setup` creates an ignored local environment file if needed, applies the migration, and seeds the sample.

## Verify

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

On Linux CI, use `bun run test:install --with-deps`. The browser suite boots a production build with a fresh local database. For a manual production review, use `bun run start --port 3100` after building, then `bun run seo:audit` from another terminal.

## Contributing

Open a GitHub issue for proposals or reproducible bugs. For code changes, include the affected checks in your pull request. Keep example content as fixtures and remove credentials or private data from submissions. See [SECURITY.md](SECURITY.md) for private reporting.

- [Build handoff](docs/build-handoff.md)
- [Stack and compatibility](docs/stack.md)
- [CMS and editorial workflow](docs/cms.md)
- [Design guidance](docs/design.md)
- [SEO and migration](docs/seo.md)
- [Operations](docs/operations.md)
- [Skills and tools](docs/skills-and-tools.md)
- [Knowledge bundle](knowledge/index.md)

## License

Project source and documentation are available under the [MIT License](LICENSE). The [shadcn components](apps/web/src/components/ui/LICENSE.md) and [vendored OKF tools](scripts/knowledge/vendor/okf/LICENSE.md) retain their upstream notices. Reference websites and external materials have their own terms.
