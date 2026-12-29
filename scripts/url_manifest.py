"""Guard the site's public URLs, so a rebuild or redesign never breaks inbound links.

    uv run python scripts/url_manifest.py check site      # after `zensical build`
    uv run python scripts/url_manifest.py write site      # after publishing a post: add its URLs

`url_manifest.json` lists every public page, feed and file in the built site, each page's
heading anchors, each redirect stub's target and the feed dates. `check` fails when any of
them is gone or changed, when the feed shrinks, or when a page's social card is missing.
New URLs are reported but allowed, so drafts leaking into a build are easy to spot. `write`
only adds to the manifest, so it can never accept a lost URL.
"""

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree

MANIFEST = Path(__file__).with_name("url_manifest.json")
# Theme assets carry content hashes and change on every theme release; they are not inbound link targets.
IGNORED = re.compile(r"^(assets/(javascripts|stylesheets|images/social)/|search|redirect\.json|rss\.xsl|tags\.json|js/)")
# Listing pages: their excerpts, and so their heading ids, move to the next page with every new post.
LISTINGS = ("blog/index.html", "blog/archive/", "blog/page/", "blog/category/", "404")
REDIRECT = re.compile(r'<meta http-equiv="refresh" content="0; url=([^"]+)"')
# Inbound links can point at any heading, or at a section that takes over a heading's id.
HEADING_ID = re.compile(r'<(?:h[1-6]|section)[^>]*\bid="([^"]+)"')
CANONICAL = re.compile(r'<link rel="canonical" href="([^"]+)"')
OG_IMAGE = re.compile(r'<meta property="og:image" content="([^"]+)"')


def scan(site: Path) -> tuple[dict, list[str]]:
    """The manifest entries for a built site, and its pages without a social card."""
    files, redirects, anchors, canonical, no_card = [], {}, {}, {}, []
    for path in sorted(site.rglob("*")):
        rel = path.relative_to(site).as_posix()
        if not path.is_file() or IGNORED.match(rel):
            continue
        files.append(rel)
        if path.suffix != ".html":
            continue
        html = path.read_text(errors="replace")
        if m := REDIRECT.search(html):
            redirects[rel] = m.group(1)
            continue
        if m := CANONICAL.search(html):
            canonical[rel] = m.group(1)
            card = OG_IMAGE.search(html)
            if not card or not (site / urlparse(card.group(1)).path.lstrip("/")).is_file():
                no_card.append(rel)
        if not rel.startswith(LISTINGS) and (ids := sorted(set(HEADING_ID.findall(html)) - {"__comments"})):
            anchors[rel] = ids
    sitemap = sorted(
        loc.text
        for loc in ElementTree.parse(site / "sitemap.xml").iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")
    )
    feed = {item["url"]: item["date_published"] for item in json.loads((site / "feed_json_created.json").read_text())["items"]}
    manifest = {"files": files, "redirects": redirects, "canonical": canonical, "sitemap": sitemap, "anchors": anchors, "feed": feed}
    return manifest, no_card


def check(old: dict, new: dict) -> list[str]:
    errors = [f"missing file: {f}" for f in sorted(set(old["files"]) - set(new["files"]))]
    errors += [f"missing sitemap entry: {u}" for u in sorted(set(old["sitemap"]) - set(new["sitemap"]))]
    for key in ("redirects", "canonical"):
        errors += [
            f"{key} changed for {page}: {target} -> {new[key].get(page)}"
            for page, target in old[key].items()
            if new[key].get(page) != target
        ]
    if len(new["feed"]) < len(old["feed"]):
        errors.append(f"feed has {len(new['feed'])} items, was {len(old['feed'])}")
    # A feed item whose date moves shows up as new again in subscribers' readers.
    errors += [
        f"feed date changed for {url}: {date} -> {new['feed'][url]}"
        for url, date in old["feed"].items()
        if url in new["feed"] and new["feed"][url] != date
    ]
    for page, ids in old["anchors"].items():
        if gone := sorted(set(ids) - set(new["anchors"].get(page, []))):
            errors.append(f"missing anchors on {page}: {', '.join(gone)}")
    return errors


def merge(old: dict, new: dict) -> dict:
    """The old manifest plus everything new."""
    merged = {key: sorted(set(old[key]) | set(new[key])) for key in ("files", "sitemap")}
    for key in ("redirects", "canonical", "feed"):
        merged[key] = old[key] | new[key]
    merged["anchors"] = {
        page: sorted(set(old["anchors"].get(page, [])) | set(new["anchors"].get(page, [])))
        for page in sorted(old["anchors"].keys() | new["anchors"].keys())
    }
    return merged


def main() -> int:
    command, site = sys.argv[1], Path(sys.argv[2])
    new, no_card = scan(site)
    old = json.loads(MANIFEST.read_text())
    if command == "write":
        MANIFEST.write_text(json.dumps(merge(old, new), indent=1) + "\n")
        return 0
    for f in sorted(set(new["files"]) - set(old["files"])):
        print(f"new file: {f}")
    errors = check(old, new) + [f"no social card for {page}" for page in no_card]
    for e in errors:
        print(f"ERROR {e}")
    print(f"{len(old['files'])} files, {len(old['anchors'])} pages checked: {len(errors)} errors")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
