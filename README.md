# mevcaus.dev

Personal portfolio website for **Mevludin Causevic**, a Computer Science senior at Boise State University (graduating December 2026) focused on backend and full-stack software engineering.

**Live site →** [mevcaus.dev](https://mevcaus.dev)

---

## About

This is the source code for my portfolio. It showcases my experience, projects, writing, skills, résumé, and a way to get in touch. I built it to have a single place that reflects what I'm working on and what I care about as an engineer: clean architecture, solid APIs, and code that actually ships.

## Features

- **Dark / Light Theme**: System-preference-aware with manual toggle, persisted via `localStorage`
- **Responsive Design**: One header that fits on a 320px phone without a hamburger menu, with 44px tap targets
- **Code-Splitting & Performance**: Leverages `React.lazy()` and `<Suspense>` to load the `/writing` routes dynamically, reducing initial bundle size
- **Strictly Typed**: Built entirely with TypeScript, utilizing strict typing for components, events, and hooks
- **Route Line**: The hero draws one Truckstop feature's path from Salesforce to Angular as an ordered list styled in CSS, with one dot that travels once (static under `prefers-reduced-motion`)
- **Résumé**: The header and hero link to `resume.pdf`, and `/resume` redirects to it
- **Writing**: Blog posts at `/writing`, linked from the project cards
- **Contact Form**: Submissions handled via [Formspree](https://formspree.io) (no backend required)
- **SEO & Open Graph**: Structured data (JSON-LD), meta tags, OG images, and Twitter cards
- **Accessibility**: ARIA labels, semantic HTML, focus management, and keyboard-accessible UI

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
├── .node-version               # Node version Cloudflare builds with
├── public/
│   ├── _redirects              # SPA fallback and /resume redirect to the PDF
│   ├── resume.pdf              # Résumé (linked from the header and hero)
│   ├── og-image.png            # Open Graph preview image
│   ├── favicon.svg             # Site favicon
│   ├── manifest.json           # Web app manifest
│   ├── robots.txt              # Crawler rules
│   ├── encore-alert-*.webp     # encore alert screenshot at 1x and 2x
│   └── shop-watch-alert.png    # The same screenshot, full size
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
│   │   └── date.ts             # Date formatting
│   ├── styles/
│   │   ├── tokens.css          # Colors, type steps, spacing
│   │   ├── controls.css        # Shared buttons and links
│   │   ├── log.css             # The two column log layout
│   │   └── rail.css            # The page rail on wide screens
│   ├── App.tsx                 # Root component with Suspense routing
│   ├── NotFound.tsx            # 404 page
│   ├── App.css                 # Styles for parts not rebuilt yet
│   └── index.css               # CSS reset and base styles
├── scripts/
│   ├── og-image.html           # The link preview image, as a page
│   ├── og_image.py             # Renders it to public/og-image.png
│   └── encore_alert.py         # Makes the encore WebPs from the PNG
├── tsconfig.json               # TypeScript configuration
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

Type checks with `tsc`, then writes the bundle to `build/`, which is what Cloudflare Pages serves. `npm run preview` serves that build locally.

## Featured Projects

| Project | Description | Stack |
| ------- | ----------- | ----- |
| Help Desk AI Support Agent (Boise State OIT, internal tool) | An AI support agent I built for Boise State's IT help desk, on my own, in about a month. I exported 20,000+ ServiceNow tickets, stripped personal info with a Python script, and set up a weekly refresh of the top 100 KB articles. It runs on Claude Sonnet 5, picked after testing other LLMs, and about 20 coworkers use it. | Python, RAG, ServiceNow, REST API |
| encore (private repo, paid service) | A Go service I run that watches about 300 Shopify listings and sends restock and price-drop alerts to paying subscribers through Discord. It runs on a DigitalOcean droplet behind Caddy TLS with health checks, a dead-man switch, and scripted deploys and rollback. | Go, DigitalOcean, Linux (systemd), Caddy, Discord API |
| [JavaDropbox](https://github.com/mevcaus/JavaDropbox) | Self-hosted file storage modeled on Dropbox. A Spring Boot REST API, PostgreSQL, and a React front end, with file versioning, signed share links, an audit log, and 700+ automated tests in CI. | Java, Spring Boot, Spring Security, PostgreSQL, React |
| [GoProxy](https://github.com/mevcaus/goproxy) | A Layer 7 HTTP load balancer in Go using only the standard library. Round-robin and least-connections routing, health checks, and lock-free counters with sync/atomic. | Go (standard library only) |

## Contact

- **Email:** [mev@mevcaus.dev](mailto:mev@mevcaus.dev)
- **LinkedIn:** [linkedin.com/in/mevcaus](https://www.linkedin.com/in/mevcaus)
- **GitHub:** [github.com/mevcaus](https://github.com/mevcaus)

## License

This project is open source and available under the [MIT License](LICENSE).