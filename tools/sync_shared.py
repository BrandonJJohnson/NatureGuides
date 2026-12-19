"""Build the site's pages from the guide datasets and shared files.

Run from the repo root after editing a dataset (data/*.js), anything in shared/, or
shared/site.json:

    python tools/sync_shared.py

Guide pages (one per data/<GuideId>.js listed in shared/site.json) are generated whole: each is
a small shell that loads, in order,
    data/<GuideId>.js          the guide's text, species and key (fields: GUIDES.md)
    photos/<GuideId>/photos.js PHOTOS + PHOTO_META, written by tools/update_photos.py
    shared/guide-app.js        renders the guide from the dataset (same code for every guide)
    shared/guide.js            site-wide features layered on top
    shared/nav.js              the site menu
and the shared styles shared/guide-base.css, nav.css and guide.css. Never edit a guide's
.html by hand: this script overwrites it.

The home page gets its guide cards from each dataset's "card" fields (species count computed);
other pages (iNaturalist Highlights ...) get the site menu. What is injected into those is
wrapped in <!--nd:begin NAME--> ... <!--nd:end NAME--> markers, so re-running is safe.

Every link to a local .css/.js file carries ?v=<content hash>, so visitors get a changed file
right away instead of a cached copy (GitHub Pages caches files for ~10 minutes).

To add a guide: python tools/new_guide.py (see GUIDES.md).
"""
import hashlib
import html
import json
import re
import os
import sys
import time
from pathlib import Path


def save(p, text):
    """Write via a temp file and swap it in, retrying: on Windows, antivirus or a
    running preview server can briefly lock large files."""
    tmp = p.with_name(p.name + ".tmp")
    tmp.write_text(text, encoding="utf-8", newline="")
    for attempt in range(10):
        try:
            os.replace(tmp, p)
            return
        except OSError:
            time.sleep(0.5 * (attempt + 1))
    tmp.unlink(missing_ok=True)
    raise OSError(f"could not write {p.name} (file locked?)")

ROOT = Path(__file__).resolve().parent.parent
SHARED = ROOT / "shared"
SITE = json.loads((SHARED / "site.json").read_text(encoding="utf-8"))


def versioned(path):
    """URL for a site file (path relative to the site root), versioned by its content so
    caches refresh when it changes."""
    digest = hashlib.sha1((ROOT / path).read_bytes()).hexdigest()[:10]
    return f"{path}?v={digest}"


def asset(name):
    return versioned(f"shared/{name}")


def css_link(name):
    return f'<link rel="stylesheet" href="{asset(name)}">'


def js_tag(name):
    return f'<script src="{asset(name)}"></script>'


LOCAL_ASSET = re.compile(r'(\s(?:src|href)=")((?!https?:|//|data:)[^"?#]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(")')


def stamp_versions(text):
    """Give every link to a local .css/.js file (e.g. a page's own assets/*.css) a ?v=hash."""
    def sub(m):
        if not (ROOT / m.group(2)).is_file():
            return m.group(0)
        return m.group(1) + versioned(m.group(2)) + m.group(3)
    return LOCAL_ASSET.sub(sub, text)


def block(name, content):
    return f"<!--nd:begin {name}-->{content}<!--nd:end {name}-->"


def strip_blocks(text):
    # "keep-" blocks replaced original markup, so they are refreshed in place instead.
    return re.sub(r"\n?<!--nd:begin ((?!keep-)[\w-]+)-->.*?<!--nd:end \1-->", "", text, flags=re.S)


