# Loop log

One entry per cycle, newest at the bottom. Times are Denver time.

## Cycle 0 · 2026-12-14 14:20 · setup

- Mev set the loop up from chat. Answers: changes go to the `loop` branch with a Cloudflare preview, cycles run every hour around the clock, design direction starts fresh, and the goal is to make engineers and recruiters impressed enough to reach out.
- Created `loop` (site code) and `loop-state` (this brief, backlog, log, questions, and `tools/shoot.py` for screenshots).
- `main` was last changed Oct. 14, 2026. The November redesign direction was never built.

## Cycle 1 · 2026-12-14 14:31 · Truckstop internship and stale copy

- Commit `5231636` on `loop`.
- Added Software Engineering Intern at Truckstop as the first experience entry (end to end phone field feature, Angular bug fixes, learned .NET and Angular on the job). Followed the internal info rule.
- Boise State OIT entry is now "IT Help Desk Technician, Feb. 2025 to Dec. 2026". Removed the location field from experience data and the UI.
- Skills: added C#, .NET, Angular, Kafka, GraphQL.
- Hero and About copy now lead with Truckstop. Dropped the "10 people pay for" line from the hero (subscriber count is an open question). The About stats card still says 10; leave it until Mev answers.
- Meta description, Open Graph, Twitter, and JSON-LD updated (no location). Removed an em dash and en dash from a CSS comment.
- Verified: build passes with no warnings, no console errors, screenshots at 1440 and 390 in both themes look right. Reviewed in the setup chat (no reviewer agent this cycle, content only).
- Next: backlog item 1, write DIRECTION.md.

## Answers · 2026-12-14 14:50 · Mev answered all 6 questions

- Applied in the setup chat. Commit `baf9df7` on `loop`: shop-watch is now encore everywhere (projects, alt text, README) and the subscriber count is gone. The About stats card now shows "5 Merge requests at Truckstop" instead.
- Brief updated with his answers (Truckstop numbers, story facts and limits, no photo, pick a plain RAG project name). Added a low priority story item to the backlog.
- Next: backlog item 1, write DIRECTION.md.

## History · 2026-12-14 15:00 · version history added

- Mev asked to see every version so he can pick one he likes. Added `HISTORY.md` (newest first, live preview link plus desktop full page and mobile screenshots per version) and `tools/history.py`. Backfilled the live site (main), Cycle 1, and Cycle 1b.
- Protocol now has a history step after every push, and a step for going back to an earlier version when Mev asks in "Mev's notes".
- Next: backlog item 1, write DIRECTION.md (Cycle 2).

## Cycle 2 · 2026-12-14 15:03 · design direction

- Item: backlog 1, write DIRECTION.md. No site code changed, so nothing was pushed to `loop` and there is no history entry this cycle.
- Scored the current `loop` build (`baf9df7`) from screenshots at 1440 and 390, both themes: 10-second 6, depth 6, taste 3, copy 6, craft 6, accessibility 5 (tertiary text is 2.4:1 in light, 4.1:1 in dark), performance 6, code 5, reach-out 5.
- Looked at samwho.dev, healeycodes.com, jim-nielsen.com, brittanychiang.com, tjll.net, maggieappleton.com, brianlovin.com, danluu.com, jvns.ca, and two hiring manager guides, for patterns only.
- Direction "follow the data": ink on paper with one ultramarine accent (all text tokens checked for AA in both themes), IBM Plex Sans and Mono self-hosted (3 files), a two column log layout, no cards or chips. Signature: a route line that traces the Truckstop field from Salesforce to Angular in the hero, the same route running down the page's left rail, and small diagrams of each project's real structure.
- A fresh reviewer read the draft and expected about 8 / 7 / 6 / 8 / 7 / 8 / 8 / 6 / 7 if built well. Fixed from its notes: the route is now structural (page rail) and projects get real structure diagrams instead of icons, the hero caption no longer pairs "about 6 weeks" with the merge request count, school status is written so it won't go stale, the mobile nav keeps Contact and drops Resume, encore is reframed as a self-serve rebuild, and the Vite move is planned. Checked "BS, Computer Science" against his resume and the site repo is public.
- Questions 7 to 9 added (a Truckstop decision, what he'd change in each project, and an optional gut check on the direction).
- Backlog rewritten around DIRECTION.md (18 items).
- Next: backlog 1, tokens, fonts, and cleanup.

## Cycle 3 · 2026-12-14 15:24 · tokens, fonts, and cleanup

- Item: backlog 1. Commit `ff86fd0` on `loop`.
- Added `src/styles/tokens.css` with DIRECTION.md's colors (light and dark), type steps, spacing, frame, and radius, plus `--on-accent` and an AA `--error` color. The old custom properties in `index.css` now point at the tokens, so every section picked up the new look at once. Tertiary text now passes AA (5.4:1 light, 6.2:1 dark, was 2.4:1 and 4.1:1).
- IBM Plex Sans 400 and 600 and Plex Mono 400 are self-hosted with `@fontsource` (latin only, 3 woff2 files, about 61 KB). Google Fonts links are gone. Weight 500 and 300 rules moved to weights that exist, and the italic accents are upright.
- Removed the noise overlay, glow orbs (home, writing, 404), hero scroll indicator, entrance animations, scroll reveals with their IntersectionObserver, hover lifts and glows, and the back to top button. App.css went from 1,772 to about 1,570 lines.
- Inputs get the shared focus outline and a 5.4:1 border. The theme-color meta follows the theme toggle.
- Verified: build passes with no new warnings, no console errors, screenshots of home, writing, the post, and 404 at 1440 and 390 in both themes, dash and location checks clean.
- Review (fresh agent): 10-second 7, depth 7, taste 5, copy 6, craft 6, accessibility 7, performance 7, code 6, reach-out 6. Fixed before commit: weight 500 rules rendering at 400, "Dec '26" wrapping at 390, no hover on solid accent buttons, buttons not inheriting line height, inputs with only a 1.3:1 boundary, the red error text failing AA, theme-color ignoring the toggle. Added to backlog: hero button heights, Shiki light colors failing AA, one breakpoint, nav blur, 404 page, the 429 KB GoProxy logo.
- Next: backlog 1, new hero text and actions.

## Cycle 4 · 2026-12-14 15:32 · new hero

- Item: backlog 1, new hero text and actions. Commit `08635c9` on `loop`.
- Hero is now left aligned on the page frame: the name, a lead line (intern at Truckstop, wants a new grad backend or full-stack role starting early 2027, anywhere in the US), the proof (the phone field from Salesforce through the database, Kafka, and GraphQL to Angular, and learning .NET and Angular on the job), a mono school line that won't go stale, then mev@mevcaus.dev as the primary button, Resume (PDF), GitHub, and LinkedIn. Removed the eyebrow, spaced caps title, accent surname, "View My Work", and the round icons.
- Added `src/styles/controls.css` (shared button and text link, 44px targets), an `--accent-hover` token, and `src/data/contact.ts` so the email and profile links live in one place. The header now says Resume like the hero and uses the page gutter.
- Verified: build passes, no console errors, screenshots at 1440 and 390 in both themes, dash and location checks clean.
- Review (fresh agent, first draft): 10-second 8, depth 4, taste 5, copy 7, craft 7, accessibility 8, performance 8, code 8, reach-out 6. Fixed before commit: "a new field" undersold the work (now names the phone field and the stops, which also brings Kafka and GraphQL back), the role ask was buried in the third paragraph (now the lead line), the email address now shows as text, "Resume" and "Résumé ↗" no longer disagree, the resume button says PDF, "class of December 2026" is now a plain degree line, and contact links were duplicated in four files. Left for later items: the empty right side at 1440 (route line), About repeating the hero (page structure).
- Asked Mev about the location and phone number on the resume PDF (question 10).
- Next: backlog 1, the route line in the hero.

## Cycle 5 · 2026-12-14 15:41 · route line

- Item: backlog 1, the route line in the hero. Commit `90b8b8f` on `loop`.
- New `RouteLine` component (`src/components/RouteLine.tsx` and `.css`) with the stops in `src/data/route.ts`: Salesforce, database, producer, Kafka, consumer, database, GraphQL, Angular. It's an ordered list, drawn in CSS. Wide screens: one horizontal line across the frame, first and last stops on the text edges. At 960px and below: vertical, like a transit map. One accent dot travels once (2 s) when the line is 60% on screen, then Angular fills in. Under `prefers-reduced-motion` the dot starts at the end. Resizing across the breakpoint doesn't restart it.
- Hero proof now says the feature took about 6 weeks and crosses eight stops, so the route carries the stack instead of repeating it.
- New favicon: an open stop joined by a diagonal line to a filled accent stop, light and dark.
- Verified: build passes with no warnings, no console errors, screenshots at 1440 and 390 in both themes plus close-ups at 961, 1024, 960, and 390, after the animation and with reduced motion. No horizontal scroll at any of those widths. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 8, depth 5, taste 7, copy 6, craft 6, accessibility 8, performance 8, code 8, reach-out 7. Fixed before commit: the paragraph, route, and caption all said the same thing (dropped the caption, the paragraph now adds about 6 weeks), labels touched between 641 and 720px (now switches at 960px), the line started 61px in from the text edge, the dot traveled off screen on phones (now starts when visible), resizing restarted the animation, Safari could drop the list role, and the favicon read as a toggle switch (now diagonal). Also fixed the vertical line painting over the stops.
- Next: backlog 1, header and nav.

## Cycle 6 · 2026-12-14 15:49 · header and nav

- Item: backlog 1, header and nav. Commit `1628e4a` on `loop`.
- New `SiteHeader` replaces the fixed, blurred navbar: the route glyph (`src/components/marks/RouteGlyph.tsx`, same drawing as the favicon) and `mevcaus.dev` in mono, then Work, Projects, Writing, Contact, Resume, and a 44px theme toggle. It scrolls away with the page. At 640px and below the wordmark text and Resume hide; at 374px and below the gutter and link padding tighten so it still fits on a 320px phone. No hamburger.
- Deleted `Navbar.tsx`, the mobile menu and focus trap, the scroll listener, `useActiveSection.ts`, `utils/scroll.ts`, and about 280 lines of navbar and toggle CSS. Theme toggle styles moved to `ThemeToggle.css`. The Experience section's id is now `work`. `Theme` is one exported type. README updated where it described deleted code.
- Verified: build passes with no warnings, no console errors, screenshots of home and /writing at 1440 and 390 in both themes, header measured at 320, 375, 390, and 641 (no horizontal scroll, every target 44px tall, header and hero share the same left edge), keyboard focus visible, the home link stays at the top, Writing navigates without a reload. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 8, depth 6, taste 8, copy 8, craft 7, accessibility 8, performance 8, code 7, reach-out 7. Fixed before commit: the home link scrolled down to `#hero` (now `#top`), Writing reloaded the page (now a router link), the README described deleted code, two unused color aliases, a loose `theme: string` type, and the 16px header gutter on small phones not matching the page. Added to backlog: `<main>` and a skip link, the same header on /writing, and old `/#experience` links.
- Next: backlog 1, page structure and the route rail.

## Cycle 7 · 2026-12-14 15:53 · plain headings and landmarks

- Item: backlog 1 (page structure), split. This cycle did the first piece. Commit `44a52c0` on `loop`.
- Section headings are now plain nouns: About, Work, Projects, Skills, Contact. Removed the spaced caps eyebrow labels and "A bit about me", "Where I've worked", "Selected projects", "Technologies I work with", and "Let's talk." Deleted their CSS and the `--text-contact` alias.
- Sections sit in `<main id="main">`, and a "Skip to content" link shows on the first Tab.
- App.css's 768px breakpoints now match the 640px text breakpoint. The About, Projects, and Skills grids switch to one column at 860px instead, since they need more room.
- Kept About and Skills for now: removing them before Work absorbs their facts would drop Dean's List, the GPA, and the stack from the page for a few cycles.
- Verified: build passes with no warnings, no console errors, screenshots at 1440 and 390 in both themes plus 641, 768, and 861 (no horizontal scroll), skip link moves focus to the hero's first action. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 7, depth 7, taste 6, copy 7, craft 5, accessibility 8, performance 7, code 6, reach-out 6. Fixed before commit: About and Projects squeezed into narrow columns between 641 and 768px (now one column below 860px). Added to backlog: the centered Contact heading and a reason to write. Noted: old `--color-*` and `--space-xl` names still mix with the new tokens until each section is rebuilt.
- Next: backlog 1, route rail and section cleanup (together with the Work section if it fits).

## Cycle 8 · 2026-12-14 15:58 · page rail

- Item: backlog 1 (route rail and section cleanup), split. This cycle did the rail. Commit `3968391` on `loop`.
- New `src/styles/rail.css`: at 1200px and wider, a 1px `--text-3` line runs down the left of every section, 40px from the text edge, with an open 11px stop centered beside each heading. It ends at the last heading. CSS only, static. Offsets are derived from the section padding, not hand numbers.
- Removed the dead `section--alt` class and its transparent tint.
- Verified: build passes, no console errors, screenshots at 1440 and 390 in both themes, and measured at 1200 and 1440 that every stop center sits exactly on the line and the line ends at the Contact heading's center. No horizontal scroll. Off below 1200px. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 9, depth 7, taste 7, copy 7, craft 8, accessibility 8, performance 9, code 8, reach-out 7. No regressions. Fixed before commit: the line ran about 930px past the last stop into the footer, and the offsets were hand worked from the 32px padding. Added to backlog: join the rail to the hero route. The Contact stop sits far from its centered heading until the Contact rebuild.
- Run ended after 46 minutes (cycles 3 to 8). Next: backlog 1, section cleanup together with the Work section.

## Cycle 9 · 2026-12-14 16:22 · Work log

- Item: backlog 1 and 2 together (section cleanup and the Work section), so no facts dropped off the page in between. Commit `433fa72` on `loop`.
- About, the stats card, the old Experience cards, and the Skills chip wall are gone. One Work section replaces them: a two column log with dates in a 200px mono column (`<time>` elements) and the entry on the right, rows split by hairlines, one column below 860px with the dates under the role. Truckstop is first and longest: the phone field in one sentence that points at the route, then the load board tradeoff (about 200 ms, fewer than 20 loads, the team kept showing them), then bug fixes and about 5 merge requests merged. Then Boise State (the support assistant, about 20 coworkers, the regex scrub, a link to its project entry), Hack Reactor, the degree line with Dean's List and the 3.79 major GPA, and a three line Stack list whose labels sit in the date column.
- Data is typed in `src/data/experience.ts` (jobs, education, stack). `skills.ts`, `About.tsx`, `Skills.tsx`, and about 280 lines of App.css are deleted, plus two unused old token aliases.
- New `useHashScroll`: links like `/#projects` opened at the top before (the app renders after the browser looks for the fragment). Now they land, and old `/#about`, `/#experience`, and `/#skills` links land on Work.
- Verified: build passes with no new warnings, no console errors, screenshots at 1440 and 390 in both themes plus Work close ups at 320, 390, 861, 1024, 1200, and 1440 with no horizontal scroll. Hash links checked in a browser. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 8, depth 7, taste 6, copy 7, craft 8, accessibility 8, performance 7, code 8, reach-out 7. Fixed before commit: the phone field story told three times (Work now points at the route in one sentence), the OIT entry was thin and its link overpromised (now the scrub detail and "More in Projects"; dropped the campus size line), dates came before the heading in the DOM (the heading is first now and CSS moves the dates), the Stack labels lined up with nothing (now in the date column), uneven space around the 44px link, `replaceState` wiping router state, an unguarded month formatter, and two dead aliases. Added to backlog and questions: Projects still mixes the old card style (next item), the 200 ms baseline (question 11), and the OIT title (question 12).
- Next: backlog 1, Projects part 1 (JavaDropbox and GoProxy in the log layout).

## Cycle 10 · 2026-12-14 16:38 · Projects in the log layout

- Item: backlog 1 and 2 (Projects, both parts), re-split: this cycle moved all four projects to the new layout so the section isn't half old cards and half log. The structure diagrams are the next piece. Commit `0a07219` on `loop`.
- Projects is now the same two column log as Work: a mono label in the left column saying where the code lives (public repo, private repo, internal tool), then the name, a one line summary, decisions as a list with small open stop markers, an honest "What I'd change" (encore: "What I'm changing", the self-serve rebuild), links, and a mono stack line. Order: JavaDropbox, GoProxy, encore, support assistant. The encore screenshot is a captioned figure that still opens full size. One GitHub link closes the section.
- Deleted the cards, the PNG logos (`goproxy-logo.png` was 429 KB), the "More on GitHub" card, the `React.createElement` icons in the data file, about 245 lines of App.css, and seven unused old token aliases. Shared layout rules moved to `src/styles/log.css`. A two line left column label no longer pushes the entry's second line down.
- Not done: WebFetch needed approval this run, so the JavaDropbox demo isn't linked and GoProxy has no "What I'd change" line yet (both need checking first). Added as a backlog item.
- Verified: build passes with no new warnings, no console errors, screenshots at 1440 and 390 in both themes plus Projects close ups at 320, 390, 861, and 1440 with no horizontal scroll. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 9, depth 7, taste 7, copy 7, craft 8, accessibility 8, performance 8, code 8, reach-out 7. Fixed before commit: the screenshot lost its tap to enlarge link, encore and the support assistant read in the third person (now "I wrote", "I run", "I added", "I built"), the support assistant was the thinnest entry while Work held its best fact (the regex scrub moved to Projects, Work is one sentence plus the link), the JavaDropbox gap drifted from his post (now matches: rows left behind for files inside a deleted directory), "every backend" added a word, the caption repeated the alt text, a hard coded GitHub URL, dead aliases, and a closing link that borrowed and then undid the row style. Added: question 13 (the reasons behind encore's polling and dead-man switch and GoProxy's atomics), Contact moved to the top of the backlog, the WebP note in the performance pass.
- Next: backlog 1, Contact flow.

## Cycle 11 · 2026-12-14 16:45 · Contact

- Item: backlog 1, Contact flow. Commit `777e720` on `loop`.
- Contact now uses the log layout: "Email" with mev@mevcaus.dev at 28px (22px on phones) and a Copy button that says "Copied" and tells screen readers, plus one line on why to write. Then Resume (PDF), LinkedIn, and GitHub as text links. Then the Formspree form with plain labels, no placeholders, browser validation, a "Sending" state that keeps keyboard focus, an error that offers the email address, and a "Sent. Thanks for writing." note that takes focus. The heading is left aligned like the others, so the rail's last stop sits beside it.
- Gone: "January 2027" (the page now says early 2027 everywhere), "I'm all ears", "I'll get back to you soon", the solid email pill, "or drop a message", the uppercase labels, the round icon links (`SocialLinks.tsx`), about 200 lines of App.css, and one more dead alias. New: `CopyButton`, a `.visually-hidden` utility, and an `--fs-display` token.
- Verified: build passes with no new warnings, no console errors on load, screenshots at 1440 and 390 in both themes plus Contact at 320, 390, 861, and 1440 with no horizontal scroll. In a browser: Copy puts the address on the clipboard and announces it, an empty submit is blocked by validation, a 500 shows the error, a 200 shows the note and moves focus to it. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 7, performance 8, code 8, reach-out 7. Fixed before commit: focus dropped to the page while sending and after an error (the button now uses aria-disabled), the lead paragraph sat outside the grid and repeated the hero (now one line under the address), the left labels were h3s unlike Work and Projects (now plain labels, and the form has an accessible name), and a dead alias. Added to backlog: the footer's "Open to opportunities" claim, as part of a footer item.
- Next: backlog 1, project diagrams.

## Cycle 12 · 2026-12-14 16:53 · project diagrams

- Item: backlog 1, project diagrams. Commit `631f90b` on `loop`.
- Each project has a small SVG diagram under its summary, in the hero route's style (1.5px `--text-2` lines, open stops, one accent dot on the part that splits, routes, or polls): JavaDropbox (upload, the API, then the filesystem for bytes and PostgreSQL for owners, versions, and audit), GoProxy (client, GoProxy fanning out to health checked backends, round robin or least connections), encore (Shopify, the poller every 30 s with jitter, Discord alerts, /health beside it), and the support assistant (20,000+ tickets through a regex scrub into the index, the top 100 KB articles joining weekly, answers out).
- Specs are typed data in `src/data/diagrams.ts`, drawn by one component (`src/components/marks/Diagram.tsx`). Diagrams render at their own size (at most 288px wide) so the 12px labels never shrink on a 320px phone. Each is `role="img"` with a plain description.
- Loop tooling: `tools/shoot.py` now loads lazy images before the full page capture (the encore screenshot was blank in full page shots).
- Verified: build passes with no new warnings, no console errors, screenshots at 1440 and 390 in both themes, Projects at 320, 390, and 1440 with no horizontal scroll, every diagram checked at 2x. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 8, depth 7, taste 7, copy 8, craft 7, accessibility 8, performance 8, code 7, reach-out 7. Fixed before commit: "three backends" wasn't a fact (now "backends" with "health checks"), the accent dot meant different things (now the API, the proxy at the fan out, the poller, the index), the support assistant's labels ran together ("index answers") and its KB line sat under the scrub (labels alternate above and below now, and KB joins past the scrub), and label keys could collide. Kept 12px instead of `--fs-label` (13px) on purpose, since the longest labels only fit 288px at 12px; the comment says so. Added to backlog: scp input and the model in the diagrams.
- Next: backlog 1 is blocked this run (WebFetch needs approval), so the next run tries it first; otherwise the Vite move.

## Cycle 13 · 2026-12-14 17:00 · Vite

- Item: backlog 2, move off Create React App to Vite (backlog 1, verify and link, is blocked this run because WebFetch needs approval). Commit `6fbde26` on `loop`.
- Vite 5 with the React plugin. `index.html` moved to the repo root with a module script; `vite.config.ts` builds to `build/`; `npm run build` is now `tsc && vite build` (type checks, then bundles); `npm start` runs the Vite dev server; `npm run preview` serves the build. Added `.node-version` (22, tested on 22.23.5). TypeScript 4.9 to 5.6, `moduleResolution: bundler`, `vite-env.d.ts` instead of `react-app-env.d.ts`. Removed react-scripts, the unused testing-library packages, and web-vitals; moved the `@types` packages to devDependencies and pinned them to React 18. The lockfile lost about 18,000 lines.
- README: tooling, setup, and project structure now match the repo (it still listed deleted files like About.tsx and SocialLinks.tsx, and Google Fonts).
- Verified: clean `npm ci` and `npm run build` with no warnings, no console errors, screenshots of /, /writing, the post, and an unknown route at 1440 and 390 in both themes, old `/#experience` links still land on Work, `build/` has `_redirects`, `resume.pdf`, the favicon, and the OG image. Cloudflare Pages built the commit successfully. Main JS is 67.3 kB gzipped (68.4 kB on CRA).
- Review (fresh agent, tooling only, no visible change): ship it, nothing breaks the build contract. Fixed before commit: a dead `eslint-disable` comment, `@types` packages in dependencies and on React 19 types, and README gaps (NotFound, manifest, robots, `npm run preview`). Added to backlog: lint setup, the unused `shiki` devDependency, and a separate tsconfig for the Vite config.
- Added question 14 about runs overlapping (the 5:09 PM run will wait for this run's lock and give up).

## Cycle 14 · 2026-12-14 17:07 · writing pages, part 1

- Item: backlog 2, Writing section, split (backlog 1 is still blocked on WebFetch). This cycle did the shell and the list. Commit `82603b6` on `loop`.
- New `Page` component in App.tsx: every route (home, /writing, posts, the 404) gets the same SiteHeader, a `main` landmark, and the footer. In the header, Work, Projects, and Contact go to `/#work` and so on from other pages, the mark links home, and Writing is marked `aria-current` on writing pages. A new page jumps to the top (before paint, not a smooth glide), except for links to a section and for Back and Forward, which keep their place.
- /writing is now a dated log like Work: the date in the left column, the title as a link, then the description. The "Back to Portfolio" toolbar and the bordered paper card are gone from the list, and about 60 lines of list CSS with them. The 404 no longer forces a full screen height under the header.
- Verified: build passes with no warnings, no console errors, screenshots of /, /writing, the post, and an unknown route at 1440 and 390 in both themes. In a browser: header links from /writing land on their sections, the mark goes home, opening a post from Projects starts at the top, and Back returns to the same spot. Every route has one `main` and one h1. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 8, depth 7, taste 6, copy 8, craft 6, accessibility 7, performance 8, code 7, reach-out 7. Fixed before commit: the scroll reset glided because of smooth scrolling and ran on Back too (Back lost your place), the 404 sat outside the shell, and a post marked Writing as the current page instead of the current section. The post page still uses the old card, tags, and toolbar (next item).

## Cycle 15 · 2026-12-14 17:13 · post page

- Item: backlog 2, the post page (second piece of the Writing section). Commit `1144fa5` on `loop`.
- The JavaDropbox post sits on the page frame like everything else: a 36px title (28px on phones, new `--fs-page` token), the date in mono, body text in `--text` at 680px. The bordered card, the sticky "Back to Writing" toolbar, the tag chips, and the fake window dots on code blocks are gone. Code blocks are figures with the file name as a mono caption, on `--bg-code`, using the full frame width on desktop and running to the screen edges on phones. The post ends with "All writing" and "Contact".
- Two light Shiki colors failed AA on `--bg-code` (`#267F99` 3.98:1, `#008000` 4.46:1); darker versions of the same hues now pass (5.3:1 and 5.4:1). Every other token color was already at 4.7:1 or more.
- Fixed a phone overflow that was already there: a long identifier in one paragraph pushed the page 41px wide at 320px. Deleted all of the old writing CSS from App.css (about 200 lines) and a dead `.no-print` rule; the header and the post's closing links don't print.
- Verified: build passes with no warnings, no console errors, screenshots of /, /writing, and the post at 1440 and 390 in both themes, no horizontal scroll at 320, 390, 861, or 1440. Post text unchanged. Dash and location checks clean.
- Review (fresh agent, first draft): taste 7, copy 7, craft 6, accessibility 8, code 8 (page scores only). Fixed before commit: code cut off at 680px with empty frame beside it, no next step at the end of a post, case sensitive color overrides, and the header printing. Added to backlog: lining the post up with the log grid, and `<code>` for identifiers in the prose.

## Cycle 16 · 2026-12-14 17:15 · title, description, JSON-LD

- Item: backlog 3, SEO and sharing, split: this cycle did the text, the share image is next. The Truckstop write-up (backlog 2) was skipped for now because a good version needs question 11 answered and there were only 9 minutes left; it stays at the top. Commit `5531037` on `loop`.
- The title is "Mevludin (Mev) Causevic | Software Engineer". The description, Open Graph, and Twitter text now say: intern at Truckstop, BS in CS from Boise State (Dec. 2026), looking for a new grad backend or full-stack role starting early 2027, anywhere in the US (it said "CS senior, graduating December 2026", which goes stale this month). JSON-LD adds the description, the email, and `knowsAbout` with his main stack. No location. Writing page titles now come from `src/data/site.ts` so they match.
- Verified: build passes with no warnings, JSON-LD parses, titles checked on /, /writing, the post, and after navigating home, no console errors, screenshots of / and /writing. Dash and location checks clean.
- Review (fresh agent, short, no visible change): ship it. Fixed before commit: the description dropped "anywhere in the US" and ended abruptly, and the stack keywords were gone from the head (now in `knowsAbout`).

## Cycle 17 · 2026-12-14 17:19 · share image

- Item: backlog 3, the share image (second piece of SEO and sharing). Commit `666dba5` on `loop`.
- New `public/og-image.png` (1200x630): the route glyph and mevcaus.dev, "Mev Causevic", the one line role (intern at Truckstop, new grad backend or full-stack role starting early 2027), and the route line with labels alternating above and below, Angular filled in the accent. 22 KB, was 528 KB. It's rendered from `scripts/og-image.html` with the site's own fonts by `scripts/og_image.py` (Playwright, then a 64 color palette), so it can be regenerated when the copy changes. README lists the two scripts.
- Verified: build passes, no console errors, dash and location checks clean, the image checked at full size.
- Review (fresh agent, short): ship after small fixes. Fixed before commit: route labels were unreadable at preview size (now 22px and darker), the route was indented from the text edge (now edge to edge), and too much empty space above the route (bigger name and lead).

## Cycle 18 · 2026-12-14 17:20 · 404 page

- Item: backlog 4, the 404 page (backlog 1 still needs WebFetch; backlog 2, the Truckstop write-up, is best after question 11 and didn't fit the 3 minutes left before the deadline). The lock was briefly released at 17:18 and retaken at 17:19; no other run took it in between. Commit `ecd7a11` on `loop`.
- The 404 sits on the page frame under the site header: a mono line with "404" and the missing path (decoded, still escaped as text), "Nothing here.", Mev's existing line "This page doesn't exist. Maybe it's on a branch I forgot to merge.", and links to Home, Writing, and his email. Gone: the giant faded 404, "Well, this is awkward.", "Back to Safety", and about 70 lines of App.css.
- Verified: build passes, no console errors, screenshots of / and /nope at 1440 and 390 in both themes. Dash and location checks clean.
- Review (fresh agent, short): ship. Fixed before commit: encoded paths like `/caf%C3%A9` now show decoded.
- Run ended at 17:21 after cycles 9 to 18 (deadline 17:22). Next: backlog 1 if WebFetch is available, otherwise backlog 2, the Truckstop write-up.

## Cycle 19 · 2026-12-14 17:44 · Truckstop write-up

- Run started 17:32 (deadline 18:22). The repo access tool wasn't offered this run, but the clone in the working directory already had push access, so the run used it.
- Item: backlog 2, the Truckstop write-up. Backlog 1 is still blocked: WebFetch timed out waiting for approval, and WebSearch found neither the JavaDropbox demo nor the GoProxy repo. Commit `81b76c7` on `loop`.
- New post, "One Field, Eight Stops" (`/writing/one-field-eight-stops`, newest first on /writing): learning .NET and Angular on the job, the phone field's route drawn with the hero's `RouteLine` at full frame width, each stop in one plain paragraph, about 6 weeks, then "The join we didn't ship" (about 200 ms, fewer than 20 loads, the team kept showing them), the bug fixes and about 5 merge requests, and a closing line on the role he wants. Generic stop names only, with one sentence saying why. Mev's own phrase "a full lifecycle thing" is in it.
- Post data gained `heading` and `route` block types; `renderBlock` is a typed switch, so a new block type without a case fails the type check. The Work entry for Truckstop links to the post ("The write-up").
- `LinkTo` moved out of Projects into `src/components/LinkTo.tsx` with a shared `SiteLink` type, so Work's internal links go through the router (no reload). `RouteLine` no longer sets its own top margin; the hero and the post space it.
- Verified: build passes with no warnings, no console errors, screenshots of /, /writing, and the post at 1440 and 390 in both themes, plus the route at 961 and no horizontal scroll at 320, 390, 961, or 1440. The Work link opens the post at the top without a reload. The hero is pixel identical apart from the moving dot. One h1 and one main. Dash and location checks clean.
- Review (fresh agent, first draft): 10-second 6, depth 5, taste 7, copy 6, craft 8, accessibility 8, performance 9, code 8, reach-out 6 (post page scores). Fixed before commit: the description said the whole stack was learned on the job (only .NET and Angular were) and dropped "about" from 200 ms, a slogan line, a backwards 6 weeks sentence, the post ending on a disclaimer (now one clause in the route paragraph, and the post ends on the role he wants), a link label that promised more than the post has (now "The write-up"), a stray blank line, and a margin override that reached into RouteLine's CSS. Not fixable without Mev: the post mostly repeats the home page. Asked question 15 and added backlog 5 (post depth) and the phone Resume link to the accessibility pass.
- Next: backlog 2, accessibility pass (backlog 1 needs WebFetch).

## Cycle 20 · 2026-12-14 17:56 · accessibility pass

- Item: backlog 2, accessibility pass (backlog 1 still needs WebFetch). Commit `04987b5` on `loop`.
- Audit first: axe-core (run from a scratch folder, nothing added to the repo) found zero violations on /, /writing, both posts, and the 404, in both themes at 1440 and 390. A keyboard walk of the home page found a visible 2px focus outline on every stop, in order, all 44px tall except the Contact email link on phones (35px).
- The real gap was Windows High Contrast (forced colors): the hero route's line, the traveling dot, and Angular's filled stop vanished, and so did the page rail's line, because they are CSS backgrounds. The route now opts out with `forced-color-adjust: none` and points its own tokens at system colors (Canvas, CanvasText, Highlight); the rail line uses CanvasText; the diagrams and the header glyph's dot use the same system colors instead of the site's grays and blue. Nothing outside those drawings changes. The Contact email link has a 44px minimum height.
- A first try remapped the tokens for the whole page, which made the hero's email button unreadable (Highlight background under the browser's text backplate) and turned nav links from the user's link color to plain text. Scoped to the drawings instead.
- Verified: build passes with no warnings, no console errors, normal mode screenshots of /, /writing, and the post at 1440 and 390 in both themes are pixel identical to Cycle 19 apart from the moving dot, forced colors checked in light and dark at 1440 and 390, axe still clean. Dash and location checks clean.
- Review (fresh agent): craft 8, accessibility 8, code 6, no regressions or rule breaks (it also diffed builds before and after). Fixed before commit: a rail rule that changed nothing (the stops are borders, which forced colors keep), a comment that gave the wrong reason for the route's opt-out (it's the animated fill), the diagram comment (Chromium leaves SVG fills alone, so they weren't erased, just off palette), the header glyph's dot still in the site's blue, and `inline-flex` on a flex item.
- The Resume link on phones (outside the home page) moved into the footer item.
- Next: backlog 2, performance pass.

## Cycle 21 · 2026-12-14 18:00 · encore screenshot as WebP

- Item: backlog 2, performance pass, split: this cycle did the biggest cost on the page, the encore screenshot. Commit `10d355c` on `loop`.
- The screenshot was a 157 KB RGBA PNG (1336x756, fully opaque) shown at most 560px wide. The page now loads a WebP through `srcset` and `sizes`: 14 KB at 1x, 33 KB at 2x (Chromium picks the 560 file at DPR 1 and the 1120 file on retina and phones). `decoding="async"` added. The link still opens the full PNG. New `scripts/encore_alert.py` regenerates the WebPs and refuses to drop alpha if the PNG ever has transparency. `Figure` is typed with at least one source. README lists the new files.
- Verified: build passes with no warnings, no console errors, screenshots of / at 1440 and 390 in both themes are the same size as Cycle 20 with only the image pixels changed, the image checked at 1x. Dash and location checks clean.
- Review (fresh agent): performance 9, craft 9, code 8, no regressions. Fixed before commit: `sizes` was 8px off at 374px and below (16px gutters), an empty `sources` array could crash, the shared type's comment named the encore script, and the script only assumed the PNG was opaque.
- Next: backlog 2, footer.

## Cycle 22 · 2026-12-14 18:04 · footer

- Item: backlog 2, footer. Commit `3d02b66` on `loop`.
- The footer is one line on the page frame, its hairline on the text edges like the log rows: "Built by Mev Causevic with React and TypeScript, hosted on Cloudflare Pages." with "Source on GitHub" (this repo, public) and "Resume (PDF)". The Resume link fixes phones, where the header hides Resume and /writing, posts, and the 404 had none. Gone: "Open to opportunities" and its green dot, the copyright year, the centered phone layout, the old footer rules in App.css, and seven old token aliases that nothing used anymore. New `Footer.css` and `SOURCE_URL` in `src/data/site.ts`. The links don't print.
- Verified: build passes with no warnings, no console errors, screenshots of /, /writing, the post, and the 404 at 1440 and 390 in both themes. Dash and location checks clean.
- Review (fresh agent): taste 7, copy 7, craft 6, accessibility 8, code 7. Fixed before commit: six aliases left dead by the deleted CSS (plus one already dead), and "Mev Causevic." read like a fragment. Added to backlog: the footer sits mid screen on short pages (it did before too; the fix touches the page shell, so it gets its own cycle).
- README refresh moved up to backlog 2: its project table still says encore is a "paid service" with "paying subscribers".
- Next: backlog 2, README refresh.

## Cycle 23 · 2026-12-14 18:07 · README

- Item: backlog 2, README refresh. Commit `4ebb4eb` on `loop`. README only; the site is unchanged.
- New intro in first person (intern at Truckstop, the degree, the role he wants and when), a short About, and "What's in it": the route line, the project diagrams, lazy loaded writing, themes, the 320px header, accessibility (including High Contrast), contact, the resume redirect, and sharing tags. Dropped "showcases", "Leverages", "utilizing", and the "senior, graduating" line that went stale this month.
- The Featured Projects table now matches the site's order and names: JavaDropbox, GoProxy, encore (no "paid service" or "paying subscribers"; says he's rebuilding it as a self-serve product), and the Support assistant (not "Help Desk AI Support Agent"). Every fact is from `src/data/projects.ts`.
- Verified: build passes, dash, buzzword, and location checks clean on the README, screenshots of / for the history entry. No reviewer: nothing visible changed. Narrowed one claim before commit ("every tap target is at least 44px" to the header's 44px targets, which is what was measured).
- Re-ranked: the footer on short pages (visible on /writing and the 404) moved above the font preload idea, which may not help.
- Next: backlog 2, footer at the bottom of short pages.

## Cycle 24 · 2026-12-14 18:10 · footer on short pages

- Item: backlog 3, footer at the bottom of short pages (backlog 1 needs WebFetch, backlog 2 waits on Mev's answers). Commit `7315e3a` on `loop`.
- `#root` is a flex column at least one screen tall (`100svh`, with a `100vh` fallback) and `main` takes the spare room, so on /writing and the 404 the footer ends at the bottom of the screen instead of halfway down. The footer gets `width: 100%`, since its auto margins would shrink it inside the column. Print goes back to a plain block.
- Verified: build passes, no console errors, screenshots of /, /writing, and /nope at 1440 and 390 in both themes. Long pages are pixel identical to Cycle 22 apart from the moving dot. The footer's bottom edge sits exactly at the screen bottom on short pages at 390 and 1440, it's 1040px wide and centered on desktop, and nothing scrolls sideways at 320, 390, or 1440. Dash and location checks clean.
- Review (fresh agent): craft 9, code 8, no regressions. Fixed before commit: print would have kept the full-height column, and `100dvh` would move the footer when phone toolbars show or hide (now `100svh`).
- Next: backlog 3, performance part 2 (font preload), kept only if it measurably helps.

## Cycle 25 · 2026-12-14 18:14 · font preload, measured and not shipped

- Item: backlog 3, performance part 2 (font preload). Nothing pushed to `loop`: the measurement said no, so there's no commit or history entry.
- Tried `<link rel="preload">` for the three Plex woff2 files in `index.html`. Vite resolved them to the same hashed files the CSS imports (still exactly 3 font requests).
- Measured on the home page at 390x844, cache off, 150 ms latency and 1.6 Mbps down, median of 5 loads: without preload, fonts start at 1.43 s and finish at 1.89 s, first contentful paint 1.46 s (in fallback fonts, then a swap). With preload, fonts finish at 0.83 s, but first contentful paint moves to 1.76 s, because 61 KB of fonts now share the line with 67 KB of JS.
- So preloading trades about 290 ms of first paint for no font swap. Not a clear win, so it's reverted and the item is closed. If the swap ever looks bad, preloading only Plex Sans 400 is the smaller version to test.
- Next: backlog 3, lint and tooling cleanup.

## Cycle 26 · 2026-12-14 18:15 · ESLint

- The lock was released at 18:12 by mistake (the deadline is 18:22) and retaken at 18:13; no other run took it in between.
- Item: backlog 3, lint and tooling cleanup, split: this cycle added the linter. Commit `4b89e39` on `loop`. Tooling only; the site is unchanged.
- ESLint 9 flat config (`eslint.config.js`) with `@eslint/js` and `typescript-eslint` recommended rules, `eslint-plugin-react-hooks`, and `eslint-plugin-jsx-a11y` for `src`, and Node globals for the config files. New `npm run lint` script. All dev dependencies, pinned.
- The first run found two errors, both deliberate: `role="list"` on the route line's `ol` and the footer's `ul`, which Safari stops announcing as lists once `list-style` is none. The rule now allows exactly that, with the reason in a comment. Everything else passed as written.
- Verified: `npm ci`, `npm run lint` (clean), and `npm run build` pass, no console errors, screenshot of / for the history entry. README documents the lint script and the config file. Dash check clean. No reviewer: nothing visible changed.
- Next: backlog 3, the rest of the tooling cleanup (shiki).

## Cycle 27 · 2026-12-14 18:17 · Shiki generator

- Item: backlog 3, tooling cleanup, second piece. Commit `1657420` on `loop`. Tooling only; the site is unchanged.
- `shiki` was a dev dependency nothing used: the post's highlighted HTML was baked into `posts.ts` by a script that wasn't in the repo. New `scripts/highlight.mjs` (file and language in, HTML out, light-plus and dark-plus in one pass). Checked by stripping the four existing code blocks back to plain Java and running them through it: all four came out byte for byte identical, so it's the real generator. `PostCodeBlock.content` points at it, README lists it, and ESLint now covers `scripts/*.mjs`.
- Verified: `npm run lint` clean, build passes, no console errors, screenshots of / and the JavaDropbox post for the history entry. Dash check clean. No reviewer: nothing visible changed.
- Next: backlog 3, the rest of the tooling cleanup (a Node tsconfig for `vite.config.ts`), or a small item if time is short.

## Cycle 28 · 2026-12-14 18:19 · old links in an open tab

- Item: the small `hashchange` fix from the load board depth item (the rest of that item waits on question 11). Commit `7da2e79` on `loop`. Behavior only; the site looks the same.
- `useHashScroll` redirected old ids (`#about`, `#experience`, `#skills`) to `#work` only when the page first opened. It now also listens for `hashchange`, but only steps in for the old ids, since the browser already scrolls to ids that exist. The redirect uses `replaceState`, which doesn't fire another `hashchange`.
- Verified in a browser: opening `/#skills` lands on Work with `#work` in the address bar, typing `#about` into the open tab does the same, typing `#projects` and clicking Contact still scroll normally, Back still works, and Work from /writing lands on Work. Lint and build pass, no console errors. No reviewer: nothing visible changed.
- Next: backlog 3, the rest of the tooling cleanup, or the post page follow ups.

## Cycle 29 · 2026-12-14 18:21 · inline code in the JavaDropbox post

- Item: post page follow ups, second half (the date column idea is still open). Commit `d020cd1` on `loop`.
- 20 identifiers in the JavaDropbox post's prose (`findAll`, `file_metadata`, `SELECT * FROM file_metadata`, `/api/files`, `fileMetadataRepository.findByPath(currentPath)` and so on) are wrapped in backticks in `posts.ts`, and the paragraph renderer shows them as `<code>` in Plex Mono on `--bg-code`. A script checked the text is identical apart from the backticks. Long identifiers wrap after a dot or an opening paren (`<wbr>`), and a wrapped one keeps its padding on each line. An unmatched backtick leaves the paragraph as plain text.
- Verified: lint and build pass, no console errors or warnings, no horizontal scroll at 320, 390, or 1440 in both themes, the copied text still reads `fileMetadataRepository.findByPath(currentPath)`. Screenshots of / and the post for the history entry. Dash check clean.
- Review (fresh agent): craft 7, accessibility 9, code 8. Fixed before commit: `findByPath(currentPath)` broke in the middle of a word at 390 and the wrapped line lost its padding, and an odd backtick would have turned the rest of a paragraph into code.
- Run ended at 18:21 after cycles 19 to 29 (deadline 18:22). Cycle 25 was a measurement with nothing shipped. Next: backlog 1 if WebFetch is available, otherwise the rest of the tooling cleanup or the post page date column; Truckstop post depth waits on questions 11 and 15.


## Cycle 30 · 2026-12-14 18:42 · email link in the Truckstop post

- Run started 18:32 (deadline 19:22). The repo access tool wasn't offered again; the clone in the working directory had push access.
- Backlog 1 skipped: WebFetch for javadropbox.mevcaus.dev timed out waiting for approval, and WebSearch didn't find it.
- Item: the unblocked piece of backlog 2 (Truckstop post depth): the email in the post's last paragraph. Commit `890bb41` on `loop`.
- Post paragraphs take `[label](href)` links, parsed only in prose after inline code is split out. Site paths go through the router; `//host` and other sites are plain links. The post's closing line now links `mailto:mev@mevcaus.dev`. Links in post prose use the accent and a 1px underline, at the line's own height.
- Verified: lint and build pass with no warnings, no console errors, screenshots of /, /writing, and the post at 1440 and 390 in both themes. The JavaDropbox post still shows its 20 inline code spans and no links. Dash and location checks clean.
- Review (fresh agent): craft 8, accessibility 8, code 7, reach-out 7, no regressions. Fixed before commit: an href like `//host` would have gone to the router. Added to backlog: one shared inline link style (it's now in three places), and a copy button next to the email at the end of posts (a mailto link does nothing without a mail app).

## Cycle 31 · 2026-12-14 18:43 · Node tsconfig

- Item: backlog 3, tooling cleanup, last piece. Commit `eeed3d8` on `loop`. Tooling only; the site is unchanged.
- `vite.config.ts` was type checked with the browser's settings (DOM lib, `vite/client` types). New `tsconfig.node.json` checks it and `scripts/highlight.mjs` (with `checkJs`) against Node types instead; `tsconfig.json` now covers only `src`. New `npm run typecheck` runs both, and `npm run build` is `npm run typecheck && vite build` (same command, same `build/` folder). `eslint.config.js` stays out of the type check because two of its plugins ship no types; ESLint lints it. Checked that a planted type error in `vite.config.ts` fails the check. README updated.
- Verified: lint and build pass with no warnings, no console errors, screenshot of / for the history entry. Dash check clean. No reviewer: nothing visible changed.
- Closed backlog 3. A GitHub Actions lint check stays an idea (in backlog 5 now); pushing a workflow file may need a token scope the loop doesn't have.

## Cycle 32 · 2026-12-14 18:48 · rail joins the hero route

- Item: backlog 3, join the page rail to the hero route. Commit `2d3c655` on `loop`. CSS only.
- At 1200px and up, the hero route gets an elbow: from the center of the Salesforce stop (the circle covers its end), left 40px to the rail, an 8px rounded corner, then down through the hero's bottom padding into Work's rail line. It uses the rail's line (1px, `--text-3`), so the route stays the heavier line and the rail reads as the page's spine. In forced colors it's CanvasText. Below 1200px and on the post page's route, nothing changes. The hero's bottom padding is now a token (`--hero-pad-bottom`) that both the padding and the join read.
- Kept the direction's rail as is (static, open stops at headings). The join is what makes it structure instead of ornament.
- Verified: lint and build pass with no warnings, no console errors, screenshots of / and the Truckstop post at 1440 and 390 in both themes, close ups of the join at 1440 and 1200 in both themes, forced colors (dark), no elbow and no horizontal scroll at 1199, 960, and 390. The join lands on Work's rail at the same x at 1200 and 1440 (192 and 72, both 40px left of the text edge). Dash check clean.
- Review (fresh agent): taste 8, craft 8, accessibility 9, code 7. "The route and rail now read as one drawing... clearly better than the old separate ornament." Fixed before commit: the join copied the hero's 64px padding by hand (now a shared token), and it ended exactly at the stop's edge, so a hairline gap could show at some zoom levels (now it runs under the circle). Added to backlog: about 170px of bare line between the route labels and the Work stop.

## Cycle 33 · 2026-12-14 18:51 · JavaDropbox diagram, second way in

- Item: backlog 3, diagram depth, split: this cycle did JavaDropbox. Commit `d6d699a` on `loop`.
- The diagram showed only uploads through the API. Now a second line runs from "scp, mounted drive" straight to the filesystem stop, past the API, which is the reason the filesystem is the source of truth (the project's own bullet: files added outside the app still show up). Upload, the API dot, filesystem, and PostgreSQL keep their places one row down; the diagram is 136px tall (was 96) and still 288px wide. The screen reader description says the outside files skip the API.
- Verified: lint and build pass with no warnings, no console errors, screenshots of / at 1440 and 390 in both themes, the project at 1440, 390, and 320: labels end 6px inside the SVG and nothing scrolls sideways. Dash check clean.
- Review (fresh agent): depth 7, taste 7, craft 8, accessibility 8, code 8, no regressions or invented facts. "Clearer than before. It now shows a decision and its reason." Fixed before commit: a code comment implied PostgreSQL was a candidate for file bytes. Not done: drawing how outside files "show up" (a scan or sync line would invent how it works; the bullet under the diagram says it), and the side path sitting above the main flow (the only layout without a crossing).

## Cycle 34 · 2026-12-14 18:55 · support assistant diagram, the model

- Item: backlog 3, diagram depth, second piece. Commit `bf270f4` on `loop`.
- The diagram was one row (tickets, regex scrub, index, answers, with KB joining from below) and had no model. It's redrawn in JavaDropbox's shape: KB articles (top 100, weekly) on the top row turn down into the index, 20,000+ tickets pass the regex scrub into it from the left, and a question comes in on a third row to Claude Sonnet 5, which sits under the index and leads down to answers. Labels for the right column sit to its right at x=178, so "Claude Sonnet 5" ends 2px inside the 288px width. 160px tall (was 96). Every label traces to the project entry ("answers questions", Claude Sonnet 5, the scrub, the weekly KB job).
- Verified: lint and build pass with no warnings, no console errors, screenshots of / at 1440 and 390 in both themes, the project at 1440, 390, and 320 with no sideways scroll. Dash check clean.
- Review (fresh agent): depth 7, taste 7, craft 8, accessibility 8, code 8, no regressions or invented facts; clearer than the one row version. Fixed before commit: no question went in, so it read like a batch job (added the question row). Not done: the filled dot sits on the index, where inputs merge, while JavaDropbox's sits on the API, where data splits (kept the Cycle 12 choice; a pass over all four dots could settle one rule), and the weekly KB job is a note, not a stop.

## Cycle 35 · 2026-12-14 18:57 · diagram check and dot rule

- Item: backlog 3, diagram dots and a bounds test. Commit `e03f7f1` on `loop`. Tooling and a comment; the site is unchanged.
- New `scripts/check-diagrams.mjs`: loads `src/data/diagrams.ts` through the TypeScript compiler (no new dependency), works out each label's box from its text at 7.2px a character, and fails if a diagram is wider than 288px, a label or stop runs outside its drawing, or two labels overlap. `npm run lint` now runs it after ESLint. It's typed with JSDoc, so `npm run typecheck` checks it too. Proved it fails on a label pushed past the edge and on a label moved onto "API".
- The dot rule: the comment said the dot marks "the part that makes the decision", which the index doesn't fit. All four dots sit where the drawing's paths split or meet (the API, the proxy, the poller, the index), so the comment now says that. No dot moved.
- Verified: lint (with the new check, "4 diagrams fit") and build pass with no warnings, no console errors, screenshot of / for the history entry. README lists the script. Dash check clean. No reviewer: nothing visible changed.

## Cycle 36 · 2026-12-14 19:02 · posts on the log grid

- Item: backlog 4, post page follow ups (the date column). Commit `b803916` on `loop`. CSS only.
- Above 860px (where the log grid applies everywhere), the post header is a log row: the date in the 200px left column, the title in the body column, baseline aligned. Prose, headings, and the closing links indent to the body column; code blocks and the route keep the full frame width. Titles now sit at x=480 on /writing and on both posts at 1440 (they jumped to x=232 before). The body stays in block flow, so the spacing between blocks is unchanged. Phones are unchanged.
- New tokens `--log-gap` and `--log-indent`; `.log-row`, the Projects closing link, and the post use them instead of repeating `calc(var(--log-rail) + var(--space-48))`. The post's breakpoint is `width > 860px`, the exact complement of the `max-width: 860px` used elsewhere.
- Verified: lint and build pass with no warnings, no console errors, screenshots of /, /writing, and both posts at 1440 and 390 in both themes, positions measured at 320, 390, 860, 861, 1000, and 1440 with no sideways scroll. The home page is pixel identical to Cycle 35 apart from the moving dot. Dash check clean.
- Review (fresh agent): taste 7, craft 8, accessibility 8, code 7, no regressions; "better than before". Fixed before commit: the grid geometry was written a third time (now tokens), `min-width: 861px` flipped the site's breakpoint pattern, and the file's first comment still said the post was one column. Not done: in the JavaDropbox post the code blocks and their file name captions jump back to x=232, so the left edge zigzags (kept: some lines are about 100 characters and would scroll in the body column).

## Cycle 37 · 2026-12-14 19:05 · one link style

- Item: backlog 4, shared inline link style. Commit `c1491e9` on `loop`. Code only; the pages are pixel identical to Cycle 36 apart from the moving dot.
- New `.link` in `controls.css` carries the ink (the accent, a 1px underline at 4px, a darker accent on hover); `.text-link` shares it and adds only its 44px target and small type. The Contact email and links inside post paragraphs use `.link` and set only their own size and underline offset (6px and 3px). About 20 lines of repeated CSS gone from `Contact.css` and `WritingPost.css`.
- `LinkTo` takes an optional `className` (default `text-link`) and now treats `//host` as another site. Post paragraphs build their links with `LinkTo` instead of repeating the router or plain link choice.
- Verified: lint and build pass with no warnings, no console errors, screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes diffed against Cycle 36 (only the route dot differs), hover color and underline offsets checked on the Contact email and the post link. Dash check clean. No reviewer: nothing visible changed.

## Cycle 38 · 2026-12-14 19:07 · hero to Work spacing, measured and not changed

- Item: the hero to Work spacing (moved above the post copy button, since it's on the home page's first screen). Nothing pushed to `loop`, so there's no commit or history entry.
- Measured at 1440 and 1200: the route's labels end at y=550 and the Work heading starts at y=710 (160px), while every other section break is 192px (Work's last line to the Projects heading). The rail's bare stretch from the route to the Work stop (about 200px) is also short next to the roughly 1,550px of bare rail between the Work and Projects stops. The first Truckstop line already sits at y=768, inside a 900px screen. Tightening the hero gap would make it the odd one out, so the item is closed.

## Cycle 39 · 2026-12-14 19:09 · Writing on the home page

- Item: backlog 4 (a copy button at the end of posts) closed without a change: the address is visible text in that sentence, so it can be selected without a mail app, and the post's closing "Contact" link lands on the Copy button. That left fewer than 5 items, so a critique pass ran on the Cycle 37 build. Scores: 10-second 8, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 8, reach-out 7. The weakest gap: the home page had no Writing section (DIRECTION.md's homepage plan has one), so the two posts were only reachable from the header or two small links. That became this cycle. Commit `c086eac` on `loop`.
- New Writing section between Projects and Contact, listed exactly like /writing (date in the left column, title link and description in the right), with its own rail stop. A shared `PostRow` renders the rows on both pages (h3 on home, h2 on /writing).
- Titles, dates, and descriptions moved to `src/data/postIndex.ts` (`as const satisfies readonly PostMeta[]`); `posts.ts` keeps only the bodies in a `Record<PostSlug, PostBlock[]>`, so a missing or extra body is a type error, and builds `POSTS` from the index. Home JS grew 0.4 KB gzipped; post bodies stay in the lazy chunk. "about 200 ms" in the Truckstop description has a non-breaking space.
- Verified: lint and build pass with no warnings, no console errors, screenshots of / and /writing at 1440 and 390 in both themes. /writing and both posts are pixel identical to Cycle 37 apart from the moving dot, so the data split changed nothing there. One h1, headings in order, a home Writing link opens the post at the top. Dash check clean.
- Review (fresh agent): depth 8, taste 8, craft 8, accessibility 8, code 9, no regressions. Fixed before commit: "200 ms" split across lines at 390. Added to backlog: the header's Writing link still goes to /writing while the other links scroll to their home sections, and the home list should cap at 3 with an "All writing" link once there are more posts.

## Cycle 40 · 2026-12-14 19:13 · header Writing link on the home page

- Item: backlog 4, the header's Writing link. Commit `fc6e0dc` on `loop`.
- On the home page the header's Writing link now scrolls to `#writing`, like Work, Projects, and Contact, so the nav matches the page order. On other pages it still opens /writing, marked `aria-current="page"` there and `"true"` on posts. The home Writing section ends with "All writing" (through the router), styled like the Projects section's closing link; that class is now a shared `.section-more` in `log.css`.
- `NavLink` has one shape: `section` (the home section's hash), `page` (a page in the app), or `href` (anything else, like the resume PDF), instead of a boolean `section` plus a separate `homeSection`.
- Verified: lint and build pass with no warnings, no console errors, screenshots of / and /writing at 1440 and 390 in both themes. Header links checked on /, /writing, a post, and the 404; header Projects from /writing lands on Projects; All writing opens /writing at the top; Back returns to `#writing`. Above the Writing section the home page is unchanged. Dash check clean.
- Review (fresh agent): craft 8, accessibility 8, code 7, no regressions. Fixed before commit: two ways to say "home section" in the header's link data. Kept: the 192px gap after "All writing" is the standard section break (same as after the Projects closing link).
- The lock was released at 19:13 with time left before the 19:22 deadline and retaken at 19:14; no other run took it in between.

## Cycle 41 · 2026-12-14 19:15 · code captions in wide posts

- Item: backlog 5, code captions in wide posts. Commit `b48df80` on `loop`. CSS only.
- Above 860px, a code block's file name caption now indents to the body column (x=480 at 1440) with the prose, so only the code box itself breaks out to the full frame width. Phones are pixel identical to Cycle 36.
- Verified: lint and build pass with no warnings, no console errors, screenshots of / and the JavaDropbox post at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent, short): craft and taste 7, no regressions. Fixed before commit: an unwrapped comment line. Not done: the caption now sits 248px in from its own box's left edge; the reviewer suggests putting the caption inside the top of the code box instead (added to backlog).

## Cycle 42 · 2026-12-14 19:18 · file name inside the code box

- Item: backlog 5, code caption inside the box (from the Cycle 41 review). Commit `cd2a4c9` on `loop`. CSS only.
- Each code block in a post is one box now: the figure carries `--bg-code` and the radius, the file name sits inside its top (16px in, 12px above the code; 12px on phones), and the code follows. At 1440 the caption is at x=256, beside the code it names, instead of 248px in from the box (Cycle 41) or out in the date column (Cycle 36). Caption contrast on the code background: 4.99:1 light, 5.73:1 dark.
- Verified: lint and build pass with no warnings, no console errors, screenshots of / and the JavaDropbox post at 1440 and 390 in both themes, no sideways scroll at 390. Dash check clean.
- Review (fresh agent, short): craft and taste 8, better than Cycle 41, no regressions. Fixed before commit: the top inset was tighter than the bottom, so the caption could pass for a comment line, and a badly wrapped comment.
- Run ended at 19:18 after cycles 30 to 42 (deadline 19:22). Cycle 38 was a measurement with nothing shipped. The only unblocked item left (his story) needs more than the 4 minutes that remained. Next: backlog 1 if WebFetch is available; otherwise backlog 5 (his story) or a critique pass; backlogs 2 and 3 wait on questions 11 and 15.

## Cycle 43 · 2026-12-14 19:51 · prerendered home page

- Run started 19:32 (deadline 20:22). The repo access tool wasn't offered; the clone in the working directory had push access.
- Backlog 1 skipped again: WebFetch for javadropbox.mevcaus.dev and the GoProxy repo timed out waiting for approval (5 minutes lost), and WebSearch found neither.
- Only "his story" was unblocked, so a critique pass ran on the Cycle 42 build first. The biggest gap: the page was client rendered only, so the HTML was an empty div until 68 KB of gzipped JS loaded, and with JS off it said "You need to enable JavaScript to run this app." That became this cycle. Commit `7d760e4` on `loop`.
- `npm run build` is now typecheck, `vite build`, then `scripts/prerender.mjs`: an SSR build of `src/entry-server.tsx` (StaticRouter around the same routes) renders `/` into the root of `build/index.html` (20.5 KB of HTML, about 7 KB gzipped). `src/index.tsx` hydrates when the root has content and uses createRoot otherwise. Since `build/index.html` is also the fallback for other routes, an inline script after the root empties it when the path isn't `/`, before paint. Same command, same `build/` folder; the Cloudflare preview built.
- `useTheme` reads `<html data-theme>` through `useSyncExternalStore` (server snapshot "dark", then React re-renders with the real value), and only the toggle uses it now, so hydration re-renders one button instead of the whole page. localStorage is written only when the visitor clicks; before, every load wrote it, so the "follow the system setting" listener never ran. The route line's finished state (reduced motion) also applies under `@media (scripting: none)`. The contact form has `action` and `method="POST"`, so without JS it posts to Formspree instead of putting the message in the URL.
- Verified: lint and build pass with no warnings, no console or hydration errors in light, dark, and system light with nothing stored; the toggle's label is right after hydration; /writing, a post, and a 404 path render their own h1 and their root is empty before the app JS; with JS off the home page renders fully with the route finished. Screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 9, craft 8, accessibility 8, performance 9, code 7, reach-out 7. Fixed before commit: the prerendered form did a GET to `/` with JS off (message in the URL, nothing sent), and the theme re-rendered the whole tree after hydration (could wipe text typed before hydration). Added to backlog: prerender /writing and the posts, no-JS polish, the stale stored theme for returning visitors.

## Cycle 44 · 2026-12-14 20:00 · prerendered writing and posts

- Item: backlog 1, prerender /writing and the posts (from the Cycle 43 review). Commit `fa14580` on `loop`.
- `scripts/prerender.mjs` renders every page in `PAGES` (`src/entry-server.tsx`: `/`, `/writing`, and each post in `postIndex.ts`) with `renderToPipeableStream` and `onAllReady`, so the lazy routes render in full instead of their Suspense fallback. It writes `build/index.html`, `build/writing.html`, and `build/writing/<slug>.html` (Cloudflare Pages serves `x.html` at `/x`, so the URLs don't change). Each page gets its own `<title>`, og and twitter titles, `og:url`, and for posts the description tags. Lazy pages link their chunk's CSS and a modulepreload from Vite's manifest, which the script deletes afterward. The root carries `data-path`; the inline script empties it only when that doesn't match the URL, so the SPA fallback still renders any other path from scratch. Titles come from one `pageTitle()` in `site.ts`. README updated.
- `tools/shoot.py` (loop-state) now resolves paths like Cloudflare Pages (file, then path + `.html`, then the fallback), since `build/writing/` is a folder now.
- Verified: lint and build pass with no warnings; every route in light and dark has the right h1, title, and toggle label, with no console or hydration errors; /nope shows the 404 page; /writing/nope goes to /writing; with JS off, /writing and both posts render their own content and CSS; client navigation and Back work. The Cloudflare preview built. Screenshots of /, /writing, and the Truckstop post look the same as Cycle 43. Dash check clean.
- Review (fresh agent): 10-second 8, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 9, code 7, reach-out 7. No regressions; it also checked `/writing/`, query strings, and a 1.2s delayed chunk (the prerendered page stays on screen while it loads). Fixed before commit: a stale comment in `index.tsx`, meta replacement now fails unless a tag matches exactly once, and the stream is decoded once at the end. Added to backlog: `og:type` article for posts, a canonical link, walking the manifest's `imports` for shared CSS, and one `Page` type instead of two.

## Cycle 45 · 2026-12-14 20:04 · no-JS controls

- Item: backlog 1, no-JS polish, first piece. Commit `4537d31` on `loop`.
- Now that pages are prerendered, a visitor without JS saw the theme toggle and the Copy button, and neither did anything. A `.js-only` utility in `controls.css` hides them when `<html>` has no `data-theme`: only the inline script in `index.html` sets it, so this covers JS turned off, blocked by an extension, or blocked by a CSP (a `scripting: none` media query, the first version, only caught the first). `!important` because each control sets its own display in a file that may load later.
- Left out on purpose: a dark theme for no-JS visitors (it would duplicate the dark token block; `light-dark()` could do it without duplication once Safari 17.5 is an acceptable floor), and renaming the stored theme key (it would fix returning visitors whose old `theme` value blocks the system listener, but would also drop real choices).
- Verified: lint and build pass with no warnings; with JS off both controls are gone at 1440 and 390 with no sideways scroll and no odd gap; with JS on both show and every route still hydrates with no console errors (13 checks). Screenshots of / in both themes and sizes, plus no-JS shots of the header and Contact. Dash check clean.
- Review (fresh agent, short): craft 8, accessibility 8, code 8, no regressions. Adopted before commit: key on the missing `data-theme` instead of `scripting: none`. Not done: the no-JS header's last link keeps its 8px padding at the frame edge (a nit).

## Cycle 46 · 2026-12-14 20:06 · canonical links and article type

- Item: the prerender follow ups (re-ranked above the form item: they matter for every shared post link). Commit `5ddcc00` on `loop`. Head tags only; the pages look the same.
- Each prerendered page gets `<link rel="canonical">` with the same address as its `og:url`, so the query string and trailing slash variants point at one URL. Posts set `og:type` to `article` (a `type` field on the page list); the rest stay `website`. Lazy pages now link CSS and modulepreload for their chunk and every chunk it imports (skipping the entry, which the page already loads), so a shared chunk's CSS can't be missed. The JSDoc `Page` type in `prerender.mjs` stays, with a comment: the Node type check can't import the browser-built `entry-server.tsx`.
- Verified: lint and build pass with no warnings; the built heads checked for /, /writing, and a post (one canonical each, no duplicate stylesheet); all 13 route checks with no console or hydration errors; JS off still renders each page with its CSS. Screenshots of / and the Truckstop post. Dash check clean. No reviewer: nothing visible changed.

## Cycle 47 · 2026-12-14 20:09 · contact form reads its fields on send

- Item: backlog 1, no-JS polish, the form piece. Commit `36bb7d5` on `loop`. Behavior only; the form looks the same.
- The form was controlled (`useState` for name, email, and message). With the page prerendered, someone could type before React hydrated, and React's empty state would then be what got sent. Now the inputs are uncontrolled and `handleSubmit` reads them with `Object.fromEntries(new FormData(e.currentTarget))` before the first await. The `Fields` type, `EMPTY`, and the change handler are gone. On success the form is replaced by the "Sent" note as before; on an error the text stays in the fields.
- Verified: lint and build pass with no warnings; Playwright with Formspree stubbed: typed before hydration (the app JS held back), the payload had the typed text; a normal send; a 500 shows the error and keeps the text. No console errors; all 13 route checks still clean. Screenshot of / for the history entry. Dash check clean.
- Review (fresh agent, short): code 8, accessibility 8, no regressions. Added to backlog: a ref for the in-flight guard, `readOnly` and `aria-busy` while sending, and committing a browser smoke test so the hydration cases can't quietly break.

## Cycle 48 · 2026-12-14 20:11 · writing page description

- Item: backlog 2, the /writing description. Commit `c132cf4` on `loop`. Head tags only.
- /writing shared the home page's description in search results and link previews. Its entry in `PAGES` now has its own, written with the my-writing-style skill and true of both posts, so it won't go stale with the next one: "Write-ups on things I've built and the calls I made along the way, from Truckstop and my own projects." The prerender puts it in the description, og, and twitter tags.
- Verified: lint and build pass with no warnings; the three tags in `build/writing.html` carry it and the home page doesn't; all 13 route checks clean. Screenshots of / and /writing for the history entry. Dash check clean. No reviewer: nothing visible changed.

## Cycle 49 · 2026-12-14 20:13 · contact form send guard

- Item: backlog 1, split: the form piece (from the Cycle 47 review). Commit `242e578` on `loop`.
- The double send guard read `sending` from the render, which only held because React re-renders between clicks. A `useRef` flag is now set before anything else in `handleSubmit` and cleared in `finally`. While a message sends, the form has `aria-busy` and the fields are `readOnly` (edits made then were never sent). Nothing changes in the normal state.
- Verified: lint and build pass with no warnings; Playwright with Formspree held open: a double click plus a programmatic submit sent one request, the form showed `aria-busy="true"`, read-only fields, and "Sending"; after a 500 both cleared and the error showed. The early, normal, and error sends from Cycle 47 still pass, and all 13 route checks are clean. Screenshot of / for the history entry. Dash check clean. No reviewer: nothing visible changes outside the sending state, which was checked directly.

## Cycle 50 · 2026-12-14 20:15 · no-JS header edge, measured and not changed

- Item: the no-JS header nit from the Cycle 45 review (the last nav link's 8px padding at the frame's right edge when the toggle is hidden). Nothing pushed to `loop`, so there's no commit or history entry.
- Measured at 1440 and 390, with the mark's left edge flush in every case: with JS, the toggle's icon ends 13px inside the frame's right edge (the icon is centered in a 44px button); without JS, the last link's text ends 8px inside. The no-JS header is already closer to flush than the normal one, so zeroing the padding would make the two differ more. Closed.
- Run ended at 20:15 after cycles 43 to 50 (deadline 20:22). Cycle 50 was a measurement with nothing shipped. The 7 minutes left weren't enough for the next item. Next: backlog 1 (a committed smoke test; check first how to use the sandbox's preinstalled Playwright), or backlog 6 (his story); backlogs 2 to 5 wait on WebFetch, questions 11 and 15, or a fourth post.

## Cycle 51 · 2026-12-14 20:47 · browser smoke test in the repo

- Run started 20:32 (deadline 21:22). The repo access tool wasn't offered; the clone in the working directory had push access. javadropbox.mevcaus.dev is blocked by this sandbox's network settings (proxy 403), so backlog 2 was skipped again without waiting on WebFetch.
- Item: backlog 1, a committed smoke test. Commit `56e3cd1` on `loop`. Repo only; the site looks the same.
- `scripts/smoke.mjs`, run by `npm run smoke` after a build (not by `npm run build`, so Cloudflare needs no browser). It serves `build/` the way Cloudflare Pages resolves paths, finds the prerendered pages from the `data-path` roots in the build, and checks in Chromium: each page renders with its CSS with JS off; each hydrates in light and dark with no console errors, the same h1, no stylesheet the HTML didn't already link, and a theme toggle named for the theme it's in; an unknown path shows the 404; an unknown post lands on /writing; text typed before the entry script loads (held back by reading its name from `build/index.html`) is what the form sends, with Formspree stubbed. 15 checks, about 11 seconds.
- `playwright` is a devDependency pinned to exactly 1.63.0, the sandbox's preinstalled version, so it finds the Chromium in `PLAYWRIGHT_BROWSERS_PATH`; it has no install script, so Cloudflare's `npm ci` downloads no browser (the preview built). DOM types come from a new `tsconfig.smoke.json` that only covers this script, and `typecheck` runs it; `tsconfig.node.json` excludes it, so the other Node files still can't use `document`. README documents the command.
- Verified: lint, typecheck, and build pass with no warnings; all 15 checks pass. Broken on purpose to prove the checks fail: an edited prerendered h1 (caught by the h1 check), an edited footer sentence (caught as React errors 425 and 423, plus the form check reporting the wiped field), and a removed post stylesheet link (caught by the stylesheet check). Screenshots of / and /writing unchanged. Dash check clean.
- Review (fresh agent, code): 7 before fixes. Fixed before commit, all three of its findings: the JS-off CSS check only saw the shared stylesheet (it now compares every stylesheet before and after hydration), the form check hard-coded Vite's `index-` entry name and could silently stop holding the JS (it reads the entry from the build and asserts the hold happened), and the theme pass didn't test hydration since attribute mismatches are silent (it now checks the toggle's accessible name). Also: the unknown-post check watches errors, the server rejects instead of falling back to port 0, and the DOM lib moved from a `/// <reference>` (which leaked into every Node file) to its own tsconfig.
- Next: a GitHub Actions check that runs lint, build, and the smoke test on pushes to `loop` (the push may be rejected if the token can't write workflows).

## Cycle 52 · 2026-12-14 20:49 · CI check

- Item: backlog 1, a GitHub Actions check. Commit `065143c` on `loop`. Repo only; the site output is identical to Cycle 51, so its screenshots were reused for the history entry.
- `.github/workflows/check.yml` runs on every push and pull request: `npm ci`, `npm run lint`, `npm run build`, `npx playwright install --with-deps --only-shell chromium` (the headless shell for the pinned 1.63.0), then `npm run smoke`. Node comes from `.node-version` with the npm cache; `contents: read` only; a newer push to the same branch cancels the older run; 10 minute timeout. The `loop-state` branch has no workflow file, so its pushes don't trigger it. README lists the file and mentions it under the smoke test.
- Verified: the token could push a workflow. The first run on `065143c` passed in about a minute, and its log shows all 15 smoke checks passing on GitHub's runner. The only notices are punycode and `url.parse` deprecations from npm and npx internals, not the site's code. The Cloudflare preview built too. Dash check clean. No reviewer: nothing on the page changed and the run itself is the check.
- Next: a critique pass (every unblocked item left is low priority or optional), then the weakest area it finds.

## Cycle 53 · 2026-12-14 20:57 · both production proofs in the hero

- Critique pass first (fresh agent, on the Cycle 51 build), since every unblocked item left was low priority. Scores: 10-second 8, depth 9, taste 8, copy 8, craft 8, accessibility 9, performance 8, code 7, reach-out 8. Weakest areas, added to the backlog: the Boise State proof wasn't on the first screen; the phone field story is told three times (hero, Work, the post); `index.css` still carries 24 old token aliases (19 unused); the rail draws a stub on /writing; a few bullets carry no decision.
- Item: the top finding. The rubric's 10-second test names two pieces of production proof, and the hero showed only Truckstop. Commit `e8c6532` on `loop`.
- The hero has a second proof paragraph under the Truckstop one, written with the my-writing-style skill from the Work entry's own facts: "I also built a support assistant for Boise State's IT help desk, on my own. It answers questions from 20,000+ past tickets. About 20 coworkers use it." Same `.hero-proof` style and 16px gap; "20 coworkers" doesn't split across lines.
- Verified: lint and build pass with no warnings, all 15 smoke checks pass, screenshots of / at 1440 and 390 in both themes. Everything through LinkedIn is still on the first screen (the email button at about y=650 of 844 on phones, y=511 of 900 at 1440); the route line moved down 71px at 1440. Dash check clean.
- Review (fresh agent): 10-second 8 to 9, taste 8, copy 8, craft 8, reach-out 7. Adopted before commit: its rewrite, which leads with "I built" instead of the help desk job (so a fast reader doesn't file him under IT support) and keeps one specific noun (20,000+ past tickets). Not done: "Boise State" now appears twice in three lines (the school line), and the "eight stops" sentence sits one paragraph further from the route line.
- Next: tell the phone field story once in each place.

## Cycle 54 · 2026-12-14 21:02 · Truckstop post intro

- Item: backlog 1, tell the phone field story once in each place. Commit `f627bcf` on `loop`.
- The post (`/writing/one-field-eight-stops`) had four paragraphs and the route before its best section, two of them repeating the hero. The first two are now one ("I started at Truckstop... without knowing .NET or Angular. I learned both on the job. The feature I shipped end to end was one new field..."), and the one-line "about 6 weeks" paragraph joins the paragraph that walks the stops. No facts changed; "It was a full lifecycle thing" stays (Mev's own phrase), and so does "from when it was introduced to done" (his wording). "6 weeks" has a non-breaking space. At 1440 "The join we didn't ship" now starts at y=739, on the first screen.
- Left alone on purpose: the Truckstop Work entry. It's where the nav's Work link lands, so it keeps saying what he shipped; it already adds the producer, Kafka, consumer, and GraphQL detail the hero doesn't have.
- Verified: lint and build pass with no warnings, all 15 smoke checks pass, screenshots of / and the post at 1440 and 390 in both themes. CI passed on Cycle 53's commit. Dash check clean.
- Review (fresh agent): copy 6 to 8, depth 5 to 5 (no new facts; the tradeoff's depth waits on question 11). Adopted before commit: keep "It's one field, but", the line that says the title, which the first merge had dropped (with a tense switch), and keep the SQL sentence before the naming aside. Not done: rewording "from when it was introduced to done" (Mev's phrase).
- Next: finish the token migration.

## Cycle 55 · 2026-12-14 21:05 · token migration finished

- Item: backlog 1, finish the token migration (from the Cycle 53 critique). Commit `d1b66bc` on `loop`. CSS only; the pages look the same.
- The "Old names" alias block in `src/index.css` (24 names, 19 unused) is gone. The five still in use now read the real tokens: `.section` pads by `--section-gap` and `--gutter` with `max-width: var(--frame)`, `.section-title` uses `--fs-heading` and inherits Plex Sans (its `--font-serif` alias pointed at the sans font anyway), and the rail measures from `--gutter` and `--section-gap`. `.section`'s 640px media rule is gone too, since those tokens already change at that width. CSS 17.19 to 16.34 kB (4.25 to 4.06 kB gzipped).
- Verified: lint and build pass with no warnings, all 15 smoke checks pass. Pixel diff of /, /writing, both posts, and a 404 path at 1440 and 390 in both themes against the Cycle 54 build: identical apart from the route line's moving dot. The swapped tokens are equal at every width (`--gutter` and `--space-xl` are both 32px above 640). Dash check clean. No reviewer: nothing visible changed.
- Next: the rail stub on /writing.

## Cycle 56 · 2026-12-14 21:10 · page rail on the home page only

- Item: backlog 1, the rail stub on /writing (from the Cycle 53 critique). Commit `5dcb1a7` on `loop`. No earlier log entry kept it on purpose.
- At 1200px and up, /writing showed the rail as a short line from under the header to a stop beside its heading, leading from nothing. The rail's line, its stops, its end at the last heading, and its forced-colors rule are now scoped to `.hero ~ .section`, so only home page sections draw it. The opt-out rules in `WritingPost.css` and `NotFound.css` are gone. The rail's comment says why.
- Verified: lint and build pass with no warnings, all 15 smoke checks pass. Pixel diff of /, /writing, both posts, and a 404 path at 1440 and 390 in both themes against Cycle 55: only /writing at 1440 changed, inside the old stub's box (x 187 to 198, y 68 to 183); the rest differ only at the route's moving dot. Dash check clean.
- Review (fresh agent, short): craft and code 8, no regressions; it checked specificity (the last-child end still wins, so the line still stops at Contact's heading) and the forced-colors rule. Fixed before commit: the comment still said "every section". Added to backlog: the rail now depends on the hero and sections being siblings in `main`, so a smoke check that home draws it at 1440 would catch a silent break.
- Next: the smoke check for the rail, or bullets without a decision.

## Cycle 57 · 2026-12-14 21:13 · smoke check for the rail

- Item: backlog 1, from the Cycle 56 review. Commit `86f028f` on `loop`. Repo only; the site output is identical to Cycle 56, so its screenshots were reused for the history entry.
- `scripts/smoke.mjs` has a 16th check: at 1440x900, every section on `/` draws the rail's line (`::after`) and its heading's stop (`::before`), and no section on /writing draws either. A small `railParts` helper reads both through `getComputedStyle`. README lists it.
- Verified: typecheck, lint, and all 16 smoke checks pass. Renaming `.hero~.section` in the built CSS made the new check fail with all four home sections reported undrawn, then it passed again on the real build. GitHub Actions passed on `86f028f` and on every other commit from this run (`56e3cd1` through `5dcb1a7`), and so did the Cloudflare previews. Dash check clean. No reviewer: nothing on the page changed.
- Next: bullets without a decision.

## Cycle 58 · 2026-12-14 21:15 · GoProxy bullets are decisions

- Item: backlog 1, bullets without a decision (from the Cycle 53 critique), first piece. Commit `6e8aad7` on `loop`.
- GoProxy's first bullet ("It routes with round robin or least connections, with active health checks on the backends") repeated its diagram's labels. It moved into the summary ("A Layer 7 HTTP load balancer written with only Go's standard library. It routes with round robin or least connections and runs active health checks on the backends."), dropping the summary's redundant "no external dependencies". The one bullet left is the real decision: sync/atomic counters checked by 26 race tests.
- Not touched: the support assistant's "I built it on Claude Sonnet 5, which I picked after testing other LLMs". It's Mev's fact and the reason is missing, so it's question 17.
- Verified: lint and build pass with no warnings, all 16 smoke checks pass, screenshots of / at 1440 and 390 in both themes (crops of the GoProxy entry checked). Dash check clean.
- Review (fresh agent, short): copy 6 to 7.5, depth 6 to 6, ship. A single bullet reads as one deliberate decision, not broken. Fixed before commit: "with" twice in one sentence. Its other point (why atomics over a mutex) is already question 13.
- Run ended at 21:16 after cycles 51 to 58 (deadline 21:22). The unblocked items left (his story, a no-JS dark theme) need more than the 6 minutes that remained. Next: his story (backlog 5, the top unblocked item, low priority) or a critique pass; the Sonnet 5 bullet waits on question 17, the demo link on question 16, and the Truckstop depth items on questions 11 and 15.

## Cycle 59 · 2026-12-14 21:46 · his path into CS

- Run started 21:32 (deadline 22:22). The repo access tool wasn't offered again; the clone in the working directory had push access. WebFetch of javadropbox.mevcaus.dev and the GoProxy repo timed out waiting for approval and WebSearch didn't find either, so backlog 1 was skipped.
- Item: backlog 5, his story (the top unblocked item). Commit `35df66b` on `loop`.
- The education entry in Work has a second paragraph, written with the my-writing-style skill from the story facts in SITE_LOOP.md: "I started in economics, where a mentor got me into coding. I taught myself, went through Hack Reactor, and then made computer science my major. I'm a first-generation college student." It sits right under the Hack Reactor entry, so it also explains why a bootcamp comes before the degree. Left out: the retail and service jobs and Bosnia (true and allowed, but the entry stays short). `Degree.note` is now `paragraphs` like `Job`, and a small `LogText` fragment renders both. "3.79 major GPA." and "college student." keep their last words together.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass, screenshots of / at 1440 and 390 in both themes plus crops of the entry. Dash check clean.
- Review (fresh agent): copy 7, taste 7, craft 9, code 9, reach-out 7. Adopted before commit: its rewrite. The first draft said "came back to school as a CS major", which a recruiter could read as a gap, and four short sentences read choppy. Not done: "stayed on as a resident" after Hack Reactor (the reviewer's guess about timing, not a fact).
- Critique pass (fresh agent, on this build, all four routes): 10-second 9, depth 8, taste 8, copy 8, craft 7, accessibility 9, performance 8, code 8, reach-out 7. Added backlog 1 to 7 from it. Not taken: cutting "It was a full lifecycle thing." from the Truckstop post (Mev's own phrase, kept on purpose in Cycle 54).
- Next: the CSRF bullet wording.

## Cycle 60 · 2026-12-14 21:53 · CSRF bullet says what was turned off

- Item: backlog 1, the CSRF bullet wording (from the Cycle 59 critique). Commit `d67d8d4` on `loop`.
- JavaDropbox's bullet said "I turned it off", which could read as "I disabled CSRF". It now says "I turned off the deferred loading and added an Axios interceptor that sends the token in the `X-XSRF-TOKEN` header." Same facts as `main`.
- The backtick and link helpers moved out of `WritingPost.tsx` into a shared `InlineText` component (its CSS is now `.inline-code` in `InlineText.css`), and project bullets use it, so the header name shows as code. A code span that is one name with no dot or paren to wrap at gets `white-space: nowrap`, so `X-XSRF-TOKEN` no longer splits at a hyphen on phones. IBM Plex has no U+2011 glyph, so non-breaking hyphens would have fallen back to another font.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass, no sideways scroll at 320. Both posts are pixel identical to Cycle 59 at 1440 and 390 in both themes (apart from the route's moving dot). The first try also held `SELECT * FROM file_metadata` on one line, which pushed a line down in the JavaDropbox post on phones; code with spaces now wraps as before. Dash check clean.
- Review (fresh agent): copy 8, depth 7, craft 8, code 8, ship. Adopted before commit: the nowrap rule no longer assumes every bullet's code is short (it now applies only to single names without break points), and the component comment says "a run of prose". Not done: naming the exact Spring setting and why Axios's default header wasn't enough (needs the JavaDropbox repo, which this sandbox can't read).
- Next: the reach-out line at the end of posts.

## Cycle 61 · 2026-12-14 21:57 · every post ends with the ask

- Item: backlog 1, the reach-out line at the end of posts (from the Cycle 59 critique). Commit `35eb691` on `loop`.
- Only the Truckstop post ended with Mev's ask (its last body paragraph, from Cycle 30); the JavaDropbox post ended with just "All writing" and "Contact". The ask now lives once in a shared `<footer>` inside each post's article, under a hairline, in body color and line height, with the email as a mailto link from `contact.ts`, then the same two links. The paragraph is gone from the Truckstop post's body, so it shows once per post.
- Wording: "I'm looking for a new grad backend or full-stack role starting early 2027, anywhere in the US. If you're hiring for one, email me at mev@mevcaus.dev." The old second sentence ("If your team does this kind of work") didn't fit a solo project post.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass, screenshots of every route at 1440 and 390 in both themes plus crops of both post endings. Dash check clean.
- Review (fresh agent): copy 7, craft 7, accessibility 9, code 8, reach-out 6 on the first draft. Adopted before commit: body color and line height instead of `--text-2` (in grey it looked like the site's colophon right below it), the new second sentence, and one shared link underline rule. Not done: dropping "Contact" (that section also has LinkedIn, GitHub, and the form).
- Next: section spacing.

## Cycle 62 · 2026-12-14 22:03 · sections one gap apart

- Item: backlog 1, section spacing (from the Cycle 59 critique). Commit `ad71cfb` on `loop`. CSS only.
- `.section` padded `--section-gap` on top and bottom, so home sections sat two gaps apart (about 192px at 1440, 128 on phones), against the 96 and 64 in DIRECTION.md. Sections now pad only their top, and `#root > main` pads the page's bottom once. The home page is 288px shorter at 1440 and 192px shorter at 390. /writing, both posts, and the 404 have one section each and are pixel identical to Cycle 61.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass (the rail one included), full-res crops of the Stack to Projects and Writing to Contact joins: the rail line is continuous and each stop sits on its heading. Dash check clean.
- Review (fresh agent): taste 8, craft 7, "the new rhythm is better". Fixed before commit: the first version put the page's bottom padding on `.section:last-child`, which anything added after Contact would break; it now lives on `main`, and the result is pixel identical. Added to backlog: a section hairline on phones, the 160px hero to Work gap, and the rail's own `:last-child` end.
- Next: one date format.

## Cycle 63 · 2026-12-14 22:06 · one date format

- Item: backlog 1, one date format (from the Cycle 59 critique). Commit `3da482a` on `loop`.
- Post dates used `toLocaleDateString` ("December 14, 2026") while Work dates used a month table ("Nov. 2026"), in the same mono column. `formatDate` now uses the same table ("Dec. 14, 2026", "July 1, 2026"), so the prerendered HTML can't depend on the build machine's locale. Both functions now accept only exact `YYYY-MM-DD` and `YYYY-MM` strings and real days (Feb. 31 throws), so a bad date fails the build instead of shipping a bad `<time dateTime>`.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass, a table check of 15 inputs (good dates, a leap day, and 11 that must throw) behaves as intended, crops of the home Writing list and a post header at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent): craft 9, code 8, ship. Adopted before commit: the strict format and day checks. Added to backlog: unit tests for the small helpers.
- Next: preload the body font.

## Cycle 64 · 2026-12-14 22:09 · body fonts preloaded

- Item: backlog 1, preload the body font (from the Cycle 59 critique). Commit `fcbf400` on `loop`. Head tags only; the pages look the same.
- `scripts/prerender.mjs` reads the hashed Plex Sans 400 and 600 woff2 files from the Vite manifest's `assets` for the entry and adds `<link rel="preload" as="font" type="font/woff2" crossorigin>` for both to every prerendered page (and `index.html`, the SPA fallback). It throws unless it finds exactly two, so a renamed font fails the build instead of quietly dropping the preload. Plex Mono (dates and labels) still loads from the CSS. The `Manifest` JSDoc type gained `assets`.
- Measured in Chromium with 150 ms latency and about 200 kB/s: both font files start at about 175 ms instead of 510 ms and finish at about 775 ms instead of 1,140 ms, three runs each way. Three font requests either way (no duplicates, so the `crossorigin` matches), and no "preloaded but not used" warnings.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass, screenshots of / and /writing unchanged. Dash check clean. No reviewer: nothing visible changed, and the measurement is the check.
- Next: section breaks on phones.

## Cycle 65 · 2026-12-14 22:12 · section stops on narrower screens

- Item: backlog 1, section breaks on phones (from the Cycle 62 review). Commit `a1ee05d` on `loop`. CSS only.
- DIRECTION.md says that on mobile "the rail line is dropped and only the section stops remain, inline with the headings", and that was never built: below 1200px a section break was only whitespace while entries inside a section had hairlines. Now, below 1200px, each home section heading (Work, Projects, Writing, Contact) starts with an open stop, 16px before the text. On a phone the stop lines up with the route's stops (x 20 to 31) and the heading text with the route's labels (x 47), so the page reads as the route continuing. Desktop and the other pages are pixel identical to Cycle 64. The rail's variables moved out of the desktop query so both kinds of stop share `--rail-stop` and `--rail-color`.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass, screenshots of / and /writing at 1440 and 390 in both themes, crops at 1199, 1000, 800, and 390, no sideways scroll at any of them. Dash check clean.
- Review (fresh agent): taste 7, craft 7, ship ("better than plain headings"; no screen reader or forced colors issue). Adopted before commit: `width < 1200px` instead of `max-width: 1199px` (fractional widths fell between the two queries) and the shared variables. Not done: nudging the stop up about 1.5px to center it on the capitals rather than the line box (needs measuring at each size).
- Next: hero to Work gap.

## Cycle 66 · 2026-12-14 22:16 · hero to Work gap

- Item: backlog 1, hero to Work gap (from the Cycle 62 review). Commit `42faf11` on `loop`. CSS only.
- Hero to Work was 160px at 1440 (112 on phones): the hero's own bottom padding plus Work's top padding, while every other section break is one gap since Cycle 62. The hero now has no bottom padding, so the route's labels sit one section gap above Work, and Work's heading is 64px higher on the first screen at 1440. Cycle 38 closed this item when the other breaks were 192px; that reason no longer holds. The `--hero-pad-bottom` token is gone; the rail's join now ends at the route's bottom, which is Work's top, and its comment says so.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass (the rail one included), crops of the join at 1440 (one unbroken line with its corner) and of the route into Work on a phone. The cleanup after review is pixel identical to the first version. Dash check clean.
- Review (fresh agent): taste 8, craft 8, ship ("the 160px gap made the route look stranded"). Adopted before commit: drop the now-constant token and fix the join's stale comment.
- Next: the rail's end without `:last-child`.

## Cycle 67 · 2026-12-14 22:18 · rail end without `:last-child`

- Item: backlog 1, from the Cycle 62 review. Commit `f2e9330` on `loop`. CSS only; the pages look the same.
- The rail stopped its line at the last heading with `main > .hero ~ .section:last-child::after`, so anything ever added after Contact inside `main` would make the line run past the last stop. It now targets `.hero ~ .section:not(:has(~ .section))::after`, the section with no section after it. `:has()` is in every current browser (Firefox since 121); without it the line would only run to the bottom of Contact.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass. In Chromium at 1440, Contact's line is 109px both normally and with an `<aside>` appended to `main` (the old selector would have given it the full section height). Screenshots of / and /writing pixel identical to Cycle 66 apart from the route's moving dot. Dash check clean. No reviewer: nothing visible changed.
- Next: the stale image name.

## Cycle 68 · 2026-12-14 22:20 · encore screenshot renamed

- Item: backlog 1, the stale image name (from the Cycle 59 critique). Commit `34c7bec` on `loop`. The page looks the same.
- The full-size encore screenshot (opened by clicking the figure) was still `public/shop-watch-alert.png`, the project's old name, visible in the address bar. It's now `public/encore-alert.png`, next to the `encore-alert-*.webp` files, and `projects.ts`, `scripts/encore_alert.py` (its source), and the README tree say so. The old file is live on `main`, so `_redirects` sends `/shop-watch-alert.png` to `/encore-alert.png` with a 301, above the SPA fallback.
- Verified: lint, typecheck, and build pass with no warnings, all 16 smoke checks pass, the built figure links to `/encore-alert.png` and the file serves locally; screenshots of / and /writing identical to Cycle 67 apart from the route's moving dot. Dash check clean. Not verified: the redirect on Cloudflare itself (the sandbox's network settings refuse the preview host). No reviewer: nothing visible changed.
- At 22:20 the deadline hadn't passed, so the run re-took the lock and did one more cycle.

## Cycle 69 · 2026-12-14 22:23 · smoke check for the home title

- Item: backlog 1, the site title check (from the Cycle 59 critique). Commit `907bab3` on `loop`. Repo only; the site output is identical to Cycle 68, so its screenshots were reused for the history entry.
- The critique said `SITE_TITLE` matched `<title>` in `index.html` only because a comment said so. In fact the prerender writes `SITE_TITLE` into the built home page, so the two can't drift in production. What can break is the title a page puts back when you leave it. `scripts/smoke.mjs` has a 17th check: open a prerendered post, check it has its own title, click the post's Contact link (client-side to `/#contact`), and wait up to 2 seconds for the exact title the home page was prerendered with (the title is put back in an effect cleanup, which can run just after the home page appears; reading it once failed on the first try). The comment in `site.ts` now says what keeps the titles in line, and the README lists the check and notes the rail's stops below 1200px.
- Verified: typecheck, lint, and build pass with no warnings; all 17 smoke checks pass, three runs in a row. Changing the site title in the built JS only made the new check fail with both titles in the message, then it passed again on the real build. Dash check clean. No reviewer: nothing on the page changed.
- Run ended at 22:24 after cycles 59 to 69 (deadline 22:22; Cycle 69 started at 22:20). Next: unit tests for the small helpers, or a critique pass (the unblocked items left are small). Check the `/shop-watch-alert.png` redirect on a preview when a run can reach it.

## Cycle 70 · 2026-12-14 22:35 · unit tests for the date helpers

- Run started 22:32 (deadline 23:22). The repo access tool wasn't offered again; the clone in the working directory had push access.
- Item: backlog 1, unit tests for small helpers (from the Cycle 63 review). Commit `1e9f10b` on `loop`. Repo only; the pages look the same.
- `src/utils/date.test.ts` has 29 table tests for `formatDate` and `formatMonth`: every output form the site prints ("Dec. 14, 2026", "July 1, 2026", "Nov. 2026", "June 2026", a leap day) and 19 inputs that must throw with their exact message (Feb. 29, 2026 and 2100, Apr. 31, day 0 and 32, month 0 and 13, missing zero padding, extra time, leading space, prose, empty). `npm test` runs them with Node's built-in runner, which runs TypeScript directly on Node 22.18 and later, so no new packages. `tsconfig.test.json` (extends the Node config, allows `.ts` imports, `verbatimModuleSyntax`) type checks the tests as part of `npm run typecheck`; the site's `tsconfig.json` excludes them so the browser config never sees `node:test`. CI runs `npm test` after lint. README lists the command and the new files.
- InlineText's helpers were left out: they return React elements and aren't exported, so testing them would mean changing the component for the tests' sake.
- Verified: typecheck, lint, and build pass with no warnings, all 17 smoke checks pass, screenshots of / and /writing unchanged, no console errors. Mutations: dropping the last-day check failed 4 tests, renaming June failed 1; a type error in the test file failed `tsc -p tsconfig.test.json` while the site's `tsc` stayed clean. Dash check clean. No reviewer: nothing on the page changed.
- The `/shop-watch-alert.png` redirect still can't be checked: the sandbox's network settings refuse `*.mevcaus-dev.pages.dev`.
- Next: a critique pass (most items left are blocked on questions), then the no-JS dark theme if it removes the duplicate dark tokens.

## Cycle 71 · 2026-12-14 22:45 · Boise State entry stops repeating the hero

- Critique pass first (fresh agent, on the Cycle 70 build, all five routes at 1440 and 390 in both themes): 10-second 9, depth 8, taste 7, copy 6, craft 8, accessibility 8, performance 7, code 7, reach-out 7. Its main copy point: the same facts show up three or four times on the home page. Its items went to the backlog after checking each against the source. Two went to QUESTIONS.md instead (18, 19) because they touch the SPA fallback rule and Mev's own post. Not taken: dropping the section stops below 1200px ("they look like radio buttons"); DIRECTION.md asks for them and Cycle 65's reviewer liked them.
- Item: the critique's top item, repeated facts in Work. Commit `940fe17` on `loop`.
- The Boise State entry said "It answers questions from 20,000+ past tickets and KB articles, and about 20 coworkers use it", which the hero says a screen above and Projects says again. It now reads "I built a support assistant for the help desk team, on my own, in about a month. Coworkers ask it questions, and it answers from past tickets and KB articles." The link under it says "How I built it" instead of "More in Projects". Not changed: the Truckstop entry's first paragraph. It names the same stops as the route above it, but it also says what each one does (a producer publishes, a consumer saves), which the route's labels don't.
- Verified: lint and build pass with no warnings, all 17 smoke checks and 29 unit tests pass, screenshots of / at 1440 and 390 in both themes plus crops of Work. Dash check clean.
- Review (fresh agent): copy 6 to 7, 10-second 8, reach-out 7, depth 7, "a small improvement". Adopted before commit: the first cut ("on my own, in about a month." alone) left the longest job as the thinnest entry with no word on what the assistant does, so the second sentence came back without the numbers, and the vaguer link label changed. Added to backlog: the Projects summary for the assistant also restates the hero.
- Next: post titles that read as links.

## Cycle 72 · 2026-12-14 22:50 · post titles read as links

- Item: backlog 1, post titles read as links (from the Cycle 71 critique). Commit `54d0c5b` on `loop`. CSS only.
- Post titles on /writing and in the home Writing list are the only links in their rows, but their underline used `--rule` (about 1.3:1 light, 1.4:1 dark), so they looked like plain headings, and the token's own comment says it is "hairlines only, never meaning". The underline now uses `--text-3` (5.4:1 light, 6.2:1 dark). The title keeps the text color and weight, so the rows still read as headings; hover still turns it accent. log.css's top comment now names Writing as a user of the layout.
- Verified: lint and build pass with no warnings, all 17 smoke checks pass, screenshots of / and /writing at 1440 and 390 in both themes, plus crops of a title at rest, on hover, and with keyboard focus in both themes. Dash check clean.
- Review (fresh agent): taste 8, craft 8, accessibility 9, "small but correct", no regressions (it checked the underline pixels are #62666f and that it reads quieter than the accent links). Fixed before commit: the stale log.css comment. Added to backlog: the current nav item's underline has no set thickness, and keyboard focus on a title doesn't recolor it like hover does.
- Next: separate "More on GitHub" from the last project.

## Cycle 73 · 2026-12-14 22:56 · section closing links on their own line

- Item: backlog 1, separate "More on GitHub" from the last project (from the Cycle 71 critique). Commit `6d5dd40` on `loop`. CSS plus one label.
- Projects ends with the support assistant, an internal tool with no public repo, and "More on GitHub, including the code for this site" sat 24px under it with no divider, so it read like that tool's code link. `.section-more` (Projects and Writing) now has the same hairline as the rows above, with its text a row gap below the line. The 44px target's extra height (`--link-pad`) is now one token in `tokens.css`, used by `.log-link` and `.section-more`, and `.section-more` pulls in its bottom too, so link text to the next heading is 99px at 1440 and 66 on phones (Work to Projects is 96 and 64; before this it was 109 and 77). The label is "More on GitHub, including this site's code".
- Verified: lint and build pass with no warnings, all 17 smoke checks (the rail one included) and 29 unit tests pass, screenshots of / and /writing at 1440 and 390 in both themes, crops of both closing links before and after, the rail line unbroken through the Projects to Writing join. Dash check clean.
- Review (fresh agent): taste 7, craft 8, copy 7, "fixes the real problem"; the lone link reads as a list footer, not an empty row (38px hairline to text against 37 for a row). Adopted before commit: one `--link-pad` token and the matching bottom pull (it measured the 6px mismatch), and putting back the pointer to this site's code, since the hairline already fixes the misreading (the first try said "More projects on GitHub", which also promised more than the profile may show). Noted for the Writing cap item: "All writing" leads to the same two posts the home page lists.
- Next: guard the theme's localStorage calls.

## Cycle 74 · 2026-12-14 22:59 · theme works with site storage blocked

- Item: backlog 1, guard the theme's localStorage calls (from the Cycle 71 critique). Commit `84dec26` on `loop`. The pages look the same.
- When a browser blocks site data, reading `localStorage` throws. The inline script in `index.html` then never set `data-theme`, so the theme toggle stayed hidden (it's `.js-only`) and `useTheme` reported dark on a light page. The script now wraps the read in try/catch and ignores any stored value that isn't `light` or `dark`. `useTheme.ts` reads and writes through `storedTheme()` and `storeTheme()`, which do the same, and a `picked` ref keeps a theme the visitor chose for the rest of the visit when it can't be saved (otherwise a system setting change would undo it).
- `scripts/smoke.mjs` has an 18th check: with `localStorage` throwing a SecurityError on access (an init script), the home page in light mode gets `data-theme="light"`, the "Switch to dark mode" button works, and nothing logs an error. It fails on the Cycle 70 build ("data-theme is null") and passes on this one. README and the smoke file's header list it.
- Verified: typecheck, lint, and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, the guarded script is in every prerendered page, screenshots of / and /writing unchanged with no console errors. Dash check clean. No reviewer: nothing on the page changed.
- Next: delete dead code.

## Cycle 75 · 2026-12-14 23:01 · dead code removed

- Item: backlog 1, delete dead code (from the Cycle 71 critique). Commit `85d0f95` on `loop`. The pages look the same.
- Gone, each checked unused first: `tags` on every post in `postIndex.ts` (never read, but shipped in the home bundle); `InlineText`'s `[label](href)` link parsing (no data has used it since Cycle 61 moved the post ask into a footer), plus `posts.ts`'s note about it and `LinkTo`'s `className` prop, whose only other value came from that parser; `id="hero"` (nothing links to or queries it). The print rule's text color was `#1c1917` from the old stone palette; it's now `#15171a`, the light theme's `--text`, with a comment.
- Verified: typecheck, lint, and build pass with no warnings, all 18 smoke checks and 29 unit tests pass. The prerendered HTML of /, /writing, and both posts is identical to Cycle 74's apart from the removed `id`; the main JS bundle is 419 bytes smaller (209,488 to 209,069). Screenshots of /, /writing, and the JavaDropbox post have no console errors. Dash check clean. No reviewer: nothing on the page changed.
- Next: GoProxy diagram labels.

## Cycle 76 · 2026-12-14 23:06 · GoProxy diagram labels

- Item: backlog 1, GoProxy diagram labels (from the Cycle 71 critique). Commit `e23055b` on `loop`. One spec in `src/data/diagrams.ts`.
- "client" and "GoProxy" sat on different baselines (34 and 40), and "round robin or / least connections" hung under the bottom backend, as if it named that server. Both top labels now sit 14px above the line like the other three diagrams. The routing note sits under the hub, right-aligned with GoProxy, on the same rows as "health checks" and the bottom stop, the way encore's "every 30 s / with jitter" sits under its line. The right half moved 8px right to make room (width 280 to 288, the phone limit), and the drawing is 34px shorter (124 to 90, the same as encore).
- Verified: lint (all four diagrams fit and no labels overlap), build, and all 18 smoke checks pass; 2x renders of the diagram before and after at 1440 and 390 in both themes, compared with the encore diagram, and full home page screenshots. Dash check clean.
- Review (fresh agent): taste 6 to 7, craft 6 to 7, depth 6, "a real meaning error, and it is fixed". Adopted before commit: the first try broke the note into three lines ("round robin / or least / connections"), which split the algorithm's name and left the note hanging 20px under the bottom stop; the reviewer's two-line layout with the wider right half replaced it. Added to backlog: `check-diagrams.mjs` checks labels against each other but not against stops or lines.
- Next: support assistant summary repeats the hero.

## Cycle 77 · 2026-12-14 23:10 · support assistant summary

- Item: backlog 1, the support assistant summary repeats the hero (from the Cycle 71 review). Commit `ff3f42b` on `loop`. One line in `projects.ts`.
- The summary said "A RAG assistant for Boise State's IT help desk that answers questions from past tickets and KB articles", the third telling after the hero and the Work entry (which since Cycle 71 says "Coworkers ask it questions, and it answers from past tickets and KB articles"), with the kind line right beside it saying "Internal tool at Boise State". It's now "A RAG assistant over past help desk tickets and KB articles.", a technical line like the other projects' summaries. The README table was left alone (it's a different reader and has no hero to repeat).
- Verified: lint and build pass with no warnings, all 18 smoke checks pass, screenshots of / at 1440 and 390 in both themes, element shots of the entry at both widths. Dash check clean.
- Review (fresh agent): copy 8, depth 7, "a small improvement". Adopted: "the help desk's past tickets" read stiff, so it's "past help desk tickets". Not taken: its rewrite "answers coworkers' questions from past help desk tickets", which would repeat the Work entry's new second sentence. Added to backlog: at 1440 the kind line wraps as "Internal tool at Boise / State".
- Next: the diagram check covers stops (repo only), then link styles.

## Cycle 78 · 2026-12-14 23:11 · diagram check covers stops and lines

- Item: backlog 1, from the Cycle 76 review. Commit `45d32a4` on `loop`. Repo only; the pages look the same.
- `scripts/check-diagrams.mjs` checked that labels fit and didn't overlap each other, but not stops or lines, so a label drawn over a stop passed. It now also fails when a label's box overlaps a stop (radius 6) or a line. Lines are read from the path data, which only uses absolute `M`, `H`, and `V` (a `lineBoxes` helper turns each run into a box with half the 1.5px stroke); any other command throws with the path in the message, so a diagonal line can't slip past unchecked. The header comment and the README's lint line say what it covers.
- Verified: all four diagrams pass; moving GoProxy's "backends" onto its stop failed with both the stop and the line named, moving "GoProxy" onto the client line failed, and an `L` command threw "can't read". Typecheck (it's in the Node config), lint, build, and all 18 smoke checks pass. Dash check clean. No reviewer: nothing on the page changed.
- At 23:13 the deadline hadn't passed, so the run did one more cycle.

## Cycle 79 · 2026-12-14 23:15 · link styles in one place

- Item: backlog 1, link styles in one place (from the Cycle 72 review). Commit `dfdb06c` on `loop`. CSS only.
- The header's current page link (`.site-nav a[aria-current]`) had no set underline thickness, so it drew heavier than every other 1px link. It now sets `text-decoration-thickness: 1px`. The comment above `.link` in `controls.css` now names the two links that keep the text color (post titles with a grey underline, and the current page in the header), so all three link styles are described in one place.
- Verified: lint and build pass with no warnings, all 18 smoke checks pass, screenshots of / and /writing at 1440 and 390 in both themes, crops of the header on /writing and of a post title at rest and with keyboard focus. Dash check clean.
- Review (fresh agent): craft 8, accessibility 8. The first version also turned a post title accent on keyboard focus, like its hover; the reviewer pointed out no other link, button, or nav item does that (the site-wide 2px ring is the focus cue), so that part came out before commit to keep focus consistent. Not done: the reviewer's other note, giving a focused title a 4px ring offset because the underline sits close to the ring.
- Run ended at 23:16 after cycles 70 to 79 (deadline 23:22). Next: the kind line wrap. Questions 18 and 19 are new; the Truckstop depth items still wait on 11 and 15, the demo link on 16, and the Sonnet 5 bullet on 17.

## Cycle 80 · 2026-12-14 23:37 · two line labels split evenly

- Run started 23:32 (deadline 00:22). The repo access tool wasn't offered again; the clone in the working directory had push access. No lock was held; took it.
- Item: backlog 1, the kind line wrap (from the Cycle 77 review). Commit `d9db8ae` on `loop`. CSS only.
- Measured every `.log-meta` label on /, /writing, and a post at 1440, 1200, 1000, 870, 390, and 360: only two wrap, both in Projects above 860px. The support assistant's broke as "Internal tool at Boise / State", one word alone and the school's name split. `.log-meta` now has `text-wrap: balance`, so it reads "Internal tool / at Boise State". encore's "Private repo, running / since Sep. 2026" breaks where it did. Work dates, post dates, and Contact labels are one line and unchanged; phones are unchanged (one column).
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, screenshots of / and /writing at 1440 and 390 in both themes with no console errors, crops of the encore and support assistant entries at 1440 and 1000 in both themes. Dash check clean (run with `LC_ALL=C.UTF-8`; the default locale makes `grep -P` reject `\x{2013}`).
- Review (fresh agent): taste 8, craft 8, code 8, ship. Adopted: the comment no longer quotes the label, so it can't go stale when the copy changes. Not taken: a non-breaking space in "Boise State" for browsers without balance (the site's floor is already Safari 17.5, which has it). Added to backlog: the encore caption and the paragraph under it both say "built for one Discord server"; the "20,000+ tickets" label can read as the question line's; encore's label splits mid-phrase (low).
- Next: the encore caption.

## Cycle 81 · 2026-12-14 23:40 · encore caption says it once

- Item: backlog 1, the encore caption repeats the next line (from the Cycle 80 review). Commit `6e05ea3` on `loop`. One string in `projects.ts`.
- The screenshot's caption was "An alert from the current version, built for one Discord server." and the "What I'm changing" paragraph right under it opens "It was built for one Discord server." The caption is now "A restock alert from the current version.", which is what the picture shows (the embed is labeled RESTOCK). The one-server fact stays in the paragraph, where it sets up the rebuild. Alt text unchanged.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, screenshots of / and /writing at 1440 and 390 in both themes with no console errors, crops of the figure, caption, and paragraph at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent): copy 8, ship, "a small, correct cut of duplicated copy". Its other notes: the screenshot shows a "stock not tracked" warning no bullet explains, and "hardened systemd unit" names no setting; both need Mev's facts, so they're questions 20 and 21. Added to backlog: the figure is unreadable at 390 and nothing says it opens full size.
- Next: the tickets label in the support assistant diagram.

## Cycle 82 · 2026-12-14 23:44 · tickets label belongs to its line

- Item: backlog 1, the support assistant diagram's tickets label (from the Cycle 80 review). Commit `184e4f3` on `loop`. One spec in `src/data/diagrams.ts`.
- "20,000+ tickets" hangs under the tickets line (the "regex scrub" label is above it), and its text sat 15px under that line and 17px over the question line, so it could read as the question's label. The question line, "Claude Sonnet 5", and "answers" moved down 16px, so the label is 15px from its line and 33px from the next. The diagram is 176px tall (was 160). Label offsets still match the other diagrams (14px above a line, 24 under, like JavaDropbox's "upload"). The spec's comment says why the gap is wider.
- Verified: lint (all four diagrams fit, no overlaps), build, all 18 smoke checks and 29 unit tests pass, no console errors, 2x crops of the diagram before and after at 1440 and 390 in both themes, full home page screenshots. Dash check clean.
- Review (fresh agent): taste 8, craft 8, code 8, ship. It read the 40 then 60px left spacing as grouping the index's two inputs apart from the question, mirrored by index, Claude, answers on the right. Its other notes: "index" never says what it runs on, and the scrub bullet doesn't say how it was checked (question 22); the Sonnet line names no reason (already question 17). Added to backlog (low): the diagram check can't catch a label equally near two lines.
- Next: the encore figure on phones.

## Cycle 83 · 2026-12-14 23:48 · encore screenshot gets a visible full size link

- Item: backlog 1, the encore figure on phones (from the Cycle 81 review). Commit `49363a3` on `loop`.
- The screenshot was wrapped in a link to the full PNG. Nothing visible said it could be opened, and the link's accessible name was the image's alt text, so it never said where it went. The image is now a plain `<img>` (alt unchanged), and the caption reads "A restock alert from the current version. Full size", with "Full size" a `.link` to `/encore-alert.png` and " image" visually hidden, so a screen reader's links list says "Full size image". The dead `.project-figure-link` rule is gone and the `full` field's doc comment says the caption links it. On phones the link wraps to its own line under the caption.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, the prerendered caption has the link, no console errors, crops of the figure, caption, and paragraph at 1440 and 390 in both themes (unchanged after the hidden text). Dash check clean.
- Review (fresh agent): copy 8, craft 8, accessibility 8, code 9, ship. Adopted before commit: the visually hidden " image" (the visible "Full size" alone passes 2.4.4 from context but not 2.4.9 in a links list). Not changed: clicking the image now does nothing (the reviewer called it minor; the link sits right under it). Its skeptic's note: the PNG opens fitted to a phone's width, so the text is still small there. Added to backlog: a phone-sized crop of just the embed card. Its caption note (point at the "stock not tracked" line) waits on question 20.
- Next: the phone crop of the encore screenshot.

## Cycle 84 · 2026-12-14 23:52 · critique pass, then Go tooling as code

- Item: backlog 1, the encore screenshot on phones (from the Cycle 83 review), closed without a change. A crop can't make it readable without losing content: the title runs to x 1020 of 1336, the disclaimer line to about 1250, and the cart buttons (proof of the "one-tap cart links" bullet) sit at the bottom, so any crop that makes the text noticeably bigger cuts words or the buttons. Pinch zoom works, since phones load the 1120w webp.
- Most items left were blocked on questions, so a critique pass ran first (fresh agent, the Cycle 83 build, all five routes at 1440 and 390 in both themes): 10-second 8, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 7, code 8, reach-out 7. Its items went to the backlog after checking each against the source. Not taken: sentence case for post titles (Mev's own post is title case, and the two should match), dropping "It was a full lifecycle thing." from the Truckstop post (those are Mev's words in SITE_LOOP.md).
- Then the critique's item 4, as this cycle's change. Commit `3691ada` on `loop`. The GoProxy and encore bullets named `sync/atomic`, `go test -race`, `go vet`, and `/health` as plain words while JavaDropbox's `X-XSRF-TOKEN` was code; all four are inline code now. `InlineText` let any code with spaces wrap, which could split `go test -race`; now code up to 24 characters (`MAX_UNBROKEN`, about 200px) stays on one line too. The SQL line in Mev's post (27 characters, the only other inline code with spaces) still wraps.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, the prerendered HTML marks the five Projects pieces whole and the SQL not, no console errors, crops of the GoProxy and encore bullets at 1440 and 390 in both themes, the post at 390. Dash check clean.
- Review (fresh agent): depth 8, taste 8, craft 8, code 7, ship. Adopted before commit: the first version's limit was 16 (`SHORT_CODE`), which the reviewer called a number picked to sit between 13 and 27; it's 24 now with the reason in the comment, so `go test -race ./...` wouldn't split either. Added to backlog (low): the gap inline code's padding leaves before a comma, and `next.text` not going through `InlineText`. Its GoProxy note (one bullet, no "What I'd change") waits on question 16.
- Next: lead the Truckstop entry with the load board.

## Cycle 85 · 2026-12-15 00:02 · Truckstop entry leads with the load board

- Item: backlog 1, from the Cycle 84 critique. Commit `60b22fc` on `loop`. Copy in `src/data/experience.ts`.
- The Truckstop entry opened with the phone field retold stop by stop ("copied in from Salesforce, published to Kafka by a producer, saved by a consumer, and read by Angular through GraphQL"), right under the hero that says it shipped end to end and the route that draws every stop. The load board call (about 200 ms slower, fewer than 20 loads, the team kept showing them) came second. Now the load board paragraph is first, unchanged, and the entry's second paragraph is "I shipped the phone field in the route above and updated the SQL for it. I've also fixed bugs in the Angular frontend, and I've had about 5 merge requests merged." Three paragraphs became two. The stop by stop detail lives in the route and the write-up.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes, crops of the Truckstop entry at both widths in both themes. Dash check clean.
- Review (fresh agent, on the first version): 10-second 8, depth 6, copy 7, reach-out 7, ship ("opens on a real tradeoff with a number instead of repeating the hero"). Adopted before commit: the first version kept a shorter stop by stop sentence ("a producer publishes it to Kafka, a consumer saves it, and Angular reads it through GraphQL"), and every noun in it is a route label, so it became one clause and joined the bug fix paragraph. Not taken: its "rule break" ("Truckstop's public product" is in SITE_LOOP.md's facts word for word; the reviewer didn't have that line), and leading the load board paragraph with "I wrote the SQL" (the team asked for the change, so "the team wanted" first is the true order). Cycle 71 had kept the producer and consumer verbs as the one thing the route doesn't say; with the paragraph second, the route a screen above and the post covering each stop, they no longer earn a sentence.
- Next: the 6 weeks in the hero.

## Cycle 86 · 2026-12-15 00:07 · the 6 weeks moves to the Work entry

- Item: backlog 1, from the Cycle 84 critique. Commit `85866c8` on `loop`. Copy in `Hero.tsx` and `experience.ts`.
- The hero said "It took about 6 weeks and crosses eight stops". The critique's point: in 10 seconds "one field, six weeks" invites the wrong math, and DIRECTION.md put both numbers in the Work entry. Cycle 5 added it to replace a stack list, not for the number, so moving it doesn't undo that reason. The hero now says "I shipped a new phone field on customer accounts to production, end to end. It crosses eight stops, from Salesforce to the Angular screen." The Truckstop entry's second paragraph opens "The phone field in the route above took about 6 weeks, start to done. I updated the SQL for it." On phones the hero is one line shorter and the email button is higher.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes (name, role, proof, and the email and resume buttons still on the first screen at both), crops of the Truckstop entry. Dash check clean.
- Review (fresh agent): 10-second 8, depth 7, copy 7, craft 9, ship ("better without 6 weeks"). Adopted before commit: the first hero version made one 24 word sentence ("..., end to end, through eight stops from Salesforce to the Angular screen"), so it's two sentences again; the first Work version joined two unrelated facts with "and" ("took about 6 weeks to ship, and I updated the SQL for it"), so they're split. Added to backlog (low): "the route above" points at a drawing with no visible label.
- Next: `role="list"` on unstyled lists.

## Cycle 87 · 2026-12-15 00:11 · every list says role="list"

- Item: backlog 1, from the Cycle 84 critique. Commit `2bd27eb` on `loop`. The pages look the same.
- `src/index.css` turns off list markers on every `ul` and `ol`, and Safari's VoiceOver then stops announcing a list as a list unless it says `role="list"` (the eslint config already allows that on purpose). Only the route and the footer links had it. Now the header nav, hero actions, project decisions, project links, Contact's links, and the 404 page's links do too, so the rule is simply "every list". `scripts/smoke.mjs`'s JS off check now also fails when a prerendered page has a `ul` or `ol` without it, and its header says so.
- Verified: lint and build pass with no warnings; all 18 smoke checks and 29 unit tests pass. Removing the hero list's role made "/ renders with JS off" fail with "1 list(s) without role="list"", then it passed again with the role back. The built home page has 10 lists, all with the role. Screenshots of / and /writing at 1440 and 390 in both themes are pixel identical to Cycle 86's apart from the route's moving dot. Dash check clean. No reviewer: nothing on the page changed.
- Next: delete App.css.

## Cycle 88 · 2026-12-15 00:14 · App.css deleted

- Item: backlog 1, from the Cycle 84 critique. Commit `64de90d` on `loop`. The pages look the same.
- `src/App.css` was the last of the old stylesheet (40 lines): `.section`, `.section-title`, and the print rules. The section rules are now `src/styles/section.css`, imported in `index.tsx` right after `log.css`, which is where App.css sat in the bundle (App.tsx imported it after index.tsx's style imports), so the cascade is unchanged; rail.css's `.section-title` still comes before it. The print rules moved to the end of `index.css`: they use `!important` or style `#root`, which nothing after index.css touches. App.tsx no longer imports CSS. The README's tree lists `section.css` and drops App.css.
- Verified: lint and build pass with no warnings (the CSS bundle is the same size, 16.90 kB), all 18 smoke checks and 29 unit tests pass, the print rules are in the built CSS. Screenshots of /, /writing, the Truckstop post, and the 404 page at 1440 and 390 in both themes are pixel identical to the last build before this change apart from the route's moving dot. Dash check clean. No reviewer: nothing on the page changed.
- Next: the README's decisions.

## Cycle 89 · 2026-12-15 00:16 · README decisions

- Item: backlog 1, from the Cycle 84 critique, first piece. Commit `fa1759e` on `loop`. README only; the site output is identical to Cycle 88, so its screenshots were reused for the history entry.
- The README had a feature list and a 70 line file tree but no reasons. A new "Decisions" section has six lines, each checked against the code first: prerender then hydrate (`prerender.mjs`, `hydrateRoot` in `index.tsx`), the route as an `<ol>`, the form reading `FormData` on submit with no React state for its fields, `Record<PostSlug, PostBlock[]>` for post bodies, the route and diagrams opting out of forced colors (`forced-color-adjust: none` with system colors), and `role="list"` on every list (Cycle 87). "Résumé" in the tree is "Resume".
- Verified: lint passes, dash check on the README clean. No reviewer: nothing on the page changed.
- Moved the Truckstop link label item to the top (small and visible); the tree trim is the README item's second piece.

## Cycle 90 · 2026-12-15 00:18 · Truckstop link says what it is

- Item: backlog 1, from the Cycle 84 critique. Commit `2280fef` on `loop`. Copy in `src/data/experience.ts`.
- The Truckstop entry's link to "One Field, Eight Stops" said "The write-up", which only says a document exists. It's now "How I shipped it", parallel to the Boise State entry's "How I built it". Also fixed a flaw from Cycle 86: at 390, "about 6 / weeks" split across lines, so "6 weeks" and "200 ms" in the entry use a non-breaking space, the way the GPA line already does.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes, crops of the Truckstop entry (both numbers stay with their units at 390). Dash check clean.
- Review (fresh agent): copy 8, ship ("says what you'll learn"). Its caveats, not changed: the label doesn't hint at the join story in the post, and the two parallel labels lead to different kinds of place (a project entry and a post).
- Run ended at 00:22 after cycles 80 to 90 (deadline 00:22). Next: trim the README's file tree, then the low items. Questions 20 to 22 are new; the Truckstop depth items still wait on 11 and 15, the demo link on 16, and the Sonnet 5 bullet on 17.

## Cycle 91 · 2026-12-15 00:21 · README tree trimmed

- At 00:21 the deadline (00:22) hadn't passed, so the run re-took the lock and did one more cycle.
- Item: the README item's second piece (from the Cycle 84 critique). Commit `5ce36dc` on `loop`. README only; the site output is identical to Cycle 90, so its screenshots were reused for the history entry.
- The Project Structure tree listed nearly every file in about 70 lines. It's now 9: `src/data`, `sections`, `components`, `styles`, `entry-server.tsx`, `scripts`, `public`, and the CI workflow, each with one line on what it holds. The CI line names what `check.yml` actually runs (lint, unit tests, build, smoke test). With Cycle 89's Decisions section, the README now reads as reasons, not an inventory.
- Verified: lint passes, every path in the tree exists, dash check on the README clean. No reviewer: nothing on the page changed.
- Run ended at 00:22 after cycles 80 to 91. Next: the backlog's top unblocked items are the low ones (the screenshot redirect check and the demo link wait on network access; the Truckstop depth items on questions 11 and 15; the Sonnet bullet on 17), so the next run should start with a critique pass. Questions 20 to 22 are new.

## Cycle 92 · 2026-12-15 00:53 · repo links at the top of each project

- Run started 00:32 (deadline 01:22). The repo access tool wasn't offered; the clone in the working directory had push access. No lock was held; took it. WebFetch of javadropbox.mevcaus.dev asked for approval nobody could give and timed out after 5 minutes, and the shell's proxy refuses both javadropbox.mevcaus.dev and the Cloudflare preview, so the network items stay blocked.
- Critique pass first (the last run asked for one; fresh agent, the Cycle 91 build, /, /writing, and the Truckstop post at 1440 and 390 in both themes): 10-second 9, depth 8, taste 7, copy 7, craft 8, accessibility 9, performance 8, code 7, reach-out 7. Added to backlog: the support assistant introduced three times on /, preloading the mono font, and code highlighting by CSS variables. Not taken: "JavaDropbox contradicts itself" (the post rejects a startup scan as the way to sync, then proposes a light one as cleanup; the card's line is the post's own next step, and it's Mev's post); swapping the Truckstop paragraphs back (Cycle 85 led with the load board on purpose, and "about 5" is Mev's wording); the post's stock phrases (question 19); unknown URLs returning 200 (question 18).
- Item: the critique's "repo links are buried". Commit `79958b7` on `loop`. JavaDropbox and GoProxy said "Public repo" as plain text in the left column, and the only link to their code was "Code on GitHub" at the bottom, after the summary, diagram, three bullets, and "What I'd change". The left column now links the repo by name, `mevcaus/JavaDropbox` and `mevcaus/goproxy`, with a visually hidden " on GitHub". `kind: string` is now `source: { repo: string } | { note: string }`, and the bottom "Code on GitHub" link is built from the same repo path, so each URL is written once. `githubRepoUrl` sits in `contact.ts` next to `GITHUB_URL`. encore and the support assistant keep their notes.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes, crops of both entries and the focus ring. The link's tap area measures 44px tall (taps 10px above and below land on it). Dash check clean.
- Review (fresh agent): depth 8, taste 8, copy 9, craft 8, accessibility 7, code 7, ship. Adopted before commit: the 21px tall link got a 44px tap area (`.meta-link`, an `::after` inset by `(44px - 1lh) / 2`; the first try was 40px until the link became inline-block), the srcSet map's `source` parameter that shadowed the new field is `img`, the URL helper moved next to `GITHUB_URL`, and the field's comment no longer describes rendering. Not changed: GoProxy's bottom row is now only "Code on GitHub", a second link to the repo (kept so every public entry ends the same way).
- Next: the support assistant three times on /.

## Cycle 93 · 2026-12-15 00:56 · the Truckstop entry says what shipped

- Item: backlog 1, the support assistant introduced three times on / (from the Cycle 92 critique), closed without a change. Cycle 71 already cut the Boise State Work entry to one sentence and its reviewer brought the "what it does" sentence back, because the longest job became the thinnest entry. The hero (10 seconds), the Work entry (the job), and Projects (how it's built) each serve a different reader; another reword would only swing back. Then backlog 2, "the route above" (from the Cycle 86 review), as this cycle's change.
- Commit `cab00e6` on `loop`. One string in `experience.ts`. The Truckstop entry's second paragraph opened "The phone field in the route above took about 6 weeks, start to done. I updated the SQL for it." The route has no visible caption and on phones is a long scroll up, so for someone who jumped to #work the pointer pointed at nothing. It now opens "I shipped a new phone field from Salesforce to Angular in about 6 weeks, and I updated the SQL for it." Naming the span also answers Cycle 86's worry that "one field, six weeks" invites the wrong math.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes, crops of the Truckstop entry at both widths in both themes. Dash check clean.
- Review (fresh agent, on the first version "Getting the phone field from Salesforce to Angular took about 6 weeks, start to done."): copy 7, 10-second 8, depth 7, reach-out 7, ship. Adopted before commit: the sentence had no "I", so "I updated the SQL for it" right after made SQL sound like his only part; it now starts "I shipped", and "start to done" is gone. Not taken: its exact wording "a new phone field on customer accounts, from Salesforce to the Angular screen", which repeats the hero word for word. Added to backlog as item 1: its third point (also the critique's), lead the entry with what shipped, since Cycle 85's reason for the current order no longer holds.
- Next: lead the Truckstop entry with what shipped.

## Cycle 94 · 2026-12-15 00:59 · Truckstop entry leads with what shipped

- Item: backlog 1, from the Cycle 92 critique and the Cycle 93 review. Commit `96e53e9` on `loop`. Copy in `experience.ts`.
- The Truckstop entry opened with the load board change that didn't ship ("the team decided to keep showing them"), so a recruiter skimming Work read that before the feature that did. Cycle 85 had put the load board first because the phone field paragraph then retold the route stop by stop; since Cycle 93 it's two short sentences opening "I shipped a new phone field", so the paragraphs are swapped. The load board decision follows unchanged. The link under the entry said "How I shipped it", which now sat right under the load board paragraph; it's "Write-up: the phone field and the 200 ms join" (non-breaking space), since the post covers both. One line at 390.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes, crops of the entry at both widths in both themes. Dash check clean.
- Review (fresh agent, on the first label "How I shipped the phone field"): 10-second 8, depth 7, copy 7, reach-out 7, "the swap is right", ship after its fix 1. Adopted before commit: the label sold only half the post, right under Mev's best story, so it names both. Not taken: cutting "about 5 merge requests merged" (Mev chose to share that number and asked for "about"). Its third point, who ran the test and whether an index or flag was tried, needs Mev: question 11 now also asks whether he ran the test.

## Cycle 95 · 2026-12-15 01:02 · mono font stays out of the preloads

- Item: backlog 1, preload the mono font (from the Cycle 92 critique). Commit `be485cd` on `loop`. Repo only; the built pages are byte identical to Cycle 94, so its screenshots were reused for the history entry.
- `prerender.mjs` preloads Plex Sans 400 and 600 and left Mono out on purpose ("Mono waits for the CSS"), so this cycle measured before changing it. Chromium through Playwright, 1440 wide, cache off, 1.6 Mbps down with 150 ms latency, median of 5 loads of /: preloading Mono too brought it in at 710 ms instead of 1090, but pushed both Sans files back about 75 ms and first paint (and LCP) from 844 to 904 ms. The late Mono swap without the preload shifts the layout by at most 0.0005 (CLS, 3 loads each of / and /writing at 1440 and 390; 0.1 is the "good" line). So the preload costs first paint and buys nothing measurable. Reverted it, and the comment now gives those numbers so the question doesn't come back.
- Verified: lint, build, all 18 smoke checks and 29 unit tests pass; `build/index.html` is identical to Cycle 94's. Dash check clean. No reviewer: nothing on the page changed.
- Next: code highlighting by CSS variables.

## Cycle 96 · 2026-12-15 01:05 · code highlighting by CSS variables

- Item: backlog 1, from the Cycle 92 critique. Commit `6b2b033` on `loop`. The posts look the same.
- Shiki wrote an inline light color on every token, so `WritingPost.css` forced dark mode with `color: var(--shiki-dark) !important`, forced the code background with `!important`, and fixed two light colors that miss AA by matching color values inside `style` attributes (`span[style*='#267F99' i]`). Now `scripts/highlight.mjs` exports one `highlight(code, lang)` with `defaultColor: false` (each token gets `--shiki-light` and `--shiki-dark`, no inline color) and the two AA fixes as `colorReplacements` (#267F99 to #1f6a80, #008000 to #076f49), and the CSS is two plain rules with no `!important`. The command line use is unchanged. Side effect: with JS off, the AA fixes now apply too (they used to need `[data-theme='light']`).
- The four Java blocks in the JavaDropbox post were regenerated from their own text: a one-off script stripped each block back to plain code, checked that the old options reproduced the stored HTML byte for byte (all four did), then swapped in the new output.
- Verified: lint and build pass with no warnings, all 18 smoke checks and 29 unit tests pass, no console errors. Screenshots of the JavaDropbox post at 1440 and 390 in both themes are pixel identical to Cycle 95's. Gzipped, the post chunk is 29 bytes bigger and its CSS 58 bytes smaller. Dash check clean. No reviewer: nothing on the page changed.
- Next: the no-JS dark theme (optional), then the low items.

## Cycle 97 · 2026-12-15 01:11 · the site follows the system theme with JS off

- Item: backlog 1, the no-JS dark theme (optional; only if it removes a token block rather than adding one). Commit `e340c07` on `loop`.
- `tokens.css` had a light block (`:root, [data-theme='light']`) and a dark block (`[data-theme='dark']`), and only the inline script sets data-theme, so with JS off the page was always light. Now one `:root` block sets `color-scheme: light dark` and each color as a `light-dark()` pair (contrast comments give both), and `[data-theme]` only pins `color-scheme`. The code highlighting rule from Cycle 96 is one `light-dark(var(--shiki-light), var(--shiki-dark))`. Nothing else in the CSS needed data-theme for color.
- Verified: lint and build pass with no warnings, all smoke checks (19 now) and 29 unit tests pass, no console errors. With JS on, screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes are pixel identical to Cycle 96's, apart from a 16x9 box that is the route's moving dot (cropped to confirm). With JS off, a dark system setting gives the dark background, text, and code colors (screenshots of / and a code block), and light still gives light. Dash check clean.
- Review (fresh agent): craft 9, accessibility 9, code 9, ship. It checked `--accent-hover`'s `color-mix()` resolves on both sides, pinned and unpinned. Adopted before commit: printing from dark mode only forced the body to white and kept grey text, links, and code in dark colors (about 2:1 on paper), which JS off now also reaches. The print rules now set `color-scheme: light` on `:root` and `:root[data-theme]`, and the hard-coded body color is gone; measured in print media from dark, a label prints #62666f and a link #1238b0. Also adopted: a smoke check that JS off with a dark system setting gives the dark background. Not done: testing in WebKit (Safari 17.5 is the first with `light-dark()`), because the sandbox has only Chromium; added to backlog.

## Cycle 98 · 2026-12-15 01:14 · encore's label breaks after the comma

- Item: backlog 1, the encore label break (low, from the Cycle 80 review). Commit `fc1f898` on `loop`. One string in `projects.ts`.
- Above 860px the label wrapped "Private repo, running / since Sep. 2026", splitting the phrase. No reword read as well and stayed true, so the data uses non-breaking spaces inside "running since Sep. 2026" (23 mono characters, about 179px of the 200px column), the way "6 weeks" and "200 ms" already do. It now reads "Private repo, / running since Sep. 2026", like "Internal tool / at Boise State". A comment says why the escapes are there.
- Verified: lint and build pass with no warnings, all 19 smoke checks pass, no console errors, screenshots of / at 1440 and 390 in both themes, crops of the label; measured two lines at 1440, 1000, and 870 and one line at 390 and 360. Dash check clean.
- Review (fresh agent): craft 8, ship. Adopted before commit: the comment, so a later copy edit keeps the escapes.

## Cycle 99 · 2026-12-15 01:15 · "What I'd change" through InlineText

- Item: backlog 4, `next.text` through InlineText (low, from the Cycle 84 review). Skipped ahead of the diagram check item (backlog 1) because that one needs a design for which line a label belongs to and wouldn't fit the minutes left before the deadline. Commit `b2a68f6` on `loop`. The pages are unchanged.
- The "What I'd change" paragraph rendered `next.text` as a plain `<p>`, so a backtick there would have shown literally while the decisions above it render code. It now goes through `InlineText`, and the component's comment names both uses. None of the four texts has a backtick today.
- Verified: lint and build pass with no warnings, all 19 smoke checks pass; the prerendered home page differs from Cycle 98's only in the script's hash, so Cycle 98's screenshots were reused for the history entry. Dash check clean. No reviewer: nothing on the page changed.

## Cycle 100 · 2026-12-15 01:17 · screenshots wait for the route dot

- Item: backlog, screenshots catch the route dot mid-travel (low, tools, from the Cycle 84 critique). Change to `tools/shoot.py` on `loop-state`; nothing pushed to `loop`, so no history entry.
- The dot runs for about 2.5 s after load (RouteLine.css: 300 ms delay, 2 s travel, 240 ms arrive) and the script waited 1.5 s, so HISTORY.md showed it mid-line and screenshot diffs between builds always flagged its box. The wait is now 2.8 s, with the timing in a comment.
- Verified: two runs of / at 1440 and 390 in both themes are pixel identical to each other, and a crop shows the dot filled on Angular.

## Cycle 101 · 2026-12-15 01:19 · punctuation sits against inline code

- Item: backlog, inline code before punctuation (low, from the Cycle 84 review). Skipped the diagram check and router items for the same reason as Cycle 99 (too big for the minutes left). Commit `64ca788` on `loop`.
- Inline code's 0.3em side padding left a comma after it looking like a stray space ("`go test -race` ,"). `InlineText` now marks code followed by `. , ; : ) ! ?` with `inline-code--tight`, which gives back half the right padding (`margin-right: -0.15em`). Six spots in Projects and the posts have it.
- Verified: lint and build pass with no warnings, all 19 smoke checks and 29 unit tests pass, no console errors, screenshots of / and the JavaDropbox post at 1440 and 390 in both themes, a 2x before and after crop of the GoProxy bullet. Dash check clean.
- Review (fresh agent): craft 8, ship. Added to backlog: the left side ("(`foo`)") and closing quotes aren't covered; nothing uses them yet.
- Run ended at 01:20 after cycles 92 to 101 (deadline 01:22). Next: the diagram check (label nearer its own line), then the optional router split. The network items still need WebFetch approval or allowed hosts (question 16); the Truckstop depth items wait on 11 and 15, the Sonnet bullet on 17. Question 11 now also asks who ran the load board test.

## Cycle 102 · 2026-12-15 01:21 · router size measured

- At 01:20 the deadline (01:22) hadn't passed, so the run re-took the lock for one more short cycle. Item: the first piece of "smaller router" (optional, from the Cycle 84 critique), which says to measure first. Nothing pushed to `loop`.
- A throwaway Vite config (not committed) put react-router and its dependencies, React, and the app in separate chunks. Gzipped with -9: router 13.4 KB, React 45.3 KB, app 10.8 KB. So the router is about a fifth of the 69.5 KB main JS, close to the critique's 15 KB guess. The backlog item now has the numbers and the list of what a replacement must cover.
- Run ended at 01:21 after cycles 92 to 102. Next: the diagram check (label nearer its own line), then the router's next piece.

## Cycle 103 · 2026-12-15 01:21 · diagram check catches a label between two lines

- At 01:20 the deadline hadn't passed, so the run re-took the lock once more. Item: backlog 1, the diagram check can't tell which line a label belongs to (low, repo only, from the Cycle 82 review). Commit `4d908b9` on `loop`. The pages are unchanged; Cycle 101's screenshots were reused for the history entry.
- Instead of tagging each label with its stop (the backlog's idea), `check-diagrams.mjs` works it out: for each label it measures the gap to every horizontal run the label sits over or under, and fails when the second nearest is less than 1.5 times as far as the nearest (`NEAREST_RATIO`). No data changes needed. The header comment and the README's lint line say so.
- Verified: all four current diagrams pass. Run against `diagrams.ts` from before Cycle 82, it fails with exactly that bug ("20,000+ tickets" is 14.3px from one line and 16.3px from another) and nothing else. Lint, build, and all 19 smoke checks pass. Dash check clean. No reviewer: nothing on the page changed.
- Run ended at 01:22 after cycles 92 to 103 (deadline 01:22). Next: the router's next piece (Cycle 102 measured it at 13.4 KB of 69.5 KB gzipped). The network items still need WebFetch approval or allowed hosts (question 16); the Truckstop depth items wait on 11 and 15, the Sonnet bullet on 17.

## Cycle 104 · 2026-12-15 01:52 · React Router replaced with a small typed router

- Run started 01:32 (deadline 02:22). The add_repo tool wasn't in this session, but the repo was already cloned in the working directory, so the run used that clone. No new answers in QUESTIONS.md, no Mev's notes, `main` had nothing `loop` lacked.
- Item: backlog 1, smaller router (from the Cycle 84 critique, measured in Cycle 102). Commit `22a12f4` on `loop`.
- `react-router-dom` is gone. `src/routes.ts` turns a path into a typed `Route` union (trailing slash and the section's case ignored, slug decoded, like before) and `App.tsx` switches over it; `content()` returns a `ReactElement`, so a route with no case is a type error (checked by adding one in a scratch edit: TS2366). `src/router.tsx` (139 lines) has BrowserRouter, StaticRouter for the prerender, Link (modified and middle clicks go to the browser, a link to the current URL replaces), Redirect, `usePathname`, and `useNavigationType`.
- Back and Forward render with `flushSync`, so the page is full height when the browser restores the scroll position. Back from a post to the home page now lands where the reader left (5004 px); the old build landed at 540. Clicks render in a transition inside one Suspense boundary around every page, so the home page stays up while a post's chunk loads (checked with the chunk held 1.5 s; before, `main` went blank).
- Main JS gzipped (-9): 68.8 KB to 56.5 KB. Prerendered HTML matches the old build except React Router's `data-discover` attribute and the moved Suspense markers.
- Tests: 4 new unit tests for `matchRoute` (33 pass), a new smoke check that a post link and Back don't reload, the post opens at the top, and Back restores the scroll spot (passed 6 of 6 runs; it failed 2 of 4 before `flushSync`). README: a "No router library" decision and the stack row.
- Verified: lint and build pass with no warnings, all 20 smoke checks pass, no console errors, screenshots of /, /writing, and a post at 1440 and 390 in both themes look as before. Dash check clean.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 7, performance 9, code 7, reach-out 8. Fixed before commit: "a new page is a type error" wasn't true (`ReactNode` allowed undefined), per-route Suspense boundaries blanked the page during a lazy load despite the comment, a dead `second !== ''` check, a Link comment that claimed `download` handling, and React Router history in code comments (now only in the README). Added to backlog: focus and announce the new page after a link (top item), and Back's scroll restore in WebKit and Firefox (folded into the WebKit check).
- Next: focus and announce on in-site navigation.

## Cycle 105 · 2026-12-15 02:04 · focus lands on the new page's heading

- Item: backlog 1, focus and announce on in-site navigation (accessibility, from the Cycle 104 review). Commit `ace727f` on `loop`.
- After a link inside the site opens a page (a PUSH), `focusLanding` in `App.tsx` focuses the heading the reader lands on: the page's h1, or for `/#contact` the section's h2 (the same element `useHashScroll` scrolls to, through a shared `hashTarget` that also follows the old ids). It sets tabindex -1 for that landing only (removed on blur) and focuses with preventScroll, so it never fights the scroll. Back, Forward, redirects, same-URL links, and the first load leave focus alone.
- Keyboard users see the site's normal focus ring on the heading after Enter; a mouse click shows none (`:focus-visible`). Before, focus fell to BODY after a link, Tab restarted at the top of the document, and a screen reader announced nothing.
- Verified: lint and build pass with no warnings, all smoke checks pass (now asserting focus on the post's h1 and on the Contact h2), 33 unit tests pass, no console errors, screenshots of / and a post at 1440 and 390 in both themes, plus a keyboard run at both widths (Enter on a post link focuses the h1 at the top; Tab continues to the post's next link). Contact lands a few px past its top after a link from a post; the old build did the same (-2 and -15 px), so it's not from this change. Dash check clean.
- Review (fresh agent): 10-second 8, depth 8, taste 8, copy 9, craft 8, accessibility 8 (up), performance 9, code 7, reach-out 8. Fixed before commit: the first version hid the ring from keyboard users (now the site's ring shows), left tabindex on the heading for good, used a different target than the scroll for old ids, skipped h3s (project articles), and had a comment that said scrolling was the caller's job. Added to backlog: focus on Back and Forward (new top item), and the hash link edge cases (low).
- Next: focus on Back and Forward.

## Cycle 106 · 2026-12-15 02:14 · Back and Forward return focus to the link you left from

- Item: backlog 1, focus on Back and Forward (accessibility, from the Cycle 105 review). Commit `5ebbedc` on `loop`.
- The router's Link, on a click that opens a new entry, saves which link it was (its href and its index among the page's links with that href) on the entry being left, merged into `history.state`. On a Back or Forward that changes the path, `focusReturn` in `App.tsx` focuses that link again with preventScroll; when the page was left some other way, or the link can't take focus, it falls back to `focusLanding` (the h1 or the #section's heading). First load and #anchor jumps leave focus alone.
- A first try looked for the link that was on screen after Back, but Chromium restores the scroll position gradually here (the page has smooth scrolling), so after two frames scrollY was still 2 of 4776 and the check found nothing. Saving the link is exact instead.
- Verified: lint and build pass with no warnings, all smoke checks pass (now asserting focus is on the Writing list link the post was opened from after Back), 33 unit tests pass, no console errors. Probed at 390 and 1440: Back focuses the exact link (the list link, not the Work entry's link to the same post; a header link when that's what was clicked), Forward to a post left by Back focuses its h1, and Back between #anchors keeps focus on BODY. Screenshots of / and /writing in both themes at both widths look as before. Dash check clean.
- Review (fresh agent): 10-second 8, depth 8, taste 8, copy 7, craft 8, accessibility 9 (up), performance 9, code 7, reach-out 7. Fixed before commit: the comment named the wrong fallback cases, no fallback when the link can't take focus, and the save replaced `history.state` instead of merging. Added to backlog: focus after Back onto a lazy page that's still loading (low).

## Cycle 107 · 2026-12-15 02:16 · critique pass

- At 02:14 the deadline (02:22) hadn't passed. Every unblocked item left was low or conditional, and the old screenshot redirect check is still blocked (the sandbox's network settings refuse `*.mevcaus-dev.pages.dev`, checked again this run), so this cycle was a critique pass. Nothing pushed to `loop`.
- Fresh agent, the Cycle 106 build (/ at 1440 and 390 in both themes, /writing, the Truckstop post): 10-second 9, depth 7, taste 7, copy 8, craft 8, accessibility 8, performance 8, code 7, reach-out 7.
- Added to backlog, now at the top: an ask under the /writing list, a more compact mobile route line, the Truckstop Work entry repeating the hero (keeping Mev's load board wording and order), the support assistant first in Projects (check the old reasoning first), and splitting the "Frontend and infra" stack row.
- At 02:16 the deadline hadn't passed, so the run re-took the lock for Cycle 108. Next: the ask on /writing. The network items still need allowed hosts (question 16); the Truckstop depth items wait on 11 and 15, the Sonnet bullet on 17.

## Cycle 108 · 2026-12-15 02:22 · /writing ends with the ask

- Item: backlog 1, ask on /writing (from the Cycle 107 critique). Commit `79cd871` on `loop`.
- The ask that ended every post ("I'm looking for a new grad backend or full-stack role ... email me at mev@mevcaus.dev.") is now `components/HiringAsk.tsx` with its own CSS, and the /writing list ends with it too; before, that page had no way to reach Mev. The post passes its "All writing" and "Contact" links in as children, so the post footer renders as before. Under the list, the hairline runs the full width like the rules between rows and only the text indents. Print now keeps the ask (the one email on a printed post or list) and hides only the links back into the site.
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of /, /writing, and a post at 1440 and 390 in both themes. The post's prerendered HTML differs from before only in the class names and the new CSS link. Dash check clean.
- Review (fresh agent): taste 8, copy 9, craft 8, accessibility 8, code 9, reach-out 8; no regressions against the old post footer. Fixed before commit: the list's hairline was shorter than the row rules right above it, and print hid the only email.
- Run ended at 02:22 after cycles 104 to 108 (deadline 02:22). Next: the mobile route line (Hero). The network items still need allowed hosts (question 16); the Truckstop depth items wait on 11 and 15, the Sonnet bullet on 17.

## Cycle 109 · 2026-12-15 02:51 · the route folds into two rows on phones

- Run started 02:32 (deadline 03:22). The add_repo tool wasn't in this session, but the repo was already cloned in the working directory, so the run used that clone. No new answers in QUESTIONS.md, no Mev's notes, `main` had nothing `loop` lacked.
- Item: backlog 1, the mobile route line (from the Cycle 107 critique). Commit `ceeb77f` on `loop`.
- At 960px and below the eight stops stacked into a 224px vertical list that read like a skills list. Now they fold into two rows that turn at the right edge (Salesforce to Kafka, then consumer back to Angular), 93px tall, like a transit map. Top row labels sit above the line, bottom row labels below. Stops sit on the text edges like the desktop line, in the same column as the "○ Work" stop; each label shifts left by the same share of its width as its stop sits across the row (`--x` from the TSX, since CSS can't count back). Under 360px the route's labels drop to 12px so "Salesforce" and "database" keep apart. The folded route is capped at 100px a column, so at tablet widths it stays a compact figure by the caption.
- The hero shows the route's label as a mono caption, "The phone field's eight stops", at every width; the list is `aria-labelledby` it. The post's route keeps its hidden label.
- The dot follows the fold with one keyframes set for both layouts: ease in on the first leg, hold top speed through the middle 3% (the turn), ease out on the last. Measured per 20ms: one smooth peak at 1440 (no dip), steady through the turn at 390. Reduced motion parks it on Angular. Resizing still never restarts it.
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes, plus 768. Label gaps: 17.8px at 390, 10.5 at 360, 4.8 at 320; no horizontal scroll from 320 to 961. Dash check clean.
- Review (fresh agent, on the first version): 10-second 9, depth 8, taste 8, copy 8, craft 7, accessibility 9, performance 8, code 7, reach-out 7. Fixed before commit: the desktop dot stalled halfway (two speed peaks; now one), the folded stops sat 44px in from the text edge (centered columns; now on the edges), a dead `--row` variable, the 47%/53% repeated, `--row` and the back-row class saying the same thing, and a `:last-child` rule that only won on specificity (wide-only and fold-only rules now live in their own media queries). Added to backlog: a direction cue at the turn, and the caption repeating "eight stops" (both low).
- Next: the Truckstop Work entry repeats the hero.

## Cycle 110 · 2026-12-15 02:55 · the Truckstop entry adds the path and timing

- Item: backlog 1, the Truckstop Work entry repeats the hero (from the Cycle 107 critique). Commit `6d8b71b` on `loop`. One string in `experience.ts`; the load board paragraph is untouched.
- The entry opened "I shipped a new phone field from Salesforce to Angular in about 6 weeks", which the hero, the route, and the post all say. It now opens "I shipped a new phone field on customer accounts through Kafka and GraphQL, and I updated the SQL for it. It took about 6 weeks from when it was introduced to done." It still leads with what shipped and stands alone for someone who jumps to #work (Cycles 93 and 94), names the middle of the path the hero's sentence doesn't, and gives the timing in Mev's own words, which answers Cycle 86's worry that "one field, six weeks" invites the wrong math.
- Verified: lint and build pass with no warnings, all smoke checks pass, no console errors, screenshots of / at 1440 and 390 in both themes, crops of the entry at both widths. Dash check clean.
- Review (fresh agent, on a first version that read "I shipped the phone field on customer accounts about 6 weeks after it was introduced"): copy 6, 10-second 9, depth 7, reach-out 7, "slightly worse than before": "after it was introduced" can read as a 6-week delay, and the overlap with the hero had only moved. Adopted before commit: its replacement sentence and Mev's timing sentence word for word.
- Next: support assistant first in Projects (check the old reasoning first).

## Cycle 111 · 2026-12-15 02:59 · Projects reordered

- Item: backlog 1, support assistant first in Projects? (from the Cycle 107 critique). Commit `b9ee29f` on `loop`. Order of entries in `projects.ts` and the README's project table; no copy changed.
- The old order (JavaDropbox, GoProxy, encore, support assistant) came from DIRECTION.md and was built in Cycle 10, with no reason logged. The first version of this cycle put the support assistant first. The reviewer called that slightly worse: the hero and the Boise State Work entry already introduce it, so a reader would meet it a third time before any code, Projects would open on the one entry with no repo or links, and the weak Sonnet bullet (question 17) would be the page's second Projects bullet. JavaDropbox is his target stack and the deepest entry (the CSRF trace, the N+1 admission, 700+ tests on Testcontainers). Adopted its order: JavaDropbox, Support assistant, encore, GoProxy. The project with real users moves up from last to second, and the thinnest entry (GoProxy: one bullet, no "What I'd change" until question 16 is answered) goes last, so Projects still ends on a public repo right above "More on GitHub".
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes, plus the top and end of Projects. The Boise State entry's "How I built it" still lands on the assistant (its top at 0px at both widths). Dash check clean.
- Review (fresh agent, on the first version): depth 7, taste 7, reach-out 7, "slightly worse"; its order was adopted before commit, as above.
- Next: split the stack row.

## Cycle 112 · 2026-12-15 03:03 · the stack list gets four true labels

- Item: backlog 1, split the stack row (from the Cycle 107 critique). Commit `4d88ddf` on `loop`.
- "Frontend and infra" held Git and Claude Code, which are neither. It's now two rows: Frontend (React, Angular, Playwright) and Infra and tools (Docker, GitHub Actions, Linux (systemd), DigitalOcean, Git, Claude Code). No items added or removed. DIRECTION.md's "three line stack list" is now four lines.
- Also, from the review: at 1440 "Testcontainers" sat alone on the Backend row's second line. `text-wrap: pretty` fixed that but then split "JUnit / 5", so the list now joins items with non-breaking spaces inside each name (`Work.tsx`); lines break only between items. Checked at 1440, 390, and 320: no item splits, no lone last item at 1440 or 390, no horizontal scroll.
- Verified: lint and build pass with no warnings (a first try with `replaceAll` failed the typecheck on the ES2020 lib and was replaced with a regex), all smoke checks and 33 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes plus crops of the list. Dash check clean.
- Review (fresh agent): copy 8, taste 7, keep; Playwright under Frontend holds up (it tests the browser, as JUnit 5 sits under Backend).

## Cycle 113 · 2026-12-15 03:06 · critique pass

- At 03:04 the deadline (03:22) hadn't passed. The next item, focus after Back onto a lazy page still loading (from the Cycle 106 review), turned out not to be reachable: Back and Forward inside the app only land on pages this document already rendered, so their chunks are already loaded, and a reload starts a new document. Removed from the backlog with no code change. The other unblocked items were low or conditional, so this cycle was a critique pass. Nothing pushed to `loop`.
- Fresh agent, the Cycle 112 build (/ at 1440 and 390 in both themes, /writing, the Truckstop post): 10-second 9, depth 8, taste 7, copy 7, craft 8, accessibility 8, performance 9, code 8, reach-out 7.
- Added to backlog, now at the top: the class year in the hero's lead, education sitting under the Work heading, the support assistant facts repeated in three places, the post's generic-stops aside as a caption, and consistent contact form labels.
- Not taken: leading the Truckstop entry with the load board again and saying "start to finish" (Cycles 85 and 94 went back and forth on the order, and Cycle 94's reason, lead with what shipped, still stands; "from when it was introduced to done" is Mev's wording), and cutting "It was a full lifecycle thing." from the post (Mev's words).
- Next: the class year in the hero's lead.

## Cycle 114 · 2026-12-15 03:09 · the class year moves into the hero's first sentence

- Item: backlog 1, the class year in the hero's lead (from the Cycle 113 critique). Commit `2e0a035` on `loop`.
- The lead now reads "I'm a software engineering intern at Truckstop, with a BS in computer science from Boise State (December 2026). I'm looking for a new grad backend or full-stack role starting early 2027, anywhere in the US." The grey mono line under the proof paragraphs ("BS Computer Science, Boise State University, December 2026") and its CSS are gone, so the hero is one line shorter. The claim is the same one that line made, and it doesn't go stale. "full-stack" no longer breaks at its hyphen (it did at 1440 in the first try).
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes: name, role, Truckstop proof, the date, and the email and resume buttons on the first screen at both. Dash check clean.
- Review (fresh agent): 10-second 9, copy 8, better. Not taken: its reword "... and a Boise State computer science grad, class of December 2026", which puts "grad" right before "a new grad ... role" in the next sentence.
- Next: education sits under the Work heading.

## Cycle 115 · 2026-12-15 03:11 · the education row is titled Education

- Item: backlog 1, education sits under the Work heading (from the Cycle 113 critique). Commit `a9d3822` on `loop`. Two lines in `Work.tsx`.
- The row after the three jobs was titled "BS in Computer Science" with "Boise State University" under it, styled like a job, so a skimmer could read the degree as one. It's now titled "Education" with "BS in Computer Science, Boise State University" under it, like the Stack block that follows. The section and nav keep the name Work and the `#work` id.
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes plus crops of the row. Dash check clean.
- Review (fresh agent): taste 7, copy 8, better, no regressions. Added to backlog (low): "college student." and "3.79 major GPA." each sit on a short line of their own at 1440 (both were like that before).
- Next: support assistant facts repeated.

## Cycle 116 · 2026-12-15 03:14 · the Boise State entry stops repeating the hero

- Item: backlog 1, support assistant facts repeated (from the Cycle 113 critique). Commit `cca6c2c` on `loop`. One string in `experience.ts`.
- The Boise State entry said "I built a support assistant for the help desk team, on my own, in about a month. Coworkers ask it questions, and it answers from past tickets and KB articles." The hero says "on my own" and what it answers from, and Projects (where "How I built it" goes) has the details. The entry is now "I built a support assistant for the help desk team in about a month." plus the link. A first draft added "instead of digging through old tickets", which is not a fact Mev gave, so it was cut before the build.
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of / at 1440 and 390 in both themes plus crops of the entry. Dash check clean.
- Review (fresh agent): copy 8, depth 6 (unchanged; the depth lives in Projects), better. It reads a little thin next to Truckstop, which is acceptable.
- Next: the post's generic-stops aside as a caption.

## Cycle 117 · 2026-12-15 03:16 · contact form labels match

- Item: contact form labels (low, from the Cycle 113 critique). Commit `8c0788d` on `loop`.
- The labels read "Name", "Your email", "Message". "Your email" stays (the form sits right under Mev's own address, so it says whose), and "Name" is now "Your name" to match. The smoke check that fills the form uses the new label.
- Verified: lint and build pass with no warnings, all smoke checks pass, no console errors, screenshots of / at 1440 and 390 in both themes plus crops of the form. Dash check clean.
- Review (fresh agent): copy 8, a small improvement; "Message" reads fine without "Your".
- Next: the post's generic-stops aside as a caption.

## Cycle 118 · 2026-12-15 03:18 · the post's route gets a caption

- Item: the post's generic-stops aside as a caption (from the Cycle 113 critique). Commit `2fcf442` on `loop`.
- In "One Field, Eight Stops", the paragraph under the route said, mid-description, "(The stops are generic on purpose, since the names behind them are Truckstop's.)". That aside is gone, and the post's route now shows its label as a mono caption, like the hero's: "The phone field's eight stops, with Truckstop's internal names left out" (also the list's accessible name). "It was a full lifecycle thing." stays (Mev's words).
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of the post and / at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent, on a first caption "(generic names, since the real ones are Truckstop's)"): copy 7, better; it pointed out that Salesforce, Kafka, GraphQL, and Angular are real names, so "generic names" overstated it. Reworded before commit.
- Next: education row wraps (low), then the direction cue at the route's turn (low).

## Cycle 119 · 2026-12-15 03:20 · pretty wrapping tried and reverted

- Item: education row wraps (low, from the Cycle 115 review). Nothing pushed to `loop`.
- Tried `text-wrap: pretty` on `.log-text` (Work, Projects, Writing, Contact). At 1440 it fixed "college student." but split "Fall 2024 to Spring / 2026.", broke "first- / generation" at the hyphen, and pushed "for everyone." in the load board paragraph onto its own line. Reverted before commit; the backlog item now says what to try instead (only that row, keeping "Spring 2026" and "first-generation" together).
- Run ended at 03:20 after cycles 109 to 119 (deadline 03:22). Next: education row wraps (narrower try), then the direction cue at the route's turn. The network items still need allowed hosts (question 16); the Truckstop depth items wait on 11 and 15, the Sonnet bullet on 17.

## Cycle 120 · 2026-12-15 03:47 · the GPA moves beside the degree

- Run started 03:32 (deadline 04:22). The add_repo tool wasn't in this session; the run used the clone already in the working directory. No new answers in QUESTIONS.md, no Mev's notes, `main` had nothing `loop` lacked. WebFetch was in this session but needs Mev's approval per URL, and the request for javadropbox.mevcaus.dev timed out (about 5 minutes), so the network items stay blocked; the shell's proxy still refuses both hosts.
- Item: education row wraps (low, from the Cycle 115 review). Commit `837d2fb` on `loop`.
- The row's sub line is now "BS in Computer Science, Boise State University, 3.79 major GPA" (a new `gpa` field in `experience.ts`), so the GPA sits where a resume puts it and the Dean's List sentence fits on one line at 1440. `text-wrap: pretty` applies to this row only, so the last paragraph ends on "first-generation college student." instead of "college student." alone. "Fall 2024" and "Spring 2026" use non-breaking spaces. Work paragraphs keep hyphenated words whole (a `nowrap` span; Plex Sans has no U+2011 glyph, so a non-breaking hyphen would fall back to another font). The hero's `.hero-keep` became one global `.nowrap` utility in `index.css` that both use.
- Verified: lint and build pass with no warnings, all smoke checks and 33 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops of the row. A sweep from 320 to 1440 in 10px steps finds no line ending at a hyphen and no one-word last line in the row; the job rows break exactly as before at 1440, 390, 360, and 320. Dash check clean.
- Review (fresh agent, on a first version that kept the GPA in the paragraph): 10-second 9, depth 8, taste 7, copy 8, craft 7, accessibility 8, performance 8, code 7, reach-out 8, "about the same": it fixed only 1440, split "Fall 2024 to / Spring 2026" there, added a second nowrap class beside `.hero-keep`, and had a cycle number in a CSS comment. Adopted before commit: the GPA in the sub line, one shared `.nowrap`, the comment rewritten. Added to backlog: hyphenated words in Projects text can still break at the hyphen. Not taken: adding the 20,000+ tickets and 20 coworkers back to the Boise State Work entry (Cycle 116 took them out because the hero says both).
- Next: hyphen breaks in Projects text.

## Cycle 121 · 2026-12-15 03:58 · hyphenated words stay whole everywhere

- Item: backlog 1, hyphen breaks in Projects text (from the Cycle 120 review). Commit `1cd6de7` on `loop`.
- Measured first: at widths 320 to 1440 in 10px steps, 334 lines across /, /writing, and both posts ended at a hyphen ("lock- / free", "cross- / compiling", "self- / serve" on the home page; "pre- / existing", "filesystem- / backed" in the JavaDropbox post even at 1440; "full- / stack" in the hiring ask at 360).
- The rule now lives in `InlineText` (prose pieces only, never inline code), backed by a pure `splitCompounds` in `src/utils/compounds.ts` with 6 unit tests (Unicode letters, so "naïve-looking" counts as one word). Work's paragraphs and the project summaries render through `InlineText` too, so Cycle 120's helper in `Work.tsx` is gone. Words over 24 characters (the limit InlineText already uses for code) may still break. The hiring ask keeps "full-stack" whole with the shared `.nowrap`.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and both posts at 1440 and 390 in both themes. After: 0 hyphen breaks at any width; only paragraphs with a hyphenated word moved (net +9 lines over all 452 page and width cases); no horizontal scroll at 320, 360, 390. Dash check clean.
- Review (fresh agent): 10-second 9, depth 8, taste 7, copy 7, craft 8, accessibility 8, performance 8, code 8, reach-out 8, better, no regression. Fixed before commit: project summaries skipped the rule, `\w` missed accented letters, the `MAX_UNBROKEN` comment spoke only of code, a 100 character JSX line. Added to backlog: the role sentence is written twice (Hero and HiringAsk). Not taken: cutting the load board paragraph in Work down to a sentence (Mev asked for the story to have a real place in the Work entry as well as the post).
- Next: one source for the role sentence.

## Cycle 122 · 2026-12-15 04:01 · one copy of the role sentence

- Item: backlog 1, one source for the role sentence (from the Cycle 121 review). Commit `abb4a2d` on `loop`.
- "I'm looking for a new grad backend or full-stack role starting early 2027, anywhere in the US." is now `LOOKING_FOR` in `data/contact.ts`, rendered through `InlineText` in the hero and in `HiringAsk`, so both hand-placed `nowrap` spans are gone (InlineText keeps "full-stack" whole). A comment there points at the third-person copies in `index.html`'s meta tags, which are static HTML.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes. Every paragraph on /, /writing, and both posts has the same text and the same line breaks as Cycle 121 at every width from 320 to 1440. Dash check clean.
- Review: none, since nothing on the page changed (the brief asks for one on visible changes).
- Next: the remaining items are low, conditional, or wait on Mev, so a critique pass.

## Cycle 123 · 2026-12-15 04:06 · critique pass

- The unblocked items left were low or conditional, so this cycle was a critique pass, as in Cycle 113. Nothing pushed to `loop`.
- Fresh agent, the Cycle 122 build (/, /writing, both posts at 1440 and 390 in both themes, plus the source): 10-second 9, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 8, code 8, reach-out 8. No layout bugs in any screenshot.
- Added to backlog, now at the top: a label over the load board paragraph in the Truckstop entry, a clearer label for the JavaDropbox write-up link, a Testing line in the stack list, and the hero's "on my own" sentence.
- Not taken: reopening the Truckstop Work entry with "That field went through Kafka and GraphQL" (Cycles 93, 94, and 110 settled that the entry must stand alone for someone who jumps to #work, and "from when it was introduced to done" is Mev's wording); putting the public repos first in Projects (Cycle 111 chose the current order with reasons); changing "with a BS in computer science from Boise State (December 2026)" (Cycle 114's wording, which carries the month); reading times on posts (no reader asked for it).
- Next: a label over the load board paragraph.

## Cycle 124 · 2026-12-15 04:09 · the load board story gets a label

- Item: backlog 1, label the load board decision (from the Cycle 123 critique). Commit `6b3805d` on `loop`.
- The Truckstop entry's second paragraph now sits under a small h4, "The join we didn't ship", the heading that story has in the Truckstop post. Text and order unchanged. `Job.paragraphs` takes a string or a `LabeledParagraph` (new `data/note.ts`, which the projects' `next` field now uses too), and the "What I'd change" style moved from `Projects.css` to `log.css` as `.log-note`, shared by both.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops of the entry; no horizontal scroll; the paragraph breaks exactly as before. Dash check clean.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 7, craft 9, accessibility 9, performance 9, code 7, reach-out 8, slightly better, no regressions (h2, h3, h4 in order). Fixed before commit: the projects' `next` field wrote the same shape inline. Not taken: importing the heading from `posts.ts` to keep the two in step (that would pull the posts' highlighted code into the home page bundle; the comment in `experience.ts` points at the post). Added to backlog (low): only the unshipped story has a label.
- Next: name what the JavaDropbox write-up holds.

## Cycle 125 · 2026-12-15 04:12 · the JavaDropbox write-up link says what's in it

- Item: backlog 1, name what the JavaDropbox write-up holds (from the Cycle 123 critique). Commit `13cc946` on `loop`. One string in `projects.ts`.
- The link read "How the metadata works", like a docs link. It now reads "Write-up: the designs I weighed and the gaps I left", in the pattern of the Truckstop entry's "Write-up: the phone field and the 200 ms join". Both halves come from the post: "I considered two structured alternatives before landing on what's in the codebase now" (after database-only and filesystem-only), and "There are other gaps I know about." The post itself is untouched.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops of the link row (one line at 390). Dash check clean.
- Review (fresh agent): depth 8, copy 7, reach-out 7, better; every word checked against the post. Not taken: its alternative "Write-up: why not WatchService, and the gaps I left", which names one of the four designs the post weighs.
- Next: a Testing line in the stack list.

## Cycle 126 · 2026-12-15 04:15 · testing gets its own stack line

- Item: backlog 1, a Testing line in the stack list (from the Cycle 123 critique). Commit `4e91fa1` on `loop`. One list in `experience.ts`.
- New row, between Frontend and Infra and tools: Testing (JUnit 5, MockMvc, Testcontainers, Vitest, Playwright), every item from the JavaDropbox entry's "700+ automated tests (JUnit 5, MockMvc, Vitest, Playwright) ... through Testcontainers". JUnit 5 and Testcontainers left Backend and Playwright left Frontend, so Frontend is React and Angular. MockMvc and Vitest are new to the list. Every row now fits one line at 1440 (Backend wrapped before). DIRECTION.md's stack list is now five lines.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops of the list at 1440, 390, and 320; no horizontal scroll. Dash check clean.
- Review (fresh agent): 10-second 9, depth 7, taste 7, copy 9, ship it; each item checked against `projects.ts`; "Frontend: React, Angular" is short but true and padding it would hurt. Added to backlog (low): link the Testing row to the JavaDropbox entry.
- Next: the hero's support assistant sentence.

## Cycle 127 · 2026-12-15 04:18 · the hero's support assistant sentence

- Item: backlog 1, the hero's support assistant sentence (from the Cycle 123 critique). Commit `07902ba` on `loop`. One sentence in `Hero.tsx`.
- "I also built a support assistant for Boise State's IT help desk, on my own." is now "At Boise State's IT help desk, I also built a support assistant on my own." The place comes first, so the reader knows the paragraph has left Truckstop, and "on my own" no longer trails after a comma. Same facts; the next two sentences are unchanged. The paragraph keeps its line count (2 at 1440, 4 at 390), and the email and resume buttons stay on the first screen at 390.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent): copy 8, better; "also" still reads right after the Truckstop paragraph; no alternative clearly better.
- Next: the top items left are low or conditional, so a critique pass.

## Cycle 128 · 2026-12-15 04:20 · critique pass

- At 04:18 the deadline (04:22) hadn't passed, and the top unblocked items were low or conditional, so this cycle was a critique pass. Nothing pushed to `loop`.
- Fresh agent, the Cycle 127 build: 10-second 9, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 8, code 8, reach-out 7.
- Added to backlog, now at the top: the hero's Truckstop proof paragraph in the muted color, section headings barely bigger than entry titles, the Truckstop Work entry's opening sentence (the second critique in a row to flag it), the repo linked twice in the Projects rail, and the encore screenshot unreadable at 390.
- Next: the hero's Truckstop proof in ink.

## Cycle 129 · 2026-12-15 04:22 · the hero's shipped work reads in ink

- Item: backlog 1, the hero's production proof is muted (from the Cycle 128 critique). Commit `72dff04` on `loop`. Started at 04:20, before the deadline.
- "I shipped a new phone field on customer accounts to production, end to end. ..." now uses `--text` (a `hero-proof--main` modifier in `Hero.css`); the support assistant paragraph stays `--text-2`. The hero reads in three steps: the larger lead, the shipped work in ink, the side project muted, then the buttons.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent): 10-second 8, taste 8, slightly better, no contrast problems in either theme. It noted that on desktop the lead and the proof now differ only by size (18 against 17) and the gap between them; added to backlog (low).
- Run ended at 04:22 after cycles 120 to 129 (deadline 04:22). Next: section headings barely outrank entry titles. The network items still need allowed hosts (question 16); the Truckstop depth items wait on 11 and 15, the Sonnet bullet on 17.

## Cycle 130 · 2026-12-15 04:38 · section headings a clear step up

- Run started 04:32 (deadline 05:22). The add_repo tool wasn't in this session; the run used the clone already in the working directory. No new answers in QUESTIONS.md, no Mev's notes, `main` had nothing `loop` lacked.
- Item: backlog 1, section headings barely outrank entry titles (from the Cycle 128 critique). Commit `476d920` on `loop`.
- Work, Projects, Writing, and Contact use a new `--fs-section` token: 30px desktop, 24 phones (were 22 and 20 against 18 and 17 entry titles). Headings inside posts keep `--fs-heading` (22 and 20) under the 36px post title. The /writing h1 shares the class and grows with it (a comment in `section.css` says why). The rail line's end at the last heading now measures from the new token, so the line still stops at the Contact stop's center. The Contact email steps down from 28 and 22 to 24 and 20, so it no longer nearly ties the heading above it. DIRECTION.md's type scale updated.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops around each heading. Dash check clean.
- Review (fresh agent, first version with the email at 28 and 22): 10-second 9, depth 8, taste 8, copy 9, craft 8, accessibility 8, performance 8, code 9, reach-out 8, better; stops centered within 1px, no overflow at 390. Adopted before commit: the email size step, tokens listed in size order, the comment's "a full step" wording. Not taken: giving the /writing h1 the 36px page title size (it is the home Writing section in full, so it matches that heading).
- Next: lead and proof look alike on desktop (it waited on this type change).

## Cycle 131 · 2026-12-15 04:41 · the Truckstop opening tried and kept

- Item: the Truckstop entry's first sentence repeats the hero (flagged by the Cycle 123 and Cycle 128 critiques). Ranked above the low lead and proof item, since two critiques named it. Nothing pushed to `loop`.
- Tried: "I took a new phone field on customer accounts to production. It's copied from Salesforce into the database, published as a Kafka event, saved by a consumer, and read by the Angular frontend through GraphQL. I updated the SQL for it too." Built, lint, tests, smoke, and screenshots passed (5 lines at 1440, 9 at 390, against 3 and 6).
- Review (fresh agent, before and after side by side): copy 6, depth 4, reach-out 6, "about the same, not clearly better". The path in prose restates the route drawing above it and adds no decision; the passive chain hides who did what; "took to production" is a weaker swap for "shipped"; the paragraph pushes the load board story down. Its point that settles it: with the facts there are, this paragraph can't add depth, and the depth in this entry is the load board story, so the first paragraph should stay short. Its own version still opened with the hero's words. Kept the current text, as the backlog item said to when no version is clearly better.
- The item is off the backlog. If a later critique raises it again, the answer is here and in Cycles 93, 94, 110: the entry stands alone and leads with what shipped; a new fact from Mev (question 15) is what would change it.
- Next: the repo linked twice in each public project.

## Cycle 132 · 2026-12-15 04:48 · a readable encore screenshot on phones

- Item: the encore screenshot can't be read at 390 (from the Cycle 128 critique). Commit `3fdce7e` on `loop`.
- Weighed first and dropped: the repo linked twice in each public project (Cycle 128 critique). Cycle 92 put the repo link at the top of the entry because a critique found the code "buried" at the bottom, and kept "Code on GitHub" at the bottom so every public entry ends the same way. Removing either reopens one of those problems; the cost of keeping both is one extra link, with a different name, for a screen reader. Off the backlog.
- At 390 the 1336px screenshot rendered 348px wide, so its text was about 6px. A `<picture>` now serves a crop of the same PNG on screens up to 519px: the alert's Price, Store, and Stock lines with its green edge (666x135, 8 KB WebP), made by `scripts/encore_alert.py` from a `PHONE_CROP` box. Wider screens get the whole image as before. `Figure` has an optional `narrow` crop; the switch width is one constant in `Projects.tsx` next to `FIGURE_SIZES`. The alt text now names the values the crop and the full image both show. Text in the crop is about 13px at 390 and 11px at 320.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus the figure at 1440, 520, 519, 390, and 320 (the right file at each, the right aspect ratio, no horizontal scroll). Dash check clean.
- Review (fresh agent, first version that cropped from RESTOCK and switched at 600): 10-second 7, depth 7, taste 7, copy 8, craft 7, accessibility 6, performance 9, code 7, reach-out 7, fix first. Adopted before commit: alt text true for both images (it named the product and cart buttons, which the crop doesn't show), the crop starts at the price line (the band beside the thumbnail was 40% of the crop and looked like a missing line), the switch at 519px instead of 600 (at 600 the crop's text was larger than the body), the width moved out of the data into `Projects.tsx`, and the caption comment updated. Added to backlog (low): on phones the crop no longer shows the cart buttons that back "one-tap cart links".
- Next: lead and proof look alike on desktop.

## Cycle 133 · 2026-12-15 04:54 · the hero lead a step above the proof

- Item: lead and proof look alike on desktop (low, from the Cycle 129 review; it waited on Cycle 130's type change). Commit `89bcc57` on `loop`.
- The hero's first paragraph (who I am, the role I want) uses a new `--fs-lead`: 20px desktop, 18 phones (it was the entry title size, 18 and 17, against the proof's 17 and 16). On desktop the gap from the lead to the proof is 24px (16 on phones, where the size step is enough). The hero now reads name 56, lead 20, proof 17 in ink, side project muted. DIRECTION.md's type scale updated.
- Measured: at 1440 every hero paragraph keeps its line count (3, 3, 2) and the email button's bottom moves from 524 to 541px. At 390 the lead goes from 5 to 6 lines and the button bottom from 616 to 650px, inside both 844 and the 664 or so that iOS Safari shows.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent): 10-second 8, depth 7, taste 8, copy 7, craft 8, accessibility 8, performance 9, code 8, reach-out 7, ship; don't go back to 17 on phones. Adopted before commit: 16px gap on phones (the button sat at 658), the CSS comment moved to the rule it explains. Tried and reverted: a non-breaking space in "computer science" (it pushed the lead to 4 lines at 1440 and the buttons down 30px; an ordinary word break is better). Not taken: "(Dec. 2026)" for "(December 2026)" (Cycle 114's wording, kept in Cycle 123); `text-wrap: pretty` on the lead (Cycle 119 found it moves other breaks).
- Next: the top items are low or conditional, so a critique pass.

## Cycle 134 · 2026-12-15 04:55 · critique pass

- The unblocked items left were low or conditional, so this cycle was a critique pass. Nothing pushed to `loop`.
- Fresh agent, the Cycle 133 build (/, /writing, both posts at 1440 and 390 in both themes, plus the source): 10-second 9, depth 7, taste 8, copy 8, craft 8, accessibility 9, performance 8, code 9, reach-out 8. No layout bugs at 390 or 1440 in either theme.
- Added to backlog: the hero's proof sentence leads with its smallest noun ("a new phone field") and leaves Kafka and GraphQL to the diagram labels (now item 1); the JavaDropbox post never links the repo it quotes (done in Cycle 135); padding in the Truckstop post and a run-on blurb for it on /writing.
- Not taken: shipping the N+1 fix in JavaDropbox so it can move from "What I'd change" to a decision (that's Mev's other repo, outside this loop's access; question 23 asks if he has fixed it); a phone crop of the encore alert with the title and cart buttons (both rows are wider than the stock lines, so the text would be small again; Cycle 132). The run's prompt to the critic listed the project order as DIRECTION.md has it (JavaDropbox, GoProxy, encore, support assistant); the site's order is JavaDropbox, support assistant, encore, GoProxy, chosen in Cycle 111, and stays.

## Cycle 135 · 2026-12-15 05:05 · the JavaDropbox post links its repo

- Item: the JavaDropbox post never links the repo it quotes (from the Cycle 134 critique). Commit `afbd888` on `loop`.
- "Two Sources of Truth, Zero Reconciliation" quotes `FileServingService.java` three times, but its closing links were only "All writing" and "Contact". `PostMeta` has an optional `project` (a project id from `projects.ts`); `WritingPost` looks the project up and, when it has a public repo, puts "JavaDropbox on GitHub" first in the closing links. The repo path stays written once, in `projects.ts`. The Truckstop post has no project (its code is internal).
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and both posts at 1440 and 390 in both themes plus the closing links at 1440, 390, and 320 (one line at 390; "Contact" wraps at 320; no horizontal scroll). Dash check clean.
- Review (fresh agent, first version that stored `mevcaus/JavaDropbox` in the post too): depth 8, craft 8, accessibility 8, code 7, reach-out 8, ship. Adopted before commit: one source for the repo path (the id lookup). Added to backlog (low): a test that a post's project id exists and has a public repo; a repo link near the top of the post as well.

## Cycle 136 · 2026-12-15 05:09 · the hero proof leads with the shipped feature

- Item: backlog 1, the hero's proof sentence undersells the work (from the Cycle 134 critique). Commit `2f59dd0` on `loop`. One paragraph in `Hero.tsx`.
- "I shipped a new phone field on customer accounts to production, end to end. It crosses eight stops, from Salesforce to the Angular screen." is now "I shipped a feature to production end to end. It's a new phone field on customer accounts, from Salesforce through Kafka and GraphQL to the Angular screen." The claim comes first, and Kafka and GraphQL are in the text, not only in the route's labels. "Eight stops" now lives only in the route caption right below, which also settles backlog item "route caption wording" (the caption no longer repeats the paragraph). The .NET and Angular sentences are unchanged.
- First try kept "that crosses eight stops" and ran 4 lines at 1440 with the email button at 676px at 390 (past what iOS Safari shows); cut before review. Final: 3 lines at 1440, 5 at 390, buttons where they were (541 and 650).
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent, before and after side by side): copy 7, 10-second 8, reach-out 7, "clearly better, ship". Adopted before commit: the 25-word colon sentence split in two. Added to backlog: the Work entry now repeats "phone field on customer accounts through Kafka and GraphQL" from the hero almost word for word; .NET appears only as something he didn't know.

## Cycle 137 · 2026-12-15 05:11 · the Work entry's systems tried and kept

- Item: backlog 1, the Work entry repeats the hero's systems (from the Cycle 136 review). Nothing pushed to `loop`.
- Tried: "I shipped a new phone field on customer accounts and updated the SQL for it." (dropping "through Kafka and GraphQL", which the hero now says). Build, lint, tests, smoke, and screenshots passed.
- Review (fresh agent, before and after side by side): copy 7, depth 3, "keep BEFORE, AFTER is worse". Without Kafka and GraphQL the entry reads like one migration ticket to someone who skips the hero, "6 weeks" for a field and some SQL reads as slow, and the first line loses the words a recruiter scans for. Reverted.
- Settled, with Cycles 93, 94, 110, and 131: the entry keeps "through Kafka and GraphQL" even though the hero names them too. The item is off the backlog.

## Cycle 138 · 2026-12-15 05:13 · the Truckstop post's blurb in two sentences

- Item: backlog 1, padding in the Truckstop post (from the Cycle 134 critique). Commit `997f83e` on `loop`.
- The /writing and home blurb was one sentence that hung "which I learned on the job" between two objects. It is now "How I shipped a phone field at Truckstop in .NET and Angular, which I learned on the job. And the join we didn't ship, because it would have cost the load board about 200 ms." (the second half uses the post's own section heading, and "How I" matches the other post's "How JavaDropbox"). In the post, "I also updated the SQL along the way." is "I updated the SQL too." Kept: "It was a full lifecycle thing." (Mev's words) and the closing paragraph (the only place in the post with the bug fixes and merge requests).
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and the post at 1440 and 390 in both themes. Dash check clean.
- Review (fresh agent): both edits better, copy 8, ship. Noted, not changed: the blurb's second sentence is a fragment starting with "And" (fine for a list blurb); "I updated the SQL too" and "I wrote the SQL" in the next section are different SQL, which the section break makes clear.

## Cycle 139 · 2026-12-15 05:16 · a smoke check for the post's repo link

- Item: test the post to project link (low, from the Cycle 135 review). Commit `ee2a707` on `loop`. One check in `scripts/smoke.mjs`.
- New smoke check: the JavaDropbox post's closing links include `https://github.com/mevcaus/JavaDropbox`, and the Truckstop post's include no GitHub link. A renamed project id used to drop the link without an error; the check fails on it (tried with a misspelled id, then restored).
- Verified: typecheck, lint, and build pass with no warnings, all smoke checks pass. No page changed, so no reviewer, and the history entry reuses Cycle 138's screenshots.

## Cycle 140 · 2026-12-15 05:19 · the Testing line links its proof

- Item: link the Testing row (low, from the Cycle 126 review). Commit `16b13b3` on `loop`.
- The stack list's Testing line now ends "(700+ tests in JavaDropbox)", a plain anchor to `#javadropbox`, where the entry's bullet names the same tools. `StackLine` has an optional `proof` link; only Testing uses it. Non-breaking spaces keep the link text whole, so at 320 it moves to its own line as one piece.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus the list at 1440, 390, and 320; no horizontal scroll. Dash check clean.
- Review (fresh agent): depth 7, taste 8, ship, not noisy. Added to backlog (low): "700+" is now written in both `experience.ts` and `projects.ts`; the anchor lands on the JavaDropbox title, and the tests bullet is a scroll below it on phones.

## Cycle 141 · 2026-12-15 05:21 · the test count written once

- Item: "700+" written twice (low, from the Cycle 140 review). Commit `48ce73c` on `loop`.
- `JAVADROPBOX_TESTS` in `projects.ts` feeds both the JavaDropbox tests bullet and the stack list's Testing link (`experience.ts` imports it). Both texts render exactly as before.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, both strings present in the built page. No page changed, so no reviewer; the history entry reuses Cycle 140's screenshots.
- Run ended at 05:21 after cycles 130 to 141 (deadline 05:22). Pushed to `loop`: 130, 132, 133, 135, 136, 138, 139, 140, 141. Tried and kept the current text: 131 and 137 (the Truckstop Work entry's opening, now settled). 134 was a critique pass. Next: the top items left are low, conditional, or wait on Mev (questions 11, 15, 16, 17, 23), so the next run should start with a critique pass.

## Cycle 142 · 2026-12-15 05:41 · critique pass

- Run started 05:32 (deadline 06:22). The add_repo tool wasn't in this session; the run used the clone already in the working directory. No new answers in QUESTIONS.md, no Mev's notes, `main` had nothing `loop` lacked. The top items were low, conditional, or waiting on Mev, so this cycle was a critique pass, as the last run suggested. Nothing pushed to `loop`.
- Fresh agent, the Cycle 141 build (/, /writing, both posts at 1440 and 390 in both themes, plus the source): 10-second 9, depth 8, taste 8, copy 7, craft 9, accessibility 9, performance 9, code 8, reach-out 8. No layout bugs in any screenshot.
- Added to backlog, now at the top: generated shiki HTML filling `posts.ts`; code blocks on phones with no scroll cue; the Truckstop post repeating the hero's .NET and Angular line a third time; the README's router line count; a honeypot for the contact form (low).
- Three of its top five were in Mev's JavaDropbox post (the `WatchService` "dropped silently" claim, the rejected boot scan against the recommended boot reconciliation, no headings). It's his writing, so they went to question 24, next to question 19.
- Not taken: cutting the Sonnet 5 bullet (backlog item, waits on question 17); Title Case post titles (they're the posts' real titles).
- Next: the code snippets out of `posts.ts`.

## Cycle 143 · 2026-12-15 05:43 · post code as plain files

- Item: backlog 1, generated shiki HTML filling `posts.ts` (from the Cycle 142 critique), plus backlog 4 (the README's router line count) since the README changed anyway. Commit `5e4a165` on `loop`.
- The four Java snippets in the JavaDropbox post are now plain files in `src/data/snippets/`, imported with `?highlight`. A small Vite plugin in `vite.config.ts` (`enforce: 'pre'`, a `load` hook) reads the file, runs `scripts/highlight.mjs` on it, and exports the HTML string; the extension is the language. The prerender's SSR build uses the same config. `posts.ts` went from 241 lines of mostly span markup to 190 of prose. `highlight.mjs` lost its command line mode (nothing calls it now). `vite-env.d.ts` types `*?highlight` as a string. README: a Decisions line on it, `snippets/` in the layout, and "Its own, one file" for the router (it said about 140 lines; it's 170).
- Before moving anything, stripped each stored block to text and re-highlighted it: all four matched byte for byte. After: every prerendered page is identical apart from asset hashes, the post chunk went from 5.92 to 5.81 kB gzipped, and no shiki code is in the client bundle.
- Caught before commit: the dev server imports the file as `?import&highlight`, so the first version's `endsWith('?highlight')` missed it in dev. The plugin now checks the query's params; checked with `vite` and curl.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 39 unit tests pass. Dash check clean (with a UTF-8 locale; without one, grep -P rejects the pattern and prints an error, not a pass). No page changed, so no reviewer; the history entry reuses the Cycle 142 screenshots.
- Next: a scroll cue on code blocks on phones.

## Cycle 144 · 2026-12-15 05:50 · code blocks show that they scroll

- Item: backlog 1, code blocks on phones give no cue that they scroll (from the Cycle 142 critique). Commit `439232f` on `loop`.
- At 390 every code block in the JavaDropbox post is 656 to 812px wide in 390, and lines were cut mid letter at the screen edge. The wrapper around each `pre` (now `.post-code-frame`) carries a 48px fade from transparent to `--bg-code` at its right edge, as an `::after` overlay. The `pre`'s own sideways scroll timeline drives it (`scroll-timeline` on the `pre`, `timeline-scope` on the wrapper): fully on until the last 48px of scroll, then it clears over those 48px (`animation-range`). A block with nothing to scroll (every block at 1440) has an inactive timeline, so no fade. All of it sits in `@supports (animation-timeline: scroll())`, so Firefox shows the plain block as before; forced colors hides it. An overlay, not a mask, so the `pre`'s focus ring isn't clipped. No JavaScript.
- Measured in Chromium: opacity 1 at scroll 0 to 351, 0.81 at 360, 0.40 at 380, 0 at the end (399). No fade at 1440 in either theme.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and the post at 1440 and 390 in both themes plus crops of each block at 390 (start and end of scroll), 700, and 1440. Dash check clean.
- Review (fresh agent, first version that cleared over the last 15% of scroll): craft 8 (up from 7), accessibility 8, performance 9, code 8, taste 8, "better, ship", no regressions; the fade fits DIRECTION.md's "no gradients" because it's a cue in the box's own color, not a surface. Adopted before commit: clear over the fade's own 48px with `animation-range` (15% of a short overflow was only a few pixels), a 4px corner on the overlay above 640px where the `pre` is rounded, and the wrapper renamed from `-scroll` to `-frame` (the `pre` is what scrolls).
- Next: the Truckstop post repeats the home page.

## Cycle 145 · 2026-12-15 05:56 · the Truckstop post's blurb says what's in the post

- Item: backlog 1, the Truckstop post repeats the home page (from the Cycle 142 critique). Commit `1cc3704` on `loop`. One string in `postIndex.ts`, which is the /writing and home blurb and the post's meta and Open Graph description.
- "How I shipped a phone field at Truckstop in .NET and Angular, which I learned on the job. And the join we didn't ship, because it would have cost the load board about 200 ms." is now "How a phone field I shipped at Truckstop gets from Salesforce through Kafka and GraphQL to Angular. And the join we didn't ship: it made the load board about 200 ms slower to hide fewer than 20 loads." The .NET and Angular line is now in the hero and the post's first paragraph only. The post's opening keeps it on purpose: a reader who arrives from a shared link never sees the hero. "It was a full lifecycle thing." stays (Mev's words).
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and the post at 1440 and 390 in both themes. The blurb runs 5 lines at 390 (was 4). Dash check clean.
- Review (fresh agent, first version "...to the Angular screen, in eight stops. And the join we didn't ship, because it would have cost the load board about 200 ms."): copy 8 (from 6), depth 7 (from 6), reach-out 6, "better, ship". Adopted before commit: Kafka and GraphQL in place of "in eight stops" (the title right above says it), and both halves of the tradeoff (200 ms against fewer than 20 loads). Kept "the load board" in the second sentence so "slower" has a subject, so it is 200 characters, past where many preview cards cut; the join is still inside the first 130.
- Next: the contact form honeypot (low), then a critique pass if the rest is still low or waiting on Mev.

## Cycle 146 · 2026-12-15 05:58 · a honeypot on the contact form

- Item: the contact form has no honeypot (low, from the Cycle 142 critique). Commit `e14b453` on `loop`.
- The form has one more input, `name="_gotcha"`, with the `hidden` attribute and `autoComplete="off"`: out of view, out of the tab order, and out of the accessibility tree. Formspree drops any submission where it isn't empty, which catches bots that post the prerendered form straight to its `action`. Same service, no script. The smoke check that compares what the form sends with what was typed now expects the empty `_gotcha` too (FormData sends it in the fetch path).
- Verified: typecheck, lint, and build pass with no warnings, smoke checks (including the form check) and 39 unit tests pass, no console errors. Full-page screenshots of / at 1440 light and 390 dark are pixel-identical to Cycle 145's. Dash check clean. No visible change, so no reviewer.

## Cycle 147 · 2026-12-15 06:05 · the JavaDropbox post links its repo at the top

- Item: the repo link sits at the end of the JavaDropbox post (low, from the Cycle 135 review). Commit `d283e44` on `loop`.
- The post header now shows `mevcaus/JavaDropbox`, linked, on the line under the date: in the left column on desktop, under the title on phones. Same look as the Projects rail on the home page. "JavaDropbox on GitHub" stays in the closing links. The rail link moved from Projects' `Source` helper into a shared `components/RepoLink.tsx` (with its `.meta-link` styles, out of `log.css`); `Source` keeps only the branch for projects without a repo. The Truckstop post has no repo, so its header is unchanged.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and both posts at 1440 and 390 in both themes plus header crops at 1440, 390, and 320; no horizontal scroll. The home page and the Truckstop post are pixel-identical to Cycle 146. Dash check clean.
- Review (fresh agent): depth 9, taste 8, craft 8, accessibility 8, code 8, reach-out 8, "better, ship"; the `<br />` keeps date and repo in one paragraph and reads well. Adopted before commit: the link's 44px tap area grows down only (hit tests showed the lower two thirds of the date opened GitHub; now every point on the date hits the `<time>`), and the `.meta-link` rules moved next to the component. Added to backlog (low): the header is about 20px taller on desktop than the other post's.

## Cycle 148 · 2026-12-15 06:11 · a chevron at the route's turn

- Item: direction at the route's turn (low, from the Cycle 109 review). Commit `6ef9767` on `loop`.
- At 960px and below the route folds into two rows, and the bottom row runs right to left. `.route-stops::after` now draws a small chevron pointing down, halfway along the turn: a 6px box (`--arrow`, next to `--stop`, `--line`, and `--dot`) with the line's own 1.5px stroke in `--text-2`, rotated 45 degrees. Only in the folded layout; the straight desktop line has none. Forced colors remaps `--text-2`, so it follows. Decorative, so screen readers skip it; the list order still gives the data order.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes, plus 2x crops of the route at 320, 390, 700, and 1440 and a 1x crop at 390 (still crisp). Dash check clean.
- Review (fresh agent): taste 8, craft 8, accessibility 8, code 7, "better, ship", stays quiet; centered on the visible turn within half a pixel. Adopted before commit: the size as a token and a comment on why the box is lifted 90% (the rotated V's ink sits low in its box). Added to backlog: "Salesforce" and "database" nearly touch at 320 (not from this change).

## Cycle 149 · 2026-12-15 06:14 · route labels apart at 320

- Item: "Salesforce" and "database" nearly touch at 320 (low, from the Cycle 148 review). Commit `47571a6` on `loop`.
- The comment in `RouteLine.css` promised at least 10px between labels down to 360, with 12px labels below that, but at 320 the first two were 4.8px apart and read as one phrase (under 10px below about 336). A second step sets 11px labels below 340px. Measured top row gaps at 320: 12.4, 25.6, 45.4 (were 4.8, 19.2, 40.8); every gap from 320 to 390 is now at least 10.5px. The caption above the line sits outside `.route`, so it keeps its size. Pages at 390 and 1440 are pixel-identical to Cycle 148.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and the Truckstop post at 1440 and 390 in both themes plus 2x route crops at 320, 339, 340, and 390. Dash check clean.
- Review (fresh agent): craft 8, accessibility 7, code 8, "better, ship"; 11px is fine for one word labels in `--text-2` and is the floor. Not taken: its reworded comment (it used an en dash). Added to backlog (low): the labels are in px, so a larger default font setting doesn't grow them.

## Cycle 150 · 2026-12-15 06:18 · both posts' bodies start at the same height

- Item: the post header with a repo is 20px taller on desktop (low, from the Cycle 147 review). Commit `8227125` on `loop`.
- Above 860px the post header is a grid with the date beside the title on one baseline. Cycle 147's repo line under the date reached below the title, so the JavaDropbox post's body started at 273.6px against the Truckstop post's 253.4. `.post-meta` now has `height: 1lh` there, so lines after the first hang into the 48px gap under the title. Both bodies start at 253.4 at 1440; at 861 to 900 (the title wraps) and on phones nothing moves. The date and the link's downward tap area are unchanged (hit tests again).
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and both posts at 1440 and 390 in both themes; the Truckstop post and the phone layouts are pixel-identical to before. Dash check clean.
- Review (fresh agent, first version with `margin-bottom: -1lh`): craft 8, code 8, "better, ship". Adopted before commit: `height: 1lh` instead, which holds for any number of extra lines, not just one. Noted: the link's tap area ends about 4px above the body; a post that opens with a full width code block or route would sit right under it.
- History: the first `history.py` call failed because the shots folder had only the post pages (it needs the home page too); retook with / included.

## Cycle 151 · 2026-12-15 06:21 · critique pass (Work, Contact, footer, 404)

- Started at 06:19, before the deadline. The backlog's unblocked items were all low, conditional, or waiting on Mev, so this cycle was a short critique pass on the parts the Cycle 142 critique spent less time on. Nothing pushed to `loop`.
- Fresh agent, the Cycle 150 build: 10-second 8, depth 8, taste 8, copy 7, craft 8, accessibility 8, performance 9, code 8, reach-out 7. Footer fine; the form's double send guard and pre-hydration typing noted as good.
- Added to backlog, now at the top: the Boise State Work entry is one thin line (facts to add are already in `projects.ts`; the critic's "Claude Sonnet 4" was wrong, the site says Sonnet 5); Contact doesn't restate the role and start; the Languages line is long and flat (low; dropping C would be Mev's call).
- Its third point, unknown URLs returning 200, is question 18 (SITE_LOOP.md says to keep the SPA fallback until Mev answers).
- The run unlocked here at 06:20, then saw the deadline hadn't passed, took the lock again, and ran Cycle 152.
- Run summary (written before Cycle 152): Pushed to `loop`: 143 (post code as plain files, README), 144 (code block scroll fade), 145 (Truckstop post blurb), 146 (contact form honeypot), 147 (repo link at the top of the JavaDropbox post), 148 (route turn chevron), 149 (route labels at 320), 150 (post header height). 142 and 151 were critique passes. Question 24 added (three spots in Mev's JavaDropbox post). The Cloudflare preview host is still blocked from the sandbox (backlog "Check the old screenshot redirect"). Next: the Boise State Work entry.

## Cycle 152 · 2026-12-15 06:25 · the Boise State Work entry says what it built

- Item: backlog 1, the Boise State Work entry is one thin line (from the Cycle 151 critique). Commit `1dac13b` on `loop`. Started at 06:20, before the deadline.
- "I built a support assistant for the help desk team in about a month." is now "I built a support assistant for the help desk in about a month, on my own. It answers questions from 20,000+ past ServiceNow tickets and the 100 most popular KB articles. About 20 coworkers use it." Every fact was already in the hero or the Projects entry. The link reads "How I built the support assistant" (was "How I built it"). The entry gets a stack line, from a new `SUPPORT_ASSISTANT_STACK` in `projects.ts` that the Projects entry uses too, so the two can't drift.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops of the entry. Three lines at 1440. Dash check clean.
- Review (fresh agent, a version with the two facts joined by a comma): copy 8, depth 7, "better, ship", every fact traced. Adopted before commit: the facts split into short sentences, and the KB articles added (the assistant answers from them too, per `projects.ts`). Caught myself first: the first draft left "it." alone on a third line at 1440; "team" went.
- Run ended at 06:25 after cycles 142 to 152 (deadline 06:22; 152 started at 06:20). Pushed to `loop`: 143 to 150 and 152. Next: Contact doesn't restate the ask.


## Cycle 153 · 2026-12-15 06:43 · Contact says what Mev is looking for

- Item: backlog 1, Contact doesn't restate the ask (from the Cycle 151 critique). Commit `24018c3` on `loop`. The run started at 06:32 (deadline 07:22) and took the lock once.
- The email row's sentence was "Write about a role, or ask me about anything on this page." It now renders the shared `LOOKING_FOR` string, then "Write if you're hiring for one, or ask me about anything on this page." A recruiter who jumps to Contact from the nav sees the role, the start, and "anywhere in the US" beside the email. The string gets no-break spaces so "anywhere in the US" stays on one line everywhere it appears (the hero, Contact, the end of each post); at 1440 Contact had split "the / US." The comment on `LOOKING_FOR` no longer lists every place it's used.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes, plus crops of Contact, the hero lead, and the post's closing ask at 1440, 390, and 320. The hero at 1440 and 390 is unchanged. Dash and location checks clean.
- Review (fresh agent, a version with only "the US" joined): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 8, reach-out 9. "Modest improvement, no regressions"; repeating the hero's sentence about 5,800px later is fine, and a second wording would let the start date drift. Adopted before commit: join the whole phrase (it had moved the split to "anywhere in / the US."), and a comment that won't go stale. Added to backlog: the link preview card and README leave out "anywhere in the US"; the hero doesn't say what Truckstop is.
- Next: the link preview card.

## Cycle 154 · 2026-12-15 06:49 · the link preview card says anywhere in the US

- Item: backlog 1, the link preview card leaves out "anywhere in the US" (from the Cycle 153 review). Commit `490c8d2` on `loop`.
- `scripts/og-image.html` and `README.md` now end the ask with "anywhere in the US", like the hero, Contact, the posts, and the meta descriptions. The card's lead breaks after "Truckstop." and keeps "starting early 2027" and "anywhere in the US" whole, so its three lines read: who he is / the role / when and where. The longer lead took the gap to the route labels from 82px to 31px, so the top inset went 72 to 56px, the bottom 72 to 64px, and the lead's top margin 24 to 20px (the name's stays 40px, was 48px). Measured after: 56px above the mark, 67px from the lead to the route labels, 55px below them. `public/og-image.png` regenerated with `scripts/og_image.py` (regenerating before the edit reproduced the old PNG byte for byte).
- `og:image` and `twitter:image` now point at `/og-image.png?v=2`, so LinkedIn and Slack fetch the new card instead of a cached one, and both gain `image:alt` text that says what the card says. The card's source comment says to bump `?v=` with each new card. The `LOOKING_FOR` comment names the card and README as copies to keep in step.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, all four prerendered pages carry the new tags, the card at 1200x630 and scaled to 500px wide, page screenshots at 1440 and 390 in both themes (unchanged). Dash and location checks clean.
- Review (fresh agent, the first version with only the phrase added and tighter insets): 10-second 8, depth 4 (the route can't be read at preview size), taste 7, copy 7, craft 6, accessibility 5 (no image alt), code 8, reach-out 7, "slightly better". Adopted before commit: the line break after "Truckstop." (line 1 had ended on a lone "a"), the mark-to-name gap back to 40px (it had matched the name-to-lead gap), `?v=2` and the alt text, and clearer comment wording. Added to backlog (low): the card's route labels are about 9px when a preview shows it at 500px wide.
- When Mev merges `loop`, pasting mevcaus.dev into LinkedIn's Post Inspector will show the new card right away.
- Next: the hero doesn't say what Truckstop is.

## Cycle 155 · 2026-12-15 06:54 · the Languages line follows the page's proof

- Item: backlog 1, the hero doesn't say what Truckstop is (from the Cycle 153 review). Blocked: the repo on `main` never describes the company, and the brief's only fact is that the load board is its public product, which is jargon to a recruiter outside freight. Added question 25 and moved the item down to wait for it. Took backlog 2 instead: the Languages line is long and flat (from the Cycle 151 critique). Commit `bbb6592` on `loop`.
- "Java, C#, Go, Python, TypeScript, JavaScript, SQL, C, Bash" is now "Java, Go, SQL, C#, TypeScript, Python, Bash, JavaScript, C": ordered by what the page shows each one doing, and the comment on `STACK` in `experience.ts` names where (JavaDropbox and its post's code, encore and GoProxy, the load board join and the per-file SELECT, the Truckstop stack, the support assistant, encore's scripts). Nothing on the page shows JavaScript or C, so they come last. Nothing removed (that is Mev's call).
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops of the Stack list at 1440, 390, and 320. Dash check clean.
- Review (fresh agent, a first order of Java, Go, C#, TypeScript, Python, SQL, JavaScript, Bash, C): proof 5, taste 7, craft 8, code 5, "neutral, at most slightly better". It caught that the comment's rule contradicted the order (SQL has more proof on the page than C#, TypeScript, or Python) and that Bash does have proof (encore's "Bash and PowerShell scripts"). Adopted before commit: the order above and an exact comment. Not taken: a proof link on the line ("Java and Go in the projects below"); the Testing line's link points at one specific fact, and this one would point at the whole next section.
- Next: .NET shows up only as something he didn't know (low).

## Cycle 156 · 2026-12-15 06:58 · the preview card's route labels are readable small

- Item: the link preview's route labels are small at preview size (low, from the Cycle 154 review). Items above it were blocked on Mev's answers, conditional, or need network or browsers the sandbox doesn't have. Commit `a58149f` on `loop`.
- In `scripts/og-image.html` the route labels go from 22 to 26px (about 11px when LinkedIn or Slack shows the card 500px wide, was about 9px), the mark goes from 24 to 26px so the card has one mono size, and the route's bottom margin from 34 to 42px. Ink measured on the PNG: 61px above, 59px below. Same-row labels stay at least 78px apart. `og:image` and `twitter:image` now end `?v=3`.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, the built `og-image.png` matches the source, all prerendered pages carry `?v=3`, the card at full size and at 500px, page screenshots unchanged. Dash check clean.
- Review (fresh agent, the version with only the labels at 26px): taste 7, craft 8, code 9, "better at 500px, neutral to slightly better at full size". Adopted before commit: the mark at the labels' size (24 against 26 looked accidental) and the bottom margin (the card sat bottom heavy). Not taken: Plex Mono 500 for the labels (another font file for one image) or 28px (labels would start to rival the lead).
- Next: no unblocked item is left above "low and conditional", so the next cycle is a critique pass.

## Cycle 157 · 2026-12-15 07:04 · critique pass (Projects and the posts)

- Every unblocked item left was low and conditional, so this cycle was a critique pass on the parts recent critiques covered less: Projects and both posts at 390 and 1440, both themes, plus the 404. Nothing pushed to `loop`.
- Fresh agent, the Cycle 156 build: 10-second 8, depth 8, taste 8.5, copy 7.5, craft 8, accessibility 8.5, performance 8.5, code 8.5, reach-out 7.5. Posts are the weak spot for reach-out. No rule breaks found.
- Added to backlog, now at the top: posts never name Mev above the fold on phones; posts give no resume path at the end; on phones the catch block clips the comment the prose quotes; JavaDropbox lists its repo link before its write-up; code blocks are unnamed tab stops (low). It also raised the encore phone crop again (backlog item already there; now marked as worth doing).
- Next: posts never name Mev on phones.

## Cycle 158 · 2026-12-15 07:11 · posts name their author on phones

- Item: backlog 1, posts never name Mev above the fold on phones (from the Cycle 157 critique). Commit `a297dd5` on `loop`.
- The header's mark says "mevcaus.dev" (only the glyph at 640px and below), so a shared post showed no name until the footer. The post header now has a plain "By Mev Causevic" line under the date at 860px and below, where the post is one column. Above 860px the date sits in the rail with the repo hanging into the gap under the title, and a third line would bring the repo link's 44px tap area onto the body, so the byline is hidden there. Plain text, not a link, so it can't steal taps from the repo link. The name now lives in one `NAME` constant in `site.ts`, used by the hero, the byline, and the footer.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, post headers at 1440, 861, 860, 390, and 320 in both themes, all routes at 1440 and 390. Desktop posts and phone pages are pixel-identical to Cycle 157 except an 8px antialiasing change in the footer line (React now writes the name as its own text node). Dash check clean.
- Review (fresh agent, the version before the constant): 10-second 7, taste 7, craft 8, accessibility 8, code 7, "better". Adopted before commit: the `NAME` constant (the name was typed in three places). Added to backlog: desktop posts still don't show the name near the top (try the header mark as the name).
- Next: posts give no resume path at the end.

## Cycle 159 · 2026-12-15 07:15 · a resume link at the end of posts (not shipped)

- Item: backlog 1, posts give no resume path at the end (from the Cycle 157 critique). Nothing pushed to `loop`.
- Tried "Resume (PDF)" after Contact in the post's closing links. Built, passed lint, smoke checks, and tests, and wrapped cleanly at 1440, 390, and 320.
- Review (fresh agent): reach-out 6, craft 5, code 8, "neutral, leaning worse". On posts the footer's own "Resume (PDF)" sits about 160px below the closing links, on the same phone screen (the footer carries it because the phone header drops it), so the new link only repeated it, and at 390 it wrapped onto a line by itself. The critique's premise was wrong, so the change was reverted before commit and the item removed. Its other idea (Resume first and Contact dropped, since the ask's paragraph already has the email) wasn't tried: Contact also leads to the form.
- Next: on phones, the code clips the comment the prose quotes.

## Cycle 160 · 2026-12-15 07:21 · code comments wrap instead of clipping

- Item: backlog 1, on phones the code clips the comment the prose quotes (from the Cycle 157 critique). Started at 07:14, before the deadline. Commit `21ab5dd` on `loop`.
- In "Two Sources" the catch block's comment ends "or should i?", which the next paragraph quotes, but on phones it ran past the edge. At build time Shiki's line transformer (`scripts/highlight.mjs`) now gives each `//` comment line the class `line-comment` and its indent as `--indent`. Those lines wrap at the box's edge with the rest hanging 3ch past the indent, under the comment's text, and keep clear of the 48px scroll fade. Code lines still scroll sideways with the fade. Copying gives the original source.
- First tried wrapping every code line with a hanging indent: unbroken calls like `node.setCreatedDate(meta.getCreatedAt().toLocalDateTime())` left an empty line and still overflowed, and a wrapped signature at indent 0 read like the body. Dropped before review.
- Verified: lint and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, the post's four code blocks at 320, 390, 641, 720, and 1440 in both themes (blocks without comments unchanged; nothing changes at 1440), full pages at 1440 and 390. Dash check clean.
- Review (fresh agent, the version limited to 640px and below with no right padding): depth 7, craft 6, accessibility 6, code 7, "better". Adopted before commit: right padding so the fade doesn't dim the wrapped text, and the rule at every width (at 641 the comment was still cut at "or s"). Added to backlog (low): `/* */` and trailing comments aren't detected.
- Run ended at 07:21 after cycles 153 to 160 (deadline 07:22). Pushed to `loop`: 153 (Contact states the ask), 154 (link preview card and README), 155 (Languages order), 156 (card route labels), 158 (post byline on phones), 160 (code comments wrap). 157 was a critique pass; 159 (resume link at the end of posts) was reviewed, found to repeat the footer's link, and dropped. Question 25 added (how to describe Truckstop). Next: desktop posts never show Mev's name near the top.

## Cycle 161 · 2026-12-15 07:43 · the header names Mev off the home page

- Item: backlog 1, desktop posts never show Mev's name near the top (from the Cycle 158 review). Commit `9925a64` on `loop`. The run started at 07:32 (deadline 08:22) and took the lock once.
- The header's mark read "mevcaus.dev", so a post opened from a link on desktop named its author only in the footer. Off the home page the mark now reads "Mev Causevic" (the shared `NAME`), with aria-labels "Mev Causevic, home" and "Mev Causevic, top of page". On the home page it is only the glyph, as on phones, because the hero's 56px name sits right under it. Phones (640px and below) still show only the glyph, so the post byline now shows only there (it showed up to 860px, which doubled the name from 641 to 860). The two 640px rules live in two CSS files, so a new smoke check loads a post at 640 and 641 and expects exactly one of the mark text and the byline (it fails if the byline's breakpoint moves to 700; tried), and checks the home mark has no text.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks (now 1 more) and 39 unit tests pass, no console errors, screenshots of /, /writing, and both posts at 1440 and 390 in both themes, plus header crops at 320, 390, 641, 700, 768, 860, 861, 1024, and 1440 (at 641 the name ends 64px before the nav). Dash and location checks clean.
- Review (fresh agent, the version with the name on every page): 10-second 8, taste 6, copy 9, craft 8, accessibility 9, code 7, reach-out 7, "better on posts, slightly worse on home". Adopted before commit: glyph only on home (the small name right above the hero's name looked like a mistake from 641 to 1024), the smoke check tying the breakpoints, and two stale comments (`NAME`'s list of uses, the byline rule's "below that"). Not taken: "domain on home, name elsewhere" (the mark's text would change between pages).

## Cycle 162 · 2026-12-15 07:49 · JavaDropbox's write-up leads its links

- Item: backlog 1, JavaDropbox puts its best proof last (from the Cycle 157 critique). Commit `224489a` on `loop`.
- A project's closing row was "Code on GitHub" and then the project's own links. It is now the project's own links first, then "Code on GitHub", since the entry's left column (under the title on phones) already links the repo. For JavaDropbox the row now reads "Write-up: the designs I weighed and the gaps I left", then "Code on GitHub". GoProxy's row is only "Code on GitHub", unchanged. The comment on the row moved from `Source` to the `links` array it describes.
- At 320 the write-up's label takes two lines, which filled its 44px target and left it about 5px under the "What I'd change" paragraph (before this change the same squeeze was at the bottom, against the stack line). `.project-links .text-link` now gets `padding-block: var(--link-pad)` and `text-wrap: balance`: one-line links keep their 44px box, so 1440 and 390 are pixel-identical to the version without it, and at 320 the label splits "Write-up: the designs I / weighed and the gaps I left" with even gaps.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 39 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops of the JavaDropbox entry at 1440, 390, and 320 in both themes, before and after. Dash check clean.
- Review (fresh agent, the version without the 320 fix): depth 8, taste 7, copy 8, craft 7, accessibility 9 (tab order matches), code 7, "slightly better, ship"; checked the post does weigh alternatives, so the label holds. Adopted before commit: the wrapped link's spacing at 320 and the comment's place and wording. Added to backlog: GoProxy shows three GitHub links within about 450px.

## Cycle 163 · 2026-12-15 07:53 · code blocks' tab stops have names

- Item: backlog 1, code blocks are unnamed tab stops (low, from the Cycle 157 critique). Commit `2649303` on `loop`.
- Shiki gives each code block's `<pre>` `tabindex="0"` so a keyboard can scroll it sideways, but no name, so a screen reader said only "group" or nothing on Tab. Each figcaption now gets an id (`post-code-<index>`; a page shows one post) and a new `utils/codeBlock.ts` adds `role="group" aria-labelledby` to the `<pre>` (a plain `pre` can't carry a name). Chromium's accessibility tree now reports the focused block as group "FileServingService.java", and arrow keys still scroll it. If Shiki ever stops starting its HTML with `<pre`, the helper throws and the prerender fails instead of shipping unnamed stops again. Two unit tests cover it (41 now).
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 41 unit tests pass, no console errors (no hydration warnings), all four code blocks in the JavaDropbox post carry the attributes in the prerendered HTML. Full-page screenshots of the post at 1440 and 390 in both themes are pixel-identical to Cycle 162. Dash check clean. No visible change, so no reviewer.

## Cycle 164 · 2026-12-15 07:58 · GoProxy stops repeating its repo link

- Item: backlog 1, GoProxy shows three GitHub links in a short entry (low, from the Cycle 162 review). Commit `5ccf9a2` on `loop`.
- GoProxy's entry showed `mevcaus/goproxy` at the top, "Code on GitHub" as its only closing link, then the section's "More on GitHub, including this site's code", three GitHub links within about 450px. "Code on GitHub" now joins a project's own links and never makes a row by itself, so GoProxy ends on its stack line like encore and the support assistant, and JavaDropbox keeps "Write-up: ..." then "Code on GitHub" (on phones its repo link is about 1,300px up). The rule lives in a new `utils/closingLinks.ts` with three unit tests (44 now). The page also no longer has two "Code on GitHub" links that go to different repos.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 44 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus crops from GoProxy to the section's closing link at 1440, 390, and 320 in both themes. The 40px gap from the last bullet to the stack line matches encore's. Dash check clean.
- Review (fresh agent, the version with the rule inline): taste 7, craft 9, accessibility 8, code 6, "slightly better, ship". Adopted before commit: the helper and its tests, and a comment that states the rule the code follows (the first said "a short scroll up", which the code didn't check). Pixel-identical to the reviewed version. Its other point, GoProxy is the thinnest entry and closes the section, is the "What I'd change" line that waits on question 16.

## Cycle 165 · 2026-12-15 08:05 · critique pass (whole site)

- The unblocked items left were conditional (a hash link, inline code after a paren, `/* */` comments), need tools or hosts the sandbox lacks (WebKit; the Cloudflare preview is still refused by the network settings, checked again), or wait on Mev. Tried backlog "phone crop hides the cart buttons" on paper first: the card's note runs to x 1248 in the PNG, so a crop wide enough to include "Open Shop app · phone" (ends x 990) cuts the note mid-sentence, and the 666px crop that keeps text readable on phones cuts that button. Not built; the item now says so. Nothing pushed to `loop`.
- Fresh agent, the Cycle 164 build, every route at 1440 and 390 in both themes: 10-second 9, depth 7, taste 7, copy 7, craft 9, accessibility 9, performance 8, code 7, reach-out 7. No layout bugs or rule breaks found.
- Its points: (1) the Truckstop post repeats the Work entry (backlog item already there; added question 26 with the sharper engineer questions it raised); (2) the home page tells the same stories several times ("phone field" 5 times, "20,000+" 4, the support assistant in the hero, Work, and Projects with a word-for-word stack line twice): added as the new top item; (3) most commits on `loop` are authored by Claude while the footer invites people to read the site's code: added question 27, since how to present that is Mev's call; (4) the Sonnet 5 bullet (waits on question 17); (5) "filler": not taken. "A full lifecycle thing" is Mev's own phrase, "about" on the 6 weeks and 5 merge requests is how he asked for those numbers, and "hiding in plain sight" is in his post (question 19).

## Cycle 166 · 2026-12-15 08:09 · the Truckstop Work entry stops repeating the route

- Item: backlog 1, piece (a): the home page tells the same stories several times (from the Cycle 165 critique). Commit `3a2c383` on `loop`.
- The Truckstop Work paragraph opened "I shipped a new phone field on customer accounts through Kafka and GraphQL, and I updated the SQL for it.", which the hero and the route line right above it already say. It now opens "I shipped the phone field on customer accounts and updated the SQL for it." The rest is unchanged (about 6 weeks, the Angular bug fixes, about 5 merge requests). "Kafka and GraphQL" drops from 3 mentions on the page to 2 (the hero, and the stack line under this entry).
- First tried "The phone field above took about 6 weeks ..., SQL changes included." The review (fresh agent): 10-second 6, taste 6, copy 6, accessibility 7, reach-out 6, "slightly worse, don't ship": the entry lost its "I shipped" claim, "above" points at a route that is off screen when the nav lands on Work (and is a WCAG 1.3.3 smell), and "SQL changes included" turned his work into a footnote. Adopted its wording, which keeps the claim and still drops the route.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 44 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus Work crops at 1440, 390, and 320 in both themes. At 1440 the paragraph is still three lines. Dash check clean.

## Cycle 167 · 2026-12-15 08:13 · the support assistant's stack line shows once

- Item: backlog 1, piece (b): the home page tells the same stories several times (from the Cycle 165 critique). Commit `5a0a5a3` on `loop`. Started at 08:09, before the deadline.
- The Boise State Work entry and the support assistant's Projects entry had the same stack line ("Python, RAG, Claude Sonnet 5, ServiceNow, REST API") one scroll apart. The Work entry now ends on its link, "How I built the support assistant", which goes to the Projects entry that lists the stack. `SUPPORT_ASSISTANT_STACK` (added in Cycle 152 so the two couldn't drift) had one use left, so it's inlined into `projects.ts`. The rule is on `Job.stack`'s doc comment: left out when the link goes to a Projects entry that lists it. The Truckstop entry keeps its stack line (that list appears nowhere else).
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 44 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus Work crops at 1440, 390, and 320 in both themes; the entry ends cleanly on its link. Dash check clean.
- Review (fresh agent): 10-second 7, taste 8, copy 8, craft 8, code 8, "better, ship". Adopted before commit: the comment moved from the data to the field's doc comment. Added to backlog: the facts still repeat ("20,000+ tickets" and "about 20 coworkers" in the hero, Work, and Projects), and Work no longer shows Python, RAG, or Claude next to the role (a recruiter scanning for keywords); both go into piece (c).
- Unlocked at 08:13, then saw the deadline (08:22) hadn't passed, took the lock again, and ran Cycle 168.

## Cycle 168 · 2026-12-15 08:19 · the Boise State entry names its tech, not its counts

- Item: backlog 1, piece (c): the home page tells the same stories several times (from the Cycle 165 critique). Commit `0d9d361` on `loop`. Started at 08:13, before the deadline.
- The Boise State Work paragraph is now "I built the help desk's support assistant on my own in about a month. It uses Claude Sonnet 5 and RAG over past ServiceNow tickets and KB articles." It drops "20,000+ past ServiceNow tickets", "the 100 most popular KB articles", and "About 20 coworkers use it.", which the hero and the Projects entry already say (no fact left the page), and names the tech a recruiter scans for next to the role, since Cycle 167 took the stack line away. No-break spaces keep "Claude Sonnet 5" and "KB articles." whole; at 390 the paragraph had split the model's name and left "articles." alone. "About 20 coworkers use it" now shows twice on the page (the hero, Projects' gap), "20,000+" three times (the hero, Projects, its diagram).
- First version: "... It uses RAG on Claude Sonnet 5 to answer from past ServiceNow tickets and KB articles. About 20 coworkers use it." Review (fresh agent): 10-second 7, depth 6, taste 6, copy 6, craft 7, code 7, reach-out 6, "slightly better, ship once fixed": "About 20 coworkers use it." was then word for word in three places, and RAG doesn't run "on" a model. Adopted both fixes (its wording for the second sentence) and its comment nit before commit.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 44 unit tests pass, no console errors, screenshots of / and /writing at 1440 and 390 in both themes plus Work crops at 1440, 390, and 320 in both themes. Two lines at 1440. Dash check clean.
- Run ended at 08:20 after cycles 161 to 168 (deadline 08:22). Pushed to `loop`: 161 (the header mark names Mev off the home page; the post byline shows only on phones), 162 (JavaDropbox's write-up leads its links), 163 (code blocks' tab stops have names), 164 (GoProxy drops its repeat code link), 166 (the Truckstop Work entry stops repeating the route), 167 (the support assistant's stack line shows once), 168 (the Boise State entry names its tech). 165 was a critique pass. Questions 26 and 27 added. No cycle 169: at 08:20 every backlog item was blocked on Mev, conditional, or needs a host the sandbox can't reach, and a critique pass had run 15 minutes earlier. Next run: a critique pass (or any item Mev's answers unblock).


## Cycle 169 · 2026-12-15 08:40 · critique pass (code and repo)

- The run started at 08:32 (deadline 09:22) and took the lock once. No new answers or notes from Mev. Every backlog item was blocked on Mev, conditional, or needs a host the sandbox can't reach, so this cycle was a critique pass. Earlier critiques looked mostly at the page, so this one put extra weight on rubric line 8: the reviewer opened the repo as a hiring engineer clicking "source on GitHub" would. Nothing pushed to `loop`.
- Fresh agent, the Cycle 168 build, all four routes at 1440 and 390 in both themes plus the source: 10-second 9, depth 8, taste 8, copy 8, craft 9, accessibility 9, performance 8, code 7, reach-out 8. No rule breaks.
- Added to backlog, now at the top (all code, no new facts needed): the README is stale (tests "cover the date helpers", a garbled lint line, the tree misses `hooks/` and `utils/`); RouteLine's `showLabel` prop is dead; editing notes left as comments in `experience.ts`; `NavLink` typed loosely; the 404 tab keeps the home title (one title hook for three pages); escaped apostrophes in the data files (low).
- Not taken: cutting "It was a full lifecycle thing." (Mev's own phrase, kept in Cycle 165 too) and rewording "from when it was introduced to done" (how Mev put the 6 weeks). The soft 404 is question 18; the commit history is question 27.
- Next: the README is stale.

## Cycle 170 · 2026-12-15 08:41 · the README says what the tests cover

- Item: backlog 1, the README is stale (from the Cycle 169 critique). Commit `c68f906` on `loop`.
- "Right now they cover the date helpers" now lists all five test files in plain words: the path matcher (each page, trailing slashes, bad slug encoding, unknown paths), the date helpers, and the `utils/` helpers (hyphenated words, a project's closing links, naming code blocks). The lint paragraph's garbled end ("no label sits about as near two lines") now says each label sits clearly nearer one line than any other, and names `scripts/check-diagrams.mjs`. The tree adds `hooks/` and `utils/`, and `data/` is "Jobs, projects, diagrams, and posts as typed data" (it said "Everything the site says", but the hero, contact, and footer copy is in JSX).
- Verified: dash check clean. README only, so no build change and no reviewer.

## Cycle 171 · 2026-12-15 08:41 · the route line loses a dead prop

- Item: backlog 2, RouteLine's `showLabel` prop is dead (from the Cycle 169 critique). Commit `0128cfd` on `loop`.
- Both callers (the hero and the Truckstop post) passed `showLabel`, so its `false` default and the `aria-label` branch never ran. The prop is gone: the label always renders as the `<p>` that names the list through `aria-labelledby`, and the `label` prop's doc comment says so. The fold comment said "both routes on the site have eight"; it is one route used twice, so it now says "the site's one route has eight".
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 44 unit tests pass. The prerendered HTML of `/` and the Truckstop post is identical to Cycle 168's apart from asset hashes, so no new screenshots and no reviewer.

## Cycle 172 · 2026-12-15 08:41 · the Work data keeps rules, not edit notes

- Item: backlog 3, editing notes in `experience.ts` (from the Cycle 169 critique). Commit `50a2b27` on `loop`.
- Removed the comment explaining that the Truckstop paragraph avoids repeating the route, and the first half of the Boise State one (which section has the counts); the no-break space note stays. The Languages ordering note was a five-line list ending "Nothing on the page shows JavaScript or C yet", which told a reader part of the list was padding; it is now one line: "Ordered by how much of the page shows each one in use, most first." The "same heading as this story's section in the post" note stays, since it ties two files that must change together. Why each copy choice was made lives here in LOG.md.
- Verified: typecheck, lint, and build pass with no warnings, 44 unit tests pass, prerendered `/` identical to Cycle 168's apart from asset hashes. No visible change, so no reviewer.

## Cycle 173 · 2026-12-15 08:43 · header links can't be built without a target

- Item: backlog 4, `NavLink` is typed loosely (from the Cycle 169 critique). Commit `f204765` on `loop`.
- In `SiteHeader.tsx`, `section`, `page`, and `href` were all optional, so `{ label: 'X' }` compiled and rendered an `<a>` with no href. `NavLink` is now a shared base (`label`, `wideOnly`) joined with a union: a home section (`` `#${string}` ``, with an optional `` `/${string}` `` page) or a plain `href`, each side marking the other's fields `never`. `NavItem` narrows on `href` first, and its last fallthrough (the untyped `<a href={link.href}>`) is gone. Checked with a throwaway file of `@ts-expect-error` lines: no target, both a section and an href, and a section without `#` all fail to compile; a section with a page compiles.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks pass, and the prerendered HTML of all four pages is identical to Cycle 168's apart from asset hashes. No visible change, so no reviewer.

## Cycle 174 · 2026-12-15 08:48 · the 404 gets its own tab title

- Item: backlog 1, the 404 tab keeps the home title (from the Cycle 169 critique). Commit `e1a1570` on `loop`.
- Unknown paths are served the home page's HTML, and `NotFound` set no title, so a 404 tab read "Mevludin (Mev) Causevic | Software Engineer". `WritingList` and `WritingPost` each set and restored `document.title` in their own effect. A new `src/hooks/useDocumentTitle.ts` does it for all three; the 404 now reads "Not found | Mevludin (Mev) Causevic". `WritingPost` calls it before its early return (an unknown slug passes `SITE_TITLE`, then redirects to /writing, which sets its own). The smoke test now waits for the 404's exact title, built from the prerendered /writing title; with the hook call removed it fails ("the 404 tab reads ... not ..."), checked. README notes the title in the smoke list and the hooks folder.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 44 unit tests pass, prerendered HTML of all four pages identical to Cycle 168's apart from asset hashes. Dash check clean.
- Review (fresh agent, diff only): craft 8, accessibility 8, code 8, "correct" (traced post to home, post to /writing, unknown slug, home to 404 and Back, post to post). Adopted before commit: the exact-title check (it was `startsWith`) and three comments (`site.ts`, the smoke test's restore check, and the hook's own). Added to backlog: nothing checks that a page's prerendered title matches its `useDocumentTitle` call.

## Cycle 175 · 2026-12-15 08:49 · data strings drop their escaped apostrophes

- Item: backlog 1, escaped apostrophes in the data files (from the Cycle 169 critique). Commit `b741543` on `loop`.
- 29 single-quoted strings with `\'` in `experience.ts`, `projects.ts`, `posts.ts`, `postIndex.ts`, and `closingLinks.test.ts` are now double-quoted with plain apostrophes (`"The join we didn't ship"`), the same "fewest escapes" choice Prettier makes. Done with a one-off script on the TypeScript AST (string literals only, and only those with no `"` inside), so no comment or template literal was touched. Four paragraphs in the JavaDropbox post keep their escapes: they hold both `"` and backticks, so neither quote style avoids one. No lint rule added: ESLint's `quotes` with `avoidEscape` only allows double quotes, it doesn't flag an escape, and the core formatting rules are deprecated in ESLint 9.
- Verified: typecheck, lint, and build pass with no warnings, 44 unit tests pass, prerendered HTML of all four pages identical to Cycle 168's apart from asset hashes. No visible change, so no reviewer.

## Cycle 176 · 2026-12-15 08:51 · the smoke test ties each page's two titles

- Item: backlog 1, a page's two titles can drift (from the Cycle 174 review). Commit `6170626` on `loop`.
- Each page's title is written in `PAGES` in `entry-server.tsx` (the prerender) and again in its `useDocumentTitle` call. The smoke test's JS-off pass now records `document.title` next to the h1 and stylesheets, and the hydrate test (light and dark, every prerendered page) waits for the same title after the effect runs. Checked that it fails: with /writing's hook changed to "Posts", both /writing hydrate tests failed with `title is "Posts | ...", prerendered as "Writing | ..."`. README's smoke paragraph says "keeps its h1 and title".
- Verified: typecheck (including the smoke tsconfig), lint, and build pass with no warnings, smoke checks pass. Test only, so no visible change and no reviewer.

## Cycle 177 · 2026-12-15 08:52 · the repo stops tracking a build leftover

- Item: found while looking for the next code item (backlog was down to items blocked on Mev or conditional). Commit `57a9a02` on `loop`.
- `tsconfig.tsbuildinfo` sat in the repo root, last changed in an older cycle. No tsconfig sets `incremental` or `composite` and every one sets `noEmit`, so `npm run typecheck` never reads or writes it; it was a leftover from an earlier setup, and the first thing an engineer sees in the file list. Removed with `git rm`, and `.gitignore` now has `*.tsbuildinfo`. Nothing in the repo referenced it.
- Verified: typecheck, lint, and build pass with no warnings, and the build doesn't recreate the file. No visible change, so no reviewer.

## Cycle 178 · 2026-12-15 08:56 · critique pass (the code only)

- Every backlog item left was blocked on Mev, conditional, or needs a host the sandbox can't reach, so this cycle was a second critique pass, on the code alone: a fresh agent read the repo as a hiring engineer, after cycles 170 to 177. Nothing pushed to `loop`.
- Code quality 8 ("unusually careful work for a new grad"; held back by small leftovers and dense comments). It confirmed `tsc` and `eslint .` are clean, every dependency is used and in the right list, and CI has no gap that would let a broken build pass.
- Added to backlog, at the top: a post's `project` is an untyped string (a typo drops the repo link silently; a `ProjectId` union would make it a type error); the safe-decode helper is written twice (`routes.ts`, `NotFound.tsx`); CopyButton's "Copied" resets 2s after the first click, not the latest; dead CSS (a `.post-body > p .link` rule and five repeats of the global `list-style: none`); the route's no-JS fallback uses `(scripting: none)`, which `controls.css` itself says misses JS blocked by an extension; two spacing tokens unused while their values are hard-coded.
- Next: a post's project id gets a type.

## Cycle 179 · 2026-12-15 08:57 · a post's project id is a type

- Item: backlog 1, a post's project is an untyped string (from the Cycle 178 critique). Commit `4abf00f` on `loop`.
- `projects.ts` now exports `ProjectId` (`'javadropbox' | 'support-assistant' | 'encore' | 'goproxy'`); `Project.id` and `PostMeta.project` both use it (a type-only import, so no runtime cycle). Checked: `project: 'javadropbx'` now fails `tsc` with "Did you mean 'javadropbox'?". The smoke check that was there to catch a renamed id now says the type catches that and it checks the link itself.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 44 unit tests pass, prerendered HTML of all four pages unchanged. No visible change, so no reviewer.

## Cycle 180 · 2026-12-15 08:58 · one safe decode helper

- Item: backlog 2, the safe-decode helper is written twice (from the Cycle 178 critique). Commit `0d6de23` on `loop`.
- `routes.ts` exports `safeDecode` (with a doc comment and an example of each case), used for the post slug and by `NotFound` for the path it shows; `readablePath` is gone and its comment moved to the call. Two new unit tests (46 now): a whole path decodes, and bad encoding comes back as is.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks (including the 404) and 46 unit tests pass, prerendered HTML unchanged. No visible change, so no reviewer.

## Cycle 181 · 2026-12-15 09:02 · the copy button's reset follows the latest click

- Item: backlog 1, CopyButton resets after the first click, not the latest (from the Cycle 178 critique). Commit `c4f79ce` on `loop`.
- A second click while the button said "Copied" set the same state, so the 2 second reset effect didn't restart and the label flipped back to "Copy" 2 seconds after the first click. A `copies` counter, bumped after both the copied and the failed branch, is now in the effect's deps. New smoke test: with clipboard permissions, click, wait for "Copied", check the clipboard holds the address the page's mailto link uses, click again 1.5s later, and expect "Copied" 1s after that. With the old component it fails (checked). README's smoke paragraph mentions it.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 46 unit tests pass, prerendered HTML unchanged (the label only changes after a click). Dash check clean.
- Review (fresh agent, diff only): craft 8, accessibility 7, code 8, "fine to ship"; the counter is clearer than keying state on an object, which a later edit could "simplify" back into the bug. Adopted before commit: the clipboard check (`clipboard-read` was granted but unused). Added to backlog: a second copy within 2s leaves the status text the same, so screen readers don't announce it again (was already so).

## Cycle 182 · 2026-12-15 09:05 · CSS that did nothing is gone

- Item: backlog 1, dead CSS (from the Cycle 178 critique). Commit `3094863` on `loop`.
- Removed `.post-body > p .link` and its comment from `WritingPost.css` (post paragraphs render only `code` and `span.nowrap`; Playwright counted 0 matches on both posts), and `list-style: none` from `.site-footer-links`, `.project-decisions`, `.project-links`, `.contact-links`, and `.not-found-links` (all `ul`, checked in the built pages, and `index.css` already resets every `ul, ol`; no other `list-style` or `::marker` rule in `src`).
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors. Full-page screenshots of all four routes at 1440 and 390 in both themes are pixel-identical to Cycle 169's; the 404 at 390 looked right. No visible change, so no reviewer.

## Cycle 183 · 2026-12-15 09:10 · the route dot parks when JS is blocked

- Item: backlog 1, the route's no-JS fallback misses blocked JS (from the Cycle 178 critique). Commit `a62af8c` on `loop`.
- `RouteLine.css` parked the dot on the last stop under `(prefers-reduced-motion: reduce), (scripting: none)`. With JS enabled but blocked (an extension, a CSP), `scripting: none` doesn't match, so the dot sat on Salesforce and Angular stayed unfilled. The reduced-motion block now has one job, and the no-JS case is two rules under `:root:not([data-theme])`, the signal `controls.css` already uses (only the inline script in index.html sets it, before first paint). Checked in Chromium with the bundle and the inline script blocked: before, the dot was at x 238 with the last stop unfilled; after, at x 1203 (Angular) and filled, at 1440 and 390. Also checked JS off (screenshot crop) and reduced motion: both still parked and filled.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; normal-page screenshots of / and the Truckstop post at 1440 and 390 in both themes are pixel-identical to Cycle 169's (one 1px difference in a post top shot was the dot mid-travel). Dash check clean.
- Review (fresh agent, diff only): craft 9, code 8, "fine to ship"; checked specificity against `.route--started .route-dot`, the folded layout's variables, forced colors, dark mode without data-theme (`light-dark()` follows the system), and no flash (the inline script runs before the stylesheet). Adopted before commit: drop the now redundant `(scripting: none)` and a clearer comment.

## Cycle 184 · 2026-12-15 09:11 · the section gap uses the spacing scale

- Item: backlog 1, unused spacing tokens (from the Cycle 178 critique). Commit `2533de7` on `loop`.
- `--space-64` and `--space-96` in `tokens.css` were read by nothing, while `--section-gap` hard-coded 96px (and 64px at 640px and below) a few lines down. `--section-gap` now reads `var(--space-96)` and `var(--space-64)`, so every step on the 4px scale is in use.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; full-page screenshots of all four routes at 1440 and 390 in both themes are pixel-identical to Cycle 169's. No visible change, so no reviewer.

## Cycle 185 · 2026-12-15 09:13 · a repeat copy is announced

- Item: backlog 1, a repeat copy isn't announced (from the Cycle 181 review). Commit `5f003e6` on `loop`.
- A live region is read out only when its text changes, and a second copy within 2 seconds left the `role="status"` text as "Email address copied", so a screen reader user heard nothing. The status text now gains or drops a trailing no-break space on alternate copies (from the `copies` count added in Cycle 181); idle stays empty. The copy smoke test now also checks the status text after the second copy differs from the first but reads the same trimmed. With the old component it fails ("the status went from ... to ..."), checked.
- Verified: typecheck, lint, and build pass with no warnings, smoke checks and 46 unit tests pass, prerendered HTML unchanged (the status is empty until a click and visually hidden). No visible change, so no reviewer.

## Cycle 186 · 2026-12-15 09:16 · critique pass (the CSS)

- The backlog was back to items blocked on Mev or conditional, so a short critique pass on the CSS alone (fresh agent, cross-checked against the TSX). Nothing pushed to `loop`.
- Added to backlog, at the top: the header mark snaps to the accent on hover while the nav links beside it fade (it shares their hover rule but not their `transition`); code block sizes 14px and 13px are hard-coded outside the type scale; the rail's stop size and border width copy the route's `--stop` and `--line` instead of sharing a token; an `a:focus:not(:focus-visible)` outline reset is dead in the browsers `light-dark()` already requires.
- Next: the header mark's hover transition.

## Cycle 187 · 2026-12-15 09:18 · the header mark fades on hover

- Item: backlog 1, the header mark's hover snaps (from the Cycle 186 critique). Commit `3cb28ab` on `loop`.
- `.site-mark` shared the nav links' hover color but not their `transition: color var(--ease)`, so off the home page "Mev Causevic" snapped to the accent while Work, Projects, and the rest faded. It now has the same transition. Checked in Chromium on /writing: 40ms into a hover the mark is between the two colors, then the accent; the global reduced-motion rule already cuts transitions to 0.01ms.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes are pixel-identical to Cycle 169's. No reviewer: one line that copies the rule the nav links beside it already have, and nothing changes at rest.

## Cycle 188 · 2026-12-15 09:21 · code block sizes join the type scale

- Item: backlog 1, code sizes outside the type scale (from the Cycle 186 critique). Commit `96595b9` on `loop`. Started at 09:19, before the deadline.
- `WritingPost.css` hard-coded 14px for code blocks and 13px in its 640px block. `tokens.css` now has `--fs-code` (14px, 13px in its own 640px block, the same breakpoint), the code block reads it, and the override in the post's 640px block is gone.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; full-page screenshots of / and both posts at 1440 and 390 in both themes are pixel-identical to Cycle 169's. No visible change, so no reviewer.
- Run ended at 09:22 after cycles 169 to 188 (deadline 09:22). Pushed to `loop`: 170 (README), 171 (route line prop), 172 (Work data comments), 173 (NavLink union), 174 (404 title and `useDocumentTitle`), 175 (escaped apostrophes), 176 (title drift smoke check), 177 (stale `tsconfig.tsbuildinfo`), 179 (`ProjectId`), 180 (`safeDecode`), 181 (copy button timer), 182 (dead CSS), 183 (route dot with blocked JS), 184 (spacing tokens), 185 (repeat copy announced), 187 (header mark hover), 188 (`--fs-code`). 169, 178, and 186 were critique passes (whole site with code weight, code only, CSS only). No new questions; no answers or notes from Mev. Next: the rail stops share the route's size tokens.

## Cycle 189 · 2026-12-15 09:37 · the rail and the route share one stop size

- Item: backlog 1, rail stops copy the route's sizes (from the Cycle 186 critique). Commit `e2263f4` on `loop`. Run started at 09:32, deadline 10:22 (the add_repo tool wasn't in this session, but the clone in the working directory could fetch and push, so the run went ahead with it).
- `tokens.css` now has `--stop` (11px, an open stop's diameter) and `--stroke` (1.5px, the route's line and every stop ring), with a note that the SVG diagrams draw the same 1.5 in SVG units. `.route` no longer sets its own `--stop` and `--line` (renamed `--stroke`, so it doesn't read as a sibling of the rail's 1px `--rail-line`); `rail.css` drops `--rail-stop` and both stop rings read `--stroke`; the project lists' 8px stops read `--stroke` too. The join rules in `rail.css` that read `--stop` from `.route` now get it from `:root`, same value.
- Verified: lint (with the diagram check) and build pass with no warnings, smoke checks pass, no console errors; full-page screenshots of all four routes at 1440 and 390 in both themes are pixel-identical to a build of the previous `loop` head (16 of 16). Dash and location checks clean. No visible change, so no reviewer.
- Next: the dead focus reset.

## Cycle 190 · 2026-12-15 09:43 · a dead focus reset is gone

- Item: backlog 1, a dead focus reset (from the Cycle 186 critique). Commit `76ab506` on `loop`.
- Removed `a:focus:not(:focus-visible), button:focus:not(:focus-visible) { outline: none }` from `index.css`. Chromium, Firefox, and Safari 15.4 and up draw their default ring only on `:focus-visible`, and the site's floor is Safari 17.5 (for `light-dark()`), so the rule removed nothing. Checked in Chromium on builds with and without it, in both themes: a mouse click on the theme toggle, the Copy button, and a link (pressed, then released off it) leaves each focused with no outline and `:focus-visible` false; three Tabs land on Work with the 2px accent outline. Same results on both builds.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; full-page screenshots of all four routes at 1440 and 390 in both themes are pixel-identical to Cycle 189's build (16 of 16). Dash check clean. No visible change, so no reviewer.

## Cycle 191 · 2026-12-15 09:49 · critique pass (accessibility audit and reach-out)

- Every backlog item left was blocked on Mev, conditional, or needs a host the sandbox can't reach (checked again: the Cloudflare preview and javadropbox.mevcaus.dev are still refused by the network settings), so this cycle was a critique pass. Nothing pushed to `loop`.
- Measured first: axe-core 4.10.2 (WCAG 2.2 AA plus best practices, run from a scratch folder, nothing added to the repo) found 0 violations on /, /writing, both posts, and the 404, in both themes at 1440 and 390. Gzipped (-9): main JS 57.6 KB, main CSS 4.5 KB, post chunk 6.0 KB, three woff2 files (14.6, 22.6, 24.3 KB).
- Fresh agent, the Cycle 190 build, every route at 1440 and 390 in both themes plus the source, extra weight on reach-out and taste: 10-second 9, depth 7, taste 7, copy 7, craft 9, accessibility 9, performance 8, code 7, reach-out 7. No rule breaks, no visual bugs.
- Its points: (1) the page tells each story two to four times (the "200 ms" in the Truckstop paragraph, its write-up link label, and the home Writing description; "Claude Sonnet 5" four times); (2) Contact ends on a generic ask and a stock form taller than the email; (3) the four project entries share one shape, and every stack line repeats tools its entry already names.
- Added to backlog, at the top: a specific Contact ask; the form behind a disclosure; the home Writing list without descriptions; the Truckstop write-up label without "200 ms"; the Work stack list's comment says "ordered by how much of the page shows each one in use" but it lists C, Express, and JavaScript, which nothing else shows; hero copy is the only content outside `src/data`; GitHub and LinkedIn alone on a third hero row at 390 (low). Added question 28 (the encore screenshot shows a store's domain and an album title).
- Not taken: moving GoProxy up (Cycle 111 chose JavaDropbox, Support assistant, encore, GoProxy after a review, for logged reasons); dropping the project stack lines (DIRECTION.md's "stack as one mono line", and recruiters scan them); "It was a full lifecycle thing" (Mev's phrase) and the two JavaDropbox post phrases (question 19).
- Next: a specific Contact ask.

## Cycle 192 · 2026-12-15 09:55 · the Contact ask names two things to ask about

- Item: backlog 1, a specific Contact ask (from the Cycle 191 critique). Commit `befe074` on `loop`. Copy in `Contact.tsx`; loaded `my-writing-style` first.
- The line under the email was "... anywhere in the US. Write if you're hiring for one, or ask me about anything on this page." It is now "... Write if you're hiring for one. You can also ask me about the join we didn't ship at Truckstop, or what I'd change in JavaDropbox." Both hooks are things the page already tells (the Truckstop Work entry's bold label, JavaDropbox's "What I'd change"), so no new facts. A no-break space keeps "in JavaDropbox." from ending alone on a line at 390 and 320 (it did in the first version). `HiringAsk` (the posts' ask) is unchanged.
- First version: "Write if you're hiring for one. Or ask me about the join we didn't ship, or what I'd change in JavaDropbox." Review (fresh agent): taste 7, copy 7, craft 9, code 9, reach-out 7 (up from about 5), "better, ship it": "we" had nothing to point to for someone who jumps to Contact from the nav, and two "or"s stumbled. Adopted its smallest fix ("You can also ...", "at Truckstop") and a comment on the no-break space before commit. Not taken: "If you think we should have shipped that Truckstop join anyway, I'd like to hear why", which asks people to argue with his team's call in his name. Added to backlog: "the join we didn't ship" is now on the home page three times (Work label, Writing description, Contact).
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus crops of the email row at 1440, 390, and 320 in both themes (three lines at 1440, five at 390). Dash check clean.
- Next: the form behind a disclosure.

## Cycle 193 · 2026-12-15 10:01 · the contact form waits behind a button

- Item: backlog 1, the form behind a disclosure (from the Cycle 191 critique). Commit `66953b9` on `loop`.
- The Formspree form (name, email, message, Send) was taller than the email row, so Contact ended on three empty fields. It now sits in a native `<details>`, closed at first, whose `<summary>` uses the outline `.button` look and reads "Write a message", with a small CSS chevron (borders in `--stroke`, no motion) that points down when closed and up when open. The left label is "Or from this page" (was "Or use this form", which pointed at nothing once the form was closed). Native, so it opens with JS off; React doesn't own `open`, so a form opened before hydration stays open. The order DIRECTION.md set (email, links, then the form as the second option) is unchanged.
- The smoke test for text typed before hydration now clicks the summary first, then types, releases the JS, and checks the text is kept and sent.
- First version had no chevron and the old label. Review (fresh agent): 10-second 9, taste 8, copy 7, craft 8, accessibility 8, code 8, reach-out 8, "better, ship it": the label pointed at nothing, the summary gave sighted users no open or closed cue (and next to "Send message" it looked like a second action), a comment said the wrong thing hid the marker, and a stray blank line. Adopted all of these before commit. Its third point (check the hidden marker and VoiceOver's expanded state in iOS Safari) needs WebKit, so it joins the WebKit backlog item.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus Contact closed and open at 1440, 390, and 320 in both themes, and opened with JS off at 390. Keyboard: Tab reaches the summary with the 2px accent ring, Enter opens it, the next Tab lands on the name field. Dash check clean.
- Next: the home Writing list repeats the Work entry.

## Cycle 194 · 2026-12-15 10:06 · the Truckstop post's description stays (tried and reverted)

- Item: backlog 1, the home Writing list repeats the Work entry (from the Cycle 191 critique). Nothing pushed to `loop`.
- Tried: "The phone field I shipped at Truckstop, stop by stop from Salesforce to Angular. And a load board change we tested and didn't ship, and why." in place of the description that repeats the 200 ms and fewer than 20 loads. It wrapped cleanly at 1440, 390, and 320 (with no-break spaces in "stop by stop" and "and why."), lint, build, and smoke passed.
- Review (fresh agent): depth 5 (old 8), taste 6, copy 6, reach-out 5, "worse, don't ship". The description is also the post's meta and link preview text and the /writing list's text, where nothing above it tells the story, so dropping the number, the tradeoff, and Kafka and GraphQL hurt the places that need the hook most; "and why" reads like a teaser. Reverted. Its suggested rewrite dropped "fewer than 20 loads", which is what makes the 200 ms a tradeoff, so not taken either; the old description stands.
- Backlog: the item is gone. The home page repetition moves to the Work entry's link label (next).

## Cycle 195 · 2026-12-15 10:09 · the Truckstop write-up link names the stops

- Item: backlog 1, the write-up label repeats the 200 ms (from the Cycle 191 critique, and the Cycle 194 review). Commit `9da21ae` on `loop`.
- The Truckstop Work entry's link read "Write-up: the phone field and the 200 ms join" right under the paragraph that tells the 200 ms join in full. It now reads "Write-up: the phone field, stop by stop" (no-break spaces in "stop by stop"), which names what the post adds: the walk through all eight stops before the join. It echoes the hero route's caption ("The phone field's eight stops") and the post's title. "200 ms" on the home page goes from three mentions to two (the Work paragraph and the Writing description, which keeps it as the link preview hook).
- Review (fresh agent): copy 8 (from 7), depth 7, accessibility 8, "better, ship it"; one line at 1440, 390, and 320 in both themes. Its caveat that "stop" lacks context on the home page doesn't hold (the hero route above is captioned "The phone field's eight stops"), so its optional "from Salesforce to Angular" wasn't taken.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus crops of the Work entries at 1440, 390, and 320 in both themes. Dash check clean.
- Next: the stack list's comment doesn't match it.

## Cycle 196 · 2026-12-15 10:12 · the Languages comment says why JavaScript and C close it

- Item: backlog 1, the stack list's comment doesn't match it (from the Cycle 191 critique). Commit `73073f1` on `loop`.
- Counted each Languages item in the prerendered home page: Java 11, Go 10, SQL 12, C# 3, TypeScript 3, Python 3, Bash 2 (the Boise State entry's scripts), JavaScript 1 and C 0 (only the stack line itself). So the order does follow "how much of the page shows each one in use, most first", but the comment read as if every item is shown. It now adds that JavaScript and C come last because they're from the skills list on `main` and no entry shows them in use yet. Nothing dropped from the list (they're his skills). Didn't say "on his resume", since the loop can't confirm what the PDF lists.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; prerendered home HTML identical to Cycle 195's apart from asset hashes, and screenshots of / and /writing at 1440 and 390 in both themes pixel-identical (8 of 8). Comment only, so no reviewer.
- Next: hero copy lives in the component.

## Cycle 197 · 2026-12-15 10:14 · the hero's copy lives in `src/data`

- Item: backlog 1, hero copy lives in the component (from the Cycle 191 critique). Commit `8070da8` on `loop`.
- The hero's three paragraphs were written into `Hero.tsx` while every other piece of content is typed data. New `src/data/hero.ts` exports `HERO` (`lead`, `proof`, `aside`, `as const`, with `\u00a0` where the JSX had `&nbsp;`), and `Hero.tsx` renders each through `InlineText` like the Work and Projects copy; the lead still ends with the shared `LOOKING_FOR`. None of the three strings has a hyphenated word or backticks, so `InlineText` adds no spans. README's tree says `data/` holds the hero too.
- Verified: lint and build pass with no warnings, smoke checks (including hydration) pass, no console errors; the prerendered home HTML is byte-identical to Cycle 195's apart from asset hashes, and screenshots of / and /writing at 1440 and 390 in both themes are pixel-identical (8 of 8). No visible change, so no reviewer.
- Next: GitHub and LinkedIn alone on a third hero row at 390 (low).

## Cycle 198 · 2026-12-15 10:16 · the hero's text links stay on phones (no change)

- Item: backlog 1, GitHub and LinkedIn alone on a third hero row at 390 (from the Cycle 191 critique). Nothing pushed to `loop`.
- Looked at the Cycle 197 first screen at 390 in both themes: under the email and Resume buttons, GitHub and LinkedIn sit on their own row in the smaller text-link style, at 44px targets, and the route caption still starts above the fold. They read as a deliberate second row, and LinkedIn on the first screen is often the first thing a recruiter taps. Dropping them on phones would leave only the email and resume above the fold, which the item's own condition ruled out. Closed without a change.

## Cycle 199 · 2026-12-15 10:17 · critique pass (the posts and /writing on phones)

- Everything left in the backlog was blocked on Mev or conditional, so a short critique pass on the parts Cycle 191 didn't weight: /writing and both posts, mostly at 390 (last looked at closely in Cycle 157). Fresh agent, the Cycle 190 shots (those pages haven't changed since). Nothing pushed to `loop`.
- Scores for these pages: 10-second 7 (at 390, /writing never shows his name above the fold), depth 8, taste 8, copy 7, craft 7, accessibility 8, performance 9, code 8, reach-out 7. No rule breaks.
- Added to backlog, at the top: each post ends at "All writing", so a reader of the Truckstop post (newest, shallower) is never pointed at the JavaDropbox post (a "Next" link to the other post); on phones the code line the N+1 paragraph quotes (`fileMetadataRepository.findByPath(currentPath)`) is cut at the box edge (Cycle 160 chose to wrap only comment lines and let code scroll, so this needs a call on wrapping code too, or a narrower fix); on phones the route's bottom row reads right to left with the only arrow at the turn; "about 200 ms" in the post body has a plain space (low); post paragraphs run about 85 characters at 1440 (check against DIRECTION.md's 68ch, low).
- Not taken: "It was a full lifecycle thing." (Mev's phrase, kept in Cycles 165 and 169), and replacing the post's Contact link (the email above it is in the ask; the Contact link leads to the full section with the form and profiles).
- Next: each post points to the other.

## Cycle 200 · 2026-12-15 10:22 · each post points to the other

- Item: backlog 1, each post points to the other (from the Cycle 199 critique). Commit `797cfb7` on `loop`. Started at 10:17, before the deadline.
- A post's closing links were the repo (JavaDropbox only), "All writing", and Contact, so a reader of the Truckstop post (newest, listed first, the shallower one) was never pointed at the JavaDropbox post. `WritingPost.tsx` now adds "Read next: <title>" before "All writing": the next older post in `POSTS`, wrapping to the newest from the oldest, so with two posts each points at the other. Clicking it at 390 lands at the top of the other post with focus on its h1 and the right title.
- Review (fresh agent): depth 8, copy 8, code 8, craft 7, reach-out 7, "better, ship it". Adopted before commit: at 320 "Read next: Two Sources of Truth, Zero Reconciliation" takes two lines and lost a one-line link's spacing, so `.post-links .text-link` gets the same `padding-block: var(--link-pad)` and `text-wrap: balance` as the project links (one-line links are unchanged, still 44px). Not taken: naming JavaDropbox in the label (the title is the post's name) and moving Contact up. Noted: the order relies on `POST_INDEX` staying newest first, which only its comment says.
- Verified: lint and build pass with no warnings, smoke checks pass, no console errors; screenshots of / and both posts at 1440 and 390 in both themes, plus each post's end at 1440, 390, and 320 in both themes. Dash check clean.
- Run ended at 10:22 after cycles 189 to 200 (deadline 10:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 189 (shared `--stop` and `--stroke` tokens), 190 (dead focus reset removed), 192 (a specific Contact ask), 193 (the form behind "Write a message"), 195 (the Truckstop write-up label), 196 (the Languages comment), 197 (hero copy in `src/data/hero.ts`), 200 ("Read next" on posts). 191 and 199 were critique passes (accessibility audit with axe-core: 0 violations; the posts on phones), 194 was tried and reverted (the post description keeps its hook), 198 closed an item without a change. New question 28 (the encore screenshot). No answers or notes from Mev. Next: phones cut the code line the prose quotes.

## Cycle 201 · 2026-12-15 10:52 · long code lines wrap instead of scrolling

- Item: backlog 1, phones cut the code line the prose quotes (from the Cycle 199 critique). Commit `cd5c6bf` on `loop`. Run started at 10:32, deadline 11:22 (the add_repo tool wasn't in this session again; the clone in the working directory fetched and pushed fine).
- Before, only `//` comment lines wrapped; code ran past the box and scrolled, so at 390 the N+1 line the post quotes was cut at "fileMe". Now every code line wraps at the box edge and hangs 6ch under its own indent (comments keep their 3ch hang past "// "). `scripts/highlight.mjs` regroups each code line's Shiki tokens into `span.part`s that don't wrap, with a `<wbr>` between them at chosen points only: after an open paren with arguments, after ", " and " = ", before " + ", before a chained call, and before a method name where it's declared. Never inside a string or a trailing comment (a small scanner finds both), never in the indent. Tighter points (before `.name(` and at spaces of a string over 24 characters) sit inside a `span.run` whose `<wbr>`s are hidden above 374px, since Chromium breaks at a `<wbr>` even inside a `white-space: pre` span. The scroll fade now covers only the box's side padding, so it never dims a wrapped line. The transformer throws if a token isn't a span, so the build fails rather than miscounting offsets.
- First version broke at any space plus after "(" and before a chained call, with a 4ch hang. Review (fresh agent): depth 9, copy 8, taste 7, craft 6, accessibility 7, code 6, "better at 390, don't ship yet": blank rows at 320 (breaks after the indent), a lone "{" at 700, "String" / "currentPath" splits, a 4ch hang that lines up with block indent, a 16px fade that reads as a bug where 320 still cuts lines, and in the transformer a `continue` that skipped offsets, a class overwrite, and strings matched inside trailing comments. Adopted all of these before commit except letting 320 fit everything (see backlog).
- Verified: lint, typecheck, build, unit tests (46) and smoke pass with no warnings, no console errors. Element shots of all four code blocks at 390, 320, and 700 in both themes: no block scrolls at 390 or 700; at 320 three blocks still cut a line or two by a few characters. Selecting a block's text still gives the exact snippet source at 390 and 1440, and each block keeps its named tab stop. At 1440 the post's height and line positions are unchanged (pixel diff is antialiasing only); / and /writing are pixel-identical. Dash check clean.
- Next: posts don't say what he's looking for above the fold.

## Cycle 202 · 2026-12-15 10:59 · each post says what role he wants on its first screen

- Item: backlog 1, a post's first screen doesn't say what he's looking for (from the Cycle 201 review). Commit `007a0f0` on `loop`.
- A post's first screen showed the name, Contact (header), and the repo, but the role he wants and the email were only in the ask at the end. Now each post has "Looking for a new grad backend or full-stack role starting early 2027." under its date, byline, and repo, in the meta's mono label size, one step brighter (`--text-2`). The date block is now `div.post-aside` holding `p.post-meta` and the new `p.post-open`; on wide screens the aside takes the left column and hangs beside the first paragraph (the body still starts at the same height on both posts), on phones it's two lines under the byline. The string is `OPEN_TO` in `contact.ts`: `LOOKING_FOR` without "anywhere in the US", and the same-words comment names both. It renders through `InlineText`, so "full-stack" doesn't break at its hyphen. New smoke check: at 1440 the aside's last line ends at least 24px above the first code box or route on every prerendered post (the hang is only safe while that holds).
- First version: "Open to new grad backend or full-stack roles from early 2027" as a span inside the meta paragraph. Review (fresh agent): 10-second 7, depth 8, taste 8, copy 7, craft 7, accessibility 7, code 7, reach-out 7, "better, ship it": two wordings of one fact ("Open to" also reads like LinkedIn's badge), the span ran into the byline or repo in textContent and reader mode, and the hang had no guard. Adopted all three before commit. Not taken: the email on the line (the header's Contact is on the same screen and the end ask has the email; added to backlog to judge later).
- Verified: lint, typecheck, build, unit tests (46) and smoke (with the new check) pass with no warnings, no console errors; screenshots of all four routes at 1440 and 390 in both themes, plus both posts' first screens at 320, 390, 700, and 1440 (the line takes 2 lines at 320 and 390, 1 at 700, 3 at 1440). / and /writing pixel-identical to Cycle 201. Dash check clean.

## Cycle 203 · 2026-12-15 11:08 · the folded route's bottom row points into Angular

- Item: backlog 1, the phone route's bottom row has no direction cue (from the Cycle 199 critique). Commit `1aa60cb` on `loop`.
- At 960px and below the route folds into two rows, and the bottom row reads Angular, GraphQL, database, consumer left to right, the reverse of the flow, with the only arrow on the turn. Now a second chevron, the turn's shape pointing left, sits halfway along the bottom row's last leg (GraphQL to Angular), so the row ends as the way into the filled last stop. It's a new `span.route-arrow` (`aria-hidden`, first in `.route` so it paints under the stops and the dot), hidden on the straight line above 960px, placed with the existing `--to-line` and `--per-row`. Same stroke and color as the line, so forced colors draw it in CanvasText like the rest.
- First version was a `.route::before`. Review (fresh agent): taste 8, craft 8, accessibility 8, code 7, "slightly better, ship it": rail.css already styles `.hero .route::before` at 1200px and up, so moving either breakpoint into 961 to 1199px would merge the two; and the comment said `translate(-10%)` moves the chevron right when it moves it left (the ink landed about 0.8px right of the midpoint). Adopted both before commit: its own span, and -23.5% with the arithmetic in the comment (the rotated ink sits about 1.6px left of its 6px box's center). Not taken this cycle: a chevron on every bottom leg (backlog).
- Verified: lint, typecheck, build, unit tests (46) and smoke pass with no warnings, no console errors; route crops at 2x with reduced motion at 320, 390, 700, and 1440 in both themes on / and the Truckstop post, plus a zoom of both chevrons; full-page screenshots of all four routes at 1440 and 390 in both themes differ from Cycle 202 only in the chevron's 6x10px box (and the same 1 to 2px flake on the desktop home top that showed up before this run's changes). Dash check clean.

## Cycle 204 · 2026-12-15 11:13 · "about 200 ms" stays on one line in the post

- Item: backlog 1, "about 200 ms" wraps in the post body (from the Cycle 199 critique). Commit `908c559` on `loop`. Started at 11:08, before the deadline.
- The Truckstop post's sentence had a plain space in "200 ms" (`posts.ts`), while the Work entry and the post description already used `\u00a0`. Now it does too. A scan of every even width from 320 to 1440px found "200" and "ms" on two lines at 512 and 514px before, and at no width after.
- Review (fresh agent): craft 9, copy 9, code 9, "better, ship it". It found three leftovers, added to the backlog: "every 30 seconds" in `projects.ts` has a plain space; "Claude Sonnet 5" has plain spaces in `projects.ts` but no-break spaces in `experience.ts`; "100 KB articles" can read as 100 kilobytes.
- Verified: lint, typecheck, build, unit tests (46) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes match Cycle 203 apart from the hero dot's timing on the desktop home top; the paragraph at 512px before and after. Dash check clean.
- Next: post paragraphs run long at 1440.

## Cycle 205 · 2026-12-15 11:15 · post line length measured (no change)

- Item: backlog 1, post paragraphs run long at 1440 (from the Cycle 199 critique). Nothing pushed to `loop`.
- `.post-body > p` is capped at `--log-body` (680px), the same column as the home page's Work and Projects text, so a post's title and prose line up with /writing. DIRECTION.md says body max 68ch, and at 17px Plex Sans 68ch measures 694px, so the cap already meets that rule in CSS units. But `ch` is the width of "0", wider than Plex Sans's average letter, so measured in the browser the posts' full lines run a median of 83 (JavaDropbox) and 86 (Truckstop) characters, up to 93. About 70 characters would need roughly 570px. That changes how posts sit on the log grid (prose narrower than the title column and the full-width code), so it needs a design pass with screenshots and a review rather than a quick cap. Rewrote the backlog item with these numbers.

## Cycle 206 · 2026-12-15 11:17 · "100 most popular KB articles" can't read as kilobytes

- Item: the `projects.ts` copy leftovers from the Cycle 204 review, moved above the line length item (that one needs a design pass; these are reader-facing fixes). Commit `0212181` on `loop`. Started at 11:15, before the deadline.
- The support assistant's "What I'd change" said "Only the top 100 KB articles refresh", where "100 KB" can read as 100 kilobytes. It now says "Only the 100 most popular KB articles refresh", the same words as the refresh bullet above it, so no new facts. encore's "every 30 seconds" and the support assistant's "Claude Sonnet 5" bullet now use no-break spaces, like the other number and unit pairs and the Work entry.
- Review (fresh agent): copy 9, craft 9, "better, but only a little, ship it". Noted: the stack line's "Claude Sonnet 5" still has plain spaces (added to the backlog); the diagram's "top 100, weekly" label is clear beside "KB articles".
- Verified: lint, typecheck, build, unit tests (46) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus crops of the three lines at 390 and 320 (each wraps cleanly). Dash check clean.

## Cycle 207 · 2026-12-15 11:21 · stack items stay whole on every line

- Item: the stack line check from the Cycle 206 review, moved above the line length item (a possible visible bug beats a design call). Commit `98693cd` on `loop`. Started at 11:18, before the deadline.
- A scan of every even width from 320 to 1440px found "Claude Sonnet 5" never splits, but "REST API" broke across two lines at 400 to 428px and "Discord API" at 424 to 452px. The skills list in `Work.tsx` already swapped spaces for no-break spaces inline; the per-entry stack lines in Work and Projects didn't. New `src/utils/stackList.ts` (with a unit test) joins a stack list with ", " and keeps each item whole, and all three places use it. After: no multi-word item splits at any width from 320 to 1440.
- Review (fresh agent): craft 9, code 7 as written and 9 with its fix, "better, ship it after a one-line fix": the helper and its test had literal U+00A0 characters, invisible in the source, where the repo uses the `\u00a0` escape. Fixed before commit.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes match Cycle 206 apart from the known 1 to 2px flake on the desktop home top; a crop at 412px. Dash check clean.
- Run ended at 11:22 after cycles 201 to 207 (deadline 11:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 201 (code lines wrap with a hanging indent instead of scrolling), 202 (each post says what role he wants beside its date, plus a smoke check), 203 (a left chevron on the folded route's bottom row), 204 (no-break space in "200 ms"), 206 ("100 most popular KB articles", two no-break spaces), 207 (`stackList` keeps stack items whole). 205 measured post line length and left it for a design pass. No answers or notes from Mev. Next: post line length (design call).

## Cycle 208 · 2026-12-15 11:44 · post prose stops at about 72 characters a line

- Item: backlog 1, post line length (design call, measured in Cycle 205). Commit `991e280` on `loop`. Run started at 11:32, deadline 12:22 (the add_repo tool wasn't in this session again; the clone in the working directory fetched and pushed fine).
- New `--measure: 34em` token in `tokens.css`, with the reason in its comment (68ch, like the 680px column, measured about 85 real characters a line, since ch is the width of "0"). `.post-body > p` now caps at it at every width, not only on the log grid: 680px also gave 86-character lines from 641 to 860px. Measured in Chromium: median 72 to 74 characters (max 75 and 81) at 1440, 1024, 860, 760, and 641, from 83 to 86 (max 93). The title, in-post headings, code, and the route keep their widths; phones are narrower than 34em anyway. The JavaDropbox post is about 400px taller on desktop.
- Review (fresh agent): 10-second 8, depth 9, taste 7, copy 8, craft 7, accessibility 8, performance 9, code 8, reach-out 7, "slightly better, ship it, but fix the ask's hairline". Adopted before commit: the ask that ends a post (`.post .hiring-ask`) takes the same measure, so its hairline no longer sticks out about 100px past the prose (/writing keeps its full-width rule); `max-width` folded into the existing `.post-body > p` rule; the token comment says "Not 68ch" directly; DIRECTION.md's body line now names `--measure`. Also `text-wrap: pretty` on post paragraphs: on phones it takes "merged." and "filesystem:" off their own lines, but Chromium 158 leaves "grows." and "later." alone on wide screens (backlog, low). Not taken: unbreakable `SELECT * FROM file_metadata` (27 characters wraps at its spaces by design in `InlineText`, the same on phones).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; screenshots of all four routes at 1440 and 390 in both themes, plus both posts at 1024 and 760 in both themes. / and /writing are pixel-identical to Cycle 207 at both sizes; on phones the posts differ only in the two rewrapped paragraph endings. Dash check clean. The Cloudflare preview host is still blocked from the sandbox (backlog item on the old screenshot redirect stays).
- Backlog re-ranked so the actionable items lead: 320px code cuts, route arrows on every bottom leg, a way to write from a post's top line.
- Next: 320px still cuts a few code lines.

## Cycle 209 · 2026-12-15 11:58 · code blocks fit 375px phones

- Item: backlog 1, 320px still cuts a few code lines (from the Cycle 201 review). Commit `810a389` on `loop`. Started at 11:45, before the deadline.
- A new scan (every even width from 320 to 860px, visible characters past the code box's content edge) found two bands of cuts, not one: 320 to 350px (up to 8 lines, worst 32px) and 375 to 382px (2 lines, up to 7px). The second band was an iPhone SE: at 375 the gutter grows from 16 to 20px (tokens.css) at the same width where the tight break points switched off, so `findByPath(` and the `System.err.println` string ran into the fade.
- Now the tight break points stay on below 390px (`@media (width >= 390px)` hides them), and `scripts/highlight.mjs` has two more: before any dot on a name (`.class`, not only `.name(`; not before a digit, so decimals don't split) and between a declared type and its variable (`List<FileTreeNode> | children =`). A tight break is kept only inside a part that can't fit a 320px code box on its own (`NARROW_COLUMNS`, 36 characters of 13px Plex Mono, counting the 6ch hang), so short parts never split just because they can. After: cuts only at 320 to 344px (6 lines at 320, 1 at 344), none from 345 up.
- First version applied every tight break below 390px. Review (fresh agent): depth 8, taste 7, craft 6, code 7, "mixed, don't ship as is": from 345 to 389 the browser took tight breaks that saved no row (`new FileTreeNode(file` / `.getName(), file`, `meta = metadataOpt` / `.get();`); the 390 threshold is tied to today's snippets; the "376 to 382" comment told history and "Never at any other space" was now false; `.\w` matched decimals. Adopted all before commit (the per-part `NARROW_COLUMNS` filter is its fix). Not taken: a container query, or the scan as a smoke check (backlog).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; 2x element shots of all four code blocks at 320, 375, and 390 in both themes; full-page screenshots of all four routes at 1440 and 390 in both themes are pixel-identical to Cycle 208; each block's copied text is identical at 320, 375, and 390 and to Cycle 207's. Dash check clean.
- Next: the rest of the 320px cuts (deep lines), then the scan as a smoke check.

## Cycle 210 · 2026-12-15 12:01 · smoke test catches code lines past the box

- Item: make the code cut scan a smoke check (from the Cycle 209 review), moved above the remaining 320px cuts: that item will change the break logic again, so the check should land first. Commit `758d5ed` on `loop`. Started at 11:58, before the deadline.
- New test in `scripts/smoke.mjs`, "code lines fit their box from 346px up": on every prerendered post, every even width from 346 to 860px, it looks for any visible character past the code box's content edge (spaces skipped, since a soft wrap hangs them) and names the character, the whole source line, and how far past. Passes on this build. Run against the Cycle 207 build it fails at 346px on `List<FileTreeNode> children = buildTreeRecursively(file);`, 6px past. It adds about 12 seconds to the smoke run (about 22 seconds in all).
- Verified: lint, typecheck (including the smoke config), build, unit tests (48) and smoke pass with no warnings; no change to the page (screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes, no console errors). Not visible, so no reviewer. Dash check clean.
- Next: the rest of the 320px code cuts (deep lines).

## Cycle 211 · 2026-12-15 12:10 · every code line fits at 320px

- Item: backlog 1, the rest of the 320px code cuts (deep lines). Commit `bdc71ec` on `loop`. Started at 12:02, before the deadline.
- Tried in the browser first: a 3ch hang (instead of 6ch) at 13px still cut 5 lines at 320; a 12px code font below 375px cut none. Now `tokens.css` sets `--fs-code: 12px` in its 374px block (where the gutter already drops to 16px): at least 40 characters across a 288px box. `NARROW_COLUMNS` in `scripts/highlight.mjs` is 39 (40 less one to spare, since `ZoneId.systemDefault());` ended within 0.5px of the edge), and the smoke test now scans from 320px (was 346) after `document.fonts.ready`.
- Review (fresh agent): craft 8, accessibility 8, code 8, taste 7, "better, ship it"; 12px Plex Mono beside 16px prose is legible (GitHub uses 12px), syntax colors still pass AA. Adopted before commit: the spare column, waiting for fonts, "at least 40" in the token comment, and the 390px comment now says the code size changes at 375 too. Not taken (backlog): a tight break before `!=` (`if (meta` / `.getCreatedAt() != null) {`), and the 13px caption above 12px code below 375px.
- The column change also moves breaks from 375 to 389px: `node.setCreatedDate(` / `meta.getCreatedAt()` / `.format(` instead of splitting `meta` from its call (one more row per call, which reads more naturally). 390px and up are pixel-identical to Cycle 209.
- Verified: lint, typecheck, build, unit tests (48) and smoke (code lines fit from 320 to 860px) pass with no warnings, no console errors; 2x element shots of all four code blocks at 320, 360, and 375 in both themes; full-page screenshots of all four routes at 1440 and 390 in both themes match Cycle 209 (16 of 16); copied code text unchanged. Dash check clean.
- Next: a tight break before `!=` in code (then route arrows on every bottom leg).

## Cycle 212 · 2026-12-15 12:13 · code wraps before `!=` on small phones

- Item: backlog 1, `if (meta` / `.getCreatedAt() != null) {` (from the Cycle 211 review). Commit `c48733d` on `loop`. Started at 12:09, before the deadline.
- `scripts/highlight.mjs` has one more tight break point: after the space before `==`, `!=`, `&&`, or `||` (the same shape as the break before ` + `), so at 320px the line reads `if (meta.getCreatedAt()` / `!= null) {` instead of splitting the receiver from its call. Same number of rows. Like the other tight breaks it counts only under 390px and only inside a part too wide for a 320px box. It needs a space after the operator, so it can't match inside `===`, `!==`, `&&=`, or `||=`.
- Review (fresh agent): craft 8, code 8, "better, ship it". Adopted: the comment now names the four operators instead of "comparison or logical" (it doesn't cover `<` or `>=`). It also pointed out the change shows only at 320 (at 360 the line fits on one row; the 360 shots differ only by antialiasing).
- Verified: lint, typecheck, build, unit tests (48) and smoke (code fits from 320 to 860px) pass with no warnings, no console errors; 2x element shots of all four code blocks at 320, 360, and 375: only the second block changes, only below 375px; full-page screenshots of all four routes at 1440 and 390 in both themes match Cycle 211 (16 of 16); copied code text unchanged. Dash check clean.
- Next: the code caption below 375px (low), then route arrows.

## Cycle 213 · 2026-12-15 12:13 · the code caption keeps the label size (no change)

- Item: backlog 1, the code caption is larger than the code below 375px (from the Cycle 211 review). Nothing pushed to `loop`. Started at 12:13, before the deadline.
- Looked at the 320px element shots from Cycle 211 in both themes: "FileServingService.java" is 13px `--text-3` mono above 12px code, about 8% wider per character. It reads as the box's tab label, in the same size and color as every other mono label on the post (date, repo, route labels). A 12px caption would add a label size for one breakpoint, against DIRECTION.md's single 13px label step. Closed without a change.
- Cycles 208 to 213 done by 12:13 (deadline 12:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 208 (post prose at a 34em measure, the closing ask too, `text-wrap: pretty`), 209 (tight code breaks stay on under 390px, only where a part can't fit, so 375px phones no longer cut code), 210 (smoke test fails if a code line runs past its box), 211 (12px code under 375px, so every line fits from 320px), 212 (code wraps before `!=` on small phones). 213 closed an item without a change. The Cloudflare preview host is still blocked from the sandbox. No answers or notes from Mev. Next: two arrows on seven legs (route chevrons on every bottom leg).

## Cycle 214 · 2026-12-15 12:17 · a chevron on every bottom leg of the folded route

- Item: backlog 1, two arrows on seven legs (from the Cycle 203 review). Commit `89b172d` on `loop`. Started at 12:13, before the deadline.
- At 960px and below the route folds into two rows, and only the bottom row's last leg (GraphQL to Angular) had a direction cue. `RouteLine.tsx` now renders one `span.route-arrow` per bottom leg (`perRow - 1`, three for eight stops), each with a `--leg` index, and `RouteLine.css` places each at the middle of its leg with the same chevron, stroke, and ink offset as before. Still `aria-hidden` and outside the `<ol>`, so screen readers get the stops in order.
- Review (fresh agent): taste 8, craft 8, accessibility 9, code 8, "better, ship it": each chevron sits mid-leg and doesn't crowd stops or labels at 320, 390, or 700. Noted: with an odd stop count the bottom row would have one leg fewer than `perRow - 1`; the component's comment already says the fold assumes an even count (the one route has eight).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; 2x route crops at 320, 390, 700, and 1440 in both themes on / and the Truckstop post; full-page screenshots of all four routes at 1440 and 390 in both themes differ from Cycle 212 only in the two new chevrons' boxes on phones (desktop identical). Dash check clean.
- Run ended at 12:18 after cycles 208 to 214 (deadline 12:22): too little time left for another full cycle with a review before the deadline. Pushed to `loop`: 208 (post prose at a 34em measure, the closing ask too, `text-wrap: pretty`), 209 (tight code breaks stay on under 390px, only where a part can't fit, so 375px phones no longer cut code), 210 (smoke test fails if a code line runs past its box), 211 (12px code under 375px, so every line fits from 320px), 212 (code wraps before `!=` on small phones), 214 (a chevron on every bottom leg of the folded route). 213 closed an item without a change. The add_repo tool wasn't in this session (the clone in the working directory fetched and pushed fine), and the Cloudflare preview host is still blocked from the sandbox. No answers or notes from Mev. Next: the post's top line has no direct way to write.

## Cycle 215 · 2026-12-15 12:40 · the email under each post's open-to line

- Item: backlog 1, the post's top line has no direct way to write (from the Cycle 202 review). Commit `979b64a` on `loop`. Run started at 12:32, deadline 13:22 (the add_repo tool wasn't in this session again; the clone in the working directory fetched and pushed fine).
- A post's first screen named the role he wants, but the email was only in the ask at the end, and the header's Contact goes to the home page. Now `p.post-open` ends with a second line, "Email mev@mevcaus.dev", the address a mailto link in the same small mono link style as the repo link above it. "Email" is plain `--text-2` text, so on the JavaDropbox post the address doesn't read as a second repo link. Its 44px tap area grows down into the gap below, like the repo link's.
- First version was the bare address. Review (fresh agent): 10-second 8, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 9, code 7, reach-out 8 (up from 7), "better, ship it". Adopted all three of its points before commit: the address next to `mevcaus/JavaDropbox` read as a second GitHub link (added "Email"); `.meta-link` lived in `RepoLink.css` and the email relied on RepoLink being imported (moved to `controls.css` as the shared small-link style, `RepoLink.css` deleted); the smoke check measured the aside's text box but not the links' tap areas, which reach about 23px below the last line (it now counts each `.meta-link`'s 44px area too). Not taken: changing where the header's Contact goes from a post (the home page's Contact section has the email, copy button, form, and profiles).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; first-screen crops of both posts at 320, 390, and 1440 in both themes; full-page screenshots of all four routes at 1440 and 390 in both themes. At 1440 the aside still ends about 75px above the JavaDropbox code box; on phones the body starts about 21px lower. Dash check clean.
- Next: critique pass (the backlog has fewer than 5 items that can be done without Mev).

## Cycle 216 · 2026-12-15 12:50 · critique pass (in-between widths: 768, 1024, 1280, 1920)

- After Cycle 215 the backlog had fewer than 5 items that can be done without Mev, so a critique pass on what the last passes didn't weight: every pass so far looked at 1440 and 390, so this one looked at /, /writing, and the Truckstop post at 768x1024, 1024x768, 1280x800, and 1920x1080 in both themes (48 shots). Fresh agent; it read the CSS to find causes. Nothing pushed to `loop`.
- Scores at these widths: 10-second 8, depth 8, taste 8, copy 8, craft 7 (641 to 1199px looks less finished than 1280 and up), accessibility 8, performance 8, code 8, reach-out 8. No rule breaks.
- Added to the backlog, at the top: the /writing ask's hairline stops 24px short from 745 to 860px (a layout bug); on tablets the folded route is capped at 400px, sized for a phone; from 641 to 1199px section headings start 27px in from the text edge because of the inline stop; home body text has no column cap at 860px and below (89 characters a line at 768); the theme toggle's icon ends 13px inside the content's right edge.
- Looked fine: the rail joins the route at 1280 and 1920, the log columns line up from 1024 to 1920, the project diagrams in both themes.
- Next: the /writing ask's hairline.

## Cycle 217 · 2026-12-15 12:54 · the /writing ask's hairline runs full width at every size

- Item: backlog 1, the /writing ask's hairline stops short from 745 to 860px (a layout bug from the Cycle 216 critique). Commit `d655b5f` on `loop`.
- `HiringAsk.css` let the hairline above the closing ask run the full width under log rows only inside `@media (width > 860px)`, so from 745 to 860px it stopped at 680px, 24px short of the rules between posts (32 to 712 against 32 to 736 at 768). Now the base `.hiring-ask` has no width cap (a post still sets its own, `--measure`), `.hiring-ask-text` keeps `--log-body`, and the media query holds only the indent. New smoke check: on /writing the ask's hairline has the same left and right edges as the first row divider at 390, 768, 860, 861, and 1440px.
- First version moved the two full-width rules out of the media query. Review (fresh agent): craft 9, accessibility 8, performance 9, copy 8, reach-out 8, code 7, "better, ship it". Adopted before commit: the base `max-width` was now dead (both users override it), so it moved to the text (two rules instead of four); and a smoke check so the drift can't come back. Not taken: the ask's text is capped at 680px from 745 to 860px while the rows' text above isn't (backlog item on home body text width covers it).
- Verified: lint, typecheck, build, unit tests (48) and smoke (with the new check) pass with no warnings, no console errors; edges measured on /writing and a post at 320, 390, 745, 768, 860, 861, 1024, and 1440 (posts identical before and after); /writing at 768 in both themes before and after; full-page screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes. Dash check clean.

## Cycle 218 · 2026-12-15 13:00 · the folded route runs as wide as the text on tablets

- Item: backlog 1, on tablets the folded route is sized for a phone (from the Cycle 216 critique). Commit `2203369` on `loop`.
- At 960px and below the route folds into two rows, and it was capped at 400px (`--per-row` times 100px), so at 768 it spanned x 32 to 443 while the text ran to about 610 (post) and 672 (hero). `RouteLine.css` now caps the fold at `calc(var(--measure) - var(--stop))`: the outer circles land on the post prose's edges (32 to 611 against 32 to 610 at 768). Below about 452px it's unchanged (pixel-identical at 390); from 452 to 640 it grows toward the 16px prose edge. On a post from 861 to 960px the prose sits in the log's right column, so `WritingPost.css` lets the fold run the full frame width there (`max-width: none`) and it turns where the code boxes end (38 to 863 at 900), like the straight route above 960.
- First version capped the fold at the measure at every width. Review (fresh agent): 10-second 8, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 9, code 7, reach-out 8, "better, ship it". Adopted before commit: the post's 861 to 960px band turned in the middle of the prose (now full width there); "phones are narrower" was wrong from 585 to 640px; two comments in `WritingPost.css` said the route always runs the full frame width. Not taken: moving the fold to 880px (the reviewer measured about 9px between the first two labels at 861, under the 10px rule).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; route and text edges measured on / and the Truckstop post at 390, 452, 600, 640, 768, 860, 861, 900, 960, 961, and 1440; first screens of both pages at 390, 600, 768, and 900 in both themes (390 identical to before); full-page screenshots at 1440 and 390 in both themes. Dash check clean.

## Cycle 219 · 2026-12-15 13:05 · section heading stops hang in the gutter on tablets

- Item: backlog 1, from 641 to 1199px section headings sit 27px in from the text edge (from the Cycle 216 critique). Commit `deaf961` on `loop`.
- Below 1200px there's no rail, so each home section heading has its stop inline before the text, and "Work" started at x 59 while the name, dates, and labels start at 32. `rail.css` now hangs the stop in the 32px gutter from 641 to 1199px (8px gap, a negative left margin of stop plus gap): the stop sits at x 13 to 24 and the heading starts at 32, as beside the rail at 1200 and up. Phones keep the inline stop (16 or 20px gutter); `tokens.css` notes the two 640px breakpoints move together.
- First version used a 12px gap (stop at x 9 to 20). Review (fresh agent): 10-second 8, depth 7, taste 7, copy 8, craft 8, accessibility 8, performance 8, code 7, reach-out 7, "better, ship it"; heading text on the name's edge at 641, 768, 1024, and 1199, no sideways scroll, and the focus ring stays on screen (x 5 to 7). Adopted before commit: the stop was closer to the screen edge than to its heading (now 8px from the text, 13px from the edge); the `width < 1200px` comment still said the stops sit inline; the coupling to the 640px gutter breakpoint is now written on both sides. Noted: on tablets the section stops no longer sit under the hero route's stops (the reviewer judged text alignment worth more).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; heading, name, and page widths measured at 390, 640, 641, 768, 1024, 1199, 1200, and 1440; crops of the Projects heading at 768 and 1024 in both themes, before and after; full-page screenshots of / at 1440 and 390 in both themes. Dash check clean.

## Cycle 220 · 2026-12-15 13:09 · log text keeps the column width on tablets

- Item: backlog 1, home body text runs wider on tablets than on desktop (from the Cycle 216 critique). Commit `85ec766` on `loop`.
- At 860px and below a log row becomes one block, which dropped the 680px content column, so from about 745 to 860px Work, Projects, Contact, and /writing text ran up to 796px wide (89 characters a line at 768, against 79 on a laptop). `log.css` now caps each row's children at `--log-body` there, with `:where()` so a section's own narrower cap (the encore figure, the form, both 560px) still wins. The hairlines between rows are on the row, so they still run the full width. Unchanged below about 745px and above 860px.
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 9, code 8, reach-out 8, "better, ship it", no regressions (it checked the figure, form, diagrams, and the stack block). Adopted before commit: the comment said "rules" for the hairlines and didn't say the cap only bites from about 745px. Not taken this cycle (backlog): the hero lead is capped at 640px while the rows below are 680px, so on tablets their right edges end about 40px apart.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; row widths measured on / and /writing at 390, 768, 860, 861, 1024, and 1440 (no sideways scroll); full pages at 768 and 860 in both themes before and after; full-page screenshots at 1440 and 390 in both themes. Dash check clean.

## Cycle 221 · 2026-12-15 13:13 · the theme toggle's icon ends on the right text edge

- Item: backlog 1, the theme toggle's icon ends 13px inside the content's right edge (from the Cycle 216 critique). Commit `a473829` on `loop`.
- The toggle's 18px icon is centered in a 44px target that sat flush with the gutter, so it ended 13px inside the edge the text, route, rules, and footer links share, while the glyph on the left is flush. `SiteHeader.css` now pulls the target into the gutter by half the difference (from new `--toggle-size` and `--toggle-icon` properties in `ThemeToggle.css`), but never closer than 6px to the screen edge. The icon ends on the text edge from 375px up (370 at 390, 1208 at 1440, 1448 at 1920); at 320 to 374px (16px gutter) it's 3px inside, so the focus ring keeps a 2px gap from the screen edge. The logo's auto margin absorbs the shift, so the nav moves with the toggle and the gaps between them don't change.
- First version allowed 4px to the edge with 18 and 44 written out. Review (fresh agent): 10-second 8, taste 8, copy 8, craft 8, accessibility 7, performance 10, code 8, reach-out 7, "slightly better, ship it". Adopted before commit: at 320 the ring ended exactly on the screen edge (now 6px, a 2px gap); the sizes were copies of ThemeToggle.css's (now shared custom properties). Not taken this cycle (backlog): at 374px and below the header has no gap, so the toggle's focus ring touches "Contact" (there before this change).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; icon, target, and text edges measured at 320, 374, 375, 390, 768, 1440, and 1920 (no sideways scroll); 2x crops of the header with the toggle focused at 320, 390, and 1440 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 222 · 2026-12-15 13:17 · the toggle's focus ring clears the last nav link on small phones

- Item: the toggle's focus ring touches "Contact" at 374px and below (from the Cycle 221 review), moved above the hero lead item (an accessibility fix, and small enough for the time left). Commit `381c83f` on `loop`.
- At 374px and below the header has `gap: 0` so the glyph, four links, and the toggle fit on one line, and the toggle's focus ring (2px, 2px out) met the "Contact" text. `SiteHeader.css` now gives the toggle a 4px left margin there: the ring clears the text by 4px at 320, 340, and 374, still keeps 2px from the screen edge, and the header stays one 68px line with no sideways scroll. 375px and up unchanged.
- Review (fresh agent): craft 8, code 8, accessibility 7, performance 10, "better, ship it". Adopted before commit: the rule now uses `.site-header-inner .theme-toggle`, like the rule above it, so a later margin in ThemeToggle.css can't override it. Not taken this cycle (backlog): at 374px and below "Work" is about 40px wide (the site's rule is 44px tall, which it meets).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; ring, text, and header measured at 320, 340, 374, 375, and 390; 2x crops of the focused toggle at 320, 390, and 1440 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 223 · 2026-12-15 13:20 · small-phone nav links are at least 44px wide

- Item: "Work" is under 44px wide on small phones (from the Cycle 222 review), taken before the hero lead item because only a few minutes were left before the deadline and the hero needs a careful look. Commit `237199e` on `loop`. Started at 13:18, before the deadline.
- At 374px and below the nav links have 4px side padding so the header fits on one line, which left "Work" about 40px wide. `.site-nav a` there now also has `min-width: 44px` with centered text: Work 44, Projects 59, Writing 53, Contact 57 at 320 and 374, 9px between the glyph's box and "Work", one 68px line, no sideways scroll. 375px and up unchanged.
- Review (fresh agent): craft 9, accessibility 9, code 9, performance 10, "better, ship it". Noted, not taken: "Work" now has about 1.5px more space on its right than the other links have between them; nobody will see it.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; link widths measured on / and a post at 320, 374, and 375; 2x header crops at 320 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Run ended at 13:20 after cycles 215 to 223 (deadline 13:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 215 ("Email mev@mevcaus.dev" under each post's open-to line; `.meta-link` moved to `controls.css`; the smoke check counts tap areas), 217 (the /writing ask's hairline full width at every size, plus a smoke check), 218 (the folded route as wide as the prose on tablets, full frame beside a post's log grid), 219 (section heading stops hang in the gutter from 641 to 1199px), 220 (log text keeps 680px on tablets), 221 (the toggle's icon on the right text edge), 222 (the toggle's focus ring clears the last link on small phones), 223 (small-phone nav links at least 44px wide). 216 was a critique pass at 768, 1024, 1280, and 1920. No answers or notes from Mev. Next: on tablets the hero lead stops 40px short of the text below it.

## Cycle 224 · 2026-12-15 13:33 · the hero text ends on the log rows' edge on tablets

- Run started 13:32, deadline 14:22. Took the lock. No new commits on `main`, no answers or notes from Mev. The add_repo tool wasn't in this session, so the run uses the existing clone, which can fetch and push.
- Item: backlog 1, on tablets the hero lead stops 40px short of the text below it (from the Cycle 220 review). Commit `7dcca86` on `loop`.
- The hero's lead and both proof paragraphs were capped at 640px while log rows use `--log-body` (680px), so from about 745 to 860px they started on the same edge but ended at x 672 and 712. `Hero.css` now caps the hero paragraphs at `var(--log-body)`, so they end at 712 too. At 1440 they run to x 912 (the rows there sit in the rail grid, so they never shared a right edge). Line counts of all three paragraphs are unchanged at 390, 745, 768, 860, 861, 1024, and 1440; the buttons end at y 541 on desktop as before. The only visible change: the proof's line 2 now ends "I didn't" instead of a lone "I" at 768 and 1440.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 9, reach-out 7, "better, ship it", no regressions in either theme. Noted: desktop proof lines are now 83 to 85 characters (the rows below already run that width and the paragraphs are 2 to 3 lines). Its first-screen problems went to the backlog (the proof could open on the scope; "IT help desk" and "on my own" in the aside). Not taken: the route cut by the fold at 390 and the dot waiting on Salesforce there (DIRECTION.md puts the route below the fold on phones, and the dot travels once the line is mostly on screen).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; hero and row edges measured at 390, 745, 768, 860, 861, 1024, and 1440 (no sideways scroll); first screens before and after at 390, 768, and 1440 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the rest of the backlog is blocked on Mev or conditional, so a critique pass on what earlier passes didn't weight (keyboard walk and first paint).

## Cycle 225 · 2026-12-15 13:40 · critique pass (keyboard use and first paint)

- Every backlog item left was blocked on Mev, conditional, or needs a host the sandbox can't reach (checked again: the Cloudflare preview and javadropbox.mevcaus.dev are still refused by the network settings), so a critique pass on what earlier passes didn't weight: keyboard use from start to finish, and first paint. A script walked Tab through /, a post, and /writing at 1440 and 390, pressed Enter on header and post links and went Back, loaded / and a post at 4x CPU with 150 ms latency and 1.6 Mbps, and rendered / with JS off. Fresh agent, with the report, focus screenshots, and the repo; it ran its own checks too. Nothing pushed to `loop`.
- Scores: 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 9, reach-out 8. No keyboard traps, a logical order, the ring on every stop, Back restores focus and scroll. Throttled: first paint and LCP 936 ms, CLS 0, one long task (60 ms on /, 88 ms on a post). Gzipped: 58 kB main JS, 4.8 kB CSS.
- Added to backlog, ranked: the JavaDropbox post's 4 code blocks are Tab stops that can't scroll; two small links with 17px tap targets; the landing focus ring boxes the whole column; header links on the home page leave focus on BODY; the toggle's label is wrong before hydration for light visitors; and (low, risky) React for a prerendered site.
- Next: code blocks are Tab stops that do nothing.

## Cycle 226 · 2026-12-15 13:47 · code blocks stay Tab stops (tried, not shipped)

- Item: backlog 1, the JavaDropbox post's 4 code blocks are Tab stops that scroll nothing (from the Cycle 225 critique). Nothing pushed to `loop`.
- Tried: Shiki's `tabindex: false` in `scripts/highlight.mjs`, deleting `utils/codeBlock.ts` (which names the stop) and its test, and a smoke assertion that no code block has a tabindex. Build, lint, 46 unit tests, and smoke passed; the post's screenshots were pixel-identical in both themes at 1440 and 390, and Tab went from the intro links straight to the email link.
- Review (fresh agent, code): code 8, accessibility 8, "better, ship it", but it found a regression the author's checks missed: the smoke test proves no code line overflows only at default text settings. With WCAG 1.4.12 text spacing, or code forced to 16px (a minimum font size, Android text scaling), 3 or 4 of the 4 blocks scroll sideways by 14 to 90px at 320 and 390px. Chromium 158 then makes the scroller a Tab stop on its own, but Safari doesn't, so a keyboard user there couldn't reach the cut-off code. Losing content is worse than 4 extra named stops, so the change was reverted before commit.
- Backlog: the item now proposes Tab stops only while a block actually scrolls (a small effect with a ResizeObserver), ranked low, since the current stops are friction, not a failure.
- Next: two small-type links have 17px tap targets.

## Cycle 227 · 2026-12-15 13:53 · 44px tap areas for the Stack proof and full size links

- Item: backlog 1, two small-type links had 17px tap areas (from the Cycle 225 critique). Commit `bcdadbf` on `loop`.
- The Stack row's "(700+ tests in JavaDropbox)" link (`Work.tsx`) and the encore figure's "Full size" link (`Projects.tsx`) now use `.meta-link`, whose `::after` grows the hit area to 44px. Inline-block let a line break between "(" and the link at 320px, so the link and its parens sit in a `.nowrap` span (the label's non-breaking spaces went, since nowrap covers them). A new smoke test centers each `main a.meta-link` on the home page at 390 and checks a tap 20px above and below its middle lands on it; it fails on the old build and passes now. Comments on `.nowrap` and `.meta-link` name the new uses.
- At every even width from 320 to 1440: row and caption heights, page height, the link's left edge, and the line's right edge are unchanged; the caption is pixel-identical and the Stack row differs only by the underline sitting about half a pixel lower.
- Review (fresh agent): craft 9, accessibility 9, code 8, copy 10, "better, ship it"; every tap area measured 44px from 320 to 1440 in both themes, no overlap with another target. Adopted before commit: the test scrolled with `scrollIntoViewIfNeeded`, so a link near the bottom edge could count as a miss (it reproduced one at 414x700); it now centers each link with an instant scroll. Not taken (backlog): the focus ring sits on the parens (true before too).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; link boxes measured at every even width from 320 to 1440 before and after; 2x crops of the Stack row and the caption at 320, 390, and 1440 in both themes, and the focused link at 390; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the landing focus ring boxes the whole column.

## Cycle 228 · 2026-12-15 14:02 · the landing focus ring hugs the heading

- Item: backlog 1, the landing focus ring boxes the whole column (from the Cycle 225 critique). Commit `cc21e86` on `loop`.
- After an in-site link opens a page or section, `focusLanding` (`App.tsx`) gives the heading `tabindex="-1"` and focuses it, and the 2px ring drew a 976px box around "Work" at 1440 and a 680px box around a post title, which reads like an input. `index.css` now gives `:is(h1, h2, h3)[tabindex='-1']` `width: fit-content`, which only applies while the heading holds that landing focus. Focused boxes (width before, after): Work at 1440 976 to 71, at 768 723 to 90 (the hanging stop stays inside the ring), at 390 350 to 84; the "One Field, Eight Stops" title at 1440 680 to 351, at 390 350 to 273. Heights unchanged everywhere.
- Review (fresh agent): accessibility 8, craft 8, "better, ship it"; nothing shifts when focus arrives or leaves (the desktop rail stop is placed from the heading's left edge and height, neither of which changes), and the selector can't match the Contact form's tabindex -1 note (a `p`). Adopted before commit: the comment said fit-content never exceeds the column, which isn't true for one word longer than the column; it now says a two-line heading still gets the column's width. Noted (backlog): a wrapped title's ring is still as wide as the column.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; landing focus captured by keyboard (Enter on /writing's first post, then Enter on the header's Work) at 1440, 768, and 390 in both themes, before and after; full-page screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes. Dash check clean.
- Next: header links on the home page don't move focus.

## Cycle 229 · 2026-12-15 14:08 · header links on the home page keep the browser's own landing (no change)

- Item: backlog 1, header links on the home page don't move focus (a judgment call from the Cycle 225 critique). Closed without a change; nothing pushed to `loop`.
- On the home page the header's Work, Projects, Writing, and Contact are plain `#` anchors, so the browser handles them: it scrolls, and it moves the sequential focus starting point to the section. The Cycle 225 walk showed it: after Enter on "Projects", focus reported BODY, and the next Tab landed on the first link inside Projects (the JavaDropbox repo link), not back in the header. Screen readers follow same-page anchors on their own. `App.tsx` already says plain anchor jumps keep their focus on purpose, and focusing the h2 from the hashchange handler would also fire on Back and Forward between anchors and on hashes typed by hand. The difference from a post (where a header link opens the home page and `focusLanding` focuses the h2) is that a new page needs it and a same-page jump doesn't.
- Next: the theme toggle's label is wrong before hydration for light visitors.

## Cycle 230 · 2026-12-15 14:08 · the theme toggle is named for the right theme before hydration

- Item: backlog 1, the toggle's label is wrong before hydration for light visitors (from the Cycle 225 critique). Commit `e1923a4` on `loop`.
- The prerender can't know the theme (`serverTheme` is 'dark'), so the button shipped `aria-label="Switch to light mode"` to everyone, and a light-mode visitor's screen reader heard the wrong name until hydration (about 0.7s on a throttled phone). `ThemeToggle.tsx` drops the `aria-label`: the name now comes from two visually hidden spans that reuse the sun and moon icons' classes, so the CSS that already shows one icon per `data-theme` shows the matching name from first paint. Both SVGs are `aria-hidden`. The `title` tooltip renders only after hydration (a `useSyncExternalStore` hydrated flag), so the prerendered HTML has no wrong tooltip.
- New smoke test: with the app's JS blocked (the inline theme script still runs), the toggle has the right role name on a light and a dark system. The old build fails it (light: "Switch to light mode"). The comment on `watchErrors` no longer says the theme check covers attribute mismatches.
- Review (fresh agent): accessibility 9, code 8, "better, ship it", no hydration mismatch (the span text is the same on both sides; the title is undefined in the prerender and the hydration pass). Adopted before commit: a test for the moment the bug lived in (the old checks only looked after hydration), and the stale smoke comment. Not taken: the spans share the icons' class names, so sizing added to `.theme-toggle-sun` later would reach them (none exists; the CSS comment now says the classes pick the icon and the name).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; role name and title checked with JS blocked and hydrated, on light and dark systems, and after a click; first screens of / and /writing pixel-identical to before at 1440 and 390 in both themes (apart from Cycle 224's hero line); full-page screenshots at 1440 and 390 in both themes. Dash check clean.
- Next: measure the landing ring on a wrapped post title.

## Cycle 231 · 2026-12-15 14:14 · a wrapped post title's landing ring (measured, no change)

- Item: a wrapped heading still gets a column-wide landing ring (from the Cycle 228 review). Closed without a change; nothing pushed to `loop`.
- Measured by keyboard (Enter on the post link on /writing): "Two Sources of Truth, Zero Reconciliation" fits on one line at 1440 and 768, so its ring hugs the text exactly (661px box, 661px of text). It wraps to two lines at 390 and 320, where the ring is 350 and 288px wide around 332 and 269px of text: 18 to 19px of slack on the right of the shorter second line. The screenshot at 390 reads as a frame around a two-line heading, not the column-wide input look Cycle 228 fixed, so a per-line ring isn't worth the extra markup.
- Next: the focus ring covers the parentheses around the Stack row's proof link.

## Cycle 232 · 2026-12-15 14:14 · the focus ring on the parens (tried, not shipped)

- Item: the focus ring covers the parentheses around the Stack row's proof link (from the Cycle 227 review). Nothing pushed to `loop`.
- Rendered four versions focused, at 2x in both themes: as is (the ring nearly hides "(" and ")"), `outline-offset: 0` (the ring touches the "7" and the "x"), a 2px side margin on the link (the ring clears both the parens and the text), and 1px margin with offset 0 (the ring touches the text). Built the 2px margin: wrapping was unchanged at 557 of 561 widths from 320 to 1440 (at 690, 692, 938, and 940 the parenthetical moved to a second line), and checks passed. But unfocused, the row then read "( 700+ tests in JavaDropbox )" with visible gaps at 390 and 1440 in both themes, a cost on every view to fix a brief focus state, so it was reverted before review.
- Backlog: replaced with a copy idea that removes the parens (a separator the ring can't hide), only if a later look agrees.

## Cycle 233 · 2026-12-15 14:17 · code blocks are Tab stops only while they scroll

- Item: code blocks as Tab stops only when they scroll (from Cycle 226, which tried removing the stops and found larger text can make blocks scroll). Commit `413efde` on `loop`. Started at 14:17, before the deadline.
- New `src/hooks/useScrollStops.ts`, used on the post body in `WritingPost.tsx`. The prerendered HTML keeps Shiki's `tabindex="0"` on every block, so it works without JS. Once the app runs, a block keeps its stop only while `scrollWidth > clientWidth`, checked when its size changes (ResizeObserver), when fonts finish loading, and on every Tab keydown in the capture phase, before the browser picks the next stop. It never removes the stop from the block that has focus, and it reruns when the slug changes. At default settings the JavaDropbox post's 4 empty stops are gone; with larger text the blocks that scroll stay reachable in Safari too.
- New smoke test at 320px: after hydration no block scrolls or is a stop; with the code forced to 20px, at least one block scrolls and each block is a stop exactly when it scrolls.
- Review (fresh agent): accessibility 8, code 7, "better, ship it", no regressions; strict mode, cleanup, and moving between posts are fine. Adopted before commit: a block that starts to scroll without changing size (a late font swap, a `.part` already on its own line growing past the edge) would never get its stop back, so the hook also re-checks on `loadingdone` and on Tab; the comment said observing calls update once per block (it's one first callback); the test waited a fixed 100ms (it now waits for the stop). Not taken (backlog): tests for the no-resize case, moving between posts, and the focus guard.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the built post still ships 4 `tabindex="0"` for no-JS readers; full-page screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes (no visible change). Dash check clean.
- Run ended at 14:23 after cycles 224 to 233 (deadline 14:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 224 (hero text on the log rows' edge on tablets), 227 (44px tap areas for the Stack proof and full size links, with a smoke check), 228 (the landing focus ring hugs the heading), 230 (the theme toggle is named for the right theme before hydration, with a smoke check), 233 (code blocks are Tab stops only while they scroll, with a smoke check). 225 was a critique pass on keyboard use and first paint. 226 and 232 were tried and not shipped (removing the code block stops outright; moving the proof link off its parens). 229 and 231 closed items without a change. The Cloudflare preview and javadropbox.mevcaus.dev are still refused by the network settings. No answers or notes from Mev. Next: the backlog's unblocked items are now low; the next run should start with a critique pass.

## Cycle 234 · 2026-12-15 14:30 · GitHub's check passes again (asked by Mev, live)

- Mev asked in the session to stop the failing GitHub runs that were emailing him. Took the lock at 14:31 so the 14:32 run waits. Commit `ba5e4a3` on `loop`; GitHub's `check` workflow passed on it (run 49652451519), the first green run since 12:01.
- Cause: the smoke check "code lines fit their box", added in commit `758d5ed` at 12:01, failed on every push since (17 runs), at 390px in the JavaDropbox post: two code lines ran 2px past the box. It always passed in the sandbox because the sandbox's Playwright Chromium is wrapped by a launcher script and draws text with fractional character widths, while the unwrapped headless shell that GitHub runs (same build, 158.0.8127.107) rounds each character to a whole pixel: 13px Plex Mono is 7.8px locally and 8px on GitHub, so a 34-character part ("fileMetadataRepository.findByPath(") is 272px instead of 265px, past the 6.75px it had to spare. Reproduced in the sandbox with `chrome-headless-shell.real`: overflow only at 390, on exactly the two lines GitHub named.
- Fix: the run break points (`.run > wbr`, plus the tight breaks in `scripts/highlight.mjs`) now stay up to 399px instead of 389px, so at 390 those lines split at their phone break points, and from 400px the wide layout has 10px more room. No code line overflows at any even width from 320 to 860 under either rendering, and the full smoke suite passes with both binaries. Comments in `WritingPost.css` and `highlight.mjs` say why.
- SITE_LOOP.md step 11 now says to confirm GitHub's `check` passes on every pushed commit and fix a failure before other work, and how to run the smoke test with the unwrapped binary for anything that depends on text width.
- Verified: lint, typecheck, build, unit tests (48), smoke with both browser binaries; the two lines checked at 390 in light (readable splits); full-page screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes. Dash check clean.

## Cycle 235 · 2026-12-15 14:49 · critique pass (the whole site, weighted to the goal)

- Run started 14:32, deadline 15:22. Another run held the lock (taken 21:31 UTC, Cycle 234, live with Mev); it cleared at 21:35, so this run took it at 21:35 UTC. No new commits on `main`; GitHub's `check` was green on `loop` (`ba5e4a3`). No answers or notes from Mev. The add_repo tool wasn't in this session, so the run uses the existing clone, which can fetch and push.
- Every unblocked backlog item was low or waiting on "a later look", and the last whole-site critique was Cycle 165, so a fresh agent read the site as a 5-minute engineer and a 10-second recruiter, weighted to the goal rather than pixel craft. It had the screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes, the build, and the repo, and ran its own checks at 320, 390, 768, 1024, and 1440. Nothing pushed to `loop`.
- Scores: 10-second 9, depth 7, taste 7, copy 8, craft 9, accessibility 9, performance 9, code 8, reach-out 7. No layout, theme, link, or console bugs. Main point: the home page tells the phone field and support assistant stories more than once, while the best tradeoff in the JavaDropbox post (a failed metadata write still lets the upload succeed) never reaches the home page.
- Checked before logging: the post states that tradeoff in Mev's words (`posts.ts`), and `public/resume.pdf` does still say "shop-watch" and "alerts 10 paying subscribers" (pdftotext).
- Added to backlog, ranked: the JavaDropbox upload tradeoff as a decision; lead the support assistant summary with its users; the Truckstop write-up link's label promises a walkthrough; the JavaDropbox post's description is vague; (low) the hero aside in full text color; (low) a copy button by the hero email; the GitHub link's "including this site's code" waits on question 27. New question 29: the resume PDF's subscriber count and old name.
- Next: JavaDropbox's upload tradeoff on the home page.

## Cycle 236 · 2026-12-15 14:53 · JavaDropbox's upload tradeoff on the home page

- Item: backlog 1, the best consistency call in the JavaDropbox post never reached the home page (from the Cycle 235 critique). Commit `484b73e` on `loop`.
- `projects.ts`: a second JavaDropbox decision, after the source-of-truth one it follows from: "If the metadata write fails after the file is on disk, the upload still looks successful, but the file has no owner or history. I chose that because losing a file is worse than losing its record. It's the part of the design I'm least satisfied with." Every clause is from the post's own paragraphs ("The part I'm least satisfied with", "losing the file is worse than losing the record of the file"). The "What I'd change" line said a boot reconciliation "would close that gap"; the post says it would "narrow the gap" and create stub rows for files with no metadata, so it now says that. The entry is 27px taller at 1440 and 51px at 390.
- Review (fresh agent): depth 8, copy 7 for the first draft, craft 10, reach-out 7, "ship it after one fix". Adopted before commit: the first draft ("I still let the upload succeed. Losing a file is worse than losing its record, but that file then has no owner or history.") read as a settled call while the post calls it a decision he never resolved, and it dropped that the user sees a successful upload; reworded as above. Also adopted: "close that gap" overclaimed against the post.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; crops of the JavaDropbox entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean (run with `LC_ALL=C.UTF-8`; without it this sandbox's grep refuses `\x{2014}`).
- Next: lead the support assistant summary with its users.

## Cycle 237 · 2026-12-15 14:59 · the support assistant summary says what it does and who uses it

- Item: backlog 1, the support assistant summary hid its users (from the Cycle 235 critique). Commit `162689e` on `loop`.
- `projects.ts`: the summary was "A RAG assistant over past help desk tickets and KB articles." It is now "A RAG assistant that answers help desk questions from past tickets and KB articles. About 20 coworkers use it." (both facts are already in the hero). The gap line now ends "so I know roughly how many coworkers use it but not which answers helped", so the number isn't said twice in one entry. The entry is 27px taller at 1440 and 26px at 390; no paragraph in it ends on one word at 320, 390, 768, 1024, or 1440.
- First try shipped nothing: "can't" inside a single-quoted string broke the typecheck, and the screenshots taken after it showed the old build. Caught by lint; the build now runs with its exit code checked before screenshots.
- Review (fresh agent): depth 6, copy 7, craft 8, reach-out 6, "fix first". Adopted before commit: the first version's summary stated a flat "About 20 coworkers use it" while the gap said "no usage metrics", so an engineer would ask where 20 came from (the gap line now answers that); the summary said what it's built from, not what it does; "helped." ended a line alone at 1440 (gone after the rewording). Noted (backlog): it's the only project with no link or write-up.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; last lines measured at five widths; crops of the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the Truckstop write-up link's label promises a walkthrough.

## Cycle 238 · 2026-12-15 15:01 · the Truckstop write-up link's label (no change)

- Item: backlog 1, "Write-up: the phone field, stop by stop" (`experience.ts`) promises a walkthrough the post doesn't have (from the Cycle 235 critique). Closed without a change; nothing pushed to `loop`.
- The post does trace the field through every stop: the route figure, then one paragraph from Salesforce to the Angular screen. So the label is accurate, just thin. The real problem is that the post mostly repeats the home page, which already waits on Mev (questions 11, 15, and 26), and a label naming the join would advertise the story told right above the link.
- Next: the JavaDropbox post's description is vague.

## Cycle 239 · 2026-12-15 15:03 · the JavaDropbox post's description says what it weighs and builds

- Item: the JavaDropbox post's description was the vaguest line in Writing (from the Cycle 235 critique). Commit `ea2ea79` on `loop`.
- `postIndex.ts`: "How JavaDropbox handles file metadata when the filesystem and the database disagree." is now "Files can land on disk with no database row. I weighed four designs and built one: the filesystem decides what exists, and PostgreSQL adds owners and history." It shows in the Writing list on / and /writing and is the post's meta, og, and twitter description (checked in the built HTML). The post weighs database only, filesystem only, a startup scan, and `WatchService`, and calls what it built "filesystem for existence, database for enrichment". A non-breaking space keeps "and history." together at 320 (like "200 ms" in the other description); no line ends on one word at 320, 390, 768, 1024, or 1440.
- Review (fresh agent): depth 6, copy 5, craft 9 for the first draft, "fix first". Adopted before commit: the first draft said "Four designs I ruled out", but the post ends calling a boot reconciliation "the right next step", so "weighed" (which also matches the project's link label); and "keeping files and metadata in sync" misdescribed a design that tolerates drift under a "Zero Reconciliation" title, so it now opens on the problem. Not taken: a third sentence on the failed-write gap, since Cycle 236 put that in the JavaDropbox entry on the same page.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; last lines at five widths on / and /writing; /writing first screens at 1440 and 390 in both themes; full-page screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes. Dash check clean.
- Next: the hero aside reads as secondary (low).

## Cycle 240 · 2026-12-15 15:10 · the hero aside keeps its muted color (comment fixed)

- Item: the hero's Boise State line is `--text-2` and its CSS comment calls it the side project (from the Cycle 235 critique). Commit `056463b` on `loop`, a comment only.
- Kept the color: Cycle 129 set the hero in three steps on purpose (the lead, the Truckstop proof in ink, the support assistant muted), and SITE_LOOP.md says to feature Truckstop most prominently. The muted line is 7.7:1 in light and 9.4:1 in dark, so it's still easy to read. Giving both paragraphs the same color would flatten the one emphasis the hero has.
- Fixed the comment in `Hero.css`, which called the support assistant "the side project" (it's work he built at the help desk that about 20 coworkers use). It now says the Truckstop proof sits above the Boise State support assistant so the strongest work leads. The built CSS is byte-identical (`index-Bai1tsPs.css`), so no reviewer (no visible change).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 241 · 2026-12-15 15:13 · a Copy button next to the hero email

- Item: a copy button by the hero email (from the Cycle 235 critique): on desktop the mailto button does nothing for a visitor without a mail app, and recruiters copy addresses. Commit `f5f6db7` on `loop`.
- `Hero.tsx` reuses Contact's `CopyButton` right after the email button (hidden without JS, announces "Email address copied"). At 390 the row is now [email] [Copy], then [Resume (PDF)] GitHub LinkedIn; the route caption stays at y 754, so nothing moved down. At 1440 it's one row and the route stays at y 589.
- Review (fresh agent): 10-second 9, taste 7, craft 8, accessibility 7, reach-out 8 (+1), "ship it, then two small fixes", no regressions, the two status regions don't double-announce. Adopted before commit: "Copy" turning into "Copied" widened the button by 14px and pushed Resume and the links sideways on desktop; `Hero.css` now gives it `min-width: 5.75em` (86px at 1440, 80.5px at 390), measured with no shift after a click at either width. Not taken (backlog): Copy as a text link beside the email instead of a third box; both Copy buttons are named just "Copy".
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; button widths and Resume and route positions measured before and after a click at 1440 and 390; first screens at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 242 · 2026-12-15 15:18 · both Copy buttons are named for what they copy

- Item: both Copy buttons were named just "Copy" (from the Cycle 241 review), so a screen reader's list of buttons had two with no object. Commit `f8e526f` on `loop`. Started at 15:18, before the deadline.
- `CopyButton.tsx` takes a `what` prop and, while idle, adds it as visually hidden text after "Copy" (the same pattern as RepoLink's " on GitHub" and "Full size image"), so both buttons are "Copy email address" and the visible word starts the name. After a click the button reads "Copied" and the status still says "Email address copied". Hero and Contact pass `what="email address"`.
- No visible change: the hero button is still 86.2px at 1440 and 80.5px at 390, and the first screens match Cycle 241 except where the route's moving dot was caught at a different spot. So no reviewer.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; role names checked by Playwright at 1440 and 390, before and after a click; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Run ended at 15:23 after cycles 235 to 242 (deadline 15:22). Waited about 3 minutes for Cycle 234's lock to clear first. The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 236 (JavaDropbox's upload tradeoff on the home page, and its gap line says "narrow"), 237 (the support assistant summary says what it does and who uses it), 239 (the JavaDropbox post's description), 240 (a CSS comment only), 241 (a Copy button by the hero email), 242 (both Copy buttons named for the email address). 235 was a whole-site critique pass weighted to the goal; 238 closed an item without a change. GitHub's `check` passed on every pushed commit. New question 29 (the resume PDF still says "10 paying subscribers"). No answers or notes from Mev. Next: the hero's Copy button as a text link (low), then backlog 2 onward, mostly waiting on Mev; a critique pass may find better.

## Cycle 243 · 2026-12-15 15:36 · the hero's Copy is a text link beside the email

- Run started 15:32, deadline 16:22. No LOCK on `loop-state`; took it at 22:34 UTC. `main` unchanged since Oct. 14 (`90edf55`). GitHub's `check` was green on `loop` (`f8e526f`). No answers or notes from Mev. The add_repo tool wasn't in this session, so the run uses the existing clone, which can fetch and push.
- Item: backlog 1, the hero's Copy was a third bordered box that weighed as much as Resume (from the Cycle 241 review). Commit `66718f7` on `loop`.
- `CopyButton.tsx` takes `look: 'button' | 'link'` (default 'button', so Contact is unchanged); the link look uses `.text-link`. `Hero.tsx` puts the email button and Copy in one list item, `.hero-email`, a grid with an 8px gap whose second track is `minmax(calc(3.5 * var(--fs-small)), auto)`: wide enough for "Copied", so a click doesn't move Resume, while the link keeps its own width. The old `min-width: 5.75em` rule went. The row is now [email] Copy, then [Resume (PDF)] GitHub LinkedIn, with about 35px before Resume, so it reads as two groups. At 390 and 320 the rows break where they did; the route caption doesn't move.
- Review (fresh agent): 10-second 9, taste 8, craft 8, accessibility 8, code 8, reach-out 9, "better, ship it". Adopted before commit: the first version reserved the width with `min-width` on the button, so its focus ring had about 19px of empty box right of "Copy"; the grid track fixes that (the ring now hugs the word, checked at 1440 and 390 in both themes), and the unused `copy-link` class went with it. Not taken (backlog): "Copied" keeps the link's underline for 2 seconds; "Copy failed" (clipboard denied) still moves the row, as the old button did.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; positions of every action measured before and after a click at 1440, 390, and 320 (no shift); focus crops at 1440 and 390 in both themes; first screens at 1440, 768, 390, and 320 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the hero's "Copied" looks like a link for 2 seconds.

## Cycle 244 · 2026-12-15 15:45 · the hero's "Copied" reads as a status, not a link

- Item: backlog 25, after a click the hero's Copy link said "Copied" in the accent with its underline, so it looked like a link named "Copied" (from the Cycle 243 review). Commit `d3f884a` on `loop`.
- `CopyButton.tsx` sets `data-state` (idle, copied, failed) on its button. `controls.css` gives `.text-link[data-state]:not([data-state='idle'])` the `--text-2` color and a transparent underline, so for 2 seconds it reads as a plain status word (7.7:1 in light, 9.4:1 in dark), then turns back into the blue link. Contact's outline Copy button isn't a `.text-link`, so it's untouched. `.link` and `.text-link` now also transition `text-decoration-color`, so the underline fades with the text instead of snapping.
- Review (fresh agent): taste 8, craft 8, accessibility 9, code 8, reach-out 8, "better, ship it"; doesn't read as disabled (the site's disabled look is 0.6 opacity and a not-allowed cursor), the focus ring holds through the state change by keyboard, nothing shifts, both prerendered buttons carry `data-state="idle"` and state starts idle on both sides. Adopted before commit: the first selector (`[data-state='copied']`, `[data-state='failed']`) only beat `:hover` by coming later in the file, so it is now one step more specific; the underline wasn't in the transition (a grey underline flashed on reset). Not taken (backlog): "Copy failed" still moves the row.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; computed color and underline checked in the copied state and after the 2 second reset at 1440 and 390 in both themes; crops of the row while copied, hovered and not, at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean. GitHub's `check` passed on `66718f7` (Cycle 243).
- Next: "Copy failed" moves the hero row.

## Cycle 245 · 2026-12-15 15:51 · a failed copy says "Failed" without moving the hero row

- Item: backlog 25, when the clipboard refused, "Copy failed" was wider than the room kept for "Copied" and pushed Resume, GitHub, and LinkedIn about 22px right for 2 seconds (from the Cycle 243 review). Commit `0d3b7da` on `loop`.
- `CopyButton.tsx`: the visible failure label is "Failed" (it replaces the word "Copy" that was just clicked), with visually hidden " to copy email address" after it, so the name is "Failed to copy email address" and still starts with the visible word. The status still says "Copy failed. Select the address to copy it." It fits the hero's track (40.6px of 52.5 at 1440, 37.9 of 49 at 390) and Contact's 96px button. Comments in `controls.css`, `Hero.css`, and `Contact.css` name both short labels.
- New smoke test: with `writeText` forced to reject, the hero's Copy says "Failed", its name and the status are right, and Resume doesn't move. It fails with the old label.
- Review (fresh agent): taste 8, copy 8, craft 9, accessibility 8, code 8, "better, ship it"; "Failed" reads right where the eye already is, grey is enough for a rare 2 second state (the word carries it). Adopted before commit: the bare name "Failed" (now "Failed to copy email address"); no test covered the failure path. Not taken (backlog): select the address on failure so a sighted visitor can copy it by hand.
- Verified: lint, typecheck, build, unit tests (48) and smoke (with the new test) pass with no warnings, no console errors; a refused copy measured in both places at 1440, 390, and 320 (nothing moves); crops of both failed states at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean. GitHub's `check` passed on `d3f884a` (Cycle 244).
- Next: the backlog's unblocked items are low; a critique pass on taste and reach-out (the lowest scores in Cycle 235) may find better.

## Cycle 246 · 2026-12-15 16:03 · critique pass (taste, reach-out, depth without new facts)

- Every unblocked backlog item was low, and taste and reach-out were the weakest scores in Cycle 235, so a fresh agent read the Cycle 245 build as a 5-minute engineer and a 10-second recruiter, with the screenshots, the build, the source, and the loop-state files, and checked /, /writing, both posts, and a 404 at 320, 390, and 1440 in both themes. Nothing pushed to `loop`.
- Scores: 10-second 9, depth 7, taste 7, copy 8, craft 9, accessibility 9, performance 9, code 8, reach-out 7. No layout, theme, console, dash, or location problems; reduced motion starts the dot at Angular.
- Main points: after the hero the page is a long grey log, and the strongest entry (Truckstop) and its best story (the load board join) have no drawing; the hero's action row mixes four control styles; Contact's "ask me about" hooks are plain text; the "I'm looking for" sentence repeats word for word in several places; the linked resume PDF is stale (already question 29).
- Added to backlog, ranked: clickable Contact hooks; the load board decision drawn as a fork; each job's lead in ink; one primary action in the hero; the page route ending at Contact (low); the Truckstop write-up label as the post title (low). Not taken: labeling the resume "(PDF, Oct. 2026)" (it waits on question 29); the critic's note that comments and the smoke script are long (each one covers a real bug the loop hit).
- Next: make the Contact hooks clickable.

## Cycle 247 · 2026-12-15 16:04 · Contact's two ask-me-about topics are email links

- Item: backlog 1, Contact's "You can also ask me about the join we didn't ship at Truckstop, or what I'd change in JavaDropbox" asked engineers to type (from the Cycle 246 critique). Commit `de5329f` on `loop`.
- `Contact.tsx`: both phrases are `.link` mailto links with the subject filled in ("Question about the Truckstop join", "Question about JavaDropbox"), from a new `mailtoWithSubject` in `src/data/contact.ts` beside `EMAIL`. The wording is unchanged and the no-break space still keeps "JavaDropbox." together. The paragraph is still 3 lines at 1440, 5 at 390, and 7 at 320; the prerendered HTML has no stray space before the comma or period.
- Review (fresh agent): taste 7, craft 8, accessibility 8, code 8, reach-out 7, "better, ship it (a small gain)"; inline prose links are exempt from the target size rule and the two are far enough apart at 320. Adopted before commit: the helper moved from `Contact.tsx` to `contact.ts`. Not taken (backlog): a phrase naming a story may read as a link back to it, and does nothing on a desktop with no mail app; at 320 the paragraph has four underlined lines under the big email; three other places build the mailto inline.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; line counts and link boxes at 1440, 390, and 320; crops of the Contact email row before and after at 1440, 390, and 320 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean. GitHub's `check` passed on `0d3b7da` (Cycle 245).
- Next: the load board fork is the top item but the largest; with 15 minutes left this run takes "lead each job in ink" and leaves the fork for the start of the next run.

## Cycle 248 · 2026-12-15 16:09 · each job opens with what Mev did there, in ink

- Item: each Work entry's first paragraph ("I shipped the phone field...") was `--text-2` like every paragraph under it, so the page's strongest claim read like an aside, while the hero proof and each project's summary lead in `--text` (from the Cycle 246 critique). LOG.md showed no earlier decision to keep it grey. Taken ahead of the load board fork (the top item) because the fork is the largest item and the run had about 13 minutes left; the fork stays first for the next run. Commit `e08381e` on `loop`.
- `Work.tsx`: `LogText` takes `lead`, which gives the first paragraph `log-text log-lead`; job entries pass it, Education doesn't. `Work.css`: `.log-lead` is `--text`. Labeled notes ("The join we didn't ship") and Education stay muted.
- Review (fresh agent): 10-second 8, depth 7, taste 8, craft 9, accessibility 9, code 7, "better, ship it"; the eye now goes from the title to "I shipped the phone field" at 1440 and 390 in both themes. Adopted before commit: the first version matched the lead by position (`.job > .log-meta + .log-text`), which would fail silently if a job opened with a note; it's now marked in the markup like Projects' `project-summary`. Not taken (backlog): the join story now reads a step below the lead; with one paragraph each, Boise State and Hack Reactor are all ink and weigh as much as Truckstop.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; computed colors of every Work paragraph; the Work section before and after at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 249 · 2026-12-15 16:12 · the Truckstop write-up link uses the post's title

- Item: "Write-up: the phone field, stop by stop" promised a walkthrough the post doesn't have (its route is one figure and one paragraph), raised again by the Cycle 246 critique with a new angle. Cycle 238 had rejected a label naming the join, since that story sits right above the link. Commit `c2209e7` on `loop`.
- `experience.ts`: the label is now `Write-up: "One Field, Eight Stops"`, the post's own title, whose first paragraph says nearly the same words. A comment says why. One line at 1440, 390, and 320 (227px and 212px wide).
- Review (fresh agent): copy 8, craft 9, depth 6, "better, ship it"; no clearly better honest label (a more specific one pushes back toward promising a walkthrough). Adopted before commit: quotes around the title, so its capitals read as a title next to the JavaDropbox link's sentence-case label. Noted: the post itself adds little beyond the home page (already items waiting on questions 11, 15, and 26).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; crops of the link at 1440, 390, and 320 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean. GitHub's `check` passed on `de5329f` (Cycle 247) and `e08381e` (Cycle 248).

## Cycle 250 · 2026-12-15 16:15 · the email is the hero's only button

- Item: the hero's action row mixed a solid button, a text link, an outline button, and two text links (from the Cycle 246 critique). Started 16:15, before the deadline; the load board fork (top item) needs a full cycle, so it stays first for the next run. Commit `1298ff7` on `loop`.
- `Hero.tsx`: Resume (PDF) is a `.text-link` like GitHub and LinkedIn, so the email is the only button. `Hero.css`: on phones (640px and below) the email and Copy take a full row, so Resume and the profiles always share the next one; `justify-content: start` keeps the grid's tracks from stretching across that row (without it Copy slid 67px away from the email at 390). Rows: one row at 1440 and 768; [email] Copy, then Resume (PDF) GitHub LinkedIn at 390 and 320. Nothing moves after a click on Copy at any of those widths. DIRECTION.md notes the change (it named two buttons).
- Review (fresh agent): 10-second 8, taste 8 (up from 7), craft 7 for the first version, accessibility 8, reach-out 8, "ship after fixes"; one loud action reads as designed, the resume stays above the fold at 390 in both themes, and a quieter link suits a PDF that predates Truckstop. Adopted before commit: at 390 the row broke by accident ([email] Copy Resume, then GitHub LinkedIn alone, with a gap like a hole); the phone rule fixes it. Not taken (backlog): the row is below the fold at 320 (before too).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; every action's box measured before and after a click at 1440, 390, and 320; first screens at 1440, 768, 390, and 320 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean. GitHub's `check` passed on `e08381e` (Cycle 248).
- Run ended at 16:22 after cycles 243 to 250 (deadline 16:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 243 (the hero's Copy is a text link beside the email), 244 ("Copied" reads as a status, not a link), 245 (a refused copy says "Failed" without moving the row, with a smoke check), 247 (Contact's two ask-me-about topics are email links), 248 (each job opens with its lead paragraph in ink), 249 (the Truckstop write-up link uses the post's title), 250 (the email is the hero's only button). 246 was a critique pass on taste and reach-out. GitHub's `check` passed on every pushed commit (last: `1298ff7`). No answers or notes from Mev. Next: draw the load board decision as a fork (the top item; it needs a full cycle, so start a run with it).

## Cycle 251 · 2026-12-15 16:42 · the load board decision drawn as a fork

- Run started 16:32, deadline 17:22. No LOCK on `loop-state`; took it at 23:33 UTC. `main` unchanged since Oct. 14 (`90edf55`). No answers or notes from Mev. The add_repo tool wasn't in this session, so the run uses the existing clone, which can fetch and push.
- Item: backlog 1, the best tradeoff on the site was prose only and Truckstop had no drawing (from the Cycle 246 critique). Commit `4899bc0` on `loop`.
- `diagrams.ts`: `LOAD_BOARD_DIAGRAM`. "loads with no contact method" forks into a dashed straight branch to an open stop ("hide them", note "join: about 200 ms slower") and a solid detour to the filled dot ("kept showing them", note "fewer than 20 active loads"). New in the diagram language: `dashed` paths (4 on, 4 off, same ink as solid) for a path weighed and not taken, and a decision fills the outcome chosen (like the route's last stop) while a project fills its hub; the header comment states both. `check-diagrams.mjs` checks dashed paths too. `description` is now optional: without it the SVG is `aria-hidden`, used here because the paragraph under it says the same. `experience.ts` has a `JobStory` type (a `LabeledParagraph` with an optional `diagram`), so Projects' notes can't carry a drawing they'd drop. `Work.tsx` draws it between the story's heading and paragraph, 12px each side. The entry is about 114px taller; the longest note ends at 287 of 288px.
- Review (fresh agent): depth 8, taste 8, craft 8, accessibility 7, code 7, reach-out 7, "a small improvement, ship after small fixes". Adopted before commit: "fewer than 20 loads" dropped "active" and could read as "show fewer than 20 loads" (now the fact in full, with the ends moved from x=94 to 88 so it fits); "keep showing them" is now past tense so the words mark the chosen branch, not just the dot; the aria-label repeated the paragraph (now hidden); `diagram` on the shared `LabeledParagraph` (moved to `JobStory`); the header comments. Not taken (backlog): the drawing is about unshipped work and doesn't show Mev's part; the mono origin label under the sans heading can look like a second subheading.
- Verified: lint (5 diagrams fit), typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the SVGs in the built HTML (this one `aria-hidden`, the four project diagrams still `role="img"` with their labels); crops of the Truckstop entry at 1440, 390, and 320 in both themes and 2x crops of the story; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the same fork in the Truckstop post.

## Cycle 252 · 2026-12-15 16:44 · the load board fork in the Truckstop post

- Item: backlog 1, the post `/writing/one-field-eight-stops` told "The join we didn't ship" as prose only while the home page now draws it (from Cycle 251). Commit `ebe9b92` on `loop`. GitHub's `check` passed on `4899bc0` (Cycle 251) before this started.
- `posts.ts`: a `diagram` block type (`PostDiagram`, a spec from `diagrams.ts`), and `LOAD_BOARD_DIAGRAM` between the post's story heading and its two paragraphs. `WritingPost.tsx` renders it in a `.post-diagram` div, which indents to the prose column on wide screens like a paragraph. Still `aria-hidden`: the paragraphs under it say the same.
- `WritingPost.css`: from 360px up the post's diagram is zoomed by 13/12 (312px), so its labels match the route figure's 13px; below 360 both are 12px. Measured at 1440, 768, 390, 360, 359, and 320: it starts at the prose's left edge, its labels end inside the column, and nothing scrolls sideways.
- Review (fresh agent): taste 8, craft 8, accessibility 8, code 8, depth 6 (no change), "slightly better, ship after one small CSS fix". Adopted before commit: the drawing read as a thumbnail at 12px beside 17px prose and 13px route labels (the zoom); `.post-diagram` had no rule of its own and the wide-screen comment didn't mention diagrams; the block's doc comment said "home page's". Not taken (backlog): on the post the section still repeats the home paragraph (needs Mev, question 11); a `decorative` prop at each placement instead of no `description` on the spec.
- Verified: lint (5 diagrams fit), typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; crops of the post body at 1440, 390, and 320 in both themes and 2x crops of the drawing at 1440 and 360; full-page screenshots of /, /writing, and the post at 1440 and 390 in both themes. Dash check clean.
- Next: end the page route at Contact (low).

## Cycle 253 · 2026-12-15 16:53 · the page rail ends on a filled stop at Contact

- Item: backlog 1, the page rail's line ended at Contact on an open stop like every other section, so it didn't read as an end (from the Cycle 246 critique). Commit `1889788` on `loop`. GitHub's `check` passed on `ebe9b92` (Cycle 252).
- `rail.css`: at 1200px and up, where the line runs, the last section's stop (`:not(:has(~ .section))`, as the line's own end already uses) is filled in `--rail-color`, the line's gray, the way the hero route fills Angular where it ends. Below 1200px nothing changes: every inline stop stays open. Forced colors fill it with CanvasText, in its own rule so a browser without `:has()` doesn't drop the line's rule with it. Computed fills checked with and without forced colors at 1440 and 900.
- Review (fresh agent): taste 8, craft 8, accessibility 8, "about neutral overall, ship after one small fix". Adopted before commit: the first version filled the stop at every width, so below 1200px (no line) it read as a bullet before "Contact" under three open stops, or as a highlight stuck on the heading the nav's Contact link focuses; it was in ink, heavier than the line it ends (now the line's gray); a second forced-colors block repeated the selector and the old comment said every stop is a border. Not taken: nothing else; the reviewer called the gain small.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; 2x clips of the rail at Writing and Contact at 1440, 1200, and 900 in both themes; Contact crops at 900 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the backlog's top items wait on Mev or on a condition; the first clearly unblocked one is "a failed copy gives sighted visitors no way out".

## Cycle 254 · 2026-12-15 16:59 · a refused copy selects the email address

- Item: "a failed copy gives sighted visitors no way out" (from the Cycle 245 review): when the clipboard refused, the hidden status said "Select the address to copy it", but nothing helped a sighted visitor and mailto links are hard to drag-select. The items above it wait on Mev or on a condition. Commit `709ebb4` on `loop`. GitHub's `check` passed on `1889788` (Cycle 253).
- `CopyButton.tsx`: a required `shownIn` ref to the element showing the text; on a refused copy, `selectText` selects its contents with a Range, so Ctrl+C or Cmd+C copies it while focus stays on the button. The status now says "Copy failed. The email address is mev@mevcaus.dev, and it's selected." (built from `what` and `text`). Hero and Contact pass a ref to their email link. `controls.css`: the site's `::selection` is the accent with `--on-accent` text, the primary button's own colors, so `.button--primary::selection` inverts them (8.8:1 light, 8.2:1 dark); that also fixes drag-selecting the hero address, which used to look unselected.
- Smoke: the refused-copy test now runs in the hero and in Contact, checks the status names the address, presses Ctrl+C, and reads the clipboard back.
- Review (fresh agent): accessibility 7 for the first version, code 8, craft 8, "better, only a little, ship after small fixes"; it pressed Ctrl+C itself in both places. Adopted before commit: the first status ("so you can copy it with your keyboard") was wrong for the people who hear it (a screen reader on a phone has no keyboard, and a desktop screen reader's copy may not see the page selection), so it now says the address; the smoke test checked the selection, not the copy. Not taken (backlog): Ctrl+C copies the anchor as HTML with the button's styles.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the refused state in the hero and Contact at 1440 and 390 in both themes (2x crops, selection and status text checked); full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 255 · 2026-12-15 17:05 · one helper builds every mailto link

- Item: the code half of backlog 26 (from the Cycle 247 review): Hero, Contact, HiringAsk, WritingPost, ContactForm, and NotFound each built `mailto:${EMAIL}` inline, beside `mailtoWithSubject` in `contact.ts`. Taken because the items above it wait on Mev or a condition and the run had about 17 minutes left. Commit `6586f92` on `loop`. GitHub's `check` passed on `709ebb4` (Cycle 254).
- `contact.ts`: `mailtoWithSubject` is now `mailto(subject?)`, which leaves the query off when there's no subject. All six places use it. The prerendered `/`, `/writing`, and the Truckstop post are byte-identical to the build before apart from asset names (two plain mailto links and the two with subjects on `/`), so no reviewer (no visible change).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; no `mailto:${EMAIL}` left outside `contact.ts`; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 256 · 2026-12-15 17:07 · the email copies as plain text when selected by hand

- Item: from the Cycle 254 review (backlog): after a refused copy selects the address, Ctrl+C in Chromium put the anchor's HTML on the clipboard too, so pasting into a rich email body pasted the hero's styled button. Started 17:07, before the deadline. Commit `0165e78` on `loop`. GitHub's `check` passed on `709ebb4` (Cycle 254) and `6586f92` (Cycle 255).
- `CopyButton.tsx`: a document `copy` listener (one per button, removed on unmount) that, when the selection is inside that button's `shownIn` element and is exactly the text, sets only `text/plain` and cancels the default. It covers a hand-dragged selection of the address too. Other selections copy as before.
- Smoke: the refused-copy test now also reads the clipboard's types after Ctrl+C and fails on `text/html`. Run against the old `CopyButton.tsx` it fails ("Ctrl+C copied text/plain, text/html"); with the fix it passes.
- No visible change, so no reviewer. Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 257 · 2026-12-15 17:10 · critique pass

- The unblocked backlog items were low and the last whole-site critique was Cycle 246, so a fresh agent read the Cycle 256 build as a 10-second recruiter and a 5-minute engineer, with screenshots of /, /writing, and both posts at 1440 and 390 in both themes, the build, and the source. Nothing pushed to `loop`.
- Scores: 10-second 9, depth 7, taste 7, copy 7, craft 8, accessibility 8, performance 8, code 7, reach-out 7. No layout, theme, or console bugs.
- Added to backlog, ranked first: the fork drawing comes before its setup in the Work entry (the critic would drop it from Work; try moving it after the paragraph first); the Truckstop Work lead repeats the hero. Added low: the rail leaves the hero route from its first stop, and the critic thinks the rail and its filled end add little (only with a second look, and never removing the rail without Mev); only one post has a byline.
- Not taken: cutting "It was a full lifecycle thing" (Mev's own words, in SITE_LOOP.md); the two stock phrases in the JavaDropbox post (Mev's writing, already question 19); making the hero's Copy a bordered button like Contact's (Cycle 243 made it a text link on purpose after review, so the email stays the hero's only loud action); the critic's note that the line-and-dot motif is overused (it is DIRECTION.md's signature; noted for the next look at the fork).
- Next: move the fork drawing after its paragraph in the Work entry.

## Cycle 258 · 2026-12-15 17:14 · the load board drawing sits under its story in Work

- Item: backlog 1, from the Cycle 257 critique: in the Truckstop Work entry the drawing came between "The join we didn't ship" and the paragraph, so a reader met "loads with no contact method / hide them / join" before knowing what a load board is. Started 17:14, before the deadline. Commit `64e2b62` on `loop`. GitHub's `check` passed on `0165e78` (Cycle 256).
- `Work.tsx`: a story's drawing renders after its paragraph. `Work.css`: 12px above it (a step closer than the Write-up link's gap below, so it reads as the story's figure); the old rule for the paragraph after a drawing went. `JobStory.diagram`'s doc comment says where it's drawn. The post keeps heading, drawing, paragraphs. DIRECTION.md notes both placements.
- Review (fresh agent): "a little better, ship after one small fix"; the drawing now reads as a recap, not a puzzle. Adopted before commit: at 16px the drawing sat about as far from the paragraph as from the link below, so it floated (now 12px); the CSS comment was a run-on. The critic's other option, dropping it from Work, stays noted in the backlog.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; crops of the Truckstop entry at 1440 and 390 in both themes, before and after; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the Truckstop Work lead repeats the hero.

## Cycle 259 · 2026-12-15 17:17 · the Truckstop Work lead (no change)

- Item: backlog 1, the Truckstop entry opens "I shipped the phone field on customer accounts", which the hero says one screen up (from the Cycle 257 critique). Started 17:17, before the deadline. Closed without a change; nothing pushed to `loop`.
- The Work entry is where the header's Work link lands, and it reads as the record a recruiter compares with the resume, so it has to say what he shipped without the hero. The overlap is one clause; the rest of the paragraph (about 6 weeks, the SQL, the Angular bug fixes, about 5 merge requests) is only here. A lead that starts from "The phone field took about 6 weeks" would leave a reader arriving from the nav asking which field. "From when it was introduced to done" is Mev's own wording of the fact (SITE_LOOP.md), so it stays.

## Cycle 260 · 2026-12-15 17:18 · the hiring ask's link uses the shared underline

- Item: the rest of backlog 26 (from the Cycle 247 review): `HiringAsk.css` gave the email link in the "I'm looking for..." ask (end of /writing and of each post) a 3px underline offset, while `.link` and every other prose link use 4px. It came along when the ask moved out of `WritingPost.css` in Cycle 108, with no recorded reason. Started 17:18, before the deadline. Commit `249fa26` on `loop`. GitHub's `check` passed on `64e2b62` (Cycle 258).
- `HiringAsk.css`: the override and its comment are gone, so the link takes `.link`'s 4px. The underline sits 1px lower and clears the next line at 1440 and 390.
- Review (fresh agent): "ship", no problems; checked before and after crops at 1440 and 390.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; 2x crops of the ask on /writing before and after at 1440 and 390 in both themes; full-page screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes. Dash check clean.

## Cycle 261 · 2026-12-15 17:20 · post bylines (no change)

- Item: "only one post has a byline" (from the Cycle 257 critique). Started 17:20, before the deadline. Closed without a change; nothing pushed to `loop`.
- Both posts render the same "By Mev Causevic" (`WritingPost.tsx`), shown only at 640px and below, where the header's mark is just its glyph (`WritingPost.css`, kept in step by the smoke test). The built HTML of both posts has it. The critic compared a phone screenshot of one post with a desktop one of the other.

## Cycle 262 · 2026-12-15 17:21 · the old screenshot redirect (still can't check)

- Item: backlog 6, confirm `/shop-watch-alert.png` 301s to `/encore-alert.png` on the preview (from Cycle 68). Started 17:21, before the deadline. One request: the sandbox proxy refused `loop.mevcaus-dev.pages.dev` (`connect_rejected`, 403), so the item stays, as it says to. Nothing pushed to `loop`.
- Run ended at 17:22 after cycles 251 to 262 (deadline 17:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 251 (the load board decision drawn as a fork in the Truckstop Work entry, with a dashed line for the path not taken), 252 (the same drawing in the Truckstop post, at the route's label size), 253 (the page rail ends on a filled stop at Contact, 1200px and up), 254 (a refused copy selects the address and the status says it), 255 (one `mailto` helper, code only), 256 (a hand copy of the address is plain text), 258 (the Work entry's drawing moved under its paragraph), 260 (the hiring ask's link uses the shared underline). 257 was a critique pass; 259 and 261 closed items without a change; 262 couldn't reach the preview. GitHub's `check` passed on every pushed commit (last: `249fa26`). No answers or notes from Mev. Left for the next run: the code block stop test (approach noted in backlog 23). Next: backlog 1 waits on question 27 and most others on Mev or a condition, so start with backlog 23 or a critique of the projects section.

## Cycle 263 · 2026-12-15 17:35 · code block stops: the Tab check and the focus guard are tested

- Run started 17:32, deadline 18:22. No LOCK on `loop-state`; took it at 00:33 UTC. `main` unchanged since Oct. 14 (`90edf55`). No answers or notes from Mev. The add_repo tool wasn't in this session, so the run uses the existing clone, which can fetch and push.
- Item: backlog 23 (from the Cycle 233 review): the smoke test forced 20px code, which always adds wrapped lines and so always fires the ResizeObserver, so it never covered a block that starts to scroll without changing size (the Tab keydown re-check in `useScrollStops`) or the guard that keeps a focused block's stop. Items above it wait on Mev or a condition. Commit `cbc9636` on `loop`.
- `scripts/smoke.mjs`: a new test on the first post with a code block, at 390px. It gives the first block a wide absolute `::after` (the approach noted in Cycle 262), checks the block now scrolls, its height didn't move, and it is not a stop yet (so the Tab check proves something), presses Tab, and checks it is a stop. Then it focuses the block, removes the `::after`, narrows the viewport 2px so the ResizeObserver runs, and checks the block keeps its stop and focus; after blur and another Tab it loses the stop.
- Proved: with the Tab listener broken the test fails ("still not a stop after Tab"), and with the focus guard removed it fails ("the focused block lost its stop"); restored, it passes. Passed with the sandbox's Chromium (four runs) and with the unwrapped headless shell GitHub uses (a temporary copy of `smoke.mjs`, deleted).
- No visible change, so no reviewer. Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the same hook's `slug` dependency, which the "Read next" link exercises (WritingPost stays mounted from one post to the next).

## Cycle 264 · 2026-12-15 17:40 · code block stops: "Read next" is tested

- Item: the rest of backlog 23: "Read next" moves from one post to the next without unmounting `WritingPost`, so `useScrollStops` has to re-run for the new post's blocks (its `slug` dependency), and nothing tested that. Commit `6efa948` on `loop`. GitHub's `check` passed on `cbc9636` (Cycle 263).
- `scripts/smoke.mjs`: a new test at 390px opens each post, follows its "Read next" link, waits for the new h1, and, when the post it lands on has code, checks no block scrolls or is a stop at default size. Blocks rendered in the browser arrive from Shiki as stops, so this fails if the hook doesn't re-run. It fails its own run if no "Read next" leads to a post with code, so it can't pass by checking nothing.
- Proved: with `page` dropped from the hook's dependency list, it fails (the Truckstop post to the JavaDropbox post: all four blocks still stops); restored, it passes, with the sandbox's Chromium and with the unwrapped headless shell GitHub uses (temporary copy, deleted).
- No visible change, so no reviewer. Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: a critique of the Projects section (most backlog items wait on Mev, and several "only if a later look agrees" items are in Projects).

## Cycle 265 · 2026-12-15 17:43 · critique pass on Projects

- Most backlog items wait on Mev or on "a later look agrees", and several of those are in Projects, so a fresh agent read the Projects section as a 5-minute engineer and a 10-second recruiter, with section screenshots at 1440 and 390 in both themes, the source, and the built HTML. Nothing pushed to `loop`.
- Scores (Projects only): 10-second 7, depth 8, taste 8, copy 7, craft 9, accessibility 8, code 8, reach-out 7. No layout, contrast, or broken-link bugs.
- Added to backlog, ranked first: the encore figure's alt names only the phone crop's three lines (a screen reader never hears the product or the buttons); the encore summary hides Go and about 300 listings (the first bullet has them). Added low: the encore diagram's description repeats its first bullet; two stale comments in Projects; "RAG" and "REST API" in the support assistant's stack line.
- Closed after this second look (each said "only if a later look agrees"; the critic said no): a second phone crop of encore's buttons (the crop is legible and "Full size" covers the rest, and a second dark strip lengthens the longest section on phones); landing the Testing link on the tests bullet (it says "in JavaDropbox" and lands on that heading, one scroll from the bullet); replacing the parens around "(700+ tests in JavaDropbox)" (the parens mark a note about the whole line).
- Not taken: deleting the Sonnet 5 bullet and the word "hardened" (both wait on Mev, questions 17 and 21; the critic's view is noted on those items).
- Next: describe the whole encore alert in its alt text.

## Cycle 266 · 2026-12-15 17:50 · the encore alt text describes the whole alert

- Item: backlog 1 (from the Cycle 265 critique): `<picture>` shares one alt across the phone crop and the full screenshot, and the alt named only the crop's Price, Store, and Stock lines, so a screen reader never heard the product or the buttons that back the "one-tap cart links" bullet. Commit `96ea697` on `loop`. GitHub's `check` passed on `6efa948` (Cycle 264).
- `projects.ts`: the alt now reads "An encore restock alert in Discord for a deluxe vinyl record: price $124.98, store shop.macmillerswebsite.com, stock preorder or backorder (stock not tracked), and three buttons: Add to cart (desktop), Open Shop app (phone), and Product page". Every word is in the image; the album title stays out (question 28 asks about that detail). `Figure.alt` has a doc comment: it describes the whole image, since the crop is only how a phone fits it.
- Review (fresh agent, checked every word against the PNG): accessibility 8, copy 8, "ship as is". Noted: 241 characters, long but every clause is content; screen readers mostly skip the parens, which still reads fine.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the alt in the built HTML; Projects section screenshots and full-page screenshots of / and /writing at 1440 and 390 in both themes (no visible change). Dash check clean.
- Next: put Go and about 300 listings in the encore summary.

## Cycle 267 · 2026-12-15 17:54 · Mev's Dec 15 answers, and the Boise State title

- While Cycle 266's state push was in flight, another Claude session pushed `0241387` to `loop-state`: answers Mev gave in chat on Dec 15 to questions 11 to 18, 20 to 23, and 25 to 29. Merged it (no conflicts; my commits only touched the log, backlog, and history).
- Applied the answers (step 5): copied each fact into "Answers from Mev" in SITE_LOOP.md; moved the 14 answered questions to Answered in QUESTIONS.md, leaving 19, 21 ("hardened", he'll check), 23 (may the loop rewrite JavaDropbox from his README?), 24, and 28 (approve the mock encore alert first) open. Backlog: the "including this site's code" item closed (Q27: add nothing); ten items the answers unblock are now on top (title, load board baseline, what Truckstop is, the post's rollout and learning sections, the Sonnet 5 reason, GoProxy's gap and concurrency reason, encore's reasons, the vector store and scrub check, a demo switch, a real 404); the JavaDropbox rewrite and the screenshot swap wait on Mev.
- Item: backlog 1, the Boise State role. Mev says use "Zone Support Analyst" (Q12). Commit `2bb7bfc` on `loop`. GitHub's `check` passed on `96ea697` (Cycle 266).
- `experience.ts`: the role is "Zone Support Analyst". The hero's "Boise State's IT help desk" stays (it names the place, not a title), and the entry's paragraph says "the help desk's support assistant", so the job still reads clearly.
- Review (fresh agent): copy 8, 10-second clarity 8, "ship"; the title alone is opaque to outsiders but the paragraph and hero place it within a second. Noted: `resume.pdf` still says "IT Help Desk" for this job (Mev keeps the PDF for now, Q29).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; crops of the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the load board baseline (about 1,200 ms) in Work and the Truckstop post.

## Cycle 268 · 2026-12-15 17:58 · the load board story gives its baseline

- Item: backlog 1, "200 ms out of what?" (Q11, answered Dec 15: the page takes about 1,200 ms). Commit `9a9b2e0` on `loop`. GitHub's `check` passed on `2bb7bfc` (Cycle 267).
- `experience.ts` and `posts.ts`: "testing showed the extra join made the page load about 200 ms slower" is now "testing showed the extra join added about 200 ms to a page that takes about 1,200 ms to load", in the Work entry and the Truckstop post. No-break spaces keep each number with "ms". Nothing says who ran the test or whether other fixes were tried. The drawing's "join: about 200 ms slower" and the post's list summary stay (both still true and short).
- Review (fresh agent): depth 7, copy 9, "ship"; it answers the engineer's question and stays inside Mev's facts. Noted: on phones the post's paragraph ends on "to load." (two words, fine).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; crops of the story in Work and the post at 1440 and 390 in both themes; full-page screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes. Dash check clean.
- Next: say what Truckstop is in the hero (Q25).

## Cycle 269 · 2026-12-15 18:02 · the hero says what Truckstop makes

- Item: backlog 1, a recruiter outside freight may not know Truckstop (Q25, answered Dec 15: "a freight marketplace for carriers and brokers" is right, but it also has factoring, a TMS, and other products, mostly SaaS). Commit `67b53af` on `loop`. GitHub's `check` passed on `9a9b2e0` (Cycle 268).
- `hero.ts`: the lead is now "I'm a software engineering intern at Truckstop, which makes software for freight carriers and brokers. I have a BS in computer science from Boise State (December 2026)." (then the shared ask). True of the whole company without naming every product; the degree gets its own short sentence. Meta descriptions unchanged.
- Measured the first screen: at 1440x900 the lead goes from 3 to 4 lines, the email button's bottom from 541 to 571px, and the route line still ends well above the fold (694px). At 390x844 the lead adds one line (27px) and the email and links stay above the fold. At 320x640 the action row was already below the fold (backlog item) and moves 27px further.
- Review (fresh agent): 10-second 9, copy 8, "ship as is"; the "software ... software" repeat is mild and the alternatives were vaguer or used jargon ("SaaS").
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; first screens at 1440, 768, 390, and 320; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the Truckstop post's new sections (the rollout order and learning on the job).

## Cycle 270 · 2026-12-15 18:06 · Mev's edits to the JavaDropbox post

- Another Claude session pushed two more commits to `loop-state` at about 18:05 (`32d326c`, `5341e88`): Mev's later Dec 15 answers to questions 19, 21, 23, 24, and 28, plus the approved mock encore alert in `assets/`. Merged (no conflicts). Applied (step 5): the facts are in SITE_LOOP.md's "Answers from Mev"; all five questions moved to Answered, so none are open. Backlog: the post edits, installing the mock alert, and rewriting the JavaDropbox entry are now the top three.
- Item: backlog 1, Mev's approved edits to "Two Sources of Truth, Zero Reconciliation" (questions 19 and 24). Commit `a74acd2` on `loop`. GitHub's `check` passed on `67b53af` (Cycle 269).
- `posts.ts`, exactly as approved: the two fragment openers ("The first was a startup reconciliation scan: ...", "The second was Java's `WatchService` for real-time sync: ..."); "hiding in plain sight" cut ("ages poorly" stays); the `OVERFLOW` sentence; the boot cleanup sentence after "...over time."; headings "What I ruled out", "What I built", and "What I don't love"; and an "Update, December 2026" heading and paragraph at the end. The July 1 date stays. Nothing else in his text changed.
- Review (fresh agent, checked each edit character for character against question 24): "ship", nothing to fix; the headings match the Truckstop post's.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors (the code-block checks still pass); full-page screenshots of /, /writing, and the post at 1440 and 390 in both themes. Dash check clean.
- Next: install the mock encore alert (question 28).

## Cycle 271 · 2026-12-15 18:10 · a sample encore alert replaces the real one

- Item: backlog 1, install the mock encore alert Mev approved (question 28; the old screenshot named a real store and album). Commit `8c29b82` on `loop`. GitHub's `check` passed on `a74acd2` (Cycle 270).
- `public/encore-alert.png` is the approved mock (`assets/encore-alert-mock.png` on `loop-state`, 1336x756: a bot named "encore", a stand-in Radiohead OK Computer vinyl, $34.99, store.example.com). Its source moved to `scripts/encore-alert.html`, and `encore_alert.py`'s docstring says the PNG is that page at 668x378, 2x. Reran `encore_alert.py`: the WebPs are 11 KB and 27 KB (were 14 and 33), the phone crop 8 KB; the old `PHONE_CROP` still frames Price, Store, and Stock with 16px above and 12px below (checked row by row: no text in rows 458 to 473).
- `projects.ts`: caption "A sample alert with a made-up listing, price, and store." (one line at 1440; a first try, "A sample alert with a stand-in listing. The price and store are made up.", wrapped with "up." alone); the alt starts "A sample encore restock alert in Discord for a stand-in vinyl record" and lists what the image shows. The `/shop-watch-alert.png` redirect still points at `/encore-alert.png`, which still exists.
- Review (fresh agent): copy 9, accessibility 8, "ship"; nothing invented reads as real. Noted: the blue "e" avatar is a placeholder until Mev sends his logo.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the figure at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean (src, public, scripts). Cycle 270's copy change also settled the old "one-word last lines in the JavaDropbox post" item: at 1440 both paragraphs now end on full lines, so it was closed.
- Next: rewrite the JavaDropbox entry from Mev's answer (question 23).

## Cycle 272 · 2026-12-15 18:15 · the support assistant's model bullet gives the reason

- Item: the Sonnet 5 bullet (question 17, answered Dec 15). The top item, rewriting the JavaDropbox entry, needs a full cycle (summary, two decisions, the diagram, and a new "What I'd change", all from his README), and a part of it would leave the entry contradicting itself, so it stays first for the next run. Commit `6ee4d34` on `loop`. GitHub's `check` passed on `8c29b82` (Cycle 271).
- `projects.ts`: "I built it on Claude Sonnet 5, which I picked after testing other LLMs." is now "I tested other LLMs and picked Claude Sonnet 5 for its mix of cost and quality. The assistant didn't need the biggest context window, because the whole KB is chunked for retrieval."
- Review (fresh agent): copy 8, depth 7, "ship after one fix". Adopted: the first version said "It didn't need...", which reads as the model right after "Claude Sonnet 5" (now "The assistant").
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: rewrite the JavaDropbox entry (question 23); it needs a full cycle.

## Cycle 273 · 2026-12-15 18:18 · GoProxy's concurrency reasons and what Mev would change

- Item: GoProxy (questions 13 and 16, answered Dec 15). Started 18:18, before the deadline. Commit `f3ea237` on `loop`. GitHub's `check` passed on `6ee4d34` (Cycle 272).
- `projects.ts`: the one bullet ("lock-free `sync/atomic` counters", no reason) is now two: the round robin index and connection counts are `sync/atomic` counters, "since a mutex would be overkill for one counter", and each backend's alive flag sits behind a `sync.RWMutex` because the health checker writes it rarely and every request reads it (from his README); then the 26 race tests. "Lock-free" went, since the page now names a mutex. New "What I'd change": "When a backend is down, round robin hands its whole share to the next one in line, so that backend gets double traffic. Picking only live backends would spread it evenly." (checked against `serverpool.go` by the chat session on Dec 15).
- Review (fresh agent): depth 8, copy 7 then 8, "ship after one fix". Adopted: "evenly." sat alone on the last line at 1440 ("among" cut, now one full line), and the 33-word alive-flag sentence split in two. Noted: an engineer may ask why the alive flag isn't an `atomic.Bool` (a fair interview question, no copy change).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Run ended at 18:22 after cycles 263 to 273 (deadline 18:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Another Claude session pushed Mev's Dec 15 chat answers to `loop-state` twice during the run (merged both; every open question is now answered). Pushed to `loop`: 263 and 264 (smoke tests for code block tab stops: the Tab re-check, the focus guard, and "Read next"), 266 (the encore alt describes the whole alert), 267 (Zone Support Analyst), 268 (the load board's 1,200 ms baseline), 269 (the hero says what Truckstop makes), 270 (Mev's edits to the JavaDropbox post), 271 (a sample encore alert replaces the real one), 272 (the Sonnet 5 reason), 273 (GoProxy's concurrency reasons and its gap). 265 was a critique pass on Projects. Next: rewrite the JavaDropbox entry from question 23 (start a run with it; it needs a full cycle).
- GitHub's `check` passed on `f3ea237` (Cycle 273) at 18:24, then the run unlocked.

## Cycle 274 · 2026-12-15 18:47 · the JavaDropbox entry describes the December design

- Run started 18:32, deadline 19:22. No LOCK on `loop-state`; took it at 01:33 UTC. `main` unchanged since Oct. 14 (`90edf55`). No new answers or notes from Mev. The add_repo tool wasn't in this session, so the run uses the existing clone, which can fetch and push. WebFetch of his JavaDropbox repo waited on an approval nobody was there to give (5 minutes lost), so the copy uses only the facts in SITE_LOOP.md (question 23) and his post's December update.
- Item: backlog 1, rewrite the JavaDropbox entry (question 23, approved). Commit `dfe232d` on `loop`.
- `projects.ts`: the first decision now tells the change: he first made the filesystem the source of truth (so outside files showed up on their own), then made PostgreSQL the list of what exists (the tree is one query instead of one per file; deleting a folder no longer leaves rows behind), at the cost that an outside file waits for an admin import. A new bullet: storage can be the serving directory or S3, and startup cleans up what a crash leaves. The old "metadata write fails" bullet (the July design) went. The CSRF and tests bullets stay. "What I'd change" is gone (both gaps are fixed; no current one is known, so question 30 asks). S3 joins the stack line. The write-up link reads "Write-up: the first design, its gaps, and what replaced it".
- `diagrams.ts`: redrawn as an H: upload and admin import both enter the app (the filled hub), which splits to PostgreSQL ("list of what exists") and storage ("serving directory or S3"). No description, since the bullets right after say all of it. `check-diagrams` passes (the hub label sits above the hub's right arm, so it's nearest one line).
- `Contact.tsx`: the topic link "what I'd change in JavaDropbox" is now "why JavaDropbox moved its source of truth" (same mailto subject). `postIndex.ts`: the post's blurb adds "Since December, the database decides.", so the Writing list no longer contradicts the entry.
- Review (fresh agent): depth 6, copy 7, taste 8, craft 9, accessibility 8, code 8, reach-out 7, "ship after two small copy fixes"; no dashes, no invented facts, no layout bugs. Adopted before commit: say the cost of the new design (outside files wait for an import), give the tree query's baseline (one per file before), split storage and crash cleanup into their own bullet, and fix the Writing blurb. Noted (backlog): "source of truth" and "list of what exists" in one bullet.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry and Contact at 1440 and 390 in both themes; full-page screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes. Dash check clean (src, public, scripts).
- Next: the Truckstop post's new sections (the rollout order and learning on the job).

## Cycle 275 · 2026-12-15 18:49 · the Truckstop post says what went out first

- Item: backlog 1, Truckstop post depth (questions 15 and 26, answered Dec 15). Commit `5e6183f` on `loop`. GitHub's `check` passed on `dfe232d` (Cycle 274).
- `posts.ts`, "One Field, Eight Stops": a new "Database first" section after the stops paragraph: "I made sure every database got the new field before anything sent it. A transaction that sends a database a field it doesn't expect fails. A write that leaves the field out still works: the database defaults it to null." The intro adds, after "I learned both on the job": "and they came fast (C# is close to Java). The hard part is learning a large codebase." (Mev's words, framed as a fact about the work; "I still don't know how everything works" left out.) No internal names.
- Review (fresh agent): depth 7, copy 6 for the first version, craft 9, reach-out 6, "ship after small fixes"; no invented facts, no dashes, nothing internal. Adopted before commit: the rollout paragraph said the order twice and never tied the null default to why it matters (rewritten as above); "Rolling it out" became "Database first" so a skimmer sees a decision; the first version's closing "Learning the codebase" section repeated the intro and ended the post on "the slow part of the job", so its two facts moved into the intro and the post ends on the shipped work again. Noted (backlog, low): the post's last line sits under the join's heading.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of /, /writing, and the post at 1440 and 390 in both themes. Dash check clean.
- Next: encore's reasons (the jittered polling and the untracked-stock warning).

## Cycle 276 · 2026-12-15 18:56 · encore gives its reasons

- Item: backlog 1, encore's reasons (questions 13 and 20, answered Dec 15), with backlog 7 (the summary hid Go and the scale) since the first bullet had to split anyway. Commit `f0d2aac` on `loop`. GitHub's `check` passed on `5e6183f` (Cycle 275).
- `projects.ts`: the summary is now "A Go service that watches about 300 Shopify listings and posts restocks and price drops to Discord, with one-tap cart links." The first bullet: "I poll every 30 seconds with jitter so encore doesn't spam the stores' servers or add traffic they don't need. I'd have made it event driven, but Shopify doesn't send me an event for these changes." A new bullet: variants that don't track stock always read as available; "I alert on them with a warning instead of skipping them. Activity on a listing usually means something will happen soon, so the alert lets you watch that listing with one of encore's tools that checks every 15 seconds." The systemd and dead-man bullets stay ("hardened" waits on Mev, question 21).
- `diagrams.ts`: `ENCORE_DIAGRAM` has no description now (the summary before it and the bullets after it say all of it), and a comment saying so, like JavaDropbox's.
- Review (fresh agent): depth 7, copy 7, taste 8, craft 9, accessibility 8, code 8, reach-out 7, "ship after small fixes"; no invented facts, no dashes, no subscriber count. Adopted before commit: "Shopify doesn't send an event" reads as wrong to engineers who know webhooks, so it's now "doesn't send me an event" (question 31 asks whether the reason is that these aren't his stores); the untracked-stock bullet now names the option not taken ("instead of skipping them") and says the 15-second check is for one listing, so it no longer seems to contradict the 30-second polling; the diagram's cut-down description still repeated the summary, so it went. Noted: jitter spreads requests rather than reducing them, but the sentence is Mev's own reason.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the support assistant's vector store and scrub check (question 22).

## Cycle 277 · 2026-12-15 19:00 · the support assistant names its vector store

- Item: backlog 1, the vector store and the scrub check (question 22, answered Dec 15). Commit `8a3b265` on `loop`. GitHub's `check` passed on `f0d2aac` (Cycle 276).
- `diagrams.ts`: the support assistant's "index" label is "vector store" (fits: 86px from x=178), and the description and comment say the same. `projects.ts`: the scrub bullet ends "before it goes into the vector store. To check it, I searched the scrubbed tickets for leftover addresses and phone numbers."; the weekly refresh bullet now "updates the vector store through a REST API" (was "its knowledge base", which read like the KB articles).
- Review (fresh agent): depth 6, copy 6 for the first version, craft 8, accessibility 8, code 8, "ship after small fixes"; no invented facts, no dashes. Adopted before commit: the first check sentence said "Python", "scrub", and "other personal info" twice in one bullet (now the shorter sentence above); "its knowledge base" in the refresh bullet clashed with the new name. Not taken: changing "addresses" to "emails" (Mev's own word; the reviewer couldn't tell email from street addresses, and either reads fine). Noted: an engineer will ask what the check found; only Mev can say.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the JavaDropbox live demo switch (question 16).

## Cycle 278 · 2026-12-15 19:02 · a switch for the JavaDropbox demo link

- Item: backlog 1, the live demo switch (question 16, answered Dec 15: don't link javadropbox.mevcaus.dev now, but add one flag that turns on a "Live demo" link). Commit `1247f37` on `loop`. GitHub's `check` passed on `8a3b265` (Cycle 277).
- `projects.ts`: `JAVADROPBOX_DEMO_UP` (typed `boolean`, so either value type checks and lints) and `JAVADROPBOX_DEMO`; when the flag is true, "Live demo" leads the entry's links, before the write-up and "Code on GitHub". It ships as false. For Mev: flip that one line to `true` when the demo is back up.
- Proved: built once with the flag on (the prerendered `/` has `<a class="text-link" href="https://javadropbox.mevcaus.dev">Live demo</a>`), then off (no mention of the host in `build/index.html`). No visible change, so no reviewer.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: a real 404 (question 18).

## Cycle 279 · 2026-12-15 19:05 · two stale comments in Projects

- Started at 19:03 on backlog 1, a real 404 (question 18). Reading it through showed it needs two cycles: `NotFound` prints the requested path, so a prerendered `404.html` would mismatch on hydration at every other URL, and the smoke server, `shoot.py`, and the 404 smoke test all assume the SPA fallback. Wrote the two-piece plan into the backlog item and took a small one instead. Nothing from the 404 work was committed.
- Item: stale comments in Projects (from the Cycle 265 critique). Commit `d17d467` on `loop`. GitHub's `check` passed on `1247f37` (Cycle 278).
- `Projects.css`: the header said the file styles "the honest gap", which `log.css` styles (`.log-note`); it now lists what the file does style (summary, diagram, decisions, figure, links). `Projects.tsx`: `Source`'s comment said it names and links a public repo in the left column; it now says it's a linked repo or a short note, in the left column on wide screens and under the name on phones.
- No visible change, so no reviewer. Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the real 404, piece (a), as a full cycle at the start of a run.

## Cycle 280 · 2026-12-15 19:07 · the last two diagram descriptions

- Item: project diagram descriptions that repeat the text beside them (from the Cycle 265 critique; Cycles 274 and 276 did JavaDropbox and encore). Commit `f844c79` on `loop`. GitHub's `check` passed on `d17d467` (Cycle 279).
- `diagrams.ts`: GoProxy's description ("A client sends requests to GoProxy, which spreads them across health checked backends...") repeated the summary right before it, so it went and the drawing is `aria-hidden`, with a comment saying why. The support assistant's kept only what no text says: "A question goes to Claude Sonnet 5, which answers from the vector store." (the bullets after it cover the scrub and the weekly refresh; a comment says so). Every project diagram now follows `DiagramSpec`'s own rule.
- Checked in the built `/`: the GoProxy SVG is `aria-hidden="true"`, the support assistant's is `role="img"` with the short label. No visible change, so no reviewer.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the real 404, piece (a).

## Cycle 281 · 2026-12-15 19:09 · the support assistant's stack line (no change)

- Item: "RAG" and "REST API" in the support assistant's stack line read as ideas beside tools (from the Cycle 265 critique). Started 19:08, before the deadline. Closed without a change; nothing pushed to `loop`.
- The other stack lines already mix in non-tools ("Discord API" in encore's, "standard library only" in GoProxy's), so these two don't stand out. "RAG" is the keyword a recruiter searches for, and "REST API" names how the weekly refresh writes to the vector store (Cycle 277). Cutting either trades a skimmer's keyword for a tidier line.

## Cycle 282 · 2026-12-15 19:10 · critique pass on tonight's sections

- Six copy cycles had landed in Projects and the Truckstop post, too little time was left for the 404 (piece (a) needs a full cycle), so a fresh agent read Projects and the post at 1440 and 390 in both themes, with tonight's diff, looking for seams piecemeal edits leave. Nothing pushed to `loop`.
- Scores (these sections): depth 8, taste 8, copy 6, craft 8, reach-out 7. No layout bugs. It called the JavaDropbox reversal the strongest content on the page and the new Contact hook a good one.
- Added to backlog, ranked first: "Besides those two" in the post now reads as the two headings above it; trim repeats in encore (lead with the cause, move the untracked-stock bullet last above the sample alert) and the support assistant ("100 most popular KB articles" three times). Added low: GoProxy's "overkill for one counter" beside a mutexed flag (Mev's own reason, so weigh a question first); "learned ... learning" in the post's opening.
- Not taken: "transaction" to "write" and "addresses" to "emails" (Mev's words); cutting "It was a full lifecycle thing" (Mev's phrase); "the alert links a 15-second watch" (not a known fact); JavaDropbox's missing "What I'd change" (question 30 asks).

## Cycle 283 · 2026-12-15 19:12 · the Truckstop post's last line names what it means

- Item: backlog 1, from the Cycle 282 critique: with "Database first" now a heading, "Besides those two, I've fixed bugs..." read as the two headings above it. Started 19:10, before the deadline. Commit `1049e14` on `loop`. GitHub's `check` passed on `f844c79` (Cycle 280).
- `posts.ts`: "Besides the field and the join, I've fixed bugs in the Angular frontend and had about 5 merge requests merged." Same facts, clear antecedent.
- Review (fresh agent): copy 8, "ship as is"; wraps cleanly at 1440 (2 lines) and 390 (3 lines). Noted again: the line sits under the join's heading (already in the backlog, low).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; crops of the line at 1440 and 390; full-page screenshots of /, /writing, and the post at 1440 and 390 in both themes. Dash check clean.
- Next: trim repeats in encore and the support assistant.

## Cycle 284 · 2026-12-15 19:16 · the support assistant's gap note stops repeating "100 most popular"

- Item: the support assistant half of backlog 1 (from the Cycle 282 critique): the entry named "the 100 most popular KB articles" in its diagram, a bullet, and its "What I'd change". Started 19:12, before the deadline. Commit `b6681e4` on `loop`. GitHub's `check` passed on `1049e14` (Cycle 283).
- `projects.ts`: the note now says "Only the top KB articles refresh." A first try, "Only the KB articles refresh.", was dropped before review: it could read as every KB article refreshing, and only the top 100 do. "top" matches the diagram's "top 100, weekly".
- Review (fresh agent): copy 9, craft 9, "ship as is"; still accurate, wraps cleanly at 1440 and 390.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the encore half (lead the polling bullet with its cause; move the untracked-stock bullet last).

## Cycle 285 · 2026-12-15 19:18 · encore's untracked-stock bullet sits above the alert

- Item: part of backlog 1 (from the Cycle 282 critique): the untracked-stock bullet was second, the longest, and its "15 seconds" sat next to the "30 seconds" polling bullet. Started 19:17, before the deadline. Commit `5340aae` on `loop`. GitHub's `check` passed on `b6681e4` (Cycle 284).
- `projects.ts`: the bullet moved from second to last, right above the sample alert, whose "stock not tracked" line backs it up (on phones the crop shows exactly that row). No words changed.
- Review (fresh agent): copy 7, craft 8, "ship as is"; the deploy and health bullets now come second and third, where skimmers read; the order goes behavior, ops, behavior, a small cost worth the pairing with the image. Noted (backlog): the bullet's wording is still the longest and vaguest.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.

## Cycle 286 · 2026-12-15 19:19 · GoProxy's alive flag becomes a question

- Item: the GoProxy mutex line (from the Cycle 282 critique and the Cycle 273 review): the bullet calls a mutex "overkill for one counter", then puts one alive flag behind a `sync.RWMutex`. Started 19:18, before the deadline. Cutting the clause would drop Mev's own README reason, so this asks him instead (question 32); the backlog item now waits on it. Nothing pushed to `loop`.
- Run ended at 19:20 after cycles 274 to 286 (deadline 19:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 274 (JavaDropbox rewritten for the database-first design, new diagram, out-of-date gap dropped), 275 (the Truckstop post's "Database first" section and learning lines), 276 (encore's reasons for polling and for untracked-stock alerts; summary leads with Go and about 300 listings), 277 (the support assistant names its vector store and the scrub check), 278 (a switch for the JavaDropbox demo link, off), 279 (two stale comments), 280 (the last two diagram descriptions), 283 (the Truckstop post's last line names the field and the join), 284 (the support assistant's gap note stops repeating "100 most popular"), 285 (encore's untracked-stock bullet moved above the sample alert). 281 closed an item without a change; 282 was a critique of tonight's sections; 286 turned the GoProxy mutex point into a question. New questions: 30 (a current "What I'd change" for JavaDropbox), 31 (why not Shopify webhooks), and 32 (why an RWMutex for GoProxy's alive flag). Next: tighten encore's copy (backlog 1), then the real 404 piece (a) as a run's first full cycle.
- GitHub's `check` passed on `5340aae` (Cycle 285) at 19:20, then the run unlocked.

## Cycle 287 · 2026-12-15 19:39 · encore's polling bullet leads with its cause

- Run started 19:32 (deadline 20:22). The add_repo tool wasn't in this session again, so the run used the existing clone, which could fetch and push. `main` is already in `loop`.
- Item: backlog 1, tighten encore's copy (from the Cycle 282 critique). Commit `cc7b843` on `loop`. GitHub's `check` passed on `cc7b843`.
- `projects.ts`: the polling bullet is now "Shopify doesn't send me an event for these changes, so I poll instead, every 30 seconds with jitter so encore doesn't spam the stores' servers." ("instead" carries "I'd have made it event driven"; "or add traffic they don't need" said the same reason twice). The untracked-stock bullet opens "Variants that don't track stock always read as available." and keeps Mev's "lets you watch the listing more closely" (56 words to 47).
- Review (fresh agent): depth 7, taste 7, copy 7, craft 8, code 9, "ship after small fixes". Adopted before commit: my first trim ("one of encore's tools can then watch it every 15 seconds") dropped the person and "more closely", so it read as if encore switched to 15-second checks by itself; the polling bullet's ", which keeps encore from spamming" had no clear antecedent, now "so encore doesn't spam". Noted: at 390 "servers." wraps alone onto the bullet's last line.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; the entry at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Next: the real 404, piece (a).

## Cycle 288 · 2026-12-15 19:47 · the build writes a 404.html

- Item: backlog 1, a real 404, piece (a). Commit `5f7fd97` on `loop`. Nothing changes live: `_redirects` still sends unknown paths to `index.html`, so only `/404` itself reaches the new file.
- `entry-server.tsx`: a `PAGES` entry for `/404` into `404.html`, with a new `noindex` flag. `prerender.mjs`: a `noindex` page gets `<meta name="robots" content="noindex">` and no canonical link or `og:url` (new `dropMeta`, beside `setMeta`; the one-match check is now `expectOnce`, shared by both; `links` is now `headTags`, since it can hold a meta tag). `NotFound.tsx`: the path shows only after hydration, so the one 404.html file doesn't read "/404" at every unknown URL without JS, and can be hydrated anywhere later. New `hooks/useHydrated.ts` (the `useSyncExternalStore` check ThemeToggle had inline; both use it now).
- Checked: `build/404.html` has the noindex meta, no canonical, no `og:url`, `data-path="/404"`, and "404" with no path; the other pages keep their canonical and `og:url`. `/404` hydrates with no errors and then reads "404 /404". With a test server that answers unknown paths with `404.html` and status 404 (what piece (b) turns on), `/smoke-missing` and `/caf%C3%A9` show their path and title, and `/writing/missing` still lands on `/writing`; the only console error is the document's own 404.
- Review (fresh agent, code only since nothing visible changed): code 7, craft 6, "ship after small fixes". Adopted before commit: my comments said the path waits so 404.html can hydrate at every URL, but today the inline script in `index.html` empties the root wherever `data-path` doesn't match, so only `/404` hydrates (comments now give the real reason: without JS it would always read /404); "Not served yet" was wrong (Cloudflare serves `/404` already); `dropMeta` used two empty regex groups to reuse `replaceOnce` (now `expectOnce` plus a plain replace, and a shared `metaAttr`); the JSX leading space is an explicit `{' '}`. Traps for piece (b), from the review: `matchRoute` accepts `/Writing`, which will likely get a 404 status but show the writing list; `smoke.mjs`'s `resolveFile` and its 404 test comment, and comments in `index.tsx` and `prerender.mjs`, still describe the SPA fallback.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors (the smoke suite now also hydrates and checks `/404` with JS off); screenshots of /, /writing, and /404 at 1440 and 390 in both themes. Dash check clean.
- Next: the real 404, piece (b): drop the catch-all.

## Cycle 289 · 2026-12-15 19:56 · unknown paths answer 404

- Item: backlog 1, a real 404, piece (b) (question 18, answered Dec 15). Commit `66abf72` on `loop`.
- `public/_redirects`: dropped `/* /index.html 200`; `/resume` and the old `/shop-watch-alert.png` redirect stay. Cloudflare Pages now serves `404.html` (Cycle 288) with status 404 wherever no file matches. `smoke.mjs`: `resolveFile` does the same; the 404 test asserts the status and that the page shows `/smoke-test-missing`; the unknown-post test asserts 404 too (it still lands on `/writing`); `watchErrors` takes the URL a test expects to answer 404 and skips only that document's load error (any other file's 404 still counts); `readBuild` fails clearly if `404.html` is missing. Comments in `index.html`, `index.tsx`, `prerender.mjs`, `entry-server.tsx`, and `useDocumentTitle.ts` no longer describe the SPA fallback. README: the smoke test checks the 404 status, and `npm run preview` still answers unknown paths with `index.html` and 200 (checked).
- `tools/shoot.py` (this branch): serves `404.html` with status 404 for unknown paths (older builds without one get `index.html`), skips the loaded page's own 404 load error, and the handler is `PagesHandler`. The first part went out early with the Cycle 288 log commit.
- Review (fresh agent): code 8, craft 7, "ship after small fixes"; it walked every route on Cloudflare (pages, posts, `/404`, assets, manifest, favicon, OG image, `/writing/` and `/index.html` redirects) and found nothing broken, and checked in Chromium that the filter compares the exact page URL. Adopted before commit: `shoot.py` exited 1 on any unknown path; the smoke test didn't check the 404 status of an unknown post or the path the 404 page shows; README still said unknown paths just "get the 404 page"; the `SpaHandler` name. Noted: `/resume/` and `/Resume` now get a 404 status, though the app still opens the PDF (like `/Writing`). The reviewer believes, from memory, that Pages may have ignored the `/* /index.html` rule all along, in which case real 404s went live with Cycle 288's file; either way the line is gone.
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; screenshots of /, /writing, /404, and /no-such-page at 1440 and 390 in both themes (the last shows "404 /no-such-page"). Dash check clean.
- GitHub's `check` passed on `66abf72` (Cycle 289).

## Cycle 290 · 2026-12-15 20:07 · the 404 page shows before the JS loads

- Item: backlog 1 (from Cycles 288 and 289): at an unknown path the inline script emptied `404.html`'s root, so the page was blank until the app rendered it from scratch. Commit `d6cd614` on `loop`.
- `index.html`: the inline script keeps the root when `data-path` is `/404`. `index.tsx`: hydrates when the HTML is for this path, or it's the 404 HTML and `matchRoute` gives `notFound` here (`canHydrate`); otherwise it empties the root and renders. `routes.ts`: `NOT_FOUND_PATH`, used by `entry-server.tsx` and `index.tsx` (the inline script repeats `'/404'`, since it can't import). Comments in `prerender.mjs` and the inline script say so.
- `smoke.mjs`: a new test holds back the entry script (and fails if it was never requested), checks the 404 heading is on screen once parsing is done, marks it, releases the JS, waits for the path to show (which only happens after hydration), and checks React kept the marked node. Proved: with the old inline script patched into `build/404.html`, it fails ("no 404 heading before the JS runs").
- Review (fresh agent): code 8, craft 7, "ship after small fixes". It held the JS back 400 ms in a production build: `/writing/a/b`, `/caf%C3%A9`, `/%E0`, `/a%2Fb`, and `/404/` hydrate with no errors or mismatches. Adopted before commit: `prerender.mjs`'s header still said every mismatched root is emptied; the test could race if the entry stopped matching, read the kept node before hydration finished, and hang on an early failure (now a `heldBack` check, a wait for the path, and `try/finally`); `matches` is `canHydrate`. Accepted and noted in the inline comment: at `/Writing` and `/writing/missing` (both get `404.html`), "Nothing here." shows for about 430 ms before the app's page, where it used to be blank. Rare paths, already 404s.
- Not taken (backlog, next): the header marks Writing `aria-current` from the raw path, so a 404 at `/writing/a/b` differs from its HTML (React keeps the HTML's, which is the better result), and `/Writing` never gets `aria-current="page"` (the reviewer checked).
- Verified: lint, typecheck, build, unit tests (48) and smoke pass with no warnings, no console errors; screenshots of /, /writing, /404, /no-such-page, and /writing/a/b at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `d6cd614` (Cycle 290).

## Cycle 291 · 2026-12-15 20:15 · the header marks the page shown

- Item: backlog 1 (from the Cycle 290 review). Commit `a0fe085` on `loop`.
- `routes.ts`: `routePath(route)`, the path the app shows a route at (`/Writing/` is `/writing`; a post's slug is re-encoded, so `/writing/a%2Fb` stays one post), or null for the 404 page. `SiteHeader.tsx` compares that instead of the raw URL, for `onHome` and for Writing's `aria-current`. Before, `/Writing` showed the writing list but never marked Writing current, and a 404 at `/writing/a/b` marked it "true" in the app but not in `404.html` (React 18 doesn't repair attributes on hydration). Now: "page" at `/writing` and `/Writing`, "true" on a post, nothing at `/writing/a/b`, `/missing`, or `/`.
- Tests: two `routePath` unit tests (50 now) and a smoke test that reads Writing's `aria-current` at `/Writing` and `/writing/a/b`.
- Review (fresh agent): code 8, accessibility 9, "ship after small fixes": it confirmed no new hydration mismatch (React only hydrates when the served HTML is for this exact path, or it's the 404 HTML and the route is a 404) and that `//` now counts as home, which matches what the app shows there. Adopted before commit: the decoded slug made `/writing/a%2Fb` look like a 404 path (now `encodeURIComponent`); a test for the header itself; a clearer comment.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of /, /writing, /Writing, and /404 at 1440 and 390 in both themes (at `/Writing` the Writing link now has the current underline). Dash check clean.

## Cycle 292 · 2026-12-15 20:17 · critique pass

- The backlog's remaining items are all conditional or blocked (WebKit, links that don't exist yet, answers from Mev), so a fresh agent scored the current `loop` build (`a0fe085`) from full-page screenshots at 1440 and 390 in both themes. Nothing pushed to `loop`.
- Scores: 10-second test 9 at 1440 and 8 at 390, depth 9, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 8, reach-out 7. Strongest: "The join we didn't ship" (real numbers), the CSRF trace, the JavaDropbox reversal, the "What I'd change" lines. Weakest: the Truckstop Work entry repeats the hero and ends on "about 5 merge requests"; the phone field is told four times (hero, route caption, Work, Writing); the four project entries share one shape, so the long page gets uniform; nothing in Projects invites contact.
- Added as questions (they need Mev's facts): 33 (which route stops he wrote code at, so the hero's route can show his part), 34 (the Truckstop entry's numbers: keep or drop the merge request count, and what the 6 weeks measured), 35 (one line on what the Zone Support Analyst job is), 36 (whether he'd walk an engineer through encore's private code).
- Added to backlog: a shorter hero at 390 (the help-desk paragraph repeats Work and Projects; cutting it lifts the email button about 110px). Not taken: the hero's Copy as a text link (deliberate since Cycle 243); the hero's third paragraph contrast (`--text-2` is 7.7:1 in light).
- GitHub's `check` on `a0fe085` (Cycle 291) was still running at 20:18.
- GitHub's `check` passed on `a0fe085` (Cycle 291).

## Cycle 293 · 2026-12-15 20:24 · "by myself" in the hero

- Item: backlog 1, a shorter hero at 390 (from the Cycle 292 critique). Started 20:17, before the deadline. Commit `d10ab96` on `loop`.
- First try: cut the aside to "At Boise State's IT help desk, I also built a support assistant by myself. About 20 coworkers use it." It lifted the email button only 25px at 390 (677 to 652; 756 to 730 at 320), and needed non-breaking spaces to stop "use it." or "About" sitting alone.
- Review (fresh agent): copy 7, 10-second test 8, "ship after one small fix": the 25px buys nothing (the button is already well above the fold at 390), and "It answers questions from 20,000+ past tickets" is the hero's only detail on what the assistant does, so an engineer could read it as a chatbot he configured. Adopted its version: "At Boise State's IT help desk, I also built a support assistant by myself. It answers questions from 20,000+ past tickets, and about 20 coworkers use it." Net change: "on my own" (which could read as "without being asked") is now "by myself", and three sentences are two. Same fold as before.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; the hero at 1440 and 390 in both themes; full-page screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `d10ab96` (Cycle 293) at 20:26.
- Run ended at 20:26 after cycles 287 to 293 (started 19:32, deadline 20:22; Cycle 293 started at 20:17). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 287 (encore's polling bullet leads with its cause), 288 (the build writes a noindex `404.html`), 289 (the SPA catch-all is gone, so unknown paths answer 404; smoke and `shoot.py` serve the same), 290 (the 404 page shows before the JS loads and hydrates), 291 (the header marks Writing by the page shown), 293 ("by myself" in the hero aside). 292 was a critique pass that added questions 33 to 36. Every remaining backlog item is low or conditional, so the next run should start with a critique pass, or with any answers to questions 30 to 36.

## Cycle 294 · 2026-12-15 20:40 · the hero says what the Truckstop work covers, without the route

- Run started 20:32 (deadline 21:22). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. `main` is already in `loop` (GitHub compare: 0 ahead).
- Item: Mev's Dec 15 note, step 1 (the hero) and the hero part of step 5 (say the support assistant once). Commit `92b2bbe` on `loop`. GitHub's `check` passed on `92b2bbe`.
- `Hero.tsx`: no route line, no support assistant paragraph. `hero.ts`: the proof is now "At Truckstop I work across the stack, from Salesforce and Kafka to the Angular UI, and I've shipped a feature to production end to end. I didn't know .NET or Angular when I started. I learned both on the job." No "eight stops", no "phone field". `Hero.css`: one proof style (the `--main` modifier and the gray second paragraph are gone); the action row ends the hero.
- `rail.css`: the page rail now starts at Work's heading stop (`.hero + .section::after` begins at the heading's center) instead of joining from the hero route's first stop; the join and its forced-colors rule are gone.
- `experience.ts`: the Truckstop entry said "I shipped the phone field", which leaned on the hero; it's now "I shipped a new phone field on customer accounts end to end and updated the SQL for it."
- Review (fresh agent): 10-second test 9, depth 8, taste 7, copy 6, craft 9, accessibility 9, performance 9, code 7, reach-out 8, "ship after small fixes". Adopted before commit: my first proof ("I build features end to end ... my code is in production") overclaimed, since the facts are one feature end to end plus bug fixes; Work's "the phone field" dangled; comments in `posts.ts`, `projects.ts`, `diagrams.ts`, `tokens.css`, `Diagram.css`, and two README lines still described a hero route. Noted: with the route gone the hero is plain text with empty space on its right at 1440.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes; the rail measured by the reviewer at 1440 (starts under Work's stop, ends on Contact's filled stop). Dash check clean.

## Cycle 295 · 2026-12-15 20:51 · the Truckstop post gets a plain title

- Item: Mev's Dec 15 note, step 3, and the Writing list part of step 2. Commit `7b9c2cf` on `loop`. GitHub's `check` passed on `7b9c2cf`.
- The post is now "Shipping a Feature End to End at Truckstop" at `/writing/shipping-a-feature-end-to-end`. `public/_redirects` sends `/writing/one-field-eight-stops` (and the same with a trailing slash) there with a 301. The body is unchanged: the route and the step by step paragraph stay in the post, where Mev wants them.
- `postIndex.ts`: the summary no longer lists the stops: "The phone field I shipped to production at Truckstop, and why every database had it before anything sent it. And the join we didn't ship: ..." No-break spaces keep "End to End" and "20 loads" together. New `postLink(slug)` gives a post's path and title by `PostSlug`, and the Work entry's write-up link is built from it, so a renamed post is a type error instead of a link that silently lands on /writing.
- `WritingPost.css`: post titles use `text-wrap: balance` (the new title left "Truckstop" alone on a line at 1440).
- `smoke.mjs`: a new test checks that every redirect target in `_redirects` is in the build (shown failing with a bad target). README says so.
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 6, craft 8, accessibility 9, performance 9, code 7, reach-out 7, "ship after small fixes". Adopted: the first summary ("The feature I shipped at Truckstop, and why every database got its new field first") named no feature; "loads." sat alone at 1440; the Work label copied the title by hand; the trailing-slash form of the old URL; README. Not taken (backlog): make the smoke server apply `_redirects` and open the old URL.
- Not checked: the old URL on Cloudflare. The sandbox proxy refuses `*.mevcaus-dev.pages.dev` (403), and a WebFetch permission request went unanswered.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and both posts at 1440 and 390 in both themes; crops of the Work link at 390 and the Writing list at 1440. Dash check clean.

## Cycle 296 · 2026-12-15 20:58 · the link preview drops the route

- Item: the rest of Mev's step 2: the 1200x630 link preview (what LinkedIn and Slack show) drew the eight-stop route along its foot. Commit `e5d1d15` on `loop`.
- `scripts/og-image.html`: the foot is a hairline, then "Shipped a feature to production end to end." in ink and `mev@mevcaus.dev` in gray, in the mark's mono. `public/og-image.png` re-rendered with `scripts/og_image.py` (25 kB to 24 kB). `index.html`: both image alts now say what the card says, and `?v=4` so previews refetch.
- Review (fresh agent): taste 6, copy 6, craft 7, accessibility 7, code 7, reach-out 5 for my first version, "ship after small fixes": it listed three contact paths, which can't be clicked on an image (and a LinkedIn share already is LinkedIn); the blue email looked like a link; the comment said ink. Adopted its suggestion of one proof line plus the email, both not blue, and the alt text to match.
- Verified: lint, build, and smoke pass with no warnings; the card checked at full size. The site's pages didn't change (screenshots of / and /writing at 1440 and 390 in both themes for history). Dash check clean.
- GitHub's `check` passed on `e5d1d15` (Cycle 296).

## Cycle 297 · 2026-12-15 21:06 · the project diagrams are gone

- Item: Mev's Dec 15 note, step 4. Commit `59adddf` on `loop`.
- `diagrams.ts`: the JavaDropbox, GoProxy, encore, and support assistant specs are gone; only `LOAD_BOARD_DIAGRAM` (the fork in the Truckstop Work entry and post, a decision, not a project) remains, so `Diagram` and `check-diagrams.mjs` stay. `projects.ts`: no `diagram` field. `Projects.tsx` and `Projects.css`: no drawing between the summary and the bullets. Code only the removed drawings used is gone too: the optional `description` (no remaining diagram had one, so `Diagram` is always `aria-hidden`), label `anchor` (`middle` and `end` were only used by encore and GoProxy), the per-label `aria-hidden`. README's opening line and two bullets, and comments in `tokens.css` and `diagrams.ts`, now describe the one drawing left.
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 9, code 7, reach-out 8, "ship after small fixes". It checked every label of the removed drawings against the bullets and summaries: no fact was lost. Adopted: README's "drawings ... show how data moves through things I've built"; the dead `anchor`; the redundant `aria-hidden` on each label; a half-rewrapped comment.
- Verified: lint ("Diagrams fit."), typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes; crops of Projects at 1440 and the Work fork at 390 (unchanged). Dash check clean.
- GitHub's `check` passed on `59adddf` (Cycle 297).

## Cycle 298 · 2026-12-15 21:15 · the smoke test opens the old URLs

- Item: backlog 1 (from the Cycle 295 review). Engineering only, after four visible cycles (Mev's 1 in 4 rule). Commit `bdf01d8` on `loop`.
- `scripts/smoke.mjs`: `readRedirects()` parses `build/_redirects` once and `serve(redirects)` answers a matching path with the rule's status and `Location` before looking for a file, keeping the query string when the target has none, like Cloudflare. It throws on what it can't emulate (a splat or `:placeholder`, a non-redirect status) and on a repeated source (Cloudflare uses the first, a map would keep the last). A new test, "old and published URLs still open", fetches `/`, `/writing`, both posts, `/resume`, the old post URL with and without the trailing slash, and `/shop-watch-alert.png` without following redirects, and checks each status, each `Location`, and that each target answers 200. README says so.
- Shown failing: with the trailing-slash rule removed (404), with the post's 301 turned into a 302, and with a second `/resume` rule (the run stops).
- Review (fresh agent, code only): code 7, "ship after small fixes". Adopted: the first version followed redirects, so a 301 changed to a 302 passed; parsing into a map hid a duplicate rule's target; the comment claimed more than the server did; `REDIRECTS` was a top-level await between functions that `serve` read implicitly; the map was untyped; any read error was reported as "missing". Not taken: `tools/shoot.py` still ignores `_redirects` (it only screenshots built pages).
- Verified: lint, typecheck, build, and smoke pass with no warnings; screenshots of / and /writing at 1440 and 390 in both themes for history (no visible change).

## Cycle 299 · 2026-12-15 21:19 · critique pass after Mev's Dec 15 note

- The unblocked backlog items left were all conditional or low, so a fresh agent scored the `loop` build (`bdf01d8`) from full-page screenshots at 1440 and 390 in both themes, as a recruiter and as a senior engineer. Nothing pushed to `loop`.
- Scores: 10-second test 8 at 1440 and 8 at 390, depth 7, taste 7, copy 8, craft 8, accessibility 9, performance 8, code 8, reach-out 7. Strongest (leave alone): the honest tradeoffs with real numbers (the join, GoProxy's double share, the assistant's missing metrics) and the drawings (rail, the post's route, the fork).
- Weakest: the hero is off the log grid and its ask is buried in the lead (backlog 1); the Truckstop post repeats the home page except "Database first" (question 38); the JavaDropbox post's reversal is only at its end (question 37, since Mev placed that note); JavaDropbox's first bullet packs decision, reversal, and cost (backlog 2); the Sonnet 5 bullet names no models (question 39).
- GitHub's `check` passed on `bdf01d8` (Cycle 298).

## Cycle 300 · 2026-12-15 21:26 · the hero sits on the log grid

- Item: backlog 1, from the Cycle 299 critique (started 21:19, before the deadline). Commit `02fb6db` on `loop`.
- `Hero.tsx`: under the name, two log rows like the entries below: "Now" (the lead and the Truckstop proof) and "Looking for" ("A new grad backend or full-stack role starting early 2027, anywhere in the US."), with the email button and links right under the ask. The lead no longer ends with the ask. At 1440 the hero's text now runs in the entry column, so the empty right 40% is gone; at 390 the labels sit above their text.
- `contact.ts`: LOOKING_FOR, the new ROLE_WANTED, and OPEN_TO are built from one phrase, so the three can't drift (LOOKING_FOR now keeps "early 2027" together too). `Hero.css`: no hairline between the two rows (`.log-row.hero-row + .hero-row`, three classes so it wins over log.css in any load order); the action row 16px under the ask; labels sit right on their text where the log stacks.
- Review (fresh agent): 10-second test 9 at 1440 and 8 at 390, taste 8, copy 8, craft 8, accessibility 8, code 7, reach-out 8, "ship after small fixes"; better for both personas ("Now" holds with the BS, since he graduated this month). Adopted: the ask floated 36px from both the proof and the buttons (the Resume row is now about 632px at 390, from about 660px); the override depended on stylesheet order; the three ask strings were kept in step by hand and already differed.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes. Dash check clean.
- Run ended after cycles 294 to 300 (started 20:32, deadline 21:22; Cycle 300 started at 21:19). The add_repo tool wasn't in this session, so the run used the existing clone, which could fetch and push. Pushed to `loop`: 294 (the hero without the route or the support assistant; the rail starts at Work), 295 (the Truckstop post retitled "Shipping a Feature End to End at Truckstop", old URL redirected), 296 (the link preview without the route), 297 (the project diagrams removed), 298 (the smoke test applies `_redirects` and opens the old URLs), 300 (the hero on the log grid with a "Looking for" row). 299 was a critique pass. Mev's Dec 15 route note is done and DIRECTION.md updated. Questions: 33 withdrawn; 34 to 36 back under Open; 37 to 39 new. Next: JavaDropbox's cost gets its own note (backlog 1).
- GitHub's `check` passed on `02fb6db` (Cycle 300) at 21:27, then the run unlocked.

## Cycle 301 · 2026-12-15 21:33 · JavaDropbox's tradeoff gets its own note

- Item: backlog 1, from the Cycle 299 critique. Commit `34be400` on `loop`.
- `projects.ts`: the first bullet keeps the first design and the reversal ("I've since moved the source of truth to PostgreSQL: the file tree is one query instead of one per file, and deleting a folder no longer leaves rows behind"), so "source of truth" names both designs (backlog 14's tying phrase). The cost moves into a note, "What I gave up": "With the database deciding what exists, a file copied into an account's folder outside the app no longer shows up on its own. It waits until an admin runs an import." Every project now has a note. Facts from the post's December update.
- The field that holds these notes was `next`, which no longer fits a tradeoff, so it's `note` now (`projects.ts`, `Projects.tsx`, and the `note.ts` comment).
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 8, code 7, reach-out 7. No rule broken. Adopted all three of its problems: my label "What the move to PostgreSQL costs" read like a database migration (PostgreSQL was always there; the source of truth moved); "I've since moved it" could bind to the filesystem; `next` holding a cost. It kept the note after the bullets, where every project has one. Not taken: an engineer will ask why an admin import and not a scheduled scan (question 40).
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of the JavaDropbox entry in all four. Dash and location checks clean.
- GitHub's `check` passed on `34be400` (Cycle 301).

## Cycle 302 · 2026-12-15 21:41 · critique pass, then the post summary stops retelling the join

- The unblocked backlog was all low or waiting on Mev, so a fresh agent critiqued the `loop` build (`34be400`) from full-page screenshots as a recruiter and a senior engineer: 10-second 7, depth 8, taste 7, copy 7, craft 7, accessibility 8, performance 8, code 8, reach-out 7. Its five: (1) put the support assistant back in the hero and drop "from Salesforce and Kafka to the Angular UI" (not taken: Mev's Dec 15 note asked for exactly that wording and moved the assistant out of the hero); (2) the join is told three times on the home page (Work paragraph, the fork, the Writing summary); (3) the Projects left column compares nothing; (4) the notes ("What I'd change", the join) are in gray under full-ink summaries, so the best judgment reads as fine print; (5) encore's phone crop shows only the Price, Store and Stock rows. (3) to (5) are backlog 1 to 3.
- Item: (2), the Writing summary part. Commit `9da1523` on `loop`. `postIndex.ts`: the Truckstop post's description (Writing lists, the post's meta, its link preview) is now "The phone field I shipped to production, why every database got it before anything sent it, and the join we didn't ship." It names the join instead of repeating its numbers, which the Work entry gives. The fork stays in Work: the Cycle 299 critique called it a strength, so backlog 12 keeps the question open.
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 6, craft 8, accessibility 8, performance 8, code 7, reach-out 8 for my first version, which it would have rejected: "How one phone field got from Salesforce to the Angular UI..." dropped "I shipped to production" and the first person, echoed the hero, ran 219 characters, cut the join from link previews (where no Work entry is visible), and its comment said Work sits right above Writing (Projects is between). Adopted its shorter line, which fixes all of these, and the comment.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes; crops of the home Writing section in all four. Dash check clean.
- GitHub's `check` passed on `9da1523` (Cycle 302).

## Cycle 303 · 2026-12-15 21:49 · the whole encore alert on phones

- Item: backlog 1, from the Cycle 302 critique. Commit `dfbaa96` on `loop`.
- Below 520px the encore figure used a 666x135 crop of the PNG: only the Price, Store, and Stock rows, a dark strip with none of the cart buttons the summary mentions. `scripts/encore-alert.html` now has a phone layout (`max-width: 400px`: the same alert flows instead of being placed), and `scripts/encore_alert.py` renders it with Playwright at 350px and 2x (700x890), so a 390 phone shows the whole alert at 1x: title, RESTOCK, the fields, the stock warning, and all three buttons.
- The script now renders the wide PNG from the same HTML too (pixel-identical to the old one, 23 kB smaller with `optimize`), waits for fonts, and stops if Inter is missing. One edit to the HTML (for example Mev's logo, backlog 12) now updates every size with one command.
- `Projects.tsx`: the phone image has a `2x` descriptor, and the figure sets `--narrow-max` (half the phone image's width), which `Projects.css` uses to keep it at 1x up to 519px, so its text never grows past the body text; figures without a phone version still fill the column. `FigureCrop` is `NarrowImage`. The alt now mentions the stock warning, which phones can now read.
- Measured: 288x366 at 320, 350x444 from 390 to 519, the wide 560 WebP at 480x273 from 520; no horizontal scroll at any width.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 9, code 7, reach-out 8, "a real improvement", height fine for what it shows. Adopted all of its three: the wide PNG and the phone image came from different places and the script didn't wait for or check fonts; a comment still said "a phone shows only part of the image"; the 350px cap hit every figure and 350 was written in three places (now one number in the script, and the CSS reads the image's own size). Also its alt addition.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of the encore entry in all four. Dash check clean.
- GitHub's `check` passed on `dfbaa96` (Cycle 303).

## Cycle 304 · 2026-12-15 21:57 · notes in ink, tried and dropped

- Item: backlog 1 (from the Cycle 302 critique): set the note paragraphs ("What I'd change", "What I gave up", "What I'm changing", "The join we didn't ship") in `--text` instead of `--text-2`. Built, checked, and screenshotted, then reverted; nothing pushed to `loop`.
- Review (fresh agent): 10-second 9, depth 8, taste 7, copy 8, craft 8, accessibility 9, performance 8, code 7, reach-out 8, and it called the change a hierarchy regression: in Projects the bullets (the atomic counters, the CSRF trace, the scrub) became the quietest text, so a skimmer reading only ink got "what it is, then what's wrong with it" four times; in Truckstop the lead and the join became 13 lines of the same ink, and the join outweighed the shipped feature, the recruiter's proof. The old gray was already 7.7:1 and 9.4:1, so legibility was never the problem. My comments also argued for the design and cross-referenced colors in three files. Agreed and reverted. Backlog item dropped; a story in a job entry should stay a step below the job's lead.

## Cycle 305 · 2026-12-15 22:02 · one number per project in the left column

- Item: backlog 1, from the Cycle 302 critique. Commit `c0d2d54` on `loop`.
- In Work the left column holds dates and compares the jobs; in Projects it held only where the code lives. Each project now has a `proof` (`projects.ts`): one number under the source, moved out of the body so it's said once. JavaDropbox "700+ tests" (the Stack list's "700+ tests in JavaDropbox" link now lands on it), the support assistant "About 20 users" (out of its summary; its source is now "Internal, Boise State", one line), encore "Private repo" over "Running since Sep. 2026", GoProxy "26 tests". The tests bullets now open "The tests (JUnit 5, ...) run in GitHub Actions" and "The tests run under `go test -race`".
- `Projects.tsx`: the column is a `div.log-meta` with two paragraphs (a span ran "mevcaus/JavaDropbox700+" together without CSS). `Projects.css`: the number sits 8px under the source in `--text-2`, a step darker than the source.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 7, craft 7, accessibility 8, performance 9, code 8, reach-out 8 for my first version, "a net small win, with one regression". Adopted: the four lines had four shapes ("700+ automated tests", "About 20 coworkers use it", ...) and "-race" was said twice; the assistant's usage number dropped to gray 13px mono under a label that ran three lines with 4px between source and number; the span. Not taken: nothing.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes; crops of Projects, JavaDropbox, and the support assistant. Dash check clean. The longest label, "Running since Sep. 2026", is 23 characters, 184px even at GitHub's 8px per character, so it stays on one line in the 200px column.
- GitHub's `check` passed on `c0d2d54` (Cycle 305).

## Cycle 306 · 2026-12-15 22:07 · critique of the posts, then the Truckstop post's fork moves under its story

- The rest of the backlog was conditional or waiting on Mev, and the Cycle 302 critique only looked at the home page, so a fresh agent critiqued the two posts, /writing, and the 404 page (`c0d2d54`, 1440 and 390, both themes): 10-second 7, depth 8, taste 8, copy 8, craft 8, accessibility 9, performance 8, code 8, reach-out 7. No layout bugs, no dashes. Its five: (1) the JavaDropbox post says its design was replaced only at the end (backlog 1: show each post's description under its title and an "Updated Dec. 2026" link to the update, which stays where Mev put it); (2) "What I ruled out" is five unbroken paragraphs (question 41, since it's Mev's text); (3) in the Truckstop post the fork came before the text that explains it (this cycle); (4) on a phone a post has no resume link above the footer (backlog 2); (5) all four code captions read "FileServingService.java" (question 41). Also: the 404 page links /writing but not the posts (backlog 3).
- Item: (3). Commit `ddafda2` on `loop`. `posts.ts`: the load board drawing now comes after the whole join story ("...wasn't worth it."), before "Besides the field and the join", where the Work entry draws it too.
- Review (fresh agent): 10-second 7, depth 7, taste 7, copy 8, craft 8, accessibility 8, performance 9, code 8, reach-out 7. My first placement (between the setup and the decision) put "fewer than 20 active loads" in the drawing right above "Fewer than 20 active loads had the problem", and my comment said Work does it that way (it draws under the whole story). Adopted its fix: the drawing recaps the fork after the story. Spacing measured even (about 30px each side) at 390 and 1440.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors; screenshots of /, /writing, the Truckstop post at 1440 and 390 in both themes (and the JavaDropbox post and 404 for the critique); crops of the post's article in all four. Dash check clean.
- GitHub's `check` passed on `ddafda2` (Cycle 306).

## Cycle 307 · 2026-12-15 22:17 · each post says what it is under its title

- Item: backlog 1 (from the Cycle 306 critique), first piece. Commit `8e4c3a0` on `loop`.
- `WritingPost.tsx`: a post's description (the line /writing shows, from `postIndex.ts`) now sits under the h1 as `.post-dek`, so a reader who arrives from a link sees on the JavaDropbox post that "Since December, the database decides", not only 5,500px down. Mev's text in the post is untouched. `WritingPost.css`: the dek is the hero lead's size in `--text-2`, capped at the body's measure (34em at the body size, so both end at one edge), `text-wrap: pretty`; on wide screens it takes the title's column, row 2; on phones the date column sits 24px under it.
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 8, craft 7, accessibility 9, performance 9, code 8, reach-out 7. Neither dek repeats its post's opening. Adopted: the dek ran about 100px past the prose on desktop (`--measure` is 34em of the dek's own size); "Since" ended a line at 390; on phones title, dek, and date were all 12px apart and read as one block; a comment still said the date column hangs beside the first paragraph. The "Updated Dec. 2026" link under the date is backlog 1's next piece.
- Verified: lint, typecheck, build, unit tests (50) and smoke pass with no warnings, no console errors (the smoke test's "date column clears the first full-width block" still passes); screenshots of /, /writing, and both posts at 1440 and 390 in both themes. Dash check clean.
- Run ended after cycles 301 to 307 (started 21:32, deadline 22:22; Cycle 307 started at 22:17). The add_repo tool wasn't in this session, so the run used the existing clone. Pushed to `loop`: 301 (JavaDropbox's tradeoff in a "What I gave up" note), 302 (the Truckstop post summary names the join instead of retelling it), 303 (the whole encore alert on phones, rendered from the HTML), 305 (one number per project in the left column), 306 (the post's fork after the join story), 307 (post descriptions under titles). 304 (notes in ink) was reverted after review. Critiques in 302 and 306 refilled the backlog. Questions 40 and 41 are new. Next: the "Updated Dec. 2026" link on the JavaDropbox post (backlog 1).
- GitHub's `check` passed on `8e4c3a0` (Cycle 307) at 22:24, after the run unlocked.

## Cycle 308 · 2026-12-15 22:33 · the JavaDropbox post links its December update from the top

- Item: backlog 1 (from the Cycle 306 critique), second piece. Commit `da8e291` on `loop`.
- `posts.ts`: the "Update, December 2026" heading is now its own block, `{ type: 'update', month: '2026-12' }`, and `WritingPost.tsx` renders it as the same h2 ("Update, December 2026", built with the new `formatMonth(month, { long: true })`) with `id="update-2026-12"`. Under the post's date, "Updated Dec. 2026" (a `<time dateTime="2026-12">` in a link) jumps to it. Both come from one month, so the link and heading can't disagree and the link can't point at a heading that's gone. Mev's text is unchanged; the update stays at the end, as he chose (question 37).
- `WritingPost.css`: the link sits between the date and the repo, so its 44px tap area grows up over the date line instead of down over the repo's. Post headings get a 24px `scroll-margin-top`.
- A shared link to `#update-2026-12` glided through the whole post for about 1.4s (the page scrolls smoothly, and the browser's first jump follows that). Posts now call `useHashScroll` like the home page, so it jumps.
- `scripts/smoke.mjs`: tap areas are measured from each link's `::after` box (not "top + 44"); a new test checks the date column's links are each 44px tall and don't overlap at 1440 and 390 (a NaN inset fails); another checks every #link in a post has a target and that opening it fresh puts the target near the top within 600ms of load. Shown failing with the tap area growing down (overlap) and without `useHashScroll` (target at 1815px). `date.test.ts`: long month names (53 unit tests).
- Review (fresh agent): 10-second 8, depth 9, taste 8, copy 9, craft 8, accessibility 8, performance 9, code 7, reach-out 8, "ship after small fixes". Adopted: the month was stored twice (in the heading text and the new field) on a post called "Two Sources of Truth"; the date-column test now did two jobs, and a NaN inset would pass; nothing opened the deep link fresh (which found the glide). Not taken: the upward tap area makes the date line a hidden link for mouse users (kept for the 44px rule the site holds every small link to; backlog 19).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors, also with the unwrapped headless shell; screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes; clicked the link at 390 and 1440. Dash check clean.
- GitHub's `check` passed on `da8e291` (Cycle 308).

## Cycle 309 · 2026-12-15 22:48 · critique pass, then the lists say the JavaDropbox post was updated

- Backlog 1 (a resume link at the end of posts on phones) was dropped: the footer's "Resume (PDF)" sits about 100px under the closing links at 390. The rest was low or conditional, so a fresh agent critiqued the `loop` build (`da8e291`) as a recruiter and a senior engineer: 10-second 9, depth 8, taste 7, copy 8, craft 8, accessibility 9, performance 9, code 7, reach-out 7. Its five: (1) Work's Truckstop paragraph makes "about 6 weeks" for one field read slow, and the reason is only in the post (backlog 2); (2) the join leaves "why 200 ms, and was there another way?" open (question 42); (3) comments in the data files narrate copy decisions (backlog 3; it also suggested a line on how the site was built, which question 27 already declined); (4) the hero and Contact list the links in different orders (backlog 1); (5) the JavaDropbox title reads as current in the lists (this cycle). Leave alone: the honest-gap notes and the JavaDropbox post; the hero and Contact's "ask me about" prompts.
- Item: (5). Commit `c2da766` on `loop`. The JavaDropbox row on the home page and /writing says "Updated Dec. 2026" under the date (`PostRow.tsx`, plain text, not another tab stop). The month moved to the post's metadata (`updated` in `postIndex.ts`), since the lists don't load post bodies; the body keeps a bare `{ type: 'update' }` where the update starts, and its heading and the post's top link both read the month from the metadata.
- `posts.ts`: where metadata and bodies are joined, a post with `updated` must have exactly one update block and a post without it none, or the import throws and the build fails (shown failing with the month removed: "updated is unset, and the body has 1 update block").
- Review (fresh agent): 10-second 8, depth 8, taste 8, copy 9, craft 9, accessibility 8, performance 9, code 7, reach-out 8, "ship after small fixes". Adopted: my first version checked inside the component on every render (now once, on import, at the join); the render path guarded `undefined` silently and widened the month to `string` (now typed, and it throws); the comment didn't say one update per post; "1 update blocks". Not taken: "Updated Dec. 2026" and the description's "Since December" say it twice in one row (the description is also the post's dek and link preview).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `c2da766` (Cycle 309).

## Cycle 310 · 2026-12-15 23:00 · one order for the resume and profiles

- Item: backlog 1 (from the Cycle 309 critique). Commit `1e329ea` on `loop`.
- The hero listed Resume (PDF), GitHub, LinkedIn and Contact listed Resume (PDF), LinkedIn, GitHub. `contact.ts` now has `PROFILE_LINKS` in the hero's order (the resume first, since every reader wants it, then GitHub, where the code behind the page is, then LinkedIn, said in its comment), and `Hero.tsx` and `Contact.tsx` both render it, so the two can't drift. README's Contact list matches and gains the resume.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 9, craft 8, accessibility 9, performance 10, code 8, reach-out 8, "ship as is". Adopted: README still had LinkedIn before GitHub and no resume; say why the order is what it is. Not taken: the hero's links sit 16px apart and Contact's 24px (backlog 21, since the hero's row also holds the email button).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors (the smoke test's hero PDF link check still matches); screenshots of / and /writing at 1440 and 390 in both themes, crops of Contact at both widths. Dash check clean.
- GitHub's `check` passed on `1e329ea` (Cycle 310).

## Cycle 311 · 2026-12-15 23:04 · the 404 page lists the posts

- Backlog 1 ("about 6 weeks" in Work) was held: the clause it needs ("every database got the field before anything sent it") is already in the home Writing summary, so it would be told twice on one page. The item now says so. Took backlog 2 instead (from the Cycle 306 critique). Commit `408d889` on `loop`.
- `NotFound.tsx`: under Home and the email, a mono "Writing" label (an h2 that names the list) over the newest posts by title (`POSTS_SHOWN`, 3), each a link from `postLink`, so a reader who followed a stale link gets to the writing in one tap. It reads the post index only. The top row's "Writing" link is gone, since the list now carries it. `NotFound.css`: the label 32px under the links and close to its list; titles keep 44px targets and balance if they wrap.
- Review (fresh agent): 10-second 6, depth 6, taste 7, copy 8, craft 7, accessibility 8, performance 9, code 7, reach-out 6 (for the 404 page), "ship after small fixes". Adopted: "Posts" and the "Writing" link named the same thing a line apart; my comment claimed the list was for bad post links, which already redirect to /writing; the cap was an unnamed 3; the post path was built by hand instead of `postLink`; the CSS comment called the list a step down when it isn't styled as one. Not taken: dates beside the titles (a 404 is for getting somewhere, not browsing).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors (404 hydration and JS-off checks included); screenshots of /, /writing, and an unknown path at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `408d889` (Cycle 311).

## Cycle 312 · 2026-12-15 23:11 · data comments explain code, not wording

- Item: backlog 2 (from the Cycle 309 critique). Engineering only, after four visible cycles (Mev's 1 in 4 rule). Commit `5656b30` on `loop`.
- Comments in `src/data` that argued for copy choices or told the content's history are trimmed to what a maintainer needs: `hero.ts` (six lines on where each fact lives, now two naming the shared ask), the STACK note ("they're from the skills list on main"), the Truckstop post description's note (now "Also the post's meta description and link preview"), the load board drawing's placement note in `posts.ts`, the `proof` field's rationale in `projects.ts`, and a comment restating what `writeUp` does. Comments that state a constraint (no-break spaces, keep in step with index.html, the 200px column) stay. CSS and component comments that explain a visual choice also stay.
- No reviewer: no visible change. Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes for history. Dash check clean.
- GitHub's `check` passed on `5656b30` (Cycle 312).

## Cycle 313 · 2026-12-15 23:14 · the hero's links spaced like every other link row

- Item: the backlog item from the Cycle 310 review (the hero's links sat 16px apart, Contact's 24px). Commit `c59b5b7` on `loop`.
- `Hero.css`: `.hero-actions` uses a 24px column gap, like Contact, Projects, a post's closing links, the 404 page, and the footer. At 1440 the email and Copy (8px apart in their own grid) now sit about 42px from Resume, so the row reads as two groups. Measured with fonts loaded: no horizontal scroll at 320, 390, or 1440; on phones the email and Copy keep row one and the three links row two (at y=635 at 320x844, above the fold).
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 9, performance 10, code 9, reach-out 9, "ship as is". Adopted: the comment named the rows but not the 404 page, and said "between links" though the gap also sets off the email group. Its first point (the 42px after Copy is a small hole) it judged fine as two groups; left.
- Verified: lint, typecheck, build, and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, and / at 320. Dash check clean.
- GitHub's `check` passed on `c59b5b7` (Cycle 313).

## Cycle 314 · 2026-12-15 23:17 · critique of the posts

- The unblocked backlog was conditional or waiting on Mev, and the Cloudflare preview is still blocked from the sandbox (`connect_rejected` 403 for `*.mevcaus-dev.pages.dev`), so a fresh agent critiqued both posts (`c59b5b7`, 1440 and 390, both themes). Nothing pushed to `loop`.
- Scores: 10-second 8, depth 5 (Truckstop) and 8 (JavaDropbox), taste 8, copy 7, craft 8, accessibility 7, reach-out 8. Leave alone: "What I don't love" in the JavaDropbox post (the real catch block and commit message).
- Its four: (1) the JavaDropbox update says what changed but not why, and accepts the tradeoff the post argued against (question 44, Mev's text); (2) the Truckstop route shows "database" twice and "I updated the SQL" is vague (question 43); (3) "Database first" gives no rollout order (question 38 already asks); (4) copy: the JavaDropbox dek says "weighed four designs and built one" when the post rules out four and builds a fifth, and the Truckstop post ends on the merge request count (backlog 1, which also takes the older last-line item now that a second look agrees). Not taken: cutting "It was a full lifecycle thing" (Mev's own phrase) and "The hard part is learning a large codebase" (Mev's answer to question 15).
- Run ended after cycles 308 to 314 (started 22:32, deadline 23:22; Cycle 314 started at 23:17). The add_repo tool wasn't in this session, so the run used the existing clone. Pushed to `loop`: 308 ("Updated Dec. 2026" link at the top of the JavaDropbox post; a shared link to the update jumps there), 309 (the lists show the update; the month lives in the post index and the build fails on a mismatch), 310 (one order for the resume and profiles), 311 (the 404 page lists the posts), 312 (data comments trimmed, engineering), 313 (the hero's links spaced like every other link row). 309 and 314 were critique passes as well. Questions 42 to 44 are new. Next: the JavaDropbox dek's design count and the Truckstop post's ending (backlog 1).

## Cycle 315 · 2026-12-15 23:33 · the JavaDropbox dek counts the designs right, and the Truckstop post ends on the join

- Item: backlog 1 (from the Cycle 314 critique), which also took the older last-line item now that a second look agreed. Commit `62a04f7` on `loop`.
- `postIndex.ts`: the JavaDropbox description (the post's dek, the lists, the meta description) said "I weighed four designs and built one", but the post rules out four (database only, filesystem only, the boot scan, WatchService) and builds a fifth. It now says "I ruled out four designs and built a fifth", which also matches the post's own heading, "What I ruled out". Mev's post text is unchanged.
- `posts.ts`: the Truckstop post ended on "Besides the field and the join, I've fixed bugs in the Angular frontend and had about 5 merge requests merged." under "The join we didn't ship" (which also read as if the join were done work). That line is now "So far I've fixed bugs in the Angular frontend and had about 5 merge requests merged." at the end of the opening paragraph, and the opener is split so "The feature I shipped end to end was one new field..." sits right above the route it introduces. The post now ends on the load board drawing, then the closing ask.
- Review (fresh agent): 10-second 8, depth 8, taste 8, copy 8, craft 9, accessibility 8, performance 9, code 9, reach-out 8, "ship it", no regressions or rule breaks. Its three, all later ideas: (1) with the count now before the field, a reader can't tell whether the field is one of the 5 merge requests (don't add "including", which Mev didn't say; question 34 covers the count); (2) ending on the drawing is a little flat but not abrupt, and a closing thought would need Mev's words; (3) "ruled out" sharpens the reversal, since database only was the first design ruled out and the dek doesn't say why the database decides now (question 44, Mev's text).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and both posts at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `62a04f7` (Cycle 315).

## Cycle 316 · 2026-12-15 23:43 · critique pass, then Work says why every database got the field first

- The rest of the backlog was conditional or waiting on Mev, so a fresh agent critiqued the `loop` build (`62a04f7`) as a recruiter and a senior engineer: 10-second 8, depth 6, taste 6, copy 7, craft 8, accessibility 9, performance 8, code 7, reach-out 7. Its five: (1) the Truckstop entry in Work undersells the job ("updated the SQL for it" says nothing) while the one production decision is only in the post (this cycle, and backlog 1's condition: a second look agrees, done with the summary reworded); (2) repetition: Contact's "ask me about" topics look like page links but open mail, and "Claude Sonnet 5" is on the page three times (backlog 1 now); (3) the hero's last line before "Looking for" is "I didn't know .NET or Angular when I started" (backlog 2); (4) encore's stock-tracking bullet repeats the sample alert right under it (backlog 3); (5) cut "The hard part is learning a large codebase" and "It was a full lifecycle thing" from the post (not taken: Mev's answer to question 15 and Mev's own phrase, as Cycle 314 decided). Leave alone: the hero block, and the bullets that name a real failure and its fix.
- Item: (1). Commit `2059e17` on `loop`. `experience.ts`: "I shipped a new phone field on customer accounts end to end and updated the SQL for it." is now "I shipped a new phone field on customer accounts end to end. I made sure every database had the field before anything sent it. A transaction with a field the database doesn't expect fails." (Mev's answer to question 26; "I wrote the SQL" stays in the join story and the post keeps "I updated the SQL too"). It also answers part of "6 weeks for one field?". `postIndex.ts`: so the home page says it once, the post's description is now "The phone field I shipped to production, every system it passes through, and the join we didn't ship."
- Review (fresh agent): 10-second 8, depth 7, taste 7, copy 6, craft 7, accessibility 8, performance 9, code 8, reach-out 7 for my first version. Adopted all three: my description "step by step" read like a tutorial, named nothing, and wrapped "step by / step" on phones (its "eight stops" suggestion not taken: Mev kept that off the home page); my one 30-word sentence with three "it"s is two short ones; "merged." sat alone on a line at 1440 (no-break space).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes, crops of the Work entry in all four. Dash check clean.
- GitHub's `check` passed on `2059e17` (Cycle 316).

## Cycle 317 · 2026-12-15 23:52 · Contact's topics are plain text, and the model is named once

- Item: backlog 1 (from the Cycle 316 critique, agreeing with the Cycle 247 review). Commit `6c29cf1` on `loop`.
- `Contact.tsx`: "You can also ask me about the join we didn't ship at Truckstop, or why JavaDropbox moved its source of truth" is plain text. As mailto links with subjects they read as links into the page, opened mail instead, and put several underlines right under the big email. The sentence stays (it gives an engineer something to ask); the email and Copy are right above it.
- `contact.ts`: with no caller passing a subject, `mailto(subject?)` is the constant `MAILTO`, used at the six call sites.
- `experience.ts`: the Boise State entry was "I built the help desk's support assistant on my own in about a month. It uses Claude Sonnet 5 and RAG over past ServiceNow tickets and KB articles." It's now "I built the help desk's RAG support assistant on my own in about a month.", with its link to the Projects entry, which says the rest. `projects.ts`: that entry's summary is "An assistant that answers help desk questions..." so "RAG" isn't said twice in prose (the stack line keeps it). "Claude Sonnet 5" is now in one bullet and the stack line.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 7, craft 8, accessibility 8, performance 9, code 9, reach-out 7. Adopted: my first version said "AI support assistant", the vaguest word on the page and the only "AI" on the site (now "RAG", and Projects drops its own); my Contact comment claimed the address was the one thing to click (Copy is beside it) and argued for wording. Later ideas: Boise State is now one sentence for a 22-month job (question 35 asks Mev what the job is day to day; backlog); the Contact paragraph's no-break "anywhere in the US" ends its first line early at 1440 (backlog, low); `EMAIL_URL` would match the other link constants (not taken: `MAILTO` says what it is).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of Contact and the Boise State entry. Dash check clean.
- GitHub's `check` passed on `6c29cf1` (Cycle 317).

## Cycle 318 · 2026-12-15 23:59 · the hero ends on what shipped, and encore's stock bullet is tighter

- Items: backlog 1 and 2 (both from the Cycle 316 critique), batched as two small copy fixes. Commit `5a2bc15` on `loop`.
- `hero.ts`: the proof paragraph ended "...end to end. I didn't know .NET or Angular when I started. I learned both on the job.", so the last words a skimming recruiter read before "Looking for" were "didn't know .NET". It's now "At Truckstop I work across the stack, from Salesforce and Kafka to the Angular UI. I learned .NET and Angular on the job, and I've shipped a feature to production end to end." Same fact (Mev's), now ending on the shipped feature. Two lines at 1440, three at 390.
- `projects.ts`: encore's stock-tracking bullet is "Variants that don't track stock always read as available. I still alert on them, with a warning, because activity on a listing usually means something will happen soon. The alert lets you watch the listing more closely with one of encore's tools that check every 15 seconds." (Mev's answer to question 20, said in order: the problem, the decision, the reason).
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 9, code 9, reach-out 8. Adopted: my first encore version said "watch it" (no clear antecedent) and dropped "more closely", which is what ties the 15-second tools to the 30-second poll; its later idea to end the hero on the shipped feature. Tried a no-break space after the line-final "I" at 1440, but it pushed the paragraph to three lines with "to end." alone, so it's back. Its question for Mev (if these variants always read as available, what activity sets off the alert?) is question 45.
- Two reviewers saw the encore figure as an empty box in the 390 full-page shots. Checked in Playwright: the phone WebP loads (350px at 2x) and draws once scrolled to, so it was the capture, not the site. `tools/shoot.py` now waits for every image to decode before the full-page shot, and the figure shows.
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of the hero and the encore bullet. Dash check clean.
- GitHub's `check` passed on `5a2bc15` (Cycle 318).

## Cycle 319 · 2026-12-16 00:10 · phone critique, then the database reason joins its sentence

- The unblocked backlog was low or conditional, so a fresh agent critiqued the 390 experience on every page (`5a2bc15`, with the fixed screenshot tool): 10-second 9, craft 8, copy 8, reach-out 8, "close to done". Its three: (1) encore's stock bullet is the longest on the page (7 lines at 390) and the sample alert under it shows the same warning (not taken: Cycle 318's review asked to keep the reason and "more closely"; backlog, low, now that two critiques have said it); (2) in Work, "A transaction with a field the database doesn't expect fails." read as an unrelated fact after the decision (this cycle); (3) "Claude Sonnet 5" moved to the next line whole, leaving a third of the line empty at 390 (this cycle). Also: "It was a full lifecycle thing" as filler (not taken, Mev's phrase). Nothing wrong on /writing or the 404 page.
- Commit `1c850ca` on `loop`. `experience.ts`: "I made sure every database had the field before anything sent it, because a transaction fails if it has a field the database doesn't expect." and "about 5" held together with a no-break space, like "about 6 weeks". `projects.ts`: "Claude Sonnet 5" keeps only the space before the 5, so the name can break after "Claude".
- Review (fresh agent): copy 8, craft 8, reach-out 7, no rule breaks. Adopted both of its small ones: "about 5" had split across lines at 390, and "...the database doesn't expect fails" stacked two verbs. Later idea: "It took about 6 weeks from when it was introduced to done" is the clunkiest sentence left there (question 34).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, before and after crops of both lines. Dash check clean.
- GitHub's `check` passed on `1c850ca` (Cycle 319).

## Cycle 320 · 2026-12-16 00:18 · code read as a senior engineer, then first-person comments

- Today's critiques were all from screenshots, so a fresh agent read the repo the way an engineer who clicks "Source on GitHub" would (README, package.json, src, scripts, CI): code quality 7, "shows care: strictly typed, real tests and CI, deliberate accessibility; also over-commented, and some comments read as if they weren't written by the author". Leave alone: the prerender and smoke pipeline (it tests what ships: Cloudflare's redirects and 404s, hydration in both themes, JS off, text typed before hydration) and the typed router. Its three: (1) comments that name "Mev" in the third person or narrate history and copy choices (this cycle, first piece); (2) `WritingPost.tsx` does too much at 188 lines (backlog 1); (3) links are built four ways, and `LinkTo` beside `Link` and `data/route.ts` beside `routes.ts` read as the same thing (backlog 2).
- Item: (1), the third-person part. Engineering only, after five visible cycles. Commit `de06cef` on `loop`. Comments in `SiteHeader.tsx`, `WritingPost.css`, `contact.ts`, and `scripts/smoke.mjs` say "my name", "me", or "its author" instead of "Mev", and `diagrams.ts` drops "(the fact as Mev gave it)". No code changed.
- No reviewer: no visible change. Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing for history. Dash check clean.
- Run ended after cycles 315 to 320 (started 23:32, deadline 00:22; Cycle 320 started at 00:18). The add_repo tool wasn't in this session, so the run used the existing clone. Pushed to `loop`: 315 (the JavaDropbox dek counts the designs right; the Truckstop post ends on the join), 316 (Work says why every database got the field first; the post summary names what the post adds), 317 (Contact's topics are plain text, `MAILTO`, the model named once), 318 (the hero ends on what shipped; encore's stock bullet tightened), 319 (the database reason joins its sentence; the model name wraps on phones), 320 (first-person comments). 316, 319, and 320 opened with critique passes (desktop, phone, and the code). `tools/shoot.py` now waits for image decodes, so the encore figure shows in 390 full-page shots. Question 45 is new. Next: split `WritingPost.tsx` (backlog 1).
- GitHub's `check` passed on `de06cef` (Cycle 320) at 00:23, then the run unlocked.

## Cycle 321 · 2026-12-16 00:33 · the hiring ask and the Truckstop entry fill their lines

- Backlog 1 and 2 are engineering only, right after Cycle 320 (Mev's 1 in 4), so this cycle took backlog 22 (Contact's first line ends early), which I could see in the 1440 screenshots: no-break spaces that bind a long phrase leave a hole at the end of a line. Commit `3cebc43` on `loop`.
- Measured every paragraph's line breaks with Playwright Ranges (each line's leftover width) on /, /writing, and both posts at 320, 390, and 1440, then again with no-break spaces treated as breakable, to find the holes they cause. Two were real: (1) `contact.ts` bound "anywhere in the US" whole, so in Contact and under the /writing list the ask's first line ended after "early 2027," with 131px empty at 1440 and 1024; now only "the US" is bound, and the lines fill (34px left). The hero's one-line ask at 1440 is unchanged. (2) `experience.ts` bound "requests merged.", so Work's Truckstop paragraph ended line 4 after "about 5 merge" with 137px empty and "requests merged." alone on line 5. The sentence now reads like the post's ("I've also fixed bugs in the Angular frontend and had about 5 merge requests merged.", one "I've" instead of two), and the paragraph is four full lines from 768 to 1440. Every other flagged line was intended (stacked dates, balanced titles, units like "30 seconds").
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 7, craft 8, accessibility 8, performance 9, code 8, reach-out 7, no rule broken. Adopted: my first version also unbound "requests merged.", which left "merged." alone at 360; with the shorter sentence the binding is safe, and the last line now has at least two words at every width from 320 to 1440 (checked at ten widths). Added to the backlog: `text-wrap: pretty` instead of hand-placed no-break spaces (backlog 3); Copy is a text link in the hero and a button in Contact (backlog 4, low). Not taken: a hero clause on the Boise State support assistant (Mev's Dec 15 note keeps it in Work and Projects); a Work line borrowed from Projects (say each thing once; question 35); retitling the JavaDropbox post (Mev's title; questions 37 and 44); the merge request count and "from when it was introduced to done" (question 34).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, before and after crops of Work, Contact, and the /writing ask. Dash and location checks clean.
- GitHub's `check` passed on `3cebc43` (Cycle 321).

## Cycle 322 · 2026-12-16 00:46 · the Boise State entry says it's the IT help desk

- Item: from the Cycle 321 review (its top problem was that Boise State barely shows; the hero part of its fix goes against Mev's Dec 15 note, but its point that "Zone Support Analyst" is opaque to a recruiter stands). Commit `759db6a` on `loop`.
- `experience.ts`: the role line under "Boise State University" is "Zone Support Analyst, IT Help Desk" (Mev's title from question 12, and the job from SITE_LOOP.md's facts; `main` called it "IT Help Desk"). The sentence under it is "I built our RAG support assistant on my own in about a month.", so "help desk" isn't said twice in two lines. One line at 320, 390, and 1440 in both themes.
- Review (fresh agent): 10-second 8, depth 8, taste 8, copy 8, craft 9, accessibility 8, performance 8, code 8, reach-out 8, no regression, no rule broken; "our" reads naturally and says the team uses the tool. Its three: (1) Boise State isn't above the fold (not taken: Mev's Dec 15 note keeps the support assistant out of the hero); (2) the support assistant names no models or quality check (question 39 already asks; question 22 gave "vector store" only); (3) "end to end" is on the home page four times, and "from when it was introduced to done" and "about 5 merge requests" are soft (the first is next; the others wait on question 34). Also: Copy has two looks (backlog 4); the day job gets no sentence (question 35).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, before and after crops of the entry at 1440 in both themes, 390, and 320. Dash and location checks clean.
- GitHub's `check` passed on `759db6a` (Cycle 322).

## Cycle 323 · 2026-12-16 00:52 · Work names the feature instead of saying "end to end" again

- Item: from the Cycle 322 review ("end to end" four times on the home page). Counted repeated phrases in the prerendered home page first: "end to end" (4), "the join we didn't ship" (3: Work's label, the Writing summary, Contact's ask-me-about), "source of truth" (3: JavaDropbox's tying phrase, twice, and Contact). Only the first was a plain repeat. Commit `5b4d745` on `loop`.
- `experience.ts`: Work's Truckstop entry opened "I shipped a new phone field on customer accounts end to end.", about 360px under the hero's "I've shipped a feature to production end to end." It now opens "The feature I shipped was a new phone field on customer accounts.", which says which feature the hero meant. "End to end" is left in the hero and the post title. The paragraph's last line still has at least two words at every width from 320 to 1440.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 9, reach-out 8, "a small but clear improvement", no rule broken; reads fine for someone who jumps to Work from the nav. Its two: (1) the home Writing rows retell what the entries above already say (backlog, new); (2) the two write-up links follow different patterns, the Truckstop one quoting the post title and the JavaDropbox one saying what it covers (backlog, new; its wording "the eight stops the field passes through" not taken, since Mev's Dec 15 note keeps the stops in the post). It also named Copy's two looks, the third look to mind them (backlog 4).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, before and after crops of the hero and Work. Dash and location checks clean.
- GitHub's `check` passed on `5b4d745` (Cycle 323).

## Cycle 324 · 2026-12-16 00:55 · the post page split into its aside and its blocks

- Item: backlog 1 (from the Cycle 320 code read). Engineering only, after three visible cycles (Mev's 1 in 4). Commit `461fda7` on `loop`.
- `WritingPost.tsx` went from 188 lines to 85. The date column (date, "Updated" link, byline, repo, the ask and email) is `components/PostAside.tsx`; the block renderer is `components/PostBlocks.tsx`; `updateId` and an `UpdateMonth` type moved to `postIndex.ts`, beside the `updated` field both read. The next post is computed after the redirect check (`nextPost`), and the repo link comes from one `projectRepo` that returns the name and the repo together, so the closing link checks one value instead of `project && repo`. JSX comments that argued for wording are gone or folded into one comment per component; the ones that explain code (hooks before the early return, why injecting the highlighted HTML is safe) stay.
- No reviewer: no visible change. Verified the prerendered HTML of /, /writing, both posts, and the 404 page is byte for byte the same as before (asset hashes aside). Lint, typecheck, build, unit tests (53) and smoke (29 checks, including the unknown-post redirect and the repo link rules) pass with no warnings, no console errors; screenshots of /, /writing, and the JavaDropbox post for history. Dash check clean.
- GitHub's `check` passed on `461fda7` (Cycle 324).

## Cycle 325 · 2026-12-16 00:58 · Copy is the same text link in the hero and Contact

- Item: backlog 3 (the Cycle 321, 322, and 323 reviewers each named it). Commit `dec8c61` on `loop`.
- The hero's Copy was a small text link after the solid email button (Cycle 243); Contact's was a 96px outline button 24px after the big email link. Now both are the text link: `CopyButton.tsx` drops its `look` prop and always uses `.text-link`, `Hero.tsx` stops passing it, and `Contact.css` sets the row to `align-items: baseline` with a 16px gap, so "Copy" sits on the email's baseline. The email is now Contact's one loud thing, as it is in the hero. The row stays on one line from 320 to 1440, and "Copied" changes neither its height nor its line (checked at 1440 and 320).
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 9, performance 9, code 8, reach-out 8, "better, with one regression". Adopted: my first version kept a min-width for "Copied", which drew a focus ring about 19px wider than the word (the hero avoids this with its grid track); Copy is last on its line, so the rule is gone and the ring hugs the word. Also fixed `controls.css`'s comment, which still named the removed prop. Not taken: the two underlines sit at different offsets (6px under 24px type, 4px under 15px), a nit; its top two for the site, moving the Truckstop route into Work (Mev's Dec 15 note keeps it in the post) and replacing the sample alert image (Mev approved it on Dec 15, question 28).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass (copy, the 2 second timer, a refused copy in both places) with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of Contact at 1440, 390, and 320 in both themes, and the keyboard focus ring. Dash check clean.
- GitHub's `check` passed on `dec8c61` (Cycle 325).

## Cycle 326 · 2026-12-16 01:05 · each write-up link says what its post covers

- Item: the backlog item from the Cycle 323 review (the two write-up links followed two patterns). Commit `f7c5454` on `loop`.
- Work's Truckstop link quoted the post title ('Write-up: "Shipping a Feature End to End at Truckstop"'), which the Writing list shows further down and which repeated the hero's "end to end". It now says what the post adds beyond the entry: "Write-up: the phone field's path through every system", the way Projects' JavaDropbox link does ("Write-up: the first design, its gaps, and what replaced it"). No stop names, per Mev's Dec 15 note. "End to end" is now in the hero and the Writing list's title only.
- Code: one helper, `writeUpLink(slug, covers)` in `postIndex.ts`, builds both links and takes the href from the typed slug, so the JavaDropbox link's hand-typed path is gone and a renamed post is a type error in both places. `experience.ts`'s local `writeUp` is gone. The prerendered pages differ from Cycle 325's only in that one label.
- Review (fresh agent): 10-second 9, depth 7, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 8.5, reach-out 8, no regression, no rule broken; one line at 390 in both themes. Not taken: its label "the phone field's eight stops, in order" (the Cycle 323 reviewer's idea too; Mev took "eight stops" off the home page); its top problem, that the Truckstop post adds little beyond Work, with fixes that need a Truckstop snippet (hard rule) or facts only Mev has (questions 38 and 43 already ask for the rollout order and what the SQL changed).
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of the link at both widths in both themes. Dash check clean.

## Cycle 327 · 2026-12-16 01:09 · accessibility audit with axe-core

- Every visible item left was waiting on Mev or conditional, and today's critiques were all by eye, so this cycle ran axe-core 4.10 (installed in the sandbox's scratch folder, not the repo) on /, /writing, both posts, and an unknown path, at 1440 and 390 in both themes. Nothing pushed to `loop`.
- Violations: none, on any page, width, or theme.
- Incomplete: only color contrast axe couldn't compute: text beside the page rail's pseudo-element (in the tokens DIRECTION.md measured, 5.4:1 and up), the route and fork SVG labels, and highlighted code over the code block's pseudo-element. Measured the code myself from computed colors: every token passes AA, the lowest 4.74:1 in light (`catch`) and 5.24:1 in dark (comments).
- Added to the backlog: run axe in the smoke test, so a later change can't add a violation unnoticed (engineering).
- GitHub's `check` passed on `f7c5454` (Cycle 326).

## Cycle 328 · 2026-12-16 01:10 · every text link built one way

- Item: backlog 1 (from the Cycle 320 code read). Engineering only, the first since Cycle 324 (Mev's 1 in 4). Commit `3ddd1a2` on `loop`.
- `LinkTo` (which read like the router's `Link`) is `components/TextLink.tsx`, and it takes `href` and children instead of a `SiteLink`, so a hand-written link reads like an `<a>`. It's now used by the post's closing links (4 hand-written anchors, mixing `<a>` and `Link`) and the 404 page's three, besides Work, Projects, and Writing. `data/route.ts` (the Truckstop post's stops) is `data/truckstopRoute.ts`, so it no longer reads like `routes.ts` (URL routing).
- Left: four `className="text-link"` anchors to other sites, in the footer and the hero's and Contact's profile rows (backlog).
- No reviewer: no visible change. Verified the prerendered HTML of /, /writing, both posts, and the 404 page is the same as before (asset hashes aside). Lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing for history. Dash check clean.

## Cycle 329 · 2026-12-16 01:12 · keyboard walk

- Nothing visible was left unblocked, and Cycle 328 was engineering, so this cycle tabbed through / at 1440 and 390 and the JavaDropbox post at 390 with Playwright, recording every stop. Nothing pushed to `loop`.
- Home page: 33 stops at 1440 (32 at 390, where the header drops Resume), starting with "Skip to content", then the mark, the nav, the hero, and on down the page in reading order to the footer. Every stop draws the 2px solid outline, and every one is on screen once the smooth scroll settles (checked 700ms after each Tab). The 21px tall stops are the inline meta links, whose 44px tap areas grow without moving the line (by design).
- The post: 17 stops in reading order (aside, closing links, footer). Three stops looked off screen 700ms after Tab: the ask's email at the end and the wrap back to the top, both long smooth scrolls still moving. Not a bug.
- Nothing to add to the backlog.
- GitHub's `check` passed on `3ddd1a2` (Cycle 328).

## Cycle 330 · 2026-12-16 01:14 · performance check

- Performance was the one rubric line today's reviewers scored without measuring, so this cycle loaded /, /writing, and the JavaDropbox post at 390 with 4x CPU throttling in Playwright (local server, so no network latency). Nothing pushed to `loop`.
- First contentful paint and largest contentful paint are the same paint on every page: 188ms on /, 180ms on /writing, 208ms on the post. Requests: 6, 9, and 10. Gzipped weight: 129, 125, and 140 kB, of which the three Plex fonts are 60 kB and the JS 57 to 65 kB (React is most of it, backlog 10). The encore image is lazy and isn't fetched until scrolled to.
- Nothing new for the backlog; the React item stays low and risky.

## Cycle 331 · 2026-12-16 01:15 · the header fits under 320px

- Item: found by a width sweep at the start of this cycle (every page at 280 and 320, checking `scrollWidth` and anything past the right edge). At 280 (a folded phone's cover screen) the header's glyph, four links, and toggle needed about 305px, so the toggle sat 25px off screen and every page scrolled sideways; 301 still overflowed. Commit `95428e4` on `loop`.
- `SiteHeader.css`: under 320px the header wraps, and the nav takes a full second row (`order: 1`, `flex-basis: 100%`) under the glyph and the toggle, pulled left by the links' 4px padding so "Work" starts under the glyph. The header grows from 68px to 112px only there; 320 and up are unchanged.
- Measured: no sideways scroll at 280, 301, 310, 319, 320, and 390 on / and a post, in both themes; every visible header target is on screen and at least 44px tall.
- Review (fresh agent): craft 8, accessibility 8 at 280, no regression at 320 and up, "ship as is". It noted that below 320 the toggle is last in tab order but now sits on the first row; the DOM order (mark, nav, toggle) is right at every other width and for screen readers, so it isn't worth changing.
- Verified: lint, typecheck, build, unit tests (53) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, and the header at 280, 319, and 320 in both themes. Dash check clean.
- GitHub's `check` passed on `95428e4` (Cycle 331).

## Cycle 332 · 2026-12-16 01:19 · files stay out of the router, and every text link is a TextLink

- Item: the backlog item from Cycle 328 (four hand-written `text-link` anchors left). Engineering only, the first since Cycle 328 (Mev's 1 in 4). Commit `8b69b37` on `loop`.
- Those four were plain for a reason nobody had written down: they include `/resume.pdf`, and `TextLink` sent every path starting with "/" through the router, which would show the PDF's path as a missing page. The rule is now `isInSitePage` in `utils/inSite.ts`: a path with a file extension (`/resume.pdf`, `/encore-alert.png`) is a plain link, like other sites, mailto:, and #anchors. Two unit tests cover both sides (55 tests now). `TextLink` uses it, and the footer's two links and the hero's and Contact's profile rows are `TextLink`s, so no hand-written `className="text-link"` is left.
- No reviewer: no visible change. Verified the prerendered HTML of /, /writing, a post, and the 404 page is the same as before (asset hashes aside); clicking Resume (PDF) in the hero, Contact, and the footer requests the PDF and leaves the page as it was, not an in-app 404. Lint, typecheck, build, unit tests (55) and smoke pass with no warnings, no console errors; screenshots of / and /writing for history. Dash check clean.
- GitHub's `check` passed on `8b69b37` (Cycle 332).
- Run ended after cycles 321 to 332 (started 00:32, deadline 01:22; Cycle 332 started at 01:19 and its check passed at 01:23). The add_repo tool wasn't in this session, so the run used the existing clone. Pushed to `loop`: 321 (the hiring ask and the Truckstop entry fill their lines), 322 (Boise State's role line says IT Help Desk), 323 (Work names the feature instead of a second "end to end"), 324 (`WritingPost.tsx` split, engineering), 325 (Copy is one text link in the hero and Contact), 326 (each write-up link says what its post covers), 328 (`TextLink` and `truckstopRoute.ts`, engineering), 331 (the header fits under 320px), 332 (files stay out of the router, engineering). 327, 329, and 330 were audits with nothing to fix: axe-core (no violations), a keyboard walk, and performance (about 200ms first paint at 4x CPU, 125 to 140 kB). No new questions. Next: `text-wrap: pretty` instead of hand-placed no-break spaces (backlog 1, engineering, so not before Cycle 336 by Mev's 1 in 4; the next visible item is open).

## Cycle 333 · 2026-12-16 01:33 · both public repos lead Projects

- Run started 01:32 (deadline 02:22). The add_repo tool wasn't in this session, so the run used the existing clone. `main` is already in `loop` (a shallow fetch showed no merge base; deepening found `90edf55` in `loop`'s history). No new answers in QUESTIONS.md.
- Item: the visible backlog items were all waiting on Mev or "only if a later look agrees", so a fresh agent critiqued the `loop` build (`8b69b37`) as a recruiter and a senior engineer: 10-second 8, depth 7, taste 7, copy 7, craft 8, accessibility 9, reach-out 8. Its five: (1) Boise State OIT isn't in the hero (not taken: Mev's Dec 15 note, and the Cycle 322 call); (2) GoProxy, the second public repo, sat last under encore's private repo and the tall Discord image (taken); (3) Work's rollout sentence leaves out the null default (not taken: it's the post's "Database first" section, and the post already repeats Work too much); (4) on phones the hollow section stop beside "Projects" looks like the hollow bullets under it (not taken: Mev's note keeps the stops; added to the backlog, low); (5) cut "It was a full lifecycle thing." and "I updated the SQL too." in the post (not taken: Mev's phrase and fact; question 43 asks what the SQL did).
- Commit `dc21a0d` on `loop`: `projects.ts` lists JavaDropbox, GoProxy, Support assistant, encore (was JavaDropbox, Support assistant, encore, GoProxy), and README's project table follows. Cycle 111 put GoProxy last because it was then the thinnest entry (one bullet, no "What I'd change"); it now has two bullets and a "What I'd change", and an engineer who wants code he can open reaches both public repos first. No copy changed. Projects now ends on encore, then "More on GitHub".
- Review (fresh agent): 10-second 9, depth 9, taste 8, copy 8, craft 9, accessibility 9, performance 9, code 9, reach-out 8; better for the engineer, about the same for the recruiter (the support assistant's "About 20 users" drops to third, one click from the Boise State entry), no regression, no rule broken. Its three: (1) GoProxy, now promoted for its code, has only the small mono repo link and no "Code on GitHub" (next cycle: the rule that dropped it, Cycle 163, was about sitting right above "More on GitHub", which is no longer true); (2) GoProxy's "What I'd change" says "that backend", which could mean the dead one or the next (next cycle); (3) encore's fourth bullet is long and vague (backlog 21, a fourth critic agreeing).
- Verified: lint, typecheck, build, unit tests (55) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of Projects at 1440 in light and the end of Projects in dark. Dash check clean.
- GitHub's `check` passed on `dc21a0d` (Cycle 333).

## Cycle 334 · 2026-12-16 01:46 · GoProxy ends on its code link, and its note says which backend

- Item: the Cycle 333 review's first two problems. Commit `1c2b331` on `loop`.
- `closingLinks.ts`: every project with a public repo now ends with "Code on GitHub", so GoProxy (second since Cycle 333) ends the way JavaDropbox does. Cycle 163 had dropped GoProxy's lone closing link because it sat right above "More on GitHub" (three GitHub links in about 450px); encore, with no repo, is now the entry above that link, so the cluster can't come back. Four unit tests (56 now).
- GoProxy's "What I'd change": "so that backend gets double traffic" (the dead one or the next?) is now "to the next one in line, which then gets double traffic. Picking only among live backends would spread it evenly." (Mev's Dec 14 wording in SITE_LOOP.md has "among").
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 9, accessibility 8, performance 8, code 9, reach-out 8; both edits better. Adopted before commit: (1) the page then had two links named "Code on GitHub" going to different repos, so `SiteLink` gained an optional `hiddenContext` and the closing link reads "Code on GitHub for GoProxy" (and for JavaDropbox) to screen readers, with the visible text and width unchanged; (2) my first version also changed the Truckstop post's "I learned both on the job" to "I picked up both", for the learned/learning echo (backlog 15); the reviewer read the echo as a deliberate parallel (the languages were easy to learn, the codebase is hard to learn), so I reverted it and dropped the backlog item. Its two for the page: GoProxy's RWMutex vs `atomic.Bool` (question 32 already asks); the sample alert shows "RADIOHEAD OK COMPUTER VINYL" while its alt says "a stand-in vinyl record" (backlog, new).
- Verified: lint, typecheck, build, unit tests (56) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of the GoProxy entry at 1440 and 390 in both themes; Playwright finds both links by role with their full names. Dash check clean.
- GitHub's `check` passed on `1c2b331` (Cycle 334).

## Cycle 335 · 2026-12-16 01:52 · encore's stock bullet is shorter, and the alert's alt matches the image

- Item: backlog 20 (encore's stock bullet, the longest on the page; the Cycle 316, 319, and 333 critics and the Cycle 333 review agreed) and the alt mismatch the Cycle 334 review found, both in the encore entry. Commit `e484cc6` on `loop`.
- The bullet's last sentence, "The alert lets you watch the listing more closely with one of encore's tools that check every 15 seconds.", is "The alert lets you watch it with one of encore's 15-second tools." It's 3 lines at 1440 (was 4) and 6 at 390 (was 7), and the last line has at least two words from 320 to 1440 (measured with Playwright Ranges).
- The sample alert's alt said "for a stand-in vinyl record" while the image reads "RADIOHEAD OK COMPUTER VINYL" (the title was kept out back when the image was a real alert; Mev approved the mock with OK Computer as the product), and it left out the image's stock warning, the thing the bullet above describes. It now names "Radiohead's OK Computer on vinyl" and "a warning that the variant reads as available whether or not stock exists and checkout may still refuse". "Made-up" stays in the caption only, so a screen reader doesn't hear it twice.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 9, accessibility 9, performance 8, code 8, reach-out 8; the alt better. Adopted before commit: my first version, "The alert lets you watch it every 15 seconds instead of 30.", dropped "one of encore's tools", so it read as if the alert itself switched the listing to 15 seconds (and the sample alert has no such button); the reviewer's fix ("with one of encore's 15-second tools instead of the 30-second poll") put "30-second poll." alone on a fourth line at 1440, so the shipped sentence keeps the tools and drops the comparison (the first bullet already says 30 seconds). Also from it: "made-up listing" was in the alt and the caption (fixed above). Not taken: "Variants that don't track stock" is Shopify jargon to a recruiter (the bullet is for engineers, and Mev's facts use the term).
- Verified: lint, typecheck, build, unit tests (56) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, crops of the entry at 1440 and the bullet at 390. Dash check clean.
- GitHub's `check` passed on `e484cc6` (Cycle 335).

## Cycle 336 · 2026-12-16 01:58 · axe-core runs in the smoke test

- Item: backlog 21 (from Cycle 327). Engineering only, after three visible cycles (Mev's 1 in 4). Commit `b5c8402` on `loop`.
- `scripts/smoke.mjs`: one check per prerendered page (/, /404, /writing, both posts) loads it at 1440 and 390 in light and dark, waits for hydration, injects axe-core, and fails on any violation, listing width, theme, rule, and the elements. Contrast axe can't compute (text over the rail's, code blocks', and drawings' pseudo-elements) comes back "incomplete" and doesn't fail; Cycle 327 measured those by hand. `axe-core` is a dev dependency at ^4.14.1, the version the lockfile already held through `eslint-plugin-jsx-a11y`, so the lockfile only gains the direct entry. README's smoke paragraph says so.
- Checked that it can fail: a nameless `<button>` planted in `build/index.html` failed the check with `button-name: body > button[type="button"]` at each width and theme; the build was restored after. The smoke test takes about 50 seconds locally now.
- No reviewer: no visible change. Lint, typecheck, build, unit tests (56) and smoke pass with no warnings; all five pages have no violations. Screenshots of / and /writing for history. Dash check clean.
- GitHub's `check` passed on `b5c8402` (Cycle 336), with the axe checks running in CI.

## Cycle 337 · 2026-12-16 02:02 · width audit between phone and desktop

- Nothing visible was left that doesn't wait on Mev (Cycle 333's critique and the three reviews since were acted on or weighed), and Cycle 336 was engineering, so this cycle checked the widths this run's screenshots skipped: /, and both posts at 768, 1024, 1199, and 1200 (the rail's breakpoint) in both themes, with a check for anything past either edge of the viewport. Nothing pushed to `loop`.
- No sideways scroll and no element past an edge at any of the 24 loads. Looked at / at 768 and 1199 and the posts at 768: the hero, Work (with the fork drawing), and Projects lay out as at 390 and 1440, with the stops hanging in the gutter at 768 and the rail starting at 1200.
- Nothing for the backlog.

## Cycle 338 · 2026-12-16 02:04 · the printed home page

- Item: found by a print audit (the home page saved as a Letter PDF from Chromium, from dark mode): 7 pages, readable in the light palette, but the two Copy links and the "Write a message" button printed though they do nothing on paper, "Contact" sat alone at the foot of page 6 with its content on page 7, and GitHub and LinkedIn printed as bare words. Commit `c809599` on `loop`. Print only: the screen is pixel-identical (/, /writing at 1440 and 390, both themes, compared with Cycle 336's shots).
- `index.css` print: `.js-only` controls (Copy, the theme toggle) don't print; h1 to h4 get `break-after: avoid`. `Hero.css` print: the email's grid becomes a block, so the hidden Copy leaves no gap before Resume. `Contact.css` print: the resume and profiles stack one to a line without underlines and print their addresses (`attr(href)`, and `https://mevcaus.dev/resume.pdf` for the relative resume link); the form row (`contact-form-row`, a new class in `Contact.tsx`) doesn't print. Still 7 pages, and Contact now prints whole on the last one.
- Review (fresh agent, on the first version): 10-second 8, depth 8, taste 7, copy 8, craft 7, accessibility 8, performance 9, code 7, reach-out 8, "better". Adopted before commit: the hidden Copy left an 85px gap after the email (fixed in `Hero.css`); the printed address was a flex item inside the link, so the link's underline ran under it in two pieces (the links are now inline with no underline); LinkedIn wrapped alone (stacked); "Resume (PDF)" printed with no address (it gets the site's); h4 labels like "What I'd change" weren't kept with their text (added). Not taken: printing the addresses in the hero on page 1 too (it would crowd the first thing a recruiter reads; Contact has them).
- Verified: lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors; printed pages 1 and 7 checked after the fixes. Dash check clean.

## Cycle 339 · 2026-12-16 02:10 · print audit of the posts

- After Cycle 338 fixed the printed home page, this cycle printed both posts the same way (Letter, Chromium, from dark mode). Nothing pushed to `loop`.
- The Truckstop post is 2 pages, the JavaDropbox post 6. Both read well: the aside (date, the ask, the repo) stacks above the text, the route folds into its two rows at print width, the fork drawing stays whole, code wraps inside its boxes, and the closing ask keeps the email. The one flaw: the JavaDropbox post's `populateNodeMetadata` block starts at the foot of page 4 and ends on page 5 (backlog, low; one print rule, so batch it with the next print or post change).

## Cycle 340 · 2026-12-16 02:12 · forced colors and reduced motion

- An audit of what this run hadn't looked at: / and the Truckstop post at 1440 in Chromium's forced colors (Windows high contrast) with reduced motion, from both dark and light systems. Nothing pushed to `loop`.
- Links take the system link color, the email button keeps an outline (no fill), the page rail, section stops, bullets, hairlines, and the route stay visible, and inline code stays readable without its tint. With reduced motion the route's dot already fills the last stop (Angular) on load. Nothing for the backlog.
- GitHub's `check` passed on `c809599` (Cycle 338).
- Tried backlog 5 (the old redirects on a Cloudflare preview) with WebFetch at 02:13; it asked for an approval nobody was there to give and timed out at 02:18, too close to the deadline for another cycle.
- Run ended after cycles 333 to 340 (started 01:32, deadline 02:22). The add_repo tool wasn't in this session, so the run used the existing clone. Pushed to `loop`: 333 (both public repos lead Projects: JavaDropbox, GoProxy, support assistant, encore), 334 (GoProxy ends on its own "Code on GitHub", with a screen reader name per project, and its "What I'd change" says the next backend gets the traffic), 335 (encore's stock bullet a line shorter, and the sample alert's alt names the record and the stock warning), 336 (axe-core in the smoke test, engineering), 338 (the printed home page: no Copy or form, headings kept with their content, Contact's links with addresses). 337, 339, and 340 were audits with nothing to fix on screen: widths 768 to 1200, the posts in print (one code block splits across pages, backlog), and forced colors with reduced motion. Every `check` passed. No new questions. Next: `text-wrap: pretty` instead of hand-placed no-break spaces (backlog 1, engineering; allowed now, since 336 was the last engineering cycle).

## Cycle 341 · 2026-12-16 02:46 · CSS keeps last words company, not no-break spaces

- Run started 02:32 (deadline 03:22). The add_repo tool wasn't in this session, so the run used the existing clone. `main` is already in `loop`. No new answers in QUESTIONS.md.
- Item: backlog 1 (`text-wrap: pretty` instead of hand-placed no-break spaces). Commit `877507f` on `loop`.
- Measured first: every p, li, dd, heading, and caption on /, /writing, both posts, and /404 at 12 widths from 320 to 1440 (Playwright Ranges). 64 of them ended on one lone word, most in the JavaDropbox post, though `.post-body > p` already had `pretty`. The reason: Chromium skips `pretty` on any paragraph holding an inline box with `box-decoration-break: clone`, and every inline code had it.
- `index.css` now sets wrapping once: h1 to h4 `balance`, p, li, dd, figcaption `pretty` (the copies in Work.css and WritingPost.css are gone; labels and links in narrow columns still balance). `InlineText.css` clones only code that can wrap. `InlineText.tsx`: code up to 24 characters stays whole even with a dot (`sync.RWMutex` broke after its dot, so the GoProxy bullet couldn't use `pretty`). Data files drop the no-break spaces that only held a last word ("end to end", "about a month", "didn't ship", "source of truth", "college student", "the US", "15-second tools", "database decides", "requests merged") and keep the ones binding a number or name ("6 weeks", "200 ms", "early 2027", "Sonnet 5", the post title's "End to End").
- After: 1 lone word left ("Testcontainers." at 320, a long word), and no block changed its line count.
- Review (fresh agent): 10-second 9, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 8, code 8, reach-out 8; no regression, no rule broken; it reproduced the `clone` finding at 201 widths. Adopted before commit: `contact.ts` and the new `index.css` comment said things no longer true (the "the US" binding, "in one place", "only number and unit"), and `breakAfterDots` ran for code that renders whole. Not taken: `pretty` makes some right edges uneven (it only moves words near a paragraph's end in Chromium; the old Work.css note was about that, but a lone last word reads worse); Safari applies `pretty` to the whole paragraph, so line counts there are unmeasured (added to the WebKit backlog item); the JavaDropbox post's voice (Mev's text).
- Verified: lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors, also with the unwrapped headless shell (text width). Screenshots of /, /writing, and the JavaDropbox post at 1440 and 390 in both themes. Dash check clean.

## Cycle 342 · 2026-12-16 02:58 · home Writing lists posts by title and date

- Item: a critique pass first (the backlog's visible items all wait on Mev or on "another look"). A fresh critic scored the `877507f` build as a recruiter and a senior engineer: 10-second 8, depth 7, taste 7, copy 7, craft 9, accessibility 9, performance 9, code 8, reach-out 8. Its five: (1) the Truckstop entry reads small ("a phone field", "about 6 weeks", "about 5 merge requests"); its fix, "passes through eight systems" in Work, goes against Mev's Dec 15 note, and the numbers wait on question 34; (2) the join reads as hide-or-keep with no index or flag tried (question 42 asks); (3) the JavaDropbox update leaves the post's own catch open: with the database deciding, what happens when the row write fails (new question 47); (4) "one of encore's 15-second tools" is jargon, and "hardened" (Mev said leave it; new question 48 for the tools); (5) the support assistant's scrub can't catch names (new question 46). It also said the join and the source-of-truth story each appear three times on the home page, so the site reads like it has two stories: the second look backlog item 19 waited for.
- Commit `087a6c5` on `loop`: the home page's Writing rows show title and date only (`PostRow` gained `showDescription`, default true; `Writing.tsx` passes false and says why). /writing and the meta descriptions keep the summaries. Both posts are still linked from their entries with labels that say what each covers.
- Review (fresh agent): 10-second 8, depth 9, taste 8, copy 8, craft 9, accessibility 9, performance 9, code 8, reach-out 8; a little better for the recruiter (shorter, quicker to scan), better for the engineer; no regression, no rule broken. Adopted before commit: the prop was `description` beside the string `post.description` (now `showDescription`), and the reason belongs in `Writing.tsx`, not the shared row; `Contact.tsx` still said a no-break space kept "truth." company (Cycle 341 removed it). Not taken now (backlog): Contact's ask still names the same two stories; "four designs" no longer appears on the home page.
- Verified: lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, and the Writing section before and after at 1440 and 390 in both themes. Dash check clean.

## Cycle 343 · 2026-12-16 03:04 · Contact's ask points at the 403 bug

- Item: backlog 1 (from the Cycle 342 review). Commit `fffa5c0` on `loop`.
- `Contact.tsx`: the closing sentence was "You can also ask me about the join we didn't ship at Truckstop, or why JavaDropbox moved its source of truth.", the source of truth story's third telling on the home page. Its second half now points at the CSRF bug the JavaDropbox entry tells once: "or why every POST in JavaDropbox failed with 403." The join stays (Mev's best decision story). The sentence is its own paragraph under the hiring line, so the recruiter's part ends on "Write if you're hiring for one." and the hook reads as an invitation.
- Review (fresh agent, on the one-paragraph version): 10-second 9, depth 8, taste 8, copy 8, craft 9, accessibility 8, performance 9, code 8, reach-out 8; better for the engineer, the same for the recruiter, no rule broken. Adopted: the split into two paragraphs, and a shorter comment (the history is in the commit). Not taken: "returned 403" for "failed with 403" (the entry says "failing with 403", so the ask echoes it).
- Verified: lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, and Contact at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `087a6c5` (Cycle 342).

## Cycle 344 · 2026-12-16 03:08 · posts print each code block whole

- Item: the print backlog item (from the Cycle 339 audit), done alone since no other print or post change was coming. Print only, so it counts as engineering (Cycles 341 to 343 were visible). Commit `e2541b0` on `loop`.
- Skipped backlog 1 ("four designs" in the JavaDropbox write-up link) by its own test: "Write-up: the four designs I ruled out, the one I built, and what replaced it" can't fit one line at 390, and the current label keeps "its gaps". Removed from the backlog.
- `WritingPost.css` print: `.post-code` gets `break-inside: avoid`, and a paragraph right before a code block (`.post-body > p:has(+ .post-code)`) gets `break-after: avoid`, so "The branching lives in one method:" moves to the next page with its block. The JavaDropbox post prints on 7 Letter pages (was 6, with `populateNodeMetadata` split across pages 4 and 5); every block is whole and next to its intro. The Truckstop post is still 2 pages, the home page 7.
- No reviewer: no change on screen (the post at 1440 is pixel-identical to Cycle 341's). Lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors; screenshots of /, /writing, and the JavaDropbox post for history. Dash check clean.
- GitHub's `check` passed on `fffa5c0` (Cycle 343).

## Cycle 345 · 2026-12-16 03:11 · width sweep after this run's changes

- An audit after Cycles 341 to 344 changed wrapping, the home Writing rows, and Contact: /, /writing, both posts, and /404 at 280, 320, 360, 768, 1024, 1199, 1200, and 1440 in both themes (80 loads), checking `scrollWidth` and any element past either edge. Nothing pushed to `loop`.
- No page scrolls sideways at any width. The one flag is the JavaDropbox post at 280, where a code line runs past the screen inside its box; the box scrolls (`overflow-x: auto`), and the build from before this run shows the same, so it's by design. Looked at the title-only Writing rows and Contact's two paragraphs at 768 and 1200: both lay out like 390 and 1440.
- Nothing for the backlog.

## Cycle 346 · 2026-12-16 03:12 · /404 and /writing after the wrap rules

- An audit of the two pages this run's screenshots skipped, after Cycle 341 moved `balance` and `pretty` into one global rule: /404 and /writing at 1440 and 390 in both themes. Nothing pushed to `loop`.
- /404's heading, line, links, and post list read as before; /writing keeps its summaries (only the home page dropped them in Cycle 342), each ending on two or more words, and its closing ask keeps the email. No console errors. Nothing for the backlog.

## Cycle 347 · 2026-12-16 03:18 · the support assistant's summary says what it is and how big

- Item: a short critique pass of Projects (nothing unblocked was left in the backlog). A fresh critic's one change: the support assistant, the only project with real users at a real employer, had the vaguest summary ("An assistant that answers help desk questions from past tickets and KB articles."), while the other three show scale. Commit `76c6991` on `loop`.
- `projects.ts`: the summary is "A RAG assistant that answers help desk questions from KB articles and 20,000+ ServiceNow tickets." (RAG was in the stack line and the Work entry; the count was in the first bullet), and the first bullet starts "I exported the tickets", so the number appears once. 3 lines at 320 and 390, 2 at 1440, each ending on two words.
- Review (fresh agent, on "from 20,000+ past ServiceNow tickets and KB articles"): 10-second 8, depth 8, taste 8, copy 8, craft 8, accessibility 8, performance 9, code 9, reach-out 7; better for both readers, no rule broken. Adopted: the count could read as covering the KB articles too (the articles now come first), and "past" was padding.
- Verified: lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, and the entry at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `e2541b0` (Cycle 344).
- GitHub's `check` passed on `76c6991` (Cycle 347).
- Run ended after cycles 341 to 347 (started 02:32, deadline 03:22; Cycle 347's check passed at 03:19, too close to the deadline for another full cycle). The add_repo tool wasn't in this session, so the run used the existing clone. Pushed to `loop`: 341 (one global wrap rule; Chromium skips `pretty` on paragraphs holding a cloned inline box, so only code that can wrap is cloned now; lone last words across 12 widths went from 64 to 1, and the no-break spaces that only held a last word are gone), 342 (the home Writing rows show title and date only, since the entries above tell both stories), 343 (Contact's ask points at the JavaDropbox 403 bug instead of repeating the source of truth story, in its own paragraph), 344 (posts print each code block whole, with its intro sentence; print only), 347 (the support assistant's summary names RAG and the 20,000+ tickets). 345 and 346 were audits with nothing to fix (a width sweep of every page, and /404 and /writing). Every `check` passed. New questions 46 to 48 (names in the scrub, a failed row write after the JavaDropbox redesign, encore's 15-second tools). Next: the backlog's unblocked items are all low or "only if a later look agrees", so the next run should start with a critique pass; the WebKit check (backlog 2) needs a run with WebKit.

## Cycle 348 · 2026-12-16 03:45 · the hero names my own backend stack

- Run started 03:32 (deadline 04:22). The add_repo tool wasn't in this session, so the run used the existing clone. `main` is unchanged (`90edf55`, already in `loop`). No new answers in QUESTIONS.md.
- Item: the backlog's unblocked items were low or conditional, so a fresh agent critiqued the `loop` build (`76c6991`) as a recruiter and a senior engineer: 10-second 8/7, depth 7/6, taste 7, copy 7/6, craft 8, accessibility 9, performance 9/8, code 8, reach-out 8/6. Its three: (1) the hero asks for a backend role but names only Salesforce, Kafka, Angular, and .NET, so his own backend stack (Java, Spring Boot, PostgreSQL, Go) never shows above the fold (this cycle); (2) rewrite Work's Truckstop lead as "shipped ... in about 6 weeks" with the rollout order as the point (not taken: what the 6 weeks measured waits on question 34); (3) the JavaDropbox update moves to the design the post ruled out without saying so (not taken: Mev approved that text word for word, and question 44 asks him for the why). Also: "C" in the Languages line has nothing on the page behind it (backlog, low).
- `hero.ts`: the proof paragraph gains a last sentence, "In my own projects I build backends in Java with Spring Boot and PostgreSQL, and in Go.", so a recruiter matching keywords sees his stack, and the paragraph leads straight into "A new grad backend or full-stack role". The Truckstop sentences keep Mev's Dec 15 wording and come first. At 390x844 the profile links end at 679px (was 627); at 1440x900 the email row ends at 506px; 320x568 was already below the fold.
- Review (fresh agent, on the version with the sentence first): 10-second 8, depth 8, taste 7, copy 7, craft 8, accessibility 8, performance 8, code 8, reach-out 7; better for the recruiter, the same for the engineer, no rule broken. Adopted: with the sentence first, a reader couldn't tell whether the Java and Go were Truckstop work ("In my own projects" now says), and the shipped feature fell to the paragraph's last line (Truckstop goes first again). Not taken: "the Angular UI" to "the UI" (Mev's own example wording in his Dec 15 note). Noted: Copy sits close to the email button at 1440 (Cycle 243 placed it there on purpose; backlog, low).
- Verified: lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes; hero fold measured at 320, 360, 390, 768, and 1440. Dash check clean.
- GitHub's `check` passed on `f032574` (Cycle 348).

## Cycle 349 · 2026-12-16 03:56 · Database first gets its own story in Work

- Item: a second critique pass (a fresh agent as a backend hiring manager skimming 30 portfolios and a senior engineer on a phone, on `f032574`). Its two: (1) give the shipped feature's rollout its own labeled story in the Truckstop entry, the way the join has one, with the full reason the order is safe (this cycle; it is also backlog item 6's "if a later critique agrees", so that item is done); (2) move the economics, Hack Reactor, and Boise State path into the hero lead (not taken: Mev said his story is low priority, and the hero is his Dec 15 shape). Commit `2bd06bb` on `loop`.
- `experience.ts`: the Truckstop lead paragraph keeps the feature, the 6 weeks, the bug fixes, and the merge requests. The rollout becomes a story titled like its section in the post, "Database first": "I made sure every database had the field before anything sent it, because a transaction fails if it has a field the database doesn't expect. Writes that leave the field out still work, since the database defaults it to null." (Mev's answer to question 26; the null default was only in the post.) At 1440x900 the bold label sits at the fold.
- Review (fresh agent): 10-second 8, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 9, code 8, reach-out 7; a little better for the recruiter, better for the engineer, no rule broken. Adopted: the code comment explained the critique instead of the rule. Not taken: "The feature I shipped end to end was" (the hero already says "end to end"); renaming "Database first" in the post and here because .NET readers know EF's "Database First" (backlog, low); the no-break space in "6 weeks" leaving a short first line at 1440 (a number and its unit stay together).
- Verified: lint, typecheck, build, unit tests (56) and smoke (with axe) pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, and the Truckstop entry at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `2bd06bb` (Cycle 349).
- Width audit of this run's two copy changes (the hero's proof and the Truckstop entry's lead and both stories) at 280, 320, 360, 390, 414, 600, 768, 1024, 1199, 1200, 1280, and 1440: every last line has at least two words ("and in Go." at 768 and up keeps the whole sentence on one line).

## Cycle 350 · 2026-12-16 04:00 · a test keeps the ask the same outside the app

- Item: backlog 14 (one phrase for the ask outside the app), engineering only (Cycles 348 and 349 were visible). Commit `9b84d02` on `loop`.
- `contact.ts` exports `ROLE_PHRASE` (the role and where, no sentence around it). New `src/data/contact.test.ts` reads `index.html` (description, og:description, twitter:description, both image alts, and the JSON-LD description), the link preview's lead in `scripts/og-image.html`, and README.md, and fails if any stops saying the phrase (tags dropped, no-break spaces read as spaces). Checked that it catches drift: "anywhere in the U.S." in the README and "in 2027" in og:description each fail it. The comment in `contact.ts` now points at the test instead of "keep them in step".
- No reviewer: nothing on the page changed. Lint, typecheck, build, unit tests (59, was 56) and smoke (with axe) pass with no warnings, no console errors; screenshots of / and /writing for history. Dash check clean.
- GitHub's `check` passed on `9b84d02` (Cycle 350).

## Cycle 351 · 2026-12-16 04:05 · the link preview names my backend stack

- Item: from Cycle 348's change. A recruiter often sees the link preview in LinkedIn or Slack before the page, and it named no stack. Commit `c04bfc8` on `loop`.
- `scripts/og-image.html`: a mono line, "Java, Spring Boot, PostgreSQL, Go", 28px under the lead in `#4a4f57` (the mark's and email's gray), joined with commas like every stack line on the site. Re-rendered `public/og-image.png` (27 KB, was 24 KB). `index.html`: `?v=4` to `?v=5` on og:image and twitter:image so LinkedIn and Slack fetch it again, and both image alts add "Java, Spring Boot, PostgreSQL, Go." after the ask (the new `contact.test.ts` still passes on them).
- Review (fresh agent, on the first version): 10-second 8, depth 6, taste 8, copy 8, craft 8, accessibility 8, performance 9, code 9, reach-out 7; better for the recruiter (searchable words, and it fills the empty band above the hairline), the same for the engineer, no rule broken. Adopted: `#62666f` was the card's faintest gray at about 11px when shown 500px wide (now `#4a4f57`), and 24px left the line closer to the lead than to the hairline (now 28px, about even). Not taken: adding React (the line matches the hero's backend sentence); the stack in og:description (it would push the description well past what previews show; backlog, low).
- Verified: lint, typecheck, build, unit tests (59) and smoke (with axe) pass with no warnings, no console errors; the card at 1200x630 and at 500px wide, before and after; screenshots of / and /writing for history. Dash check clean (src, public, index.html, and the card's HTML).
- GitHub's `check` passed on `c04bfc8` (Cycle 351).

## Cycle 352 · 2026-12-16 04:09 · critique of the JavaDropbox post and the 404 page

- Item: a critique pass of the two pages this run's critics hadn't looked at (a fresh agent as a senior engineer landing on the JavaDropbox post from a link on a phone, and a recruiter who mistyped a URL). Nothing pushed to `loop`.
- The post: "nothing worth a commit" (dek, update link, repo, ask, then readable code at 390; the end has the ask, repo, Read next, and the footer).
- The 404 page: its one suggestion was a "Resume (PDF)" link between Home and the email. Built and screenshotted it, then reverted before committing: the page is short, so the footer's "Resume (PDF)" already shows on the first screen at 390x844 (y about 790) and 1440x900, and the header has Resume at 1440, so the link would show two or three times on one screen. The critic's reason (the footer is a screen away on phones) didn't hold once measured.
- Run ended after cycles 348 to 352 (started 03:32, deadline 04:22; ended at 04:09 with no visible item left that a critic or measurement supported, and the next engineering-only cycle would break Mev's 1 in 4 rule). The add_repo tool wasn't in this session, so the run used the existing clone. Pushed to `loop`: 348 (the hero names my own backend stack, after the Truckstop proof and right above the role), 349 (the Truckstop entry gives "Database first" its own labeled story with the null default, before the join), 350 (a unit test fails if the meta tags, link preview, or README stop asking for the same role; engineering), 351 (the link preview image adds "Java, Spring Boot, PostgreSQL, Go"; `?v=5`). 352 was a critique of the JavaDropbox post and the 404 page with nothing worth shipping. Every `check` passed. DIRECTION.md's hero line updated. New question 49 (the path in the hero). Next: the unblocked backlog is low or conditional, so the next run should start with a critique pass of the Projects section as a senior engineer; most real depth waits on questions 34, 38, 42, 43, and 47.

## Cycle 353 · 2026-12-16 04:45 · JavaDropbox leads with how it works today

- Run started 04:32 (deadline 05:22). The add_repo tool wasn't in this session, so the run used the existing clone. `main` is already in `loop` (deepening the shallow fetch found `90edf55`). No new answers in QUESTIONS.md.
- Item: a critique pass first (the backlog's unblocked items are all conditional or low), with a fresh agent as a senior engineer reading Projects and a recruiter on a phone. Its top pick for the engineer: JavaDropbox, the first project, opened with a reversal ("I first made the filesystem the source of truth... I've since moved...") whose colon credited the switch with the one-query tree. Commit `c105565` on `loop`.
- `projects.ts`: JavaDropbox's first bullet now states the current design, "I made PostgreSQL the list of what exists. The file tree is one query instead of one per file, and deleting a folder removes the metadata and versions of everything inside it." (Mev's Q23 wording). Storage and the crash cleanup keep their own bullet. "What I gave up" now holds the history: "My first design made the filesystem the source of truth, so files copied into an account's folder outside the app showed up on their own. Now those files wait until an admin runs an import."
- The critic also flagged that the public repo's `loop` history is mostly commits by Claude, while the footer said "Built by Mev Causevic" and Projects closed with "More on GitHub, including this site's code". Both lines were added by the loop, not on `main`, and Mev said to add nothing about who built the site (question 27), so they now make no claim either way: the footer says "Built with React and TypeScript, hosted on Cloudflare Pages." (DIRECTION.md's footer spec), and the closing link says "More projects on GitHub". The footer's "Source on GitHub" stays. Easy to put back if Mev wants his name there.
- Review (fresh agent, on the first version): 10-second 9, depth 8, taste 8, copy 8, craft 9, accessibility 8, performance 9, code 8, reach-out 8; slightly better for both, no rule broken, nothing invented. Adopted: the merged bullet had lost the "I" and the before and after ("one query instead of one per file"), and packed four claims into six lines on a phone (split back into two bullets); "This one gives that up" had no clear referent; "More on GitHub" alone said nothing in a list of links. Not taken: "I gave that up for the one-query tree and clean deletes" (a reason for the switch is question 44's, Mev's to give).
- Verified: lint, typecheck, build, unit tests (59) and smoke (with axe) pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus the JavaDropbox entry and the footer at both widths in both themes. Dash check clean.
- GitHub's `check` passed on `c105565`.

## Cycle 354 · 2026-12-16 04:50 · Work shows the support assistant's users

- Item: from the Cycle 353 critique (recruiter): "About 20 users" was gray mono text in Projects' left column, about six phone screens down, while the Boise State Work entry, where a recruiter looks for impact, was one sentence with no number. A new angle on backlog 18: move the number rather than repeat it. Commit `241398f` on `loop`.
- `experience.ts`: the Boise State entry is now "I built our RAG support assistant on my own in about a month. About 20 coworkers use it." `projects.ts`: the support assistant's left column shows "20,000+ tickets indexed" instead of "About 20 users", and the summary says "past ServiceNow tickets" so the count shows once. "What I'd change" now says "It also has no usage metrics. I know about 20 coworkers use it, but not which answers helped." (Mev's Dec 14 wording; each entry gets read on its own from a #link).
- Review (fresh agent, on the first version): 10-second 9, depth 8, taste 7, copy 8, craft 8, accessibility 8, performance 8, code 7, reach-out 7; better for the recruiter, the same to slightly worse for the engineer until the note got its number back. Adopted: "20,000+ tickets" alone could read as tickets Mev closed (now "indexed"); "roughly how many coworkers" read as hedging once the number left the entry; a comment tying `projects.ts` to Work's wording would go stale (cut). "20,000+ tickets indexed" stays on one line of the 200px column at 1440 and 1200 in the unwrapped headless shell.
- Verified: lint, typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus both changed entries at both widths in both themes. Dash check clean.
- New: question 50 (where GoProxy's design came from), backlog 24 to 26 from the critique; backlog 22 ("Database first") is next, since the critic agreed with the Cycle 349 review.
- GitHub's `check` passed on `241398f` (Cycle 354).

## Cycle 355 · 2026-12-16 04:57 · "Database first" is now "Add the field, then send it"

- Item: backlog 22. The Cycle 349 review said .NET readers know Entity Framework's "Database First" (generating models from an existing database), so the label under a .NET job could mislead; the Cycle 353 critic agreed. Commit `6bf9a60` on `loop`.
- `experience.ts` and `posts.ts`: the Truckstop story's label in Work and its section heading in the post are now "Add the field, then send it" (identical, as before). No anchors or links pointed at the old heading.
- Review (fresh agent, as a senior .NET engineer and a recruiter, on "Databases before senders" first): 10-second 8, depth 8, taste 8, copy 7, craft 9, accessibility 8, performance 9, code 8, reach-out 7; better for the engineer, the same for the recruiter, no rule broken. Adopted: "senders" isn't a standard term; its "Add the field, then send it" uses the body's own words and names the order. Noted: the two labels were kept in step by hand (Cycle 356).
- Verified: lint, typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes, plus the Truckstop entry at both widths in both themes. Dash check clean.
- GitHub's `check` passed on `6bf9a60`.

## Cycle 356 · 2026-12-16 05:02 · a smoke check keeps Work's story labels and post headings the same

- Item: from the Cycle 355 review, engineering only (353 to 355 were visible). Commit `2e87831` on `loop`.
- `scripts/smoke.mjs`: a new check reads each Work entry that has both stories and a write-up link, opens that post, and fails if a story's label isn't one of the post's h2 headings. `posts.ts` can't be imported by the unit tests (its code snippets load through Vite), so it runs on the built pages. Checked that it catches drift: renaming only the post's heading fails it with the label, the post, and the headings it found. `experience.ts`'s comment now points at the check.
- No reviewer: nothing on the page changed. Lint, typecheck, build, unit tests (59) and smoke (now with this check) pass with no warnings, no console errors; screenshots of / and /writing for history. Dash check clean (src, public, scripts, index.html).
- GitHub's `check` passed on `2e87831` (Cycle 356).

## Cycle 357 · 2026-12-16 05:06 · two clearer lines in the Truckstop post

- Item: a quick critique of the Truckstop post on a phone (a fresh agent as a recruiter arriving from a link and a senior engineer), since Cycle 355 renamed its section. Its two, batched into one cycle. Commit `c8f75ce` on `loop`.
- `postIndex.ts`: the post's description (its subtitle, the /writing summary, the meta and link preview description) opened with "The phone field I shipped...", as if a reader from a link already knew which field. It's now "A new phone field I shipped to production, every system it passes through, and the join we didn't ship."
- `posts.ts`: in "Add the field, then send it", "A transaction that sends a database a field it doesn't expect fails." made readers go back; it's now "If a database gets a field it doesn't expect, the transaction fails."
- Review (fresh agent): copy 8, depth 7; both edits better, no rule broken, no meaning changed ("new" matches the body's "one new field"). Not taken: "the write fails" so the noun matches the next sentence's "A write" ("transaction" is Mev's own word in his question 26 answer).
- Verified: lint, typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors; the new description is in the built post and /writing; screenshots of /, /writing, and the post at 1440 and 390 in both themes. Dash check clean.
- GitHub's `check` passed on `c8f75ce` (Cycle 357).

## Cycle 358 · 2026-12-16 05:10 · the Truckstop entry stands on its own

- Item: a quick critique of the hero and Work on a phone (a fresh agent as a recruiter). A reader who taps Work in the nav met "The feature I shipped was...", which points back to the hero's "I've shipped a feature". Commit `9b3cd7a` on `loop`.
- `experience.ts`: the Truckstop paragraph now opens "I shipped a new phone field on customer accounts to production." The rest is unchanged. Not taken: the critic's "I shipped a feature to production end to end: ..." (Cycles 349 and 340 kept "end to end" to the hero and the post title).
- Review (fresh agent): copy 8; better for both, no rule broken, nothing invented. Not taken: dropping "to production" (it repeats the hero a little, but Work is where a recruiter checks for production code, and the entry should say it without the hero).
- Verified: lint, typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus the Truckstop entry at both widths in both themes. Dash check clean.
- GitHub's `check` passed on `9b3cd7a` (Cycle 358).

## Cycle 359 · 2026-12-16 05:12 · JavaDropbox says where files live in plain words

- Item: a quick critique of Projects on a phone (a fresh agent as a senior engineer). "Files live in the serving directory or S3" used a name from inside the code that a reader can't place, right under the summary. Commit `2f16b56` on `loop`.
- `projects.ts`: the bullet now reads "Files live in a folder on the server or in S3, and on startup the app cleans up what a crash leaves behind." Not taken: the critic's "on local disk" (Mev's post says that folder can also be a mounted drive).
- Review (fresh agent): copy 8; better, no rule broken, same meaning, and "a folder" now matches "an account's folder" in What I gave up. Noted, not changed: "or" could read as per file rather than a setting (too small to act on).
- Verified: lint, typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus the JavaDropbox entry at both widths in both themes. Dash check clean.
- Run ended after cycles 353 to 359 (started 04:32, deadline 05:22). Started with a critique pass (fresh agents as a senior engineer on Projects and a recruiter on a phone), since the backlog's unblocked items were all conditional. Pushed to `loop`: 353 (JavaDropbox leads with its current design, the first design moves to What I gave up; the footer and the Projects GitHub link no longer say who built the site), 354 (Work says about 20 coworkers use the support assistant; Projects shows 20,000+ tickets indexed), 355 ("Database first" is now "Add the field, then send it"), 356 (a smoke check keeps Work's story labels and post headings the same; engineering), 357 (two clearer lines in the Truckstop post), 358 (the Truckstop entry opens "I shipped a new phone field on customer accounts to production"), 359 (JavaDropbox's storage in plain words). New question 50 (where GoProxy's design came from); backlog 24 to 26. Next: the unblocked backlog is low or conditional again, so start with a critique pass (the encore entry and the Contact section haven't had a phone look this run); most real depth still waits on questions 34, 38, 42, 43, 47, and 50.
- GitHub's `check` passed on `2f16b56` (Cycle 359).

## Cycle 360 · 2026-12-16 05:44 · encore's 15-second tools and rebuild note in plain words

- Run started 05:32 (deadline 06:22). The add_repo tool wasn't in this session, so the run used the existing clone. `main` is already in `loop` (GitHub's compare: `loop` is 302 ahead, 0 behind). No new answers in QUESTIONS.md.
- Item: a critique pass first (the unblocked backlog is all low or conditional), with a fresh agent as a recruiter on a phone and a senior engineer, on the encore entry and Contact (Cycle 359's suggestion). Scores: 10-second 8, depth 7, taste 8, copy 7, craft 9, accessibility 9, performance 9, code 9, reach-out 8. Contact: "nothing worth changing". Its three for encore: (1) "one of encore's 15-second tools" is undefined and seems to clash with the 30-second poll (this cycle); (2) the hosting bullet lists tools and says "hardened" without settings (not taken: Mev said to leave that line until he can check, question 21; its "deploys aren't automated yet" was an inference); (3) the note puts the business plan before the engineering (this cycle, softened by the review). Commit `6878b56` on `loop`.
- `projects.ts`: the bullet now ends "The alert lets you watch that listing more closely with one of encore's tools that check it every 15 seconds." (Mev's Dec 15 "watch it more closely with one of encore's track-every-15-seconds tools"; "more closely" says it's a step up from the 30-second poll). The note is now "I'm rebuilding it to be self-serve, with automated deploys and encrypted nightly off-site database backups through GitHub Actions. It was built for one Discord server. After the rebuild, you add the bot to your own server, pay, and set up tracking yourself."
- Review (fresh agent, on the first version): 10-second 7, depth 8, taste 8, copy 7, craft 8, accessibility 8, performance 8, code 9, reach-out 7; the bullet better, the note's first reorder a bit worse as copy. Adopted: "I'm rebuilding it with automated deploys..." made the plumbing sound like the reason for the rebuild (self-serve is the reason, so it's back in the first sentence), and the 28-word second sentence is now two; "track" meant Shopify's inventory tracking and encore's watching in one bullet ("check it" now), and "watch it" had an unclear "it". Noted, not changed: `text-wrap: pretty` leaves the bullet's last lines short at 390 in Chromium (global rule, Cycle 341); the note's database isn't named (not a fact the loop has).
- Question 48 now quotes the new wording; a name for the tools would still help.
- Verified: lint, typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors; screenshots of / and /writing at 1440 and 390 in both themes, plus the encore entry at both widths in both themes. Dash check clean.
- GitHub's `check` passed on `6878b56` (Cycle 360).

## Cycle 361 · 2026-12-16 05:58 · the hero's email row is evenly spaced

- Item: a design critique of the home page (a fresh agent as a product designer who hires engineers and a recruiter on a laptop and a phone, on `6878b56`, judging layout only since copy has had many passes). Scores: 10-second 9, taste 8, craft 8, accessibility 9, reach-out 8. Its three: (1) the hero's action row measured 8px, 42px, 24px, 24px, so Copy hugged the button and then a hole opened before Resume, on the row everyone looks at (this cycle; it is also backlog 21's "if a later look agrees", so that item is done); (2) the section stops read as bullets on phones (backlog 19, now with a second look agreeing); (3) the load board drawing's filled accent dot is the only blue on the page you can't click (backlog 27, new). Commit `e46932d` on `loop`.
- `Hero.css`: `.hero-email` is a flex row with a 12px gap instead of a grid whose second track kept room for "Copied" and "Failed". The gaps are now 12, 24, 24, 24 at every width where the row is one line (1440, 1024, 700); at 390 the email and Copy keep their own line. After a click the three links move over about 13 to 16px for 2 seconds. The print rule that only existed for the grid is gone. With JS off, Copy's empty track no longer leaves a gap either.
- `smoke.mjs`: a new check, "the hero's actions are 12px, then 24px apart", fails on the old CSS ("8px between "mev@mevcaus.dev" and "Copy email address", not 12px"). The failed-copy check no longer asserts Resume stays put; it runs at 861px (the narrowest two-column width) and asserts "Failed" doesn't wrap the row.
- Review (fresh agent): 10-second 9, depth 7, taste 8, copy 8, craft 8, accessibility 9, performance 9, code 8, reach-out 8; better, and the 2-second shift after a click is a fair trade for a row every visitor sees. Adopted: the test's first name ("evenly spaced") didn't match a 12 then 24 assertion; nothing checked the row after a copy any more (the 861px no-wrap check); the CopyButton comment restated the choice instead of the reason ("it's no wider than "Copied", so a failure moves the links no further than a success does").
- Verified: lint, typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors, also with the unwrapped headless shell; screenshots of / and /writing at 1440 and 390 in both themes, the row at 1440, 1024, and 390 in both themes, and Copy focused, idle and copied, in both themes. Dash check clean.
- GitHub's `check` passed on `e46932d` (Cycle 361).

## Cycle 362 · 2026-12-16 06:06 · the load board drawing's top label gets room

- Item: a design critique of the Truckstop post (a fresh agent as a senior engineer arriving from a link, on a laptop and a phone), since this run's other critics judged the home page. Taste 8, craft 8, "nothing that looks like a bug". Its one: the load board fork's top label, "loads with no contact method", sat about 6px above its first circle while the post's route leaves about 12px between each label and its circle, so in the drawing that's meant to match the route it looked jammed. Lesser, not taken: the route's first two labels at 1440 are closer than the others because the end labels align with the text edges (a deliberate tradeoff its code comment explains). Commit `649ae7b` on `loop`.
- `diagrams.ts`: everything under the top label moves down 6px (lines, stops, and labels; the viewBox is 108 tall, was 102), and a comment says why. Measured gap from the label's text to the circle: 11.8px (was about 5.8). Shows in the Truckstop entry in Work and in the post.
- Review (fresh agent): craft and taste 8; better, internal spacing kept (the line is still 50 long, right labels still 4px under their circles, notes 16px under), no overlap or clipping at 390 or 1440 in either theme, the gap to the link after it grows 6px and still reads comfortable. No problems worth fixing.
- Also: backlog 19 (section stops reading as bullets on phones) now has two critics agreeing, but their fix (no stops on phones) runs into Mev's Dec 15 note, so it's question 51 instead.
- Verified: lint (with the diagram fit check), typecheck, build, unit tests (59) and smoke pass with no warnings, no console errors; screenshots of /, /writing, and the Truckstop post at 1440 and 390 in both themes, plus the drawing in Work and the post at both widths in both themes. Dash check clean.
