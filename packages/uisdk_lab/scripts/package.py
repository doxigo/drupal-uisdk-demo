#!/usr/bin/env python3
"""Build standalone theme and runnable Drupal demo archives from two checkouts."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

lab = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("base", type=Path, help="UI SDK base theme checkout")
parser.add_argument("output", type=Path, help="directory for the two ZIP files")
parser.add_argument("--locked", action="store_true", help="rebuild the recorded SDK release")
parser.add_argument("--verify", action="store_true", help="test the packaged demo on a fresh Drupal install before replacing the output")
args = parser.parse_args()


def run(cwd, *command):
    subprocess.run(command, cwd=cwd, check=True)


def read(path):
    return json.loads(path.read_text())


def archive(path, project, prefix):
    with ZipFile(path, "w", ZIP_DEFLATED) as output:
        for directory, subdirs, files in os.walk(project):
            subdirs[:] = sorted(d for d in subdirs if d not in ("node_modules", ".git"))
            for name in sorted(files):
                if name == ".DS_Store":
                    continue
                file = Path(directory, name)
                entry = ZipInfo((prefix / file.relative_to(project)).as_posix())
                entry.create_system = 3
                entry.external_attr = (0o100755 if os.access(file, os.X_OK) else 0o100644) << 16
                output.writestr(entry, file.read_bytes(), compress_type=ZIP_DEFLATED)


args.output.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory(dir=args.output.resolve()) as tmp:
    stage = Path(tmp)
    project = stage / "uisdk-demo"
    shutil.copytree(lab / "demo", project)
    base = project / "packages/uisdk"
    gallery = project / "packages/uisdk_lab"
    for src, dst, files in [
        (args.base, base, ["components", "licenses", "scripts", "starterkits", "templates", "tests",
                            "composer.json", "package.json", "package-lock.json", "uisdk.info.yml",
                            "uisdk.libraries.yml", "LICENSE.txt", "README.md"]),
        (lab, gallery, ["assets", "components", "css", "demo", "js", "licenses", "scripts", "src", "templates", "tests",
                        "catalog.json", "composer.json", "package.json", "package-lock.json",
                        "uisdk_lab.info.yml", "uisdk_lab.libraries.yml", "LICENSE.txt", "README.md"]),
    ]:
        dst.mkdir(parents=True)
        if src == args.base:
            files.extend(name for name in ("cli", "Commands") if (src / name).is_dir())
        for name in files:
            if (src / name).is_dir():
                shutil.copytree(src / name, dst / name, ignore=shutil.ignore_patterns("node_modules", ".DS_Store"))
            else:
                shutil.copy2(src / name, dst / name)

    run(base, "npm", "ci", "--ignore-scripts", "--no-audit", "--no-fund")
    os.environ["UISDK_SOURCE_DIR"] = str(args.base.resolve())
    if args.locked:
        run(base, "npm", "run", "generate")
        run(base, "npm", "run", "build")
    else:
        run(base, "npm", "run", "update:sdk")
    sdk = base / "node_modules/@ui-sdk"
    versions = {name: read(sdk / name / "package.json")["version"] for name in ["web", "core"]}
    declared = {part["tagName"][3:] for module in read(sdk / "web/custom-elements.json")["modules"]
                for part in module["declarations"]}
    mapped = [file.name.removesuffix(".component.yml") for file in (base / "components").rglob("*.component.yml")]
    if sorted(declared) != sorted(mapped):
        raise SystemExit("SDK component names changed. Review obsolete or duplicate SDCs before releasing.")
    if versions != read(gallery / "assets/sdk-versions.json"):
        if args.locked:
            raise SystemExit("The lab snapshot does not match the SDK lockfile.")
        for name in ("reference", "drupal", "styles"):
            shutil.rmtree(gallery / "assets" / name)
        for family in read(gallery / "assets/demos.json"):
            shutil.rmtree(gallery / "components" / family / "examples")
        run(gallery, "npm", "ci", "--no-audit", "--no-fund")
        subprocess.run(["npm", "run", "sync:demos"], cwd=gallery, check=True,
                       env={**os.environ, "UISDK_THEME": str(base)})
    demos = read(gallery / "assets/demos.json")
    if any((base / "components").glob("*/examples/*.twig")):
        raise SystemExit("Demo variants belong in the lab theme.")
    if not (gallery / "components/overlays/examples/local.twig").is_file():
        raise SystemExit("Missing local overlay example")
    for family, demo in demos.items():
        for variant in demo["variants"]:
            if not (gallery / "components" / family / "examples" / (variant + ".twig")).is_file():
                raise SystemExit(f"Missing Twig example: {family}/{variant}")
    archive(stage / "uisdk.zip", base, Path("uisdk"))
    archive(stage / "uisdk-demo.zip", project, Path("uisdk-demo"))
    if args.verify:
        run(lab, "sh", "scripts/check-release.sh", str(stage / "uisdk-demo.zip"))
    for name in ("uisdk.zip", "uisdk-demo.zip"):
        os.replace(stage / name, args.output / name)
    print(f"Packaged UI SDK {versions}, {len(mapped)} SDCs and {sum(len(d['variants']) for d in demos.values())} variants.")
