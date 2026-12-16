"""Make the encore alert's display sizes from the full PNG.

The PNG is a sample alert, not a real one: scripts/encore-alert.html drawn
at 668x378 with deviceScaleFactor 2 (1336x756). Its listing, price, and
store are stand-ins.

The page shows the screenshot at most 560 CSS px wide, so it loads a WebP
at 1x or 2x of that. The PNG stays as the full size image behind the link.

On phones the whole alert shrinks to about a quarter of its size and its
text can't be read, so phones get a crop instead: the alert's price,
store, and stock lines, at the PNG's own resolution.

Usage (from the repo root, needs Pillow):
  python3 scripts/encore_alert.py
"""
from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"
SOURCE = PUBLIC / "encore-alert.png"
WIDTHS = (560, 1120)
# (left, top, right, bottom) in the PNG: from the alert's green edge to the
# end of the stock line, and from above the price line to below the stock
# line. Starting higher would take in the empty band beside the thumbnail.
PHONE_CROP = (124, 335, 790, 470)


def main() -> None:
    image = Image.open(SOURCE)
    # Dropping alpha is only safe while the PNG is fully opaque.
    if "A" in image.getbands() and image.getchannel("A").getextrema() != (255, 255):
        raise SystemExit(f"{SOURCE.name} has transparent pixels; keep alpha")
    image = image.convert("RGB")
    for width in WIDTHS:
        height = round(image.height * width / image.width)
        out = PUBLIC / f"encore-alert-{width}.webp"
        image.resize((width, height), Image.LANCZOS).save(
            out, "WEBP", quality=80, method=6
        )
        print(f"{out.name}: {width}x{height}, {out.stat().st_size // 1024} KB")
    crop = image.crop(PHONE_CROP)
    out = PUBLIC / "encore-alert-phone.webp"
    crop.save(out, "WEBP", quality=80, method=6)
    print(f"{out.name}: {crop.width}x{crop.height}, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
