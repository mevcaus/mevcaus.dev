"""Serve a built site the way Cloudflare Pages does and screenshot pages with Playwright.

Usage:
  python3 shoot.py BUILD_DIR OUT_DIR [PATH ...]

Defaults to the paths "/" and "/writing". Takes full-page screenshots at
1440x900 and 390x844 in dark and light themes, plus a top shot at 390x664
(an iPhone's first screen under Safari's toolbars), and prints any
console errors or failed requests. Exits 1 if there were console errors.
"""
import http.server
import os
import socketserver
import sys
import threading
from functools import partial
from pathlib import Path

from playwright.sync_api import sync_playwright

VIEWPORTS = {"desktop": (1440, 900), "mobile": (390, 844)}
THEMES = ("dark", "light")
IPHONE_FIRST_SCREEN = 664  # 390 wide, under Safari's toolbars


class PagesHandler(http.server.SimpleHTTPRequestHandler):
    # Like Cloudflare Pages: the file itself, then the path plus .html
    # (prerendered pages like /writing), then 404.html with status 404.
    # Older builds with no 404.html get index.html, as their catch-all did.
    def send_head(self):
        url = self.path.split("?", 1)[0].split("#", 1)[0]
        path = Path(self.translate_path(url))
        if url == "/" or path.is_file():
            pass
        elif path.with_name(path.name + ".html").is_file():
            self.path = url + ".html"
        elif (Path(self.directory) / "404.html").is_file():
            f = open(Path(self.directory) / "404.html", "rb")
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(os.fstat(f.fileno()).st_size))
            self.end_headers()
            return f
        else:
            self.path = "/index.html"
        return super().send_head()

    def log_message(self, *args):
        pass


def own_404(msg, page):
    # Chromium logs a page that answers 404 as a failed load. For an unknown
    # path that's the expected answer, not an error; any other file's 404 is.
    return "status of 404" in msg.text and msg.location.get("url") == page.url


def main():
    build = Path(sys.argv[1]).resolve()
    out = Path(sys.argv[2]).resolve()
    paths = sys.argv[3:] or ["/", "/writing"]
    out.mkdir(parents=True, exist_ok=True)

    handler = partial(PagesHandler, directory=str(build))
    socketserver.TCPServer.allow_reuse_address = True
    server = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    threading.Thread(target=server.serve_forever, daemon=True).start()

    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for theme in THEMES:
            for vp_name, (w, h) in VIEWPORTS.items():
                ctx = browser.new_context(viewport={"width": w, "height": h})
                ctx.add_init_script(f"localStorage.setItem('theme', '{theme}')")
                page = ctx.new_page()
                page.on("console", lambda m: m.type == "error" and not own_404(m, page) and errors.append(m.text))
                page.on("pageerror", lambda e: errors.append(str(e)))
                for route in paths:
                    page.goto(f"http://127.0.0.1:{port}{route}", wait_until="networkidle")
                    # Reveal animations wait for scroll; force them visible.
                    page.add_style_tag(content=".reveal{opacity:1!important;transform:none!important}")
                    # Lazy images never load in a full-page capture; load them now.
                    page.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; })")
                    page.wait_for_load_state("networkidle")
                    # A picture source that switched from lazy can still be
                    # undecoded, and a full-page capture then draws an empty
                    # box (the encore figure at 390). Wait for every decode.
                    page.evaluate("Promise.all([...document.images].map(i => i.decode().catch(() => null)))")
                    # The hero's route dot finishes about 2.5 s after load
                    # (RouteLine.css: 300 ms delay, 2 s travel, 240 ms
                    # arrive). Wait it out so every shot shows the end state.
                    page.wait_for_timeout(2800)
                    slug = route.strip("/").replace("/", "_") or "home"
                    base = out / f"{slug}-{vp_name}-{theme}"
                    page.screenshot(path=f"{base}-top.png")
                    page.screenshot(path=f"{base}-full.png", full_page=True)
                    print(f"saved {base}-top.png and -full.png")
                    if vp_name == "mobile":
                        # If the hero's email button drops below this, it's
                        # below the fold on a real iPhone.
                        page.set_viewport_size({"width": w, "height": IPHONE_FIRST_SCREEN})
                        iphone = out / f"{slug}-iphone-{theme}-top.png"
                        page.screenshot(path=str(iphone))
                        page.set_viewport_size({"width": w, "height": h})
                        print(f"saved {iphone}")
                ctx.close()
        browser.close()
    server.shutdown()

    if errors:
        print("CONSOLE ERRORS:")
        for e in sorted(set(errors)):
            print("  ", e)
        sys.exit(1)
    print("no console errors")


if __name__ == "__main__":
    main()
