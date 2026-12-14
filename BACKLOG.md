# Backlog

Ranked by impact on the goal in SITE_LOOP.md. The top unblocked item goes next. Each item should fit in one cycle; split anything bigger. DIRECTION.md (written in Cycle 2) has the details each item refers to.

1. **Tokens, fonts, and cleanup.** Add `src/styles/tokens.css` with DIRECTION.md's colors, type scale, and spacing. Point the old custom properties at the new values for now so every section restyles at once (later cycles delete the old names). Self-host IBM Plex Sans 400/600 and IBM Plex Mono 400 with `@fontsource` and remove the Google Fonts links. Remove the noise overlay, hero orbs, scroll reveals (and their IntersectionObserver), and the back to top button. Fix the failing tertiary text contrast as part of the token swap.
2. **New hero text and actions.** Left aligned. Name, what he builds, the Truckstop sentence, what he's looking for, then Email me (primary), Resume, GitHub, LinkedIn. Use DIRECTION.md's starting copy and the `my-writing-style` skill. Passes the 10-second test at 1440x900 and 390x844.
3. **Route line in the hero.** Salesforce, database, producer, Kafka, consumer, database, GraphQL, Angular. Horizontal on desktop across the full frame, vertical on mobile, one dot that travels once, static under `prefers-reduced-motion`, an ordered list for screen readers. New favicon (two stops joined by a line).
4. **Header and nav.** Route glyph and `mevcaus.dev`; Work, Projects, Writing, Contact, Resume (Resume hidden at 390); theme toggle; no hamburger; 44px targets. Remove the mobile menu code.
5. **Page structure and the route rail.** Remove the About and Skills sections (education and stack move into Work). Plain headings (Work, Projects, Writing, Contact). Desktop left rail with one continuous line and a stop at each section heading.
6. **Work section.** Log layout with dates in the rail. Truckstop first and longest, with "about 6 weeks" and "about 5 merge requests merged" as separate facts. Then Boise State OIT, Hack Reactor, the education line, and three mono stack lines.
7. **Projects, part 1.** List layout. JavaDropbox and GoProxy with their structure diagrams and "I did X because Y" decisions. Check javadropbox.mevcaus.dev with WebFetch and link the demo only if it loads.
8. **Projects, part 2.** encore (reframed as being rebuilt as a self-serve product, no "paid service" or "paying subscribers") and the support assistant (plain name, for example "IT support assistant") with their diagrams. Captioned Discord figure. One GitHub link closes the section. Remove the PNG logos and the "More on GitHub" card.
9. **Contact flow.** Email first and large, with copy to clipboard. LinkedIn, GitHub, resume. The Formspree form second, with clear success and error states. Say "early 2027" (it says January 2027 today). No promises about reply times.
10. **Move off Create React App to Vite.** `npm run build` still writes `build/`, add `.node-version`, every route and the SPA fallback still work. Split into steps if needed.
11. **Writing section.** Dated list with dates in the rail. Post page in the new type, code blocks on `--bg-code`, Shiki theme matched to the palette.
12. **Truckstop write-up.** A short `/writing` post on shipping a field end to end in a stack he learned on the job, with the route diagram. Follow the internal info rule strictly. Better after Mev answers question 7.
13. **SEO and sharing.** New `og-image.png` in the new direction, updated title, description, and JSON-LD (no location).
14. **Accessibility pass.** Keyboard, focus, contrast, landmarks, reduced motion, nav tap targets.
15. **Performance pass.** Bundle size, fonts, image sizes, first paint.
16. **README refresh** to match the new site, written in Mev's voice.
17. **Honest "What I'd change" lines** on each project, once Mev answers question 8.
18. **His story (low priority).** If there's a natural place, a short plain version of his path into CS, using only the story facts in SITE_LOOP.md and never painting him in a bad light.
