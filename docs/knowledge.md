# Website knowledge

Start at the [canonical OKF bundle](../knowledge/index.md). Check the [authority map](../knowledge/preparation/authority.md) and [source coverage](../knowledge/preparation/source-coverage.md) before publishing any organizational claim. Use the [technical design guide](design.md) and [website build handoff](build-handoff.md) for application decisions and startup. These repository authority documents live outside the portable bundle.

## Run the checks

Requires Python 3.10 or later. From the repository root, create an isolated environment and install the pinned PyYAML dependency. On Windows PowerShell:

```powershell
python -m venv scripts/knowledge/.venv
& ./scripts/knowledge/.venv/Scripts/python.exe -m pip install -r scripts/knowledge/requirements.txt
& ./scripts/knowledge/.venv/Scripts/python.exe -B scripts/knowledge/check.py
& ./scripts/knowledge/.venv/Scripts/python.exe -B scripts/knowledge/vendor/okf/scan.py knowledge --tag protected-wording --current
```

On Linux or macOS:

```sh
python3 -m venv scripts/knowledge/.venv
scripts/knowledge/.venv/bin/python -m pip install -r scripts/knowledge/requirements.txt
scripts/knowledge/.venv/bin/python -B scripts/knowledge/check.py
scripts/knowledge/.venv/bin/python -B scripts/knowledge/vendor/okf/scan.py knowledge --tag protected-wording --current
```

With the environment's Python on `PATH`, use these direct commands for diagnostics or retrieval:

```sh
python -B scripts/knowledge/vendor/okf/validate.py knowledge --strict
python -B scripts/knowledge/vendor/okf/scan.py knowledge --json
python -B scripts/knowledge/vendor/okf/scan.py knowledge --tag assets --current
python -B scripts/knowledge/vendor/okf/scan.py knowledge --tag authority --current
python -B scripts/knowledge/vendor/okf/scan.py knowledge --grep "existing target site" --current
python -B scripts/knowledge/vendor/okf/scan.py knowledge --deprecated
```

The aggregate check runs the official validator in strict mode and compares the official scanner inventory with the expected nine concepts. It verifies concept index reachability, key scanner lookups, local inline links and Markdown heading anchors, available register assets, and this page's design and handoff links. The check reads local files. Open the sources to assess factual support, rights, approved wording, and editorial authorization.

## Sources and maintenance

- The bundle declares format **0.3**. The validator and scanner are vendored unmodified from the official upstream Git revision `dfef2d1572aba0f9a1b7d305f6cf02836b62cce1`, checked against `main` on December 12, 2026. [Specification](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/SPEC.md), [tool provenance](../scripts/knowledge/vendor/okf/UPSTREAM.md).
- Use the [knowledge maintenance guide](../knowledge/preparation/maintenance.md) to update a concept. Update the [source coverage register](../knowledge/references/source-coverage.csv), concept indexes, and [change log](../knowledge/log.md) as needed. Update the expected IDs and retrieval cases in [the check](../scripts/knowledge/check.py) when the knowledge inventory or retrieval paths change intentionally.
- Keep formal approvals and source rights tied to the actual content revision and owner. The bundle currently records gaps for target identity, protected wording, site and URLs, audiences, editorial ownership, and approved assets. [Identity and protected wording](../knowledge/organization/identity-and-wording.md#protected-wording), [asset and collateral inventory](../knowledge/references/asset-and-collateral-inventory.csv).
