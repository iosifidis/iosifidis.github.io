#!/usr/bin/env python3
"""Migrate Blogger Takeout (feed.atom + Albums + 000webhost) to a clean Hugo site.

- Parses Blogs/iBlog Efstathios Iosifidis/feed.atom
- Copies local images from Albums/iBlog Efstathios Iosifidis -> static/images/blogger/
- Copies missing/archived files from Albums/000webhost -> static/images/000webhost/
- Cleans Blogger inline HTML (<div class="separator">, inline styles, lightbox <a> wrappers)
- Rewrites image & internal blog URLs to local paths
- Generates Hugo Markdown files with YAML frontmatter preserving /:year/:month/:slug.html
"""

import html
import os
import re
import shutil
import unicodedata
import urllib.parse
import xml.etree.ElementTree as ET
from pathlib import Path

import html2text
from lxml import html as lxml_html

ROOT = Path(__file__).resolve().parent.parent
FEED_PATH = ROOT / "Blogs" / "iBlog Efstathios Iosifidis" / "feed.atom"
FAVICON_SRC = ROOT / "Blogs" / "iBlog Efstathios Iosifidis" / "favicon.ico"
ALBUM_BLOGGER = ROOT / "Albums" / "iBlog Efstathios Iosifidis"
ALBUM_000WEBHOST = ROOT / "Albums" / "000webhost"

STATIC_BLOGGER = ROOT / "static" / "images" / "blogger"
STATIC_000WEBHOST = ROOT / "static" / "images" / "000webhost"
CONTENT_POSTS = ROOT / "content" / "posts"
CONTENT_PAGES = ROOT / "content" / "pages"

NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "blogger": "http://schemas.google.com/blogger/2018",
}

WEBHOST_DOMAINS = (
    "diamond.comlu.com",
    "owncloud.comuv.com",
    "diamond.fileave.com",
    "000webhostapp.com",
    "000webhost.com",
)

BLOGGER_IMG_DOMAINS = (
    "blogger.googleusercontent.com",
    "bp.blogspot.com",
    "googleusercontent.com",
    "ggpht.com",
)


def copy_static_assets() -> tuple[dict[str, str], dict[str, str], dict[str, list[str]]]:
    """Copy Blogger album images and 000webhost files into static/images/."""
    STATIC_BLOGGER.mkdir(parents=True, exist_ok=True)
    STATIC_000WEBHOST.mkdir(parents=True, exist_ok=True)
    (ROOT / "static").mkdir(parents=True, exist_ok=True)

    if FAVICON_SRC.exists():
        shutil.copy2(FAVICON_SRC, ROOT / "static" / "favicon.ico")

    blogger_map: dict[str, str] = {}
    blogger_count = 0
    for item in ALBUM_BLOGGER.iterdir():
        if item.is_file() and not item.name.endswith(".json"):
            dest = STATIC_BLOGGER / item.name
            if not dest.exists():
                shutil.copy2(item, dest)
            blogger_count += 1
            blogger_map[item.name.lower()] = item.name
            blogger_map[item.name.replace(" ", "_").lower()] = item.name
            blogger_map[item.name.replace("+", " ").lower()] = item.name

    wh_rel_map: dict[str, str] = {}
    wh_name_map: dict[str, list[str]] = {}
    wh_count = 0
    for root_dir, _, files in os.walk(ALBUM_000WEBHOST):
        for fname in files:
            src = Path(root_dir) / fname
            rel = src.relative_to(ALBUM_000WEBHOST).as_posix()
            dest = STATIC_000WEBHOST / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            if not dest.exists():
                shutil.copy2(src, dest)
            wh_count += 1
            wh_rel_map[rel.lower()] = rel
            wh_name_map.setdefault(fname.lower(), []).append(rel)

    print(f"Copied {blogger_count} Blogger album images and {wh_count} 000webhost files.")
    return blogger_map, wh_rel_map, wh_name_map


def url_encode_path(rel_path: str) -> str:
    """Percent-encode spaces and unsafe chars in URL path while keeping slashes."""
    return "/".join(urllib.parse.quote(part) for part in rel_path.split("/"))


