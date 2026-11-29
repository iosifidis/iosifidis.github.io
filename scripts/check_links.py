#!/usr/bin/env python3
"""Check built Hugo HTML output for broken internal links and missing assets."""

import argparse
import re
import sys
import urllib.parse
from pathlib import Path

ATTR_RE = re.compile(r'\b(?:href|src)=["\']?([^"\'\s>]+)["\']?', re.I)


def resolve_target(out_dir: Path, base_path: str, raw_url: str) -> bool:
    url = raw_url.split("#", 1)[0].split("?", 1)[0]
    if not url:
        return True
    decoded = urllib.parse.unquote(url)
    if base_path and decoded.startswith(base_path + "/"):
        rel = decoded[len(base_path) + 1 :]
    elif base_path and decoded == base_path:
        rel = ""
    else:
        rel = decoded.lstrip("/")

    if not rel:
        return (out_dir / "index.html").is_file()

    target = out_dir / rel
    if target.is_file():
        return True
    if (target / "index.html").is_file():
        return True
    return False


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", default="public", help="Built Hugo output directory")
    ap.add_argument("--base-path", default="/iblog", help="Base URL path prefix (e.g. /iblog or '')")
    ap.add_argument("--strict-images", action="store_true", help="Fail on missing /images/ too")
    args = ap.parse_args()

    out_dir = Path(args.dir).resolve()
    base_path = args.base_path.rstrip("/")
    if not out_dir.is_dir():
        print(f"Output directory not found: {out_dir}", file=sys.stderr)
        return 2

    broken_pages: list[tuple[str, str]] = []
    broken_assets: list[tuple[str, str]] = []
    broken_images: dict[str, list[str]] = {}

    for html_file in sorted(out_dir.rglob("*.html")):
        if not html_file.is_file():
            continue
        rel_html = html_file.relative_to(out_dir).as_posix()
        txt = html_file.read_text(encoding="utf-8", errors="ignore")
        for m in ATTR_RE.findall(txt):
            if m.startswith(("http://", "https://", "//", "mailto:", "tel:", "javascript:", "data:", "#")):
                continue
            if not m.startswith("/"):
                continue
            if not resolve_target(out_dir, base_path, m):
                clean = m.split("#", 1)[0].split("?", 1)[0]
                if "/images/" in clean:
                    broken_images.setdefault(clean, []).append(rel_html)
                elif clean.endswith((".css", ".js", ".json", ".xml", ".ico")):
                    broken_assets.append((rel_html, m))
                else:
                    broken_pages.append((rel_html, m))

    print(f"Checked HTML in {out_dir}")
    print(f"  Broken internal page links : {len(broken_pages)}")
    print(f"  Broken CSS/JS/JSON/XML     : {len(broken_assets)}")
    print(f"  Missing /images/ paths     : {len(broken_images)} unique")

    for src, dst in broken_pages[:20]:
        print(f"  [PAGE]  {src} -> {dst}")
    for src, dst in broken_assets[:20]:
        print(f"  [ASSET] {src} -> {dst}")

    if broken_pages or broken_assets or (args.strict_images and broken_images):
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
