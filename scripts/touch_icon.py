"""Render the home screen icons from public/favicon.svg: its light colors
on the page's paper, as public/apple-touch-icon.png (180px, for iOS) and
public/icon-192.png and public/icon-512.png (manifest.json, for Android).

Needs scripts/requirements.txt. Run from the repo root:
python3 scripts/touch_icon.py
"""
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

# --bg in light (tokens.css). The favicon draws its light colors unless
# the system is dark, and the page renders with a light scheme here.
PAPER = "#f7f7f5"

# The favicon's art spans x 2 to 29 and y 3 to 30 of its 32-unit box, so
# cropping the box to it centers the mark. It fills 58% of the square, so
# its farthest point is 0.36 of the width from the center: inside Android's
# maskable safe circle (0.4), and iOS's rounded corners leave it whole.
VIEW_BOX = "2 3 27 27"
MARK = 0.58

SIZES = {"apple-touch-icon.png": 180, "icon-192.png": 192, "icon-512.png": 512}


def main():
    svg = (PUBLIC / "favicon.svg").read_text()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(color_scheme="light")
        for name, size in SIZES.items():
            mark = round(size * MARK)
            page.set_viewport_size({"width": size, "height": size})
            page.set_content(
                f"""<body style="margin:0;width:{size}px;height:{size}px;
                display:grid;place-items:center;background:{PAPER}">
                <div style="width:{mark}px;height:{mark}px">{svg}</div></body>"""
            )
            page.eval_on_selector(
                "svg",
                "(s, box) => { s.setAttribute('viewBox', box); s.style.width = s.style.height = '100%'; }",
                VIEW_BOX,
            )
            page.screenshot(path=PUBLIC / name)
            print(f"wrote public/{name}")
        browser.close()


if __name__ == "__main__":
    main()
