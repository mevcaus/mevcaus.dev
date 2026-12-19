"""Render the 1200x630 link previews: scripts/og-image.html to
public/og-image.png, and scripts/og-post.html once per post in
src/data/postIndex.ts to public/og/<slug>.png.

Needs Python Playwright with Chromium, Pillow, Node 22 (it reads the posts
from the TypeScript source), and node_modules for the fonts. Run from the
repo root: python3 scripts/og_image.py
"""
import json
import subprocess
from pathlib import Path

from PIL import Image
from PIL.PngImagePlugin import PngInfo
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

# Each post's title and the shared lead and degree, from the TypeScript
# the site is built from.
POSTS_JS = """
import { POST_INDEX } from './src/data/postIndex.ts';
import { CARD_LEAD, CARD_DEGREE } from './src/data/contact.ts';
const posts = POST_INDEX.map((post) => ({ slug: post.slug, title: post.title, lead: CARD_LEAD, degree: CARD_DEGREE }));
console.log(JSON.stringify({ degree: CARD_DEGREE, posts }));
"""


def card_text():
    result = subprocess.run(
        ["node", "--input-type=module", "-e", POSTS_JS],
        cwd=ROOT, capture_output=True, text=True, check=True,
    )
    return json.loads(result.stdout)


def shoot(page, out, text=None):
    """Screenshots the card to out. Each key and value in text is saved in
    the PNG, so src/data/linkPreview.test.ts can tell when a committed card
    no longer says what the site says."""
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(300)
    overflow = page.evaluate(
        "() => { const f = document.querySelector('.frame'); return f.scrollHeight - f.clientHeight; }"
    )
    if overflow > 0:
        raise SystemExit(f"{out.name}: the card's text runs {overflow}px past its frame")
    out.parent.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(out))
    info = PngInfo()
    for key, value in (text or {}).items():
        info.add_text(key, value)
    # A few flat colors: 64 palette entries keep the edges smooth at about a
    # quarter of the size. Octree keeps the accent exact, where the default
    # (median cut) shifted the mark's blue dot.
    image = Image.open(out).quantize(colors=64, method=Image.Quantize.FASTOCTREE)
    image.save(out, optimize=True, pnginfo=info)


with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630})

    text = card_text()

    page.goto((ROOT / "scripts" / "og-image.html").as_uri())
    page.evaluate("(degree) => { document.getElementById('degree').textContent = degree; }", text["degree"])
    shoot(page, PUBLIC / "og-image.png", {"Degree": text["degree"]})

    for post in text["posts"]:
        page.goto((ROOT / "scripts" / "og-post.html").as_uri())
        # The role starts its own line, as on the home card.
        page.evaluate(
            """(post) => {
              document.getElementById('title').textContent = post.title;
              document.getElementById('lead').textContent = post.lead.replace('. ', '.\\n');
              document.getElementById('degree').textContent = post.degree;
            }""",
            post,
        )
        shoot(page, PUBLIC / "og" / f"{post['slug']}.png", {"Title": post["title"], "Lead": post["lead"], "Degree": post["degree"]})

    browser.close()
