#!/usr/bin/env python3
"""Install complete, pinned public skills into the current repository."""

import argparse
from collections import defaultdict
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

SCRIPTS = Path(__file__).resolve().parent
AGENTS = SCRIPTS.parent.parent / ".agents"
SKILLS = AGENTS / "skills"
RECORD = ".upstream-skill.json"


def git(repo, *args, input_bytes=None):
    environment = {
        **os.environ,
        "GIT_CONFIG_GLOBAL": str(repo / ".import-gitconfig"),
        "GIT_CONFIG_NOSYSTEM": "1",
        "GIT_TERMINAL_PROMPT": "0",
    }
    return subprocess.run(
        ["git", "-c", "credential.helper=", *args],
        cwd=repo,
        env=environment,
        input=input_bytes,
        check=True,
        stdout=subprocess.PIPE,
    ).stdout


def check_path(relative):
    for part in relative.split("/"):
        if (
            not re.fullmatch(r"[A-Za-z0-9_.@+ (),-]+", part)
            or part.lower() in {".", "..", ".git"}
            or part.endswith((".", " "))
            or re.match(r"(?i)^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)", part)
        ):
            raise ValueError(f"Unsupported portable package path: {relative}")


def entries(repo, paths):
    listing = git(repo, "ls-tree", "-r", "-z", "FETCH_HEAD", "--", *paths)
    for line in listing.decode("utf-8").split("\0"):
        if line:
            header, source_path = line.split("\t", 1)
            mode, kind, object_id = header.split()
            check_path(source_path)
            if kind != "blob" or mode not in {"100644", "100755"}:
                raise ValueError(f"Unsupported Git entry: {source_path} ({mode})")
            yield source_path, mode, object_id


def blobs(repo, object_ids):
    ids = list(dict.fromkeys(object_ids))
    data = git(repo, "cat-file", "--batch", input_bytes=("\n".join(ids) + "\n").encode())
    contents = {}
    position = 0
    for object_id in ids:
        header_end = data.index(b"\n", position)
        actual, kind, size = data[position:header_end].decode("ascii").split()
        start = header_end + 1
        end = start + int(size)
        if actual != object_id or kind != "blob" or end < start or data[end:end + 1] != b"\n":
            raise ValueError(f"Unexpected Git blob response: {object_id}")
        contents[object_id] = data[start:end]
        position = end + 1
    if position != len(data):
        raise ValueError("Unexpected extra Git blob data")
    return contents


def stage_packages(repo, staging, packages):
    first = packages[0]
    source, revision, notices = first["source"], first["revision"], first["notices"]
    git(repo, "init", "--quiet")
    git(repo, "remote", "add", "origin", f"https://github.com/{source}.git")
    git(repo, "config", "remote.origin.promisor", "true")
    git(repo, "fetch", "--quiet", "--depth=1", "--no-tags", "--filter=blob:none", "origin", revision)
    if git(repo, "rev-parse", "FETCH_HEAD").decode().strip() != revision:
        raise ValueError(f"Unexpected fetch revision for {source}")
    tree = list(entries(repo, [*notices, *(package["path"] for package in packages)]))
    content = blobs(repo, (object_id for _, _, object_id in tree))
    for package in packages:
        skill = package["path"]
        directory = staging / package["name"]
        directory.mkdir()
        files = {}
        names = {RECORD}
        for source_path, mode, object_id in tree:
            if source_path in notices:
                relative = f"UPSTREAM-{PurePosixPath(source_path).name}"
            elif source_path.startswith(f"{skill}/"):
                relative = source_path.removeprefix(f"{skill}/")
            else:
                continue
            if relative.casefold() in names:
                raise ValueError(f"Conflicting package path: {relative}")
            names.add(relative.casefold())
            target = directory / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            payload = content[object_id]
            with target.open("xb") as output:
                output.write(payload)
            target.chmod(0o755 if mode == "100755" else 0o644)
            files[relative] = {"sha256": hashlib.sha256(payload).hexdigest(), "mode": mode}
        if "SKILL.md" not in files or any(
            f"UPSTREAM-{PurePosixPath(notice).name}" not in files for notice in notices
        ):
            raise ValueError(f"Missing entrypoint or upstream notice for {skill}")
        record = {"source": source, "revision": revision, "path": skill,
                  "license": first["license"], "files": files}
        (directory / RECORD).write_text(json.dumps(record, indent=2) + "\n", encoding="utf-8")


def require_directory(directory, create=False):
    if create and not directory.exists() and not directory.is_symlink():
        directory.mkdir(exist_ok=True)
    if directory.is_symlink() or directory.is_junction() or not directory.is_dir():
        raise ValueError(f"Expected a real directory: {directory}")


