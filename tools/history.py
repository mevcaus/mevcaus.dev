"""Save one version of the site to the version history Mev browses.

Usage:
  python3 history.py LABEL COMMIT SHOTS_DIR "SUMMARY" [PREVIEW_URL]

  LABEL        e.g. "Cycle 7"
  COMMIT       the commit on `loop` this version was built from
  SHOTS_DIR    the output folder from shoot.py for this build
  SUMMARY      one plain sentence on what changed
  PREVIEW_URL  optional. If left out, the script waits (up to 5 minutes)
               for the Cloudflare Pages check on COMMIT and uses the
               per-commit preview link from it.

Writes small JPEGs to history/<date>-<commit>/ (desktop full page, mobile
top of page) and adds an entry at the top of HISTORY.md. Run it from the
root of the loop-state checkout.
"""
import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from PIL import Image

REPO_API = "https://api.github.com/repos/mevcaus/mevcaus.dev"
MARKER = "<!-- entries -->"


def cloudflare_preview(commit, wait_s=300):
    deadline = time.time() + wait_s
    while True:
        try:
            out = subprocess.run(
                ["curl", "-s", f"{REPO_API}/commits/{commit}/check-runs"],
                capture_output=True, text=True, timeout=30,
            ).stdout
            for run in json.loads(out).get("check_runs", []):
                if "Cloudflare" not in run.get("name", ""):
                    continue
                if run.get("status") == "completed":
                    if run.get("conclusion") != "success":
                        return None, "Cloudflare build failed for this commit"
                    summary = (run.get("output") or {}).get("summary") or ""
                    links = re.findall(r"href='([^']+)'", summary)
                    if links:
                        return links[0], None
        except Exception:
            pass
        if time.time() > deadline:
            return None, "preview link not ready yet (see the Cloudflare check on the commit)"
        time.sleep(15)


def save_jpeg(src, dst, width):
    img = Image.open(src).convert("RGB")
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    img.save(dst, "JPEG", quality=62, optimize=False, progressive=True)


def main():
    label, commit, shots, summary = sys.argv[1:5]
    preview = sys.argv[5] if len(sys.argv) > 5 else None
    shots = Path(shots)
    commit = commit[:7]

    note = None
    if not preview:
        preview, note = cloudflare_preview(commit)

    # HISTORY_TIME (YYYY-MM-DD HH:MM, Denver) overrides the time, for backfills.
    when = os.environ.get("HISTORY_TIME")
    tz = ZoneInfo("America/Denver")
    now = datetime.strptime(when, "%Y-%m-%d %H:%M").replace(tzinfo=tz) if when else datetime.now(tz)
    folder = Path("history") / f"{now:%Y-%m-%d-%H%M}-{commit}"
    folder.mkdir(parents=True, exist_ok=True)
    save_jpeg(shots / "home-desktop-dark-full.png", folder / "desktop.jpg", 480)
    save_jpeg(shots / "home-mobile-dark-top.png", folder / "mobile.jpg", 390)

    link = f"[Open this version live]({preview})" if preview else f"Preview: {note}"
    entry = (
        f"## {label} · {now:%b %-d, %-I:%M %p} · `{commit}`\n\n"
        f"{summary}\n\n{link}\n\n"
        f'<img src="{folder}/desktop.jpg" width="480" alt="{label} desktop, full page"> '
        f'<img src="{folder}/mobile.jpg" width="195" alt="{label} mobile, top of page">\n'
    )

    hist = Path("HISTORY.md")
    text = hist.read_text()
    text = text.replace(MARKER, MARKER + "\n\n" + entry, 1)
    hist.write_text(text)
    print(f"added {label} to HISTORY.md ({preview or note})")


if __name__ == "__main__":
    main()
