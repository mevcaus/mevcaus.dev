"""Make the encore screenshot's display sizes from the full PNG.

The page shows the screenshot at most 560 CSS px wide, so it loads a WebP
at 1x or 2x of that. The PNG stays as the full size image behind the link.

Usage (from the repo root, needs Pillow):
  python3 scripts/encore_alert.py
"""
from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"
SOURCE = PUBLIC / "shop-watch-alert.png"
WIDTHS = (560, 1120)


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


if __name__ == "__main__":
    main()
