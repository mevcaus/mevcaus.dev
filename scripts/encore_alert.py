"""Render the encore alert's images from scripts/encore-alert.html.

The alert is a sample, not a real one: its listing, price, and store are
stand-ins. This renders it twice with Playwright at deviceScaleFactor 2:

- 668x378 CSS px as public/encore-alert.png (1336x756), the full size image
  behind the caption's link. The page shows it at most 668 CSS px wide, its
  drawn size, so it loads a WebP at 1x or 2x of that.
- 350 CSS px wide as public/encore-alert-phone.webp. On phones the wide
  alert shrinks to about half its size and its text can't be read, so they
  get the same alert in the HTML's phone layout instead.

Usage (from the repo root, needs scripts/requirements.txt and the Inter
font installed):
  python3 scripts/encore_alert.py
"""
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

SCRIPTS = Path(__file__).resolve().parent
PUBLIC = SCRIPTS.parent / "public"
HTML = SCRIPTS / "encore-alert.html"
WIDE = (668, 378)
WIDTHS = (668, 1336)
# The figure's width on a 390px phone (the page's 20px gutters on each
# side), so the phone image shows at 1x there. The HTML switches to its
# phone layout below 401px, and Projects.css caps the image at half its
# pixel width.
PHONE_WIDTH = 350


def has_inter(page) -> bool:
    """Whether Chromium can set text in Inter.

    Without Inter the alert would quietly render in a fallback font, and
    document.fonts.check() can't tell: Chromium answers true for a font
    that isn't there. So measure a line in Inter with a generic family
    behind it. One generic may itself be Inter, so try three; if Inter
    changes no width, it's missing.
    """
    return page.evaluate(
        """() => {
          const ctx = document.createElement('canvas').getContext('2d');
          const width = (font) => {
            ctx.font = `16px ${font}`;
            return ctx.measureText('encore OK Computer 0123456789').width;
          };
          return ['monospace', 'serif', 'sans-serif'].some(
            (generic) => width(`Inter, ${generic}`) !== width(generic),
          );
        }"""
    )


def render(page, width: int, height: int) -> Image.Image:
    page.set_viewport_size({"width": width, "height": height})
    page.goto(HTML.as_uri())
    page.evaluate("document.fonts.ready")
    # For the phone, the viewport is short, so the full page is just the alert.
    png = page.screenshot(full_page=True)
    return Image.open(io.BytesIO(png)).convert("RGB")


def save_webp(image: Image.Image, name: str) -> None:
    out = PUBLIC / name
    image.save(out, "WEBP", quality=80, method=6)
    print(f"{out.name}: {image.width}x{image.height}, {out.stat().st_size // 1024} KB")


def main() -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(device_scale_factor=2)
        if not has_inter(page):
            raise SystemExit("Inter isn't installed; the alert would render in a fallback font")
        wide = render(page, *WIDE)
        phone = render(page, PHONE_WIDTH, 100)
        browser.close()

    wide.save(PUBLIC / "encore-alert.png", optimize=True)
    print(f"encore-alert.png: {wide.width}x{wide.height}")
    for width in WIDTHS:
        height = round(wide.height * width / wide.width)
        save_webp(wide.resize((width, height), Image.LANCZOS), f"encore-alert-{width}.webp")
    save_webp(phone, "encore-alert-phone.webp")


if __name__ == "__main__":
    main()
