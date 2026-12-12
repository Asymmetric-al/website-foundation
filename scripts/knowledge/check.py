"""Run the upstream OKF tools and check this repository's knowledge paths."""

import csv
import json
import posixpath
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit

SCRIPT_DIR = Path(__file__).resolve().parent
REPO = SCRIPT_DIR.parents[1]
BUNDLE = REPO / "knowledge"
VENDOR = SCRIPT_DIR / "vendor" / "okf"
CONCEPTS = {
    "organization/brand-and-assets",
    "organization/identity-and-wording",
    "preparation/authority",
    "preparation/maintenance",
    "preparation/scope",
    "preparation/source-coverage",
    "website/audiences-and-content",
    "website/build-brief",
    "website/migration-and-search",
}
LOOKUPS = {
    "assets": "organization/brand-and-assets",
    "authority": "preparation/authority",
    "handoff": "website/build-brief",
    "maintenance": "preparation/maintenance",
    "protected-wording": "organization/identity-and-wording",
    "seo": "website/migration-and-search",
}
LINK = re.compile(r'!?\[[^\]\n]+\]\(<?([^\s)>]+)>?(?: "[^"\n]+")?\)')
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$", re.MULTILINE)


def run(script, *args, capture=False):
    return subprocess.run(
        [sys.executable, "-B", str(VENDOR / script), str(BUNDLE), *args],
        check=True,
        capture_output=capture,
        encoding="utf-8",
    ).stdout


def anchors(text):
    counts = Counter()
    for heading in HEADING.findall(text):
        slug = re.sub(r"[^\w -]", "", heading.lower()).replace(" ", "-")
        count = counts[slug]
        counts[slug] += 1
        yield f"{slug}-{count}" if count else slug


def local_target(source, link):
    url = urlsplit(link)
    if url.scheme or url.netloc:
        return None
    path, fragment = unquote(url.path), unquote(url.fragment)
    if path.startswith("/"):
        target = path.lstrip("/")
    elif path:
        target = posixpath.join(posixpath.dirname(source), path)
    else:
        target = source
    return posixpath.normpath(target), fragment


def check_links(root, markdown_paths, errors):
    linked = {}
    for source in markdown_paths:
        linked[source] = set()
        for link in LINK.findall((root / source).read_text(encoding="utf-8")):
            local = local_target(source, link)
            if local is None:
                continue
            target, fragment = local
            linked[source].add(target)
            path = (root / target).resolve()
            if not path.is_relative_to(root) or not path.is_file():
                errors.append(f"{source}: local link {link!r} does not name a file")
            elif fragment and path.suffix == ".md":
                if fragment not in anchors(path.read_text(encoding="utf-8")):
                    errors.append(f"{source}: missing heading for {link!r}")
    return linked


def check_inventory_assets(errors):
    specifications = (
        ("source-coverage.csv", "location", "incorporated", "treatment"),
        ("asset-and-collateral-inventory.csv", "canonical_location", "available", "status"),
    )
    for filename, location_key, local_status, status_key in specifications:
        directory = BUNDLE / "references"
        with (directory / filename).open(encoding="utf-8", newline="") as asset:
            rows = list(csv.DictReader(asset))
        if not rows:
            errors.append(f"{filename}: expected inventory rows")
        for row in rows:
            if None in row or None in row.values():
                errors.append(f"{filename}: malformed inventory row {row!r}")
                continue
            location = row[location_key]
            if row[status_key] == local_status:
                target = (directory / location).resolve()
                if not target.is_relative_to(BUNDLE) or not target.is_file():
                    errors.append(f"{filename}: unavailable local asset {location!r}")
            if row[status_key] == "unavailable" and location:
                errors.append(f"{filename}: unavailable material lists a location {location!r}")


def main():
    run("validate.py", "--strict")
    inventory = json.loads(run("scan.py", "--json", capture=True))
    found = {concept["id"] for concept in inventory["concepts"]}
    errors = []
    if inventory["okf_version"] != "0.3" or inventory["not_concepts"]:
        errors.append("Expected an OKF v0.3 bundle with no stray concept candidates")
    if found != CONCEPTS:
        errors.append(f"Inventory mismatch. Missing {sorted(CONCEPTS - found)}. Extra {sorted(found - CONCEPTS)}.")

    markdown_paths = sorted(path.relative_to(BUNDLE).as_posix() for path in BUNDLE.rglob("*.md"))
    links = check_links(BUNDLE, markdown_paths, errors)
    for concept in found:
        index = posixpath.join(posixpath.dirname(concept), "index.md")
        if f"{concept}.md" not in links.get(index, set()):
            errors.append(f"{index}: concept {concept} is missing from its index")
        if index not in links["index.md"]:
            errors.append(f"index.md: missing link to {index}")

    bridge_links = check_links(REPO, ["docs/knowledge.md"], errors)["docs/knowledge.md"]
    for authority in ("knowledge/index.md", "docs/design.md", "docs/build-handoff.md"):
        if authority not in bridge_links:
            errors.append(f"docs/knowledge.md: missing link to {authority}")
    check_inventory_assets(errors)

    for tag, expected in LOOKUPS.items():
        matches = json.loads(run("scan.py", "--tag", tag, "--current", "--json", capture=True))
        if expected not in {concept["id"] for concept in matches["concepts"]}:
            errors.append(f"Scanner lookup {tag!r} cannot find current concept {expected}")

    if errors:
        sys.exit("\n".join(errors))
    print(f"Verified {len(found)} concepts, {len(LOOKUPS)} retrieval paths, local links, assets, and authority docs.")


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as error:
        if error.stderr:
            print(error.stderr, file=sys.stderr, end="")
        sys.exit(error.returncode)