def resolve_url(
    url: str,
    blogger_map: dict[str, str],
    wh_rel_map: dict[str, str],
    wh_name_map: dict[str, list[str]],
    stats: dict[str, int],
) -> str:
    """Rewrite Blogger, 000webhost, and internal blogspot URLs to local paths."""
    if not url or url.startswith(("data:", "mailto:", "#")):
        return url

    parsed = urllib.parse.urlparse(url)
    host = parsed.netloc.lower()

    # 1. Blogger hosted images
    if any(d in host for d in BLOGGER_IMG_DOMAINS):
        raw_name = urllib.parse.unquote(parsed.path.rsplit("/", 1)[-1])
        candidates = [
            raw_name.lower(),
            raw_name.replace("+", " ").lower(),
            raw_name.replace("%20", " ").lower(),
            raw_name.replace(" ", "_").lower(),
        ]
        for c in candidates:
            if c in blogger_map:
                stats["blogger_img"] += 1
                return f"/images/blogger/{url_encode_path(blogger_map[c])}"
        stats["blogger_unmatched"] += 1
        return url

    # 2. 000webhost archived images/files
    if any(d in host for d in WEBHOST_DOMAINS):
        rel = urllib.parse.unquote(parsed.path).lstrip("/")
        if rel.lower() in wh_rel_map:
            stats["wh_img"] += 1
            return f"/images/000webhost/{url_encode_path(wh_rel_map[rel.lower()])}"
        base = os.path.basename(rel).lower()
        if base in wh_name_map and len(wh_name_map[base]) == 1:
            stats["wh_img"] += 1
            return f"/images/000webhost/{url_encode_path(wh_name_map[base][0])}"
        # Try matching suffix of path
        for k, v in wh_rel_map.items():
            if rel.lower().endswith(k) or k.endswith(rel.lower()):
                stats["wh_img"] += 1
                return f"/images/000webhost/{url_encode_path(v)}"
        stats["wh_unmatched"] += 1
        return url

    # 3. Internal eiosifidis.blogspot.com / .gr links
    if host in ("eiosifidis.blogspot.com", "eiosifidis.blogspot.gr", "www.eiosifidis.blogspot.com"):
        path = parsed.path
        if path.startswith("/search/label/"):
            label = urllib.parse.unquote(path[len("/search/label/"):]).strip("/")
            slug = slugify_tax(label)
            return f"/categories/{slug}/"
        if path == "/" or not path:
            return "/"
        return path

    return url


def slugify_tax(text: str) -> str:
    """Create a URL-safe slug for category names."""
    text = text.strip().lower()
    text = re.sub(r"[^\w\s-]", "", text, flags=re.UNICODE)
    text = re.sub(r"[\s_]+", "-", text).strip("-")
    return text or "uncategorized"


