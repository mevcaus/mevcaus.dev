# mevcaus.dev

My personal site. I'm Mev Causevic, a software engineering intern at Truckstop (BS in Computer Science, Boise State University, December 2026), looking for a new grad backend or full-stack role starting early 2027, anywhere in the US.

Live site: [mevcaus.dev](https://mevcaus.dev)

---

## About

This repo is the code for the site: my work, projects, writing, resume, and a way to reach me. It reads like a log. The only drawings are thin lines with stops: the route one feature took at Truckstop, and the load board decision.

## What's in it

- **Route line**: the Truckstop post draws the path one feature took, from Salesforce to Angular, as an ordered list styled in CSS. On narrow screens it folds into two rows that turn at the right edge. One dot travels it once, and it sits still under `prefers-reduced-motion`.
- **Diagram**: the load board decision is a small SVG fork (the path not taken is dashed), drawn by one component from a typed spec in `src/data/diagrams.ts`.
- **Writing**: posts at `/writing`, loaded with `React.lazy()` so the home page doesn't carry them.
- **Prerendered**: the build renders the home page, `/writing`, and each post to static HTML with their own titles and link previews, then React hydrates it. Pages show before the JS loads and read fine with JS off.
- **Themes**: light and dark, following the system setting until you pick one (saved in `localStorage`).
- **Phones**: one header fits a 320px screen without a hamburger menu, with 44px tap targets.
- **Accessibility**: semantic HTML, a skip link, visible focus, AA contrast in both themes, and the drawings still show in Windows High Contrast mode.
- **Contact**: the email address with a copy button, plus a form handled by [Formspree](https://formspree.io), so there's no backend.
- **Resume**: `/resume` redirects to `resume.pdf`.
- **Sharing**: JSON-LD, Open Graph and Twitter tags, and link preview images rendered from HTML, one for the site and one per post with its title (`scripts/og_image.py`).

## Decisions

- **Prerender, then hydrate.** The build writes every page to plain HTML (`scripts/prerender.mjs`), and `src/index.tsx` hydrates it instead of rendering from scratch. The page shows before the JS loads and still reads with JS off. The smoke test checks both.
- **The route is an `<ol>`.** The Truckstop post's route is an ordered list styled into a line, not an SVG, so a screen reader hears the eight stops in order.
- **The contact form keeps no React state for its fields.** It reads them with `FormData` on submit, so text typed before the JS loads is still what gets sent.
- **Post bodies are a `Record<PostSlug, PostBlock[]>`.** A post in the index with no body, or a body with no post, is a type error instead of a broken page.
- **Code in posts is plain files, highlighted at build time.** A post imports `src/data/snippets/*.java` with `?highlight`, and a small Vite plugin (`vite.config.ts`) runs Shiki on it. The browser gets colored HTML and never downloads a highlighter.
- **The drawings opt out of forced colors.** Windows High Contrast would erase the route's line and dot (they're backgrounds), so the route and the load board diagram set `forced-color-adjust: none` and draw in the user's system colors.
- **No router library.** Four pages don't need one. `src/routes.ts` turns a path into a typed route and `App.tsx` switches over it, so a new page that isn't rendered is a type error. `src/router.tsx` covers the rest: links that don't reload, Back and Forward, and a redirect. Dropping React Router took the gzipped main bundle from 69 KB to 57 KB.
- **Every list says `role="list"`.** The reset turns off list markers, and Safari then stops announcing a list as a list without it.

## Tech Stack

| Layer         | Technology                                             |
| ------------- | ------------------------------------------------------ |
| Framework     | [React 18](https://react.dev) (TypeScript)             |
| Routing       | Its own, one file (`src/router.tsx`)                   |
| Styling       | Vanilla CSS (custom properties, no utility frameworks)  |
| Typography    | IBM Plex Sans and Plex Mono, self-hosted (Fontsource)  |
| Contact Form  | [Formspree](https://formspree.io)                      |
| Build Tooling | [Vite](https://vite.dev)                               |

## Project Structure

```
mevcaus.dev/
├── src/
│   ├── data/            # The hero, jobs, projects, diagrams, and posts as typed data
│   │   └── snippets/    # The code shown in posts, as plain files
│   ├── sections/        # One component per page section, each with its CSS
│   ├── components/      # Shared pieces: header, route line, diagrams, contact form
│   ├── hooks/           # The theme, the tab title, and landing on a #section
│   ├── utils/           # Small pure helpers, each with its own tests
│   ├── styles/          # Tokens, shared controls, the log layout, the page rail
│   └── entry-server.tsx # The pages to prerender
├── scripts/             # Prerender, smoke test, diagram check, and the image makers
├── public/              # _redirects, resume.pdf, and images
└── .github/workflows/   # Lint, unit tests, build, and smoke test on every push
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 22 (see `.node-version`)
- npm (ships with Node)

### Installation

```bash
git clone https://github.com/mevcaus/mevcaus.dev.git
cd mevcaus.dev
npm install
```

### Development

```bash
npm start
```

Starts the Vite dev server at [http://localhost:5173](http://localhost:5173). The page hot-reloads on changes.

### Production Build

```bash
npm run build
```

Type checks the site and the Node files (`npm run typecheck`), then writes the bundle to `build/`, which is what Cloudflare Pages serves. `npm run preview` serves that build locally, though it answers unknown paths with `index.html` and status 200, where Cloudflare answers 404 (the smoke test below serves it like Cloudflare).

```bash
npm run lint
```

Runs ESLint with the TypeScript, React hooks, and jsx-a11y rules, then checks the diagrams (`scripts/check-diagrams.mjs`): each one fits a 320px phone, no label overlaps another label, a stop, or a line, and each label sits clearly nearer one line than any other, so it can't be read as the wrong line's.

```bash
npm test
```

Runs the unit tests (`src/**/*.test.ts`) with Node's built-in test runner. Node 22.18 and later run TypeScript directly, so the tests need no extra packages or build step. They cover the path matcher in `src/routes.ts` (each page, trailing slashes, bad slug encoding, unknown paths), the date helpers (every format the site prints, plus malformed dates and days that don't exist, like Feb. 29, 2026, which must throw), and the small helpers in `src/utils/`: keeping hyphenated words on one line, the links that close a project entry, and naming code blocks for screen readers.

```bash
npm run build && npm run smoke
```

Serves `build/` the way Cloudflare Pages does and loads it in Chromium with Playwright. It checks that every prerendered page hydrates in light and dark with no console errors and keeps its h1 and title, that the theme toggle still works when site storage is blocked, that the email copy button copies the address and says "Copied" for 2 seconds after the latest click, that each one renders with its CSS when JS is off, that unknown paths answer 404 and show the 404 page with the path and its own title, that every page names a 1200x630 link preview the build serves, that every redirect in `_redirects` lands on a file in the build and the old and published URLs (the resume, both posts, the Truckstop post's old address) still open, since the test server applies the exact-path rules in `_redirects` like Cloudflare, that the page rail only draws on the home page, that axe-core finds no accessibility violations on any prerendered page at 1440 and 390 wide in light and dark, that leaving a post restores the home title, and that text typed into the contact form before the JS loads is what gets sent (Formspree is stubbed). The first run needs `npx playwright install chromium`. It isn't part of the build, so Cloudflare never needs a browser. GitHub Actions runs lint, the unit tests, the build, and this test on every push and pull request (`.github/workflows/check.yml`).

## Featured Projects

| Project | Description | Stack |
| ------- | ----------- | ----- |
| [JavaDropbox](https://github.com/mevcaus/JavaDropbox) | Self-hosted file storage modeled on Dropbox: a Spring Boot REST API, PostgreSQL, and a React front end, with file versioning, signed share links, and an audit log. 700+ automated tests run in GitHub Actions. | Java, Spring Boot, Spring Security, PostgreSQL, React |
| [GoProxy](https://github.com/mevcaus/goproxy) | A Layer 7 HTTP load balancer in Go using only the standard library. Round-robin and least-connections routing, health checks, and lock-free counters with sync/atomic. | Go (standard library only) |
| Support assistant (Boise State OIT, internal tool) | A RAG assistant I built for Boise State's IT help desk, on my own, in about a month. I exported 20,000+ ServiceNow tickets, stripped personal info with a Python script, and set up a weekly refresh of the top 100 KB articles. It runs on Claude Sonnet 5, and about 20 coworkers use it. | Python, RAG, Claude Sonnet 5, ServiceNow, REST API |
| encore (private repo) | A Go service I wrote that watches about 300 Shopify listings and posts restock and price-drop alerts to Discord. It runs on a DigitalOcean droplet behind Caddy TLS with health checks, a dead-man switch, and scripted deploys and rollback. I'm rebuilding it as a self-serve product. | Go, DigitalOcean, Linux (systemd), Caddy, Discord API |

## Contact

- **Email:** [mev@mevcaus.dev](mailto:mev@mevcaus.dev)
- **Resume:** [mevcaus.dev/resume](https://mevcaus.dev/resume) (PDF)
- **GitHub:** [github.com/mevcaus](https://github.com/mevcaus)
- **LinkedIn:** [linkedin.com/in/mevcaus](https://www.linkedin.com/in/mevcaus)

## License

This project is open source and available under the [MIT License](LICENSE).