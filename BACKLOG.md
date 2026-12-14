# Backlog

Ranked by impact on the goal in SITE_LOOP.md. The top unblocked item goes next. Each item should fit in one cycle; split anything bigger. DIRECTION.md (written in Cycle 2) has the details each item refers to.

1. **Header and nav.** Route glyph (the favicon's two stops, `public/favicon.svg`) and `mevcaus.dev`; Work, Projects, Writing, Contact, Resume (Resume hidden at 390); theme toggle; no hamburger; 44px targets; not sticky (then drop the hero's extra top padding that clears the fixed header). Remove the mobile menu code, the scroll listener, and the now pointless backdrop blur.
2. **Page structure and the route rail.** Remove the About and Skills sections (education and stack move into Work). About's first sentence repeats the hero today. Plain headings (Work, Projects, Writing, Contact). Desktop left rail with one continuous line and a stop at each section heading, drawn with the same stop size and line weight as `RouteLine.css`. Use one mobile breakpoint everywhere (tokens.css switches at 640px, App.css still uses 768px).
3. **Work section.** Log layout with dates in the rail. Truckstop first and longest, with "about 6 weeks" and "about 5 merge requests merged" as separate facts, and the load board decision (about 200 ms slower, fewer than 20 loads, kept showing them) as a real paragraph. Then Boise State OIT, Hack Reactor, the education line, and three mono stack lines.
4. **Projects, part 1.** List layout. JavaDropbox and GoProxy with their structure diagrams, "I did X because Y" decisions, and one honest "What I'd change" line each (from Answers from Mev; re-check GoProxy's `GetNextBackend` in the repo first). Check javadropbox.mevcaus.dev with WebFetch and link the demo only if it loads.
5. **Projects, part 2.** encore (reframed as being rebuilt as a self-serve product, no "paid service" or "paying subscribers") and the support assistant (plain name, for example "IT support assistant") with their diagrams and "What I'd change" lines. Captioned Discord figure. One GitHub link closes the section. Remove the PNG logos (goproxy-logo.png is 429 KB for a 40px icon) and the "More on GitHub" card.
6. **Contact flow.** Email first and large, with copy to clipboard. LinkedIn, GitHub, resume. The Formspree form second, with clear success and error states. Say "early 2027" (it says January 2027 today). No promises about reply times. Drop "Let's talk." and "I'm all ears."
7. **Move off Create React App to Vite.** `npm run build` still writes `build/`, add `.node-version`, every route and the SPA fallback still work. Split into steps if needed.
8. **Writing section.** Dated list with dates in the rail. Post page in the new type, code blocks on `--bg-code`, Shiki theme matched to the palette. The light code theme fails AA today (`#267F99` 3.98:1 and `#098658` 3.99:1 on `--bg-code`).
9. **Truckstop write-up.** A short `/writing` post on shipping a field end to end in a stack he learned on the job, with the route diagram (reuse `RouteLine`) and the load board decision. Follow the internal info rule strictly.
10. **SEO and sharing.** New `og-image.png` in the new direction, updated title, description, and JSON-LD (no location).
11. **404 page.** Plain copy and the new layout (today: a giant faded 404 and "Back to Safety").
12. **Accessibility pass.** Keyboard, focus, contrast, landmarks, reduced motion, nav tap targets.
13. **Performance pass.** Bundle size, fonts, image sizes, first paint.
14. **README refresh** to match the new site, written in Mev's voice.
15. **His story (low priority).** If there's a natural place, a short plain version of his path into CS, using only the story facts in SITE_LOOP.md and never painting him in a bad light.
