# Open Knowledge Format reference tools

Source revision `dfef2d1572aba0f9a1b7d305f6cf02836b62cce1`, verified as canonical `main` on December 12, 2026. Bundle format v0.3. The two scripts and license are unmodified. [Upstream revision](https://github.com/open-knowledge-format/open-knowledge-format/commit/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1).

| Local file | Upstream path | SHA-256 of upstream bytes |
| --- | --- | --- |
| `validate.py` | `skills/okf-generate/scripts/validate.py` | `7f92df7d6a2118a5b7e5c388aa97de48f6ad31b942abc9e2fc7d344830661f49` |
| `scan.py` | `skills/okf-consume/scripts/scan.py` | `18b3d9914faa0248ad6d3dff255cd9c27959c819228ed099b5ffb41be7057e6d` |
| `LICENSE.md` | `LICENSE.md` | `8c6db340475136df3c1201d458fa5755698eace76e510471ecc9d857d6083dac` |

The scripts use PyYAML. The project pins [PyYAML 6.0.4](https://pypi.org/project/PyYAML/6.0.4/), which requires Python 3.10+. Run with the isolated environment documented in [the knowledge runbook](../../../../docs/knowledge.md).

When updating, check the current official specification, producer and consumer guidance, and CLI flags at the proposed revision. Download the three files by full revision, compare the SHA-256 hashes, keep the license, and rerun the strict validator, inventory, and retrieval checks. [Producer guidance](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/skills/okf-generate/SKILL.md), [consumer guidance](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/skills/okf-consume/SKILL.md), [trust guidance](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/skills/okf-consume/references/trust.md).