def verify_installed(package):
    directory = SKILLS / package["name"]
    require_directory(directory)
    metadata = directory / RECORD
    if metadata.is_symlink() or not metadata.is_file():
        raise ValueError(f"Existing skill has no importer record: {directory.name}")
    record = json.loads(metadata.read_text(encoding="utf-8"))
    if any(record[key] != package[key] for key in ("source", "path", "license")):
        raise ValueError(f"Existing skill has a different source or license: {directory.name}")

    actual = set()
    for member in directory.rglob("*"):
        if member.is_symlink() or member.is_junction():
            raise ValueError(f"Unexpected link in {directory.name}: {member.name}")
        if member == metadata or member.is_dir():
            continue
        relative = member.relative_to(directory).as_posix()
        expected = record["files"].get(relative)
        if not expected or not member.is_file():
            raise ValueError(f"Unexpected file in {directory.name}: {relative}")
        mode = "100755" if member.stat().st_mode & 0o111 else "100644"
        if hashlib.sha256(member.read_bytes()).hexdigest() != expected["sha256"] or (
            os.name != "nt" and mode != expected["mode"]
        ):
            raise ValueError(f"Locally changed skill needs review: {directory.name}/{relative}")
        actual.add(relative)
    if actual != set(record["files"]):
        raise ValueError(f"Files are missing from {directory.name}")
    return record["revision"]


def select_packages(selectors):
    manifest = json.loads((SCRIPTS / "manifest.json").read_text(encoding="utf-8"))
    if manifest["version"] != 1:
        raise ValueError("Unsupported manifest version")
    selected, names = [], set()
    groups = manifest["groups"]
    for group, origins in groups.items():
        for origin in origins:
            if (
                not re.fullmatch(r"[\w-]+/[\w-][\w.-]*", origin["source"], re.ASCII)
                or not re.fullmatch(r"[a-f0-9]{40}", origin["revision"])
                or origin["license"] not in {"MIT", "Apache-2.0"}
                or not origin["notices"]
            ):
                raise ValueError(f"Invalid manifest source: {origin['source']}")
            for notice in origin["notices"]:
                check_path(notice)
            for skill in origin["skills"]:
                check_path(skill)
                name = PurePosixPath(skill).name
                if (
                    not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name)
                    or name == "foundation-verify"
                    or name in names
                ):
                    raise ValueError(f"Invalid or duplicate skill: {skill}")
                names.add(name)
                if not selectors or group in selectors or name in selectors:
                    selected.append({**origin, "group": group, "name": name, "path": skill})
    unknown = set(selectors).difference(groups, names)
    if unknown:
        raise ValueError(f"Unknown group or skill: {', '.join(sorted(unknown))}")
    return selected


def install(packages):
    require_directory(AGENTS, create=True)
    require_directory(SKILLS, create=True)
    pending = defaultdict(list)
    for package in packages:
        destination = SKILLS / package["name"]
        exists = destination.exists() or destination.is_symlink()
        if not exists or verify_installed(package) != package["revision"]:
            origin = (package["source"], package["revision"], package["license"], tuple(package["notices"]))
            pending[origin].append(package)
    if not pending:
        print("All selected skills already match the manifest.")
        return

    with TemporaryDirectory(prefix=".skill-import-", dir=AGENTS) as staging_name:
        staging = Path(staging_name)
        for cohort in pending.values():
            with TemporaryDirectory(prefix="website-skill-git-") as repo:
                stage_packages(Path(repo), staging, cohort)
        for cohort in pending.values():
            for package in cohort:
                name = package["name"]
                destination, candidate = SKILLS / name, staging / name
                if destination.exists() or destination.is_symlink():
                    verify_installed(package)
                    backup = staging / f"{name}.previous"
                    destination.rename(backup)
                    try:
                        candidate.rename(destination)
                    except OSError:
                        backup.rename(destination)
                        raise
                    shutil.rmtree(backup)
                else:
                    candidate.rename(destination)
                print(f"Installed {name} @ {package['revision']}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("list", "install", "verify"), nargs="?", default="list")
    parser.add_argument("selectors", metavar="skill-or-group", nargs="*")
    args = parser.parse_args()
    if args.command == "install" and not args.selectors:
        parser.error("Choose a skill or group shown by list")
    try:
        packages = select_packages(args.selectors)
        if args.command == "list":
            for package in packages:
                print(f"{package['group']}\t{package['name']}\t{package['source']}@{package['revision']}")
        elif args.command == "install":
            install(packages)
        else:
            require_directory(AGENTS)
            require_directory(SKILLS)
            targets = packages if args.selectors else [
                package
                for package in packages
                if (SKILLS / package["name"]).exists() or (SKILLS / package["name"]).is_symlink()
            ]
            if not targets:
                raise ValueError("No manifest skills are currently installed under .agents/skills")
            for package in targets:
                if verify_installed(package) != package["revision"]:
                    raise ValueError(f"Installed skill differs from manifest: {package['name']}")
                print(f"Verified {package['name']} @ {package['revision']}")
    except (KeyError, OSError, ValueError, subprocess.CalledProcessError) as error:
        print(error, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