def clean_html_and_extract_images(
    raw_html: str,
    blogger_map: dict[str, str],
    wh_rel_map: dict[str, str],
    wh_name_map: dict[str, list[str]],
    stats: dict[str, int],
) -> tuple[str, str | None]:
    """Clean Blogger HTML tags, rewrite URLs, and convert to clean Markdown."""
    if not raw_html or not raw_html.strip():
        return "", None

    # Preserve <!--more--> marker through HTML parsing
    MORE_TOKEN = "HUGO_MORE_MARKER_TOKEN"
    work = raw_html.replace("<!--more-->", f"<p>{MORE_TOKEN}</p>")

    try:
        doc = lxml_html.fragment_fromstring(work, create_parent="div")
    except Exception:
        return raw_html, None

    first_local_image = None
    first_any_image = None

    # Rewrite all img src and a href
    for el in doc.iter():
        if el.tag == "img":
            src = el.attrib.get("src", "").strip()
            if src:
                new_src = resolve_url(src, blogger_map, wh_rel_map, wh_name_map, stats)
                el.attrib["src"] = new_src
                if first_any_image is None:
                    first_any_image = new_src
                if first_local_image is None and new_src.startswith("/images/"):
                    first_local_image = new_src
        elif el.tag == "a":
            href = el.attrib.get("href", "").strip()
            if href:
                el.attrib["href"] = resolve_url(href, blogger_map, wh_rel_map, wh_name_map, stats)

        # Strip Blogger inline styles, classes, event handlers, and sizing attributes
        if isinstance(el.tag, str):
            for attr in (
                "style",
                "class",
                "id",
                "onblur",
                "onclick",
                "border",
                "width",
                "height",
                "data-original-width",
                "data-original-height",
                "imageanchor",
                "target",
                "rel",
            ):
                if el.tag == "iframe" and attr in ("width", "height"):
                    continue
                el.attrib.pop(attr, None)

    # Unwrap Blogger lightbox <a><img ...></a> when <a> points to an image and only wraps <img>
    for a in list(doc.xpath(".//a[img]")):
        href = a.attrib.get("href", "")
        children = [c for c in a if isinstance(c.tag, str)]
        text_outside = (a.text or "").strip() + "".join((c.tail or "").strip() for c in children)
        if len(children) == 1 and children[0].tag == "img" and not text_outside:
            is_img_href = any(
                ext in href.lower() for ext in (".jpg", ".jpeg", ".png", ".gif", ".webp", "/images/blogger/", "/images/000webhost/")
            )
            if is_img_href or href == children[0].attrib.get("src"):
                img = children[0]
                if href.startswith("/images/") and not img.attrib.get("src", "").startswith("/images/"):
                    img.attrib["src"] = href
                img.tail = a.tail
                parent = a.getparent()
                if parent is not None:
                    idx = list(parent).index(a)
                    parent.remove(a)
                    parent.insert(idx, img)

    # Unwrap <div class="separator"> (now <div>) and <center> / bare <span>
    for tag_name in ("div", "center", "span", "font"):
        for el in list(doc.xpath(f".//{tag_name}")):
            # Keep if it contains an iframe (like YouTube embed)
            if el.xpath(".//iframe"):
                continue
            el.drop_tag()

    # Preserve YouTube iframes as raw HTML blocks
    iframes = {}
    for idx, iframe in enumerate(list(doc.xpath(".//iframe"))):
        token = f"HUGO_IFRAME_TOKEN_{idx}"
        iframes[token] = lxml_html.tostring(iframe, encoding="unicode")
        p = lxml_html.Element("p")
        p.text = token
        parent = iframe.getparent()
        if parent is not None:
            pos = list(parent).index(iframe)
            parent.remove(iframe)
            parent.insert(pos, p)

    cleaned_html = lxml_html.tostring(doc, encoding="unicode")

    h = html2text.HTML2Text()
    h.body_width = 0
    h.unicode_snob = True
    h.protect_links = True
    h.wrap_links = False
    h.single_line_break = False

    md = h.handle(cleaned_html)
    md = md.replace(MORE_TOKEN, "\n<!--more-->\n")
    for token, iframe_html in iframes.items():
        md = md.replace(token, f"\n{iframe_html}\n")

    # Clean up excessive blank lines
    md = re.sub(r"\n{3,}", "\n\n", md).strip() + "\n"
    return md, (first_local_image or first_any_image)


def yaml_quote(val: str) -> str:
    """Safely quote a string for YAML frontmatter."""
    escaped = val.replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ")
    return f'"{escaped}"'


