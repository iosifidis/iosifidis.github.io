#!/usr/bin/env python3
"""Reorganize static/images/blogger and static/images/000webhost into semantic
category folders (opensuse, nextcloud, fedora, ubuntu, onlyoffice, gnome, kde,
raspberry-pi, gnu-health, arch, pclinuxos, events, misc) and static/files/ for
non-image downloads. Updates all references in content/, hugo.toml, and templates.
"""

import os
import re
import shutil
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG_ROOT = ROOT / "static" / "images"
FILES_ROOT = ROOT / "static" / "files"
BLOGGER_DIR = IMG_ROOT / "blogger"
WEBHOST_DIR = IMG_ROOT / "000webhost"

IMG_EXTS = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".ico", ".bmp"}

CONTENT_FILES = list((ROOT / "content" / "posts").glob("*.md")) + list(
    (ROOT / "content" / "pages").glob("*.md")
)
CONFIG_FILES = [
    ROOT / "hugo.toml",
    ROOT / "themes" / "iblog" / "layouts" / "partials" / "sidebar.html",
]

RULES = [
    ("onlyoffice", ["onlyoffice"]),
    ("nextcloud", ["nextcloud", "owncloud"]),
    ("gnu-health", ["gnu health", "gnu-health", "gnuhealth", "mygnuhealth", "openemr", "medical"]),
    ("raspberry-pi", ["raspberry", "magpi", "raspbian", "retropie"]),
    ("events", ["guadec", "akademy", "fosdem", "fosscomm", "devfest", "gdg", "ubuntu-summit", "opensuse-conference"]),
    ("opensuse", ["opensuse", "suse", "tumbleweed", "leap", "yast", "geeko", "lamp_opensuse"]),
    ("fedora", ["fedora"]),
    ("ubuntu", ["ubuntu", "kubuntu", "mint", "ubports"]),
    ("gnome", ["gnome"]),
    ("kde", ["kde", "plasma", "kdenlive"]),
    ("arch", ["arch"]),
    ("pclinuxos", ["pclinuxos", "pclos"]),
]


def url_encode_path(rel_path: str) -> str:
    return "/".join(urllib.parse.quote(part) for part in rel_path.split("/"))


def collect_post_context() -> dict[str, str]:
    """Map old /images/... URL (decoded) -> combined category + title text."""
    ctx: dict[str, str] = {}
    url_re = re.compile(r"(/images/(?:blogger|000webhost)/[^)\"\'\s<>]+)")
    for md in CONTENT_FILES:
        txt = md.read_text(encoding="utf-8")
        # Extract frontmatter title + categories
        fm_match = re.match(r"^---\n(.*?)\n---", txt, re.S)
        fm_text = fm_match.group(1).lower() if fm_match else ""
        for m in url_re.findall(txt):
            decoded = urllib.parse.unquote(m)
            ctx[decoded] = ctx.get(decoded, "") + " " + fm_text
    return ctx


def classify(rel_hint: str, context_text: str) -> str:
    """Choose semantic folder based on file path/name first, then post context."""
    low_hint = rel_hint.lower()
    for cat, kws in RULES:
        if any(kw in low_hint for kw in kws):
            return cat
    low_ctx = context_text.lower()
    for cat, kws in RULES:
        if any(kw in low_ctx for kw in kws):
            return cat
    return "misc"


def unique_dest(target: Path) -> Path:
    if not target.exists():
        return target
    stem, suffix = target.stem, target.suffix
    idx = 2
    while True:
        cand = target.with_name(f"{stem}-{idx}{suffix}")
        if not cand.exists():
            return cand
        idx += 1


def main() -> None:
    ctx_map = collect_post_context()
    url_mapping: dict[str, str] = {}  # old_url_encoded_or_decoded -> new_url
    counts: dict[str, int] = {}

    sources: list[tuple[str, Path, Path]] = []
    if BLOGGER_DIR.exists():
        for p in BLOGGER_DIR.iterdir():
            if p.is_file():
                sources.append(("blogger", p, Path(p.name)))
    if WEBHOST_DIR.exists():
        for r, _, fs in os.walk(WEBHOST_DIR):
            for f in fs:
                p = Path(r, f)
                sources.append(("000webhost", p, p.relative_to(WEBHOST_DIR)))

    for origin, src_path, rel_path in sources:
        old_rel_posix = rel_path.as_posix()
        old_decoded_url = f"/images/{origin}/{old_rel_posix}"
        old_encoded_url = f"/images/{origin}/{url_encode_path(old_rel_posix)}"

        is_image = src_path.suffix.lower() in IMG_EXTS
        if not is_image:
            dest_path = unique_dest(FILES_ROOT / rel_path)
            dest_path.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(src_path), str(dest_path))
            new_url = f"/files/{url_encode_path(dest_path.relative_to(FILES_ROOT).as_posix())}"
            counts["files (non-image)"] = counts.get("files (non-image)", 0) + 1
        else:
            cat = classify(old_rel_posix, ctx_map.get(old_decoded_url, ""))
            if origin == "000webhost" and len(rel_path.parts) > 1:
                # Keep subpath inside category, dropping redundant top folder if exact match
                top = rel_path.parts[0].lower()
                if top == cat or (cat == "opensuse" and top == "opensuse") or (cat == "pclinuxos" and top == "pclos"):
                    sub = Path(*rel_path.parts[1:])
                else:
                    sub = rel_path
                dest_path = unique_dest(IMG_ROOT / cat / sub)
            else:
                dest_path = unique_dest(IMG_ROOT / cat / rel_path.name)

            dest_path.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(src_path), str(dest_path))
            new_url = f"/images/{url_encode_path(dest_path.relative_to(IMG_ROOT).as_posix())}"
            counts[cat] = counts.get(cat, 0) + 1

        url_mapping[old_encoded_url] = new_url
        url_mapping[old_decoded_url] = new_url

    # Clean up empty blogger/ and 000webhost/ directories
    shutil.rmtree(BLOGGER_DIR, ignore_errors=True)
    shutil.rmtree(WEBHOST_DIR, ignore_errors=True)

    # Rewrite references in content/, hugo.toml, and sidebar.html
    # Also handle relURL without leading slash in hugo.toml / sidebar.html (e.g. "images/blogger/...")
    no_slash_map = {k.lstrip("/"): v.lstrip("/") for k, v in url_mapping.items()}
    pattern = re.compile(r"(/?images/(?:blogger|000webhost)/[^)\"\'\s<>]+)")

    updated_files = 0
    for fpath in CONTENT_FILES + CONFIG_FILES:
        if not fpath.exists():
            continue
        orig = fpath.read_text(encoding="utf-8")

        def repl(m: re.Match) -> str:
            token = m.group(1)
            if token in url_mapping:
                return url_mapping[token]
            if token in no_slash_map:
                return no_slash_map[token]
            dec = urllib.parse.unquote(token)
            if dec in url_mapping:
                return url_mapping[dec]
            if dec in no_slash_map:
                return no_slash_map[dec]
            return token

        new_txt = pattern.sub(repl, orig)
        if new_txt != orig:
            fpath.write_text(new_txt, encoding="utf-8")
            updated_files += 1

    print("Reorganization summary:")
    for k, v in sorted(counts.items(), key=lambda x: -x[1]):
        print(f"  {k}: {v}")
    print(f"Updated references in {updated_files} files.")


if __name__ == "__main__":
    main()