def nav_html(current):
    esc = html.escape
    items = [f'<li><a href="{SITE["home"]}"{" class=\"nd-current\"" if current == SITE["home"] else ""}>Home</a></li>']
    for sec in SITE["sections"]:
        links = [i for i in sec["items"] if not i.get("hidden")]
        is_cur = any(i["href"] == current for i in sec["items"])
        extra = " nd-inat" if sec["label"].startswith("iNaturalist") else ""
        if len(links) == 1 and not links[0].get("desc"):
            i = links[0]
            cls = ' class="nd-current"' if is_cur else ""
            items.append(f'<li><a href="{i["href"]}"{cls}>{esc(sec["label"])}</a></li>')
            continue
        inner = "".join(
            f'<a href="{i["href"]}"{" class=\"nd-current\" aria-current=\"page\"" if i["href"] == current else ""}>'
            f'{esc(i["label"])}{"<small>" + esc(i["desc"]) + "</small>" if i.get("desc") else ""}</a>'
            for i in links
        )
        items.append(
            f'<li><details class="nd-drop{extra}{" nd-current" if is_cur else ""}">'
            f'<summary>{esc(sec["label"])}</summary><div class="nd-panel">{inner}</div></details></li>'
        )
    return (
        '<nav class="nd-nav" aria-label="Field guides">'
        '<div class="nd-nav-inner">'
        f'<a class="nd-brand" href="{SITE["home"]}">{esc(SITE["brand"])}</a>'
        '<button class="nd-toggle" type="button" aria-expanded="false" aria-controls="nd-menu">Menu</button>'
        f'<ul class="nd-menu" id="nd-menu">{"".join(items)}</ul>'
        "</div></nav>"
    )


def insert_after_body(text, content):
    m = re.search(r"<body[^>]*>", text)
    if not m:
        raise ValueError("no <body>")
    return text[: m.end()] + "\n" + content + text[m.end():]


def insert_before_head_end(text, content):
    i = text.find("</head>")
    if i < 0:
        raise ValueError("no </head>")
    return text[:i] + "\n" + content + text[i:]


TEMPLATES_JS_HEAD = (
    "/* Generated by tools/sync_shared.py from shared/guide-templates.html: edit that file, not\n"
    "   this one. Every guide page loads this before shared/guide-app.js; it adds the page's\n"
    "   <template>s to the document. (A script rather than the .html file itself, because a page\n"
    "   opened straight from disk can't fetch another file; this way browsers also cache one copy\n"
    "   for all the guides.) */\n"
)


def write_templates_js():
    """shared/guide-templates.js: the templates file wrapped in a script that adds it to the page."""
    markup = (SHARED / "guide-templates.html").read_text(encoding="utf-8")
    markup = re.sub(r"<!--.*?-->", "", markup, flags=re.S)          # comments are for editors only
    markup = re.sub(r"\n\s*\n+", "\n", markup).strip()
    js = (TEMPLATES_JS_HEAD
          + "(function () {\n  var box = document.createElement('div');\n"
          + "  box.innerHTML = " + json.dumps(markup, ensure_ascii=False).replace("</", "<\\/") + ";\n"
          + "  box.querySelectorAll('template').forEach(function (t) { document.head.appendChild(t); });\n})();\n")
    p = SHARED / "guide-templates.js"
    if not p.exists() or p.read_text(encoding="utf-8") != js:
        save(p, js)


def guide_page(data, item):
    """The whole page of a guide. It is only a shell: shared/guide-app.js renders the guide from
    data/<id>.js into #nd-app, using the <template>s of shared/guide-templates.html (loaded,
    like the datasets, as a script: shared/guide-templates.js). Nothing guide-specific is
    written here but the <head> text."""
    esc = html.escape
    gid = data["id"]
    photos_js = f"photos/{gid}/photos.js"
    scripts = ([f"data/{gid}.js"] + ([photos_js] if (ROOT / photos_js).is_file() else [])
               + ["shared/guide-templates.js", "shared/guide-app.js", "shared/guide.js", "shared/nav.js"])
    lines = [
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '<meta charset="UTF-8">',
        '<meta name="viewport" content="width=device-width,initial-scale=1.0">',
        f"<title>{esc(data.get('pageTitle') or data['title'])}</title>",
        f'<meta name="description" content="{esc(data.get("description", ""))}">',
        *(css_link(n) for n in ("guide-base.css", "nav.css", "guide.css")),
        "</head>",
        "<body>",
        f"<!-- Generated by tools/sync_shared.py from data/{gid}.js: edit that file, not this one. -->",
        nav_html(item["href"]),
        '<div id="nd-app"><noscript><p style="padding:2rem;text-align:center">'
        "This identification key needs JavaScript turned on.</p></noscript></div>",
        *(f'<script src="{versioned(src)}"></script>' for src in scripts),
        "</body>",
        "</html>",
    ]
    return "\n".join(lines) + "\n"