def parse_and_migrate():
    blogger_map, wh_rel_map, wh_name_map = copy_static_assets()
    stats = {"blogger_img": 0, "blogger_unmatched": 0, "wh_img": 0, "wh_unmatched": 0}

    # Clear old generated content if re-running
    for d in (CONTENT_POSTS, CONTENT_PAGES):
        if d.exists():
            shutil.rmtree(d)
        d.mkdir(parents=True, exist_ok=True)

    tree = ET.parse(FEED_PATH)
    root = tree.getroot()

    live_posts = 0
    draft_posts = 0
    live_pages = 0
    used_filenames: set[str] = set()

    for entry in root.findall("atom:entry", NS):
        etype = entry.findtext("blogger:type", default="", namespaces=NS)
        estatus = entry.findtext("blogger:status", default="", namespaces=NS)
        if etype not in ("POST", "PAGE"):
            continue
        if estatus not in ("LIVE", "DRAFT"):
            continue
        if etype == "PAGE" and estatus != "LIVE":
            continue

        title = (entry.findtext("atom:title", default="", namespaces=NS) or "Untitled").strip()
        published = (entry.findtext("atom:published", default="", namespaces=NS) or "").strip()
        updated = (entry.findtext("atom:updated", default="", namespaces=NS) or "").strip()
        bfilename = (entry.findtext("blogger:filename", default="", namespaces=NS) or "").strip()
        raw_content = entry.findtext("atom:content", default="", namespaces=NS) or ""
        categories = [
            c.attrib.get("term", "").strip()
            for c in entry.findall("atom:category", NS)
            if c.attrib.get("term", "").strip()
        ]

        md_body, featured_image = clean_html_and_extract_images(
            raw_content, blogger_map, wh_rel_map, wh_name_map, stats
        )

        # Build frontmatter
        fm_lines = [
            "---",
            f"title: {yaml_quote(title)}",
            f"date: {published}",
        ]
        if updated:
            fm_lines.append(f"lastmod: {updated}")

        if etype == "POST":
            is_draft = estatus == "DRAFT"
            if is_draft:
                fm_lines.append("draft: true")
                draft_posts += 1
            else:
                live_posts += 1

            # Extract slug and date prefix from blogger:filename e.g. /2010/08/origami-geeko.html
            m = re.match(r"^/(\d{4})/(\d{2})/([^/]+)\.html$", bfilename)
            if m:
                fn_year, fn_month, slug = m.groups()
                fm_lines.append(f"slug: {yaml_quote(slug)}")
                # Check if published UTC year/month differs from blogger:filename
                if published[:4] != fn_year or published[5:7] != fn_month:
                    fm_lines.append("aliases:")
                    fm_lines.append(f"  - {yaml_quote(bfilename)}")
            else:
                slug = slugify_tax(title) or f"post-{live_posts + draft_posts}"
                fm_lines.append(f"slug: {yaml_quote(slug)}")

            if categories:
                fm_lines.append("categories:")
                for cat in dict.fromkeys(categories):
                    fm_lines.append(f"  - {yaml_quote(cat)}")

            if featured_image:
                fm_lines.append(f"featured_image: {yaml_quote(featured_image)}")

            fm_lines.append('author: "Efstathios Iosifidis"')
            fm_lines.append("---")

            date_prefix = published[:10] if len(published) >= 10 else "1970-01-01"
            out_name = f"{date_prefix}-{slug}.md"
            idx = 2
            while out_name in used_filenames:
                out_name = f"{date_prefix}-{slug}-{idx}.md"
                idx += 1
            used_filenames.add(out_name)
            out_path = CONTENT_POSTS / out_name

        else:  # PAGE
            live_pages += 1
            slug = bfilename.rsplit("/", 1)[-1].replace(".html", "") or f"page-{live_pages}"
            fm_lines.append(f"url: {yaml_quote(bfilename)}")
            if featured_image:
                fm_lines.append(f"featured_image: {yaml_quote(featured_image)}")
            fm_lines.append("---")
            out_path = CONTENT_PAGES / f"{slug}.md"

        out_path.write_text("\n".join(fm_lines) + "\n\n" + md_body, encoding="utf-8")

    print(
        f"Migrated {live_posts} live posts, {draft_posts} drafts, {live_pages} pages.\n"
        f"Rewritten URLs: {stats['blogger_img']} Blogger images, {stats['wh_img']} 000webhost files.\n"
        f"Unmatched URLs: {stats['blogger_unmatched']} Blogger, {stats['wh_unmatched']} 000webhost."
    )


if __name__ == "__main__":
    parse_and_migrate()
