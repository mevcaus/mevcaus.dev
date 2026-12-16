# Design direction

Written in Cycle 2 (Dec 14, 2026). Every cycle follows this until Mev says otherwise in "Mev's notes". If a cycle changes it, it says why in LOG.md.

## Where the site is now (Cycle 2 baseline)

Scored from screenshots of `loop` at `baf9df7`, 1440x900 and 390x844, both themes.

| Rubric | Score | Why |
| --- | --- | --- |
| 10-second test | 6 | Name and Truckstop are above the fold, but the name takes half the screen, the role he wants is at the end of a four line paragraph, and the only contact path is a small mail icon (at the bottom edge on mobile). |
| Proof of depth | 6 | The bullets are specific (Spring Security's deferred CSRF token, sync/atomic counters, Testcontainers), but they sit in identical cards, so the best decision on the page looks the same as "Fixed bugs in the Angular frontend." |
| Taste | 3 | The default dark portfolio: Inter, an italic serif surname in amber, glow orbs, a noise overlay, a spaced caps "HELLO, I'M MEV", pill tags, a card grid, "Let's talk." Nothing in it is about Mev. |
| Copy | 6 | Mostly plain and specific. Headings are filler ("A bit about me", "Where I've worked", "Technologies I work with"). Contact says January 2027, the hero says early 2027. |
| Craft | 6 | Clean at both sizes. The RAG card has a big empty block. Every section fades in on scroll, so content is invisible until it moves. |
| Accessibility | 5 | Tertiary text (dates, labels, tags) fails AA: 2.4:1 in light, 4.1:1 in dark. |
| Performance | 6 | 69 kB of JS gzipped on Create React App. Three font families, nine files, from Google Fonts. |
| Code quality | 5 | Create React App (deprecated). A 1,772 line App.css. SVG icons built with `React.createElement` inside data files. Decorative divs. |
| Reach-out pull | 5 | Contact sits at the very bottom behind a generic headline. |

## What the best engineer sites do (inspiration only)

Looked at samwho.dev (load balancing), healeycodes.com, jim-nielsen.com, brittanychiang.com, tjll.net, maggieappleton.com, brianlovin.com, danluu.com, and jvns.ca, plus two guides on what hiring managers look for.

- The memorable ones have one idea that is clearly theirs. samwho draws requests moving between servers. Maggie Appleton marks every post with a growth stage. Julia Evans draws comics. A point of view, not a template.
- Achievements are flat facts in first person, no adjectives ("independently verified as the strongest Sokoban solver").
- Text first, one column, very few boxes. Lists instead of card grids.
- Headings are plain nouns or plain sentences.
- Hiring managers want it scannable, proof that matches the resume, and working links to code and live demos.
- brittanychiang.com's layout (dark navy, sticky left column, numbered sections) has been forked thousands of times. The current site is the other common template. Avoid both.

## The direction: follow the data

Mev's best work is about data moving through systems. One phone field crossing eight stops at Truckstop. Requests spread across servers in GoProxy. Files and metadata kept in two places in JavaDropbox. Shopify listings polled every 30 seconds in encore. 20,000+ tickets scrubbed before indexing. The site should look like it was made by someone who thinks that way: a clean technical document, ink on paper, where the only drawings are thin lines with stops that show how data moves.

Plain, precise, a little schematic. It should read like a good design doc, not a landing page.

### Signature detail: the route line

One thin line with small open circles for stops, labeled in mono, tracing the Truckstop feature:

`Salesforce → database → producer → Kafka → consumer → database → GraphQL → Angular`

- Drawn by us in SVG or HTML and CSS. Generic labels only (internal info rule).
- In the hero it stays modest (about 72px tall on desktop) and sits under the text. The sentence about Truckstop carries the proof; the line shows it.
- On load, one accent dot travels the line once (about 2 seconds) and stops at Angular, which fills in. Nothing loops. With `prefers-reduced-motion`, the dot starts at the end.
- Desktop: horizontal across the full frame width (up to 976px, not the 680px text column), so eight 13px labels have room. If two labels would touch, alternate them above and below the line. Mobile (960px and below): folded into two rows that turn at the right edge, like a transit map (changed from a vertical list in Cycle 109, which took about 210px and read as a plain list). The hero shows the label as a small mono caption at every width.
- Caption in mono: "One new field on customer accounts, from Salesforce to the screen." The two numbers (about 6 weeks for the feature, about 5 merge requests merged) are separate facts and go in the Work entry, not the caption.
- Screen readers get the route as an ordered list, not an unlabeled SVG.

### The route is the page, too

The same idea runs down the whole page so it is structure, not decoration. On desktop the left rail carries one continuous 1px `--text-3` line from the hero to the footer, with an open stop at each section heading (Work, Projects, Writing, Contact). The page reads as a route you travel. It is static: no scroll-linked motion. On mobile the rail line is dropped and only the section stops remain, inline with the headings.

### Project diagrams show real structure

No abstract icon set. Each project gets a small labeled diagram of how it actually works, drawn in the same 1.5px line, open stop, and filled dot (about 64px tall, mono labels, every label traced to `src/data/projects.ts`):

- **JavaDropbox:** files on disk and a PostgreSQL metadata table as two parallel lines, the filesystem marked as the source of truth for bytes, PostgreSQL for ownership, versions, and audit.
- **GoProxy:** client to proxy, splitting to three backends, labeled round robin or least connections, with a health check tick on each backend.
- **encore:** a poller hitting Shopify listings every 30 seconds with jitter, a change becoming a Discord alert, and the /health endpoint beside it.
- **Support assistant:** 20,000+ tickets and KB articles, a regex scrub step for personal info, an index, answers. A weekly refresh of the 100 most popular KB articles joins at the index.

Since Cycle 251 the same language draws one decision: with "The join we didn't ship" in the Truckstop entry (under its paragraph since Cycle 258, so the story sets it up; in the post, between the heading and the paragraphs), loads with no contact method fork into a dashed branch (hide them, the join, about 200 ms slower) and a solid one ending on the filled dot (kept showing them, fewer than 20 active loads). A dashed line means a path weighed and not taken; a decision fills the outcome chosen, the way the route fills its last stop, while a project's structure fills its hub. It has no screen reader description, since the paragraph under it says the same.

The favicon is two stops joined by a line, one filled.

### Type

- **IBM Plex Sans** (400, 600) for everything people read. **IBM Plex Mono** (400) for dates, labels, stack lists, diagram labels, and code. One superfamily, three files, no italics.
- Self-host with `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono` (latin woff2 only). That drops the Google Fonts round trip, and the loop's screenshots will finally show the real fonts (Google Fonts is blocked in the loop's sandbox, so screenshots fall back to system fonts today).
- Fixed steps (px, desktop / mobile). No giant fluid hero.
  - Name: 56 / 40, weight 600, line height 1.05, letter spacing -0.02em
  - Section heading (Work, Projects, Writing, Contact): 30 / 24, 600 (was 22 / 20 until Cycle 130, too close to the 18 / 17 entry titles on a page over 6,000px tall)
  - Contact email: 24 / 20, 600 (was 28 / 22, which nearly tied the larger heading)
  - Heading inside a post: 22 / 20, 600
  - Hero lead (the first paragraph under the name): 20 / 18, 400 (from Cycle 133; it was the item title size, only 1px above the proof under it)
  - Item title (job, project, post): 18 / 17, 600
  - Body: 17 / 16, 400, line height 1.6, max 68ch (a post's prose uses `--measure`, 34em, from Cycle 208: 68ch measured about 85 real characters a line, since ch is the width of "0"; 34em gives about 72)
  - Small: 15 / 14
  - Mono label: 13, 400, no uppercase, no letter spacing
- Sentence case everywhere. No spaced uppercase eyebrows.

### Color

Ink on paper with one accent. The accent is a deep ultramarine in light and a soft periwinkle in dark. Blue because links are blue: the accent marks only what moves or what you can click.

| Token | Light | Dark | Contrast on bg (light / dark) |
| --- | --- | --- | --- |
| `--bg` | `#f7f7f5` | `#0f1113` | |
| `--bg-code` (code blocks, copy field) | `#efefeb` | `#171a1d` | |
| `--text` (headings, body) | `#15171a` | `#ecebe7` | 16.7 / 15.9 |
| `--text-2` (supporting copy, diagram lines) | `#4a4f57` | `#b4b7bd` | 7.7 / 9.4 |
| `--text-3` (dates, labels, stack) | `#62666f` | `#8f949c` | 5.4 / 6.2 |
| `--rule` (hairlines only, never meaning) | `#dcdbd5` | `#2b2f34` | decorative |
| `--accent` | `#1238b0` | `#93a6ff` | 8.8 / 8.2 |

Text on a solid accent: `#ffffff` in light (9.5:1), `--bg` in dark (8.2:1). No gradients, glows, shadows, noise, or tinted section backgrounds. Keep the theme toggle and default to the system setting.

### Layout and spacing

- 4px base. Steps: 4, 8, 12, 16, 24, 32, 48, 64, 96. Sections are 96 apart on desktop and 64 on mobile, split by a 1px `--rule` hairline.
- Page frame max 1040px. Side padding 32 desktop, 20 mobile.
- Desktop is two columns: a 200px left rail for section names, dates, and project marks (mono, `--text-3`), and a content column up to 680px. It reads like a log. Mobile is one column with the rail content above each item.
- No cards, no pill tags, no lone icon buttons. Radius 4px at most (buttons, code blocks). Lists and hairlines do the grouping.
- Header: route glyph and `mevcaus.dev` in mono on the left. On the right: Work, Projects, Writing, Contact, Resume, and the theme toggle. Not sticky. At 390, hide the wordmark text and the Resume link (it's a hero link right below), so the glyph, four links, and the toggle fit without a hamburger. Every nav target is at least 44px tall.
- Motion: the route dot, and 120ms color changes on hover. No scroll reveals, no hover lifts.
- Focus: 2px `--accent` outline with a 2px offset on everything focusable.

### Homepage, top to bottom

1. **Hero.** Name. One line on what he builds. The Truckstop proof. What he's looking for. Contact actions. The route line. All of it above the fold at 1440x900. At 390x844 everything except the route line is above the fold.
2. **Work.** Truckstop first and longest: what shipped, the feature took about 6 weeks, about 5 merge requests merged, learned .NET and Angular on the job, Angular bug fixes. Then Boise State OIT (the support assistant, linking to its project entry), then Hack Reactor. Then one education line (Boise State University, BS in Computer Science, December 2026, Dean's List with Highest Honors four straight terms, 3.79 major GPA; the degree type is on his resume). Then a three line stack list in mono (languages, backend, frontend and infra). No chips.
3. **Projects.** A list, not a grid. JavaDropbox, GoProxy, encore, then the support assistant. Each one: diagram, name, a one line outcome, two or three decisions written as "I did X because Y", links (code, demo, write-up), and the stack as one mono line. When Mev answers what he'd change in each, add one honest "What I'd change" line. The encore Discord screenshot stays as the only image, in a captioned figure. One GitHub link closes the section.
4. **Writing.** A dated list with dates in the rail. The JavaDropbox post now, the Truckstop post later.
5. **Contact.** Lead with email: the address large, a copy button, then LinkedIn, GitHub, and the resume. The Formspree form sits below as the second option.
6. **Footer.** One line: built with React and TypeScript, hosted on Cloudflare Pages, source on GitHub (the repo is public, checked Dec 14).

### Copy

- Mev's voice (`my-writing-style`): plain first person, one idea per sentence, real numbers, no adjectives standing in for facts. Facts only from SITE_LOOP.md and `main`.
- Headings are plain nouns: Work, Projects, Writing, Contact.
- Say "early 2027" everywhere.
- Write school status so it doesn't go stale: "Computer Science at Boise State, class of December 2026", not "senior" or "graduating". It's already December 2026.
- encore is being rebuilt as a self-serve product. Say that, and drop "paid service" and "paying subscribers" (no count, no plural that implies one).
- Starting point for the hero cycle:

  > **Mev Causevic**
  > I build backend and full-stack software. Computer Science at Boise State, class of December 2026.
  > At Truckstop I shipped a new field to production end to end, in a .NET and Angular stack I learned on the job.
  > I'm looking for a new grad backend or full-stack role starting early 2027, anywhere in the US.
  > [Email me] [Resume] GitHub LinkedIn

  Since Cycle 250 the email is the hero's only button: Copy is a text link right after it (Cycle 243), and Resume (PDF) is a text link with GitHub and LinkedIn. On phones the email and Copy take the first row and the three links the second. One loud action reads as designed, and the PDF predates Truckstop (question 29).

### Remove

- Noise overlay, glow orbs, the hero scroll indicator, the back to top button, and the scroll reveal animations with their IntersectionObserver.
- The "Hello, I'm Mev" eyebrow, the spaced caps "Software Engineer", the italic accent surname.
- The About section as its own block. Its facts move into the hero and Work. The stats card goes.
- The skills chip wall (it becomes the stack lines).
- Card backgrounds, pill tags, the "More on GitHub" card, and the PNG project logos (marks replace them).
- "A bit about me", "Where I've worked", "Selected projects", "Technologies I work with", "Let's talk.", "I'm all ears."
- Inter, Instrument Serif, JetBrains Mono, and the Google Fonts links.

### Code that comes with it

- Tokens live in one `src/styles/tokens.css`. Each rebuilt section gets its own CSS file next to it, and its old rules are deleted from App.css in the same cycle, so App.css shrinks every cycle until it's gone.
- Marks and icons are small typed components in `src/components/marks/`, not `React.createElement` calls in data files.
- Content stays in typed `src/data/*.ts` files.
- Leave Create React App for Vite once the tokens and hero are in, keeping `npm run build` writing to `build/` and adding `.node-version`. Engineers notice a deprecated toolchain.

## Reviewer notes on this direction (Cycle 2)

A fresh reviewer expected roughly: 10-second test 8, depth 7, taste 6, copy 8, craft 7, accessibility 8, performance 8, code 6, reach-out 7. Its main worry was that Plex, a mono rail, and off-white paper are today's default "engineer doc" look. The answer is the route running through the page and the project diagrams showing real structure. If a later review still calls the page generic, fix that before anything else.
