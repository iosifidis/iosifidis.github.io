#!/usr/bin/env python3
"""Merge extracted static/images/Public/ into static/images/000webhost/,
skipping duplicates, remove Public/ & Public.zip, and rewrite Dropbox URLs
in content/posts/*.md and content/pages/*.md to local paths.
"""

import os
import re
import shutil
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB_DIR = ROOT / "static" / "images" / "Public"
PUB_ZIP = ROOT / "static" / "images" / "Public.zip"
WH_DIR = ROOT / "static" / "images" / "000webhost"
BL_DIR = ROOT / "static" / "images" / "blogger"
CONTENT_DIRS = [ROOT / "content" / "posts", ROOT / "content" / "pages"]


def url_encode_path(rel_path: str) -> str:
    return "/".join(urllib.parse.quote(part) for part in rel_path.split("/"))


def merge_public_into_webhost() -> tuple[int, int]:
    moved = 0
    duplicates = 0
    if not PUB_DIR.exists():
        print("static/images/Public does not exist; skipping move.")
        return 0, 0

    existing_wh = {
        Path(r, f).relative_to(WH_DIR).as_posix().lower()
        for r, _, fs in os.walk(WH_DIR)
        for f in fs
    }

    for root_dir, _, files in os.walk(PUB_DIR):
        for fname in files:
            src = Path(root_dir) / fname
            rel = src.relative_to(PUB_DIR).as_posix()
            if rel.lower() in existing_wh:
                duplicates += 1
                continue
            dest = WH_DIR / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(src), str(dest))
            existing_wh.add(rel.lower())
            moved += 1

    shutil.rmtree(PUB_DIR, ignore_errors=True)
    if PUB_ZIP.exists():
        PUB_ZIP.unlink()

    print(f"Moved {moved} unique files into static/images/000webhost/ (skipped {duplicates} duplicates).")
    return moved, duplicates


def rewrite_dropbox_urls() -> None:
    wh_rel_map: dict[str, str] = {}
    by_name: dict[str, set[str]] = {}

    for r, _, fs in os.walk(WH_DIR):
        for f in fs:
            rel = Path(r, f).relative_to(WH_DIR).as_posix()
            wh_rel_map[rel.lower()] = f"/images/000webhost/{url_encode_path(rel)}"
            by_name.setdefault(f.lower(), set()).add(f"/images/000webhost/{url_encode_path(rel)}")

    for item in BL_DIR.iterdir():
        if item.is_file():
            by_name.setdefault(item.name.lower(), set()).add(f"/images/blogger/{url_encode_path(item.name)}")

    url_pattern = re.compile(r"https?://[^\s)\"\'<>]*dropbox[^\s)\"\'<>]*", re.IGNORECASE)
    rewritten_u = 0
    rewritten_s = 0
    files_updated = 0

    def replace_url(match: re.Match) -> str:
        nonlocal rewritten_u, rewritten_s
        url = match.group(0)
        parsed = urllib.parse.urlparse(url)
        path = urllib.parse.unquote(parsed.path)

        # /u/20413076/...
        m_u = re.match(r"^/u/\d+/(.+)$", path)
        if m_u:
            rel = m_u.group(1).lstrip("/").lower()
            if rel in wh_rel_map:
                rewritten_u += 1
                return wh_rel_map[rel]

        # /s/<id>/<filename>
        m_s = re.match(r"^/s/[^/]+/(.+)$", path)
        if m_s:
            fname = os.path.basename(m_s.group(1)).lower()
            candidates = by_name.get(fname, set())
            if len(candidates) == 1:
                rewritten_s += 1
                return next(iter(candidates))

        return url

    for cdir in CONTENT_DIRS:
        for md_file in cdir.glob("*.md"):
            orig = md_file.read_text(encoding="utf-8")
            updated = url_pattern.sub(replace_url, orig)
            if updated != orig:
                md_file.write_text(updated, encoding="utf-8")
                files_updated += 1

    print(
        f"Updated {files_updated} markdown files: "
        f"rewrote {rewritten_u} Dropbox /u/ URLs and {rewritten_s} Dropbox /s/ URLs."
    )


if __name__ == "__main__":
    merge_public_into_webhost()
    rewrite_dropbox_urls()