def guide_card(data, item):
    """Home-page card for a guide, from the dataset's "card" fields."""
    esc = html.escape
    card, gid = data.get("card") or {}, data["id"]
    cover = card.get("cover")
    img = f"photos/{gid}/{cover}.jpg"
    glyph = (f'<img src="{img}" alt="{esc(data["species"][cover]["name"])}" loading="lazy">'
             if cover in data["species"] and (ROOT / img).is_file() else "")
    return f"""
    <a class="guide-card" href="{item["href"]}">
      <div class="card-glyph">{glyph}</div>
      <div class="card-body">
        <div class="card-eyebrow">Field Key · {len(data["species"])} Species</div>
        <h2 class="card-name">{esc(card.get("title") or data["title"])}</h2>
        <p class="card-desc">{card.get("description", "")}</p>
        <span class="card-cta">Open the key</span>
      </div>
    </a>
"""


def home_cards(text, guides):
    """Replace the home page's guide cards with ones generated from the datasets."""
    cards = block("keep-guide-cards", "".join(guide_card(d, i) for d, i in guides) + "  ")
    if "nd:begin keep-guide-cards" in text:
        return re.sub(r"<!--nd:begin keep-guide-cards-->.*?<!--nd:end keep-guide-cards-->",
                      lambda m: cards, text, count=1, flags=re.S)
    # First run: replace the hand-written cards in the first grid.
    m = re.search(r'<div class="guide-grid">(.*?)</div>\s*<h2 class="section-title"', text, flags=re.S)
    if not m:
        raise ValueError("home page guide grid not found")
    return text[: m.start(1)] + cards + "\n  " + text[m.end(1):]


def patch_plain(text, current):
    head = block("head", css_link("nav.css"))
    text = insert_before_head_end(text, head)
    text = insert_after_body(text, block("nav", nav_html(current)))
    script = block("script", js_tag("nav.js"))
    i = text.rfind("</body>")
    return (text[:i] + "\n" + script + text[i:]) if i >= 0 else text + "\n" + script


def main():
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import guide_data

    items = [i for s in SITE["sections"] for i in s["items"]]
    guides, others = [], [SITE["home"]]
    for item in items:
        if (ROOT / "data" / (Path(item["href"]).stem + ".js")).is_file():
            guides.append((guide_data.load(Path(item["href"]).stem), item))
        else:
            others.append(item["href"])
    bad = False
    for data, item in guides:
        for msg in guide_data.problems(data):
            print(f"{data['id']}: {msg}"); bad = True
    if bad:
        print("fix the datasets above (python tools/guide_data.py lists the problems), then re-run")
        return 1
    write_templates_js()             # before the pages, whose links carry its content hash
    for data, item in guides:
        p = ROOT / item["href"]
        out = guide_page(data, item)
        if not p.exists() or p.read_text(encoding="utf-8") != out:
            save(p, out)
        print("guide ", p.name)
    for href in others:
        p = ROOT / href
        if not p.exists():
            print("skip (missing)", href); continue
        src = p.read_text(encoding="utf-8")
        text = strip_blocks(src)
        if href == SITE["home"]:
            text = home_cards(text, guides)
        out = stamp_versions(patch_plain(text, href))
        if out != src:
            save(p, out)
        print("page  ", p.name)


if __name__ == "__main__":
    sys.exit(main())
