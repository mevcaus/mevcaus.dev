# mevcaus.dev

My personal site. I'm Mev Causevic, a software engineering intern at Truckstop (BS in Computer Science, Boise State University, December 2026), looking for a new grad backend or full-stack role starting early 2027.

Live site: [mevcaus.dev](https://mevcaus.dev)

---

## About

This repo is the code for the site: my work, projects, writing, resume, and a way to reach me. It reads like a log. The only drawings are thin lines with stops that show how data moves through things I've built.

## What's in it

- **Route line**: the hero draws the path one Truckstop feature took, from Salesforce to Angular, as an ordered list styled in CSS. One dot travels it once, and it sits still under `prefers-reduced-motion`.
- **Project diagrams**: each project has a small SVG of how it works, drawn by one component from typed specs in `src/data/diagrams.ts`.
- **Writing**: posts at `/writing`, loaded with `React.lazy()` so the home page doesn't carry them.
- **Prerendered**: the build renders the home page, `/writing`, and each post to static HTML with their own titles and link previews, then React hydrates it. Pages show before the JS loads and read fine with JS off.
- **Themes**: light and dark, following the system setting until you pick one (saved in `localStorage`).
- **Phones**: one header fits a 320px screen without a hamburger menu, with 44px tap targets.
- **Accessibility**: semantic HTML, a skip link, visible focus, AA contrast in both themes, and the drawings still show in Windows High Contrast mode.
- **Contact**: the email address with a copy button, plus a form handled by [Formspree](https://formspree.io), so there's no backend.
- **Resume**: `/resume` redirects to `resume.pdf`.
- **Sharing**: JSON-LD, Open Graph and Twitter tags, and a link preview image rendered from HTML (see `scripts/`).

## Decisions

- **Prerender, then hydrate.** The build writes every page to plain HTML (`scripts/prerender.mjs`), and `src/index.tsx` hydrates it instead of rendering from scratch. The page shows before the JS loads and still reads with JS off. The smoke test checks both.
- **The route is an `<ol>`.** The hero's route is an ordered list styled into a line, not an SVG, so a screen reader hears the eight stops in order.
- **The contact form keeps no React state for its fields.** It reads them with `FormData` on submit, so text typed before the JS loads is still what gets sent.
- **Post bodies are a `Record<PostSlug, PostBlock[]>`.** A post in the index with no body, or a body with no post, is a type error instead of a broken page.
- **The drawings opt out of forced colors.** Windows High Contrast would erase the route's line and dot (they're backgrounds), so the route and the diagrams set `forced-color-adjust: none` and draw in the user's system colors.
- **Every list says `role="list"`.** The reset turns off list markers, and Safari then stops announcing a list as a list without it.

## Tech Stack

| Layer         | Technology                                             |
| ------------- | ------------------------------------------------------ |
| Framework     | [React 18](https://react.dev) (TypeScript)             |
| Routing       | [React Router v7](https://reactrouter.com)             |
| Styling       | Vanilla CSS (custom properties, no utility frameworks)  |
| Typography    | IBM Plex Sans and Plex Mono, self-hosted (Fontsource)  |
| Contact Form  | [Formspree](https://formspree.io)                      |
| Build Tooling | [Vite](https://vite.dev)                               |

## Project Structure

```
mevcaus.dev/
├── index.html                  # HTML shell with SEO, OG, and JSON-LD
├── vite.config.ts              # Vite config (builds to build/ for Cloudflare Pages)
├── eslint.config.js            # ESLint: TypeScript, React hooks, and jsx-a11y rules
├── .node-version               # Node version Cloudflare builds with
├── .github/workflows/check.yml # Lint, build, and smoke test on every push
├── public/
│   ├── _redirects              # SPA fallback and /resume redirect to the PDF
│   ├── resume.pdf              # Resume (linked from the header and hero)
│   ├── og-image.png            # Open Graph preview image
│   ├── favicon.svg             # Site favicon
│   ├── manifest.json           # Web app manifest
│   ├── robots.txt              # Crawler rules
│   ├── encore-alert-*.webp     # encore alert screenshot at 1x and 2x
│   └── encore-alert.png        # The same screenshot, full size
├── src/                        # Each component or section keeps its CSS next to it
│   ├── components/
│   │   ├── SiteHeader.tsx      # Header with the route glyph and nav
│   │   ├── RouteLine.tsx       # The hero's route line
│   │   ├── marks/              # Small SVG drawings (route glyph, project diagrams)
│   │   ├── ContactForm.tsx     # Formspree contact form
│   │   ├── CopyButton.tsx      # Copies the email address
│   │   ├── ThemeToggle.tsx     # Dark/light mode switch
│   │   └── Footer.tsx          # Site footer
│   ├── sections/
│   │   ├── Hero.tsx            # Name, role, Truckstop proof, contact
│   │   ├── Work.tsx            # Jobs, education, and stack as a log
│   │   ├── Projects.tsx        # Projects with diagrams and decisions
│   │   ├── Contact.tsx         # Email, links, and the form
│   │   ├── WritingList.tsx     # /writing post list
│   │   └── WritingPost.tsx     # /writing/:slug post page
│   ├── hooks/
│   │   ├── useTheme.ts         # Theme state + system preference sync
│   │   └── useHashScroll.ts    # Lands /#section links after the first render
│   ├── data/
│   │   ├── contact.ts          # Email, resume, GitHub, and LinkedIn links
│   │   ├── experience.ts       # Jobs, education, and stack
│   │   ├── projects.ts         # Projects
│   │   ├── diagrams.ts         # Project diagram specs
│   │   ├── posts.ts            # Blog posts
│   │   └── route.ts            # The route line's stops
│   ├── utils/
│   │   ├── date.ts             # Date formatting
│   │   └── date.test.ts        # Its unit tests (npm test)
│   ├── styles/
│   │   ├── tokens.css          # Colors, type steps, spacing
│   │   ├── controls.css        # Shared buttons and links
│   │   ├── log.css             # The two column log layout
│   │   ├── rail.css            # The page rail (its stops alone below 1200px)
│   │   └── section.css         # Home sections and their headings
│   ├── App.tsx                 # Root component with Suspense routing
│   ├── entry-server.tsx        # The pages to prerender, for the build
│   ├── NotFound.tsx            # 404 page
│   └── index.css               # CSS reset, base, and print styles
├── scripts/
│   ├── og-image.html           # The link preview image, as a page
│   ├── og_image.py             # Renders it to public/og-image.png
│   ├── encore_alert.py         # Makes the encore WebPs from the PNG
│   ├── highlight.mjs           # Highlights code for posts with Shiki
│   ├── prerender.mjs           # Renders each page to HTML after vite build
│   ├── smoke.mjs               # Checks the built site in a real browser
│   └── check-diagrams.mjs      # Checks the project diagrams' labels fit
├── tsconfig.json               # TypeScript for the site (browser)
├── tsconfig.node.json          # TypeScript for vite.config.ts and scripts (Node)
├── tsconfig.test.json          # TypeScript for the unit tests (Node)
└── package.json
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

Type checks the site and the Node files (`npm run typecheck`), then writes the bundle to `build/`, which is what Cloudflare Pages serves. `npm run preview` serves that build locally.

```bash
npm run lint
```

Runs ESLint with the TypeScript, React hooks, and jsx-a11y rules, then checks that every project diagram fits a 320px phone and no label overlaps another label, a stop, or a line.

```bash
npm test
```

Runs the unit tests (`src/**/*.test.ts`) with Node's built-in test runner. Node 22.18 and later run TypeScript directly, so the tests need no extra packages or build step. Right now they cover the date helpers: every format the site prints, plus malformed dates and days that don't exist (like Feb. 29, 2026), which must throw.

```bash
npm run build && npm run smoke
```

Serves `build/` the way Cloudflare Pages does and loads it in Chromium with Playwright. It checks that every prerendered page hydrates in light and dark with no console errors and keeps its h1, that the theme toggle still works when site storage is blocked, that each one renders with its CSS when JS is off, that unknown paths get the 404 page, that the page rail only draws on the home page, that leaving a post restores the home title, and that text typed into the contact form before the JS loads is what gets sent (Formspree is stubbed). The first run needs `npx playwright install chromium`. It isn't part of the build, so Cloudflare never needs a browser. GitHub Actions runs lint, the unit tests, the build, and this test on every push and pull request (`.github/workflows/check.yml`).

## Featured Projects

| Project | Description | Stack |
| ------- | ----------- | ----- |
| [JavaDropbox](https://github.com/mevcaus/JavaDropbox) | Self-hosted file storage modeled on Dropbox: a Spring Boot REST API, PostgreSQL, and a React front end, with file versioning, signed share links, and an audit log. 700+ automated tests run in GitHub Actions. | Java, Spring Boot, Spring Security, PostgreSQL, React |
| [GoProxy](https://github.com/mevcaus/goproxy) | A Layer 7 HTTP load balancer in Go using only the standard library. Round-robin and least-connections routing, health checks, and lock-free counters with sync/atomic. | Go (standard library only) |
| encore (private repo) | A Go service I wrote that watches about 300 Shopify listings and posts restock and price-drop alerts to Discord. It runs on a DigitalOcean droplet behind Caddy TLS with health checks, a dead-man switch, and scripted deploys and rollback. I'm rebuilding it as a self-serve product. | Go, DigitalOcean, Linux (systemd), Caddy, Discord API |
| Support assistant (Boise State OIT, internal tool) | A RAG assistant I built for Boise State's IT help desk, on my own, in about a month. I exported 20,000+ ServiceNow tickets, stripped personal info with a Python script, and set up a weekly refresh of the top 100 KB articles. It runs on Claude Sonnet 5, and about 20 coworkers use it. | Python, RAG, Claude Sonnet 5, ServiceNow, REST API |

## Contact

- **Email:** [mev@mevcaus.dev](mailto:mev@mevcaus.dev)
- **LinkedIn:** [linkedin.com/in/mevcaus](https://www.linkedin.com/in/mevcaus)
- **GitHub:** [github.com/mevcaus](https://github.com/mevcaus)

## License

This project is open source and available under the [MIT License](LICENSE).