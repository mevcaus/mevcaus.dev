"""Render scripts/og-image.html to public/og-image.png (1200x630).

Needs Python Playwright with Chromium, Pillow, and node_modules for the
fonts. Run from the repo root: python3 scripts/og_image.py
"""
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.goto((ROOT / "scripts" / "og-image.html").as_uri())
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(300)
    out = ROOT / "public" / "og-image.png"
    page.screenshot(path=str(out))
    browser.close()

# A few flat colors: 64 palette entries keep the edges smooth at about a
# quarter of the size.
Image.open(out).quantize(colors=64).save(out, optimize=True)
