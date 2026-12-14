# Backlog

Ranked by impact on the goal in SITE_LOOP.md. The top unblocked item goes next. Each item should fit in one cycle; split anything bigger. DIRECTION.md (written in Cycle 2) has the details each item refers to.

1. **Project diagrams.** Small structure diagrams for all four projects in the route's line, stop, and dot style (DIRECTION.md, "Project diagrams show real structure"), as typed components in `src/components/marks/`, every label traced to `src/data/projects.ts`. Put them where they read best in the log (above the summary in the text column is the safe choice; the 200px left column is too narrow for labels).
2. **Verify and link.** WebFetch needed approval in the Cycle 10 run and wasn't available. Next run: check javadropbox.mevcaus.dev loads and add a "Live demo" link to JavaDropbox (and "live demo" to its left column label), and check `GetNextBackend` in github.com/mevcaus/goproxy `serverpool.go` before adding GoProxy's "What I'd change" line (text in SITE_LOOP.md, Answers from Mev). If the fetch still isn't possible, skip this item.
3. **Move off Create React App to Vite.** `npm run build` still writes `build/`, add `.node-version`, every route and the SPA fallback still work. Split into steps if needed.
4. **Writing section.** Dated list with dates in the rail. Post page in the new type, code blocks on `--bg-code`, Shiki theme matched to the palette. Use the same `SiteHeader` on /writing pages instead of the Back to Portfolio toolbar (the header's Writing link goes there now). The light code theme fails AA today (`#267F99` 3.98:1 and `#098658` 3.99:1 on `--bg-code`).
5. **Truckstop write-up.** A short `/writing` post on shipping a field end to end in a stack he learned on the job, with the route diagram (reuse `RouteLine`) and the load board decision. Follow the internal info rule strictly.
6. **SEO and sharing.** New `og-image.png` in the new direction, updated title, description, and JSON-LD (no location).
7. **404 page.** Plain copy and the new layout (today: a giant faded 404 and "Back to Safety").
8. **Accessibility pass.** Keyboard, focus, contrast, landmarks, reduced motion, nav tap targets.
9. **Performance pass.** Bundle size, fonts, image sizes, first paint. `shop-watch-alert.png` is a 157 KB RGBA PNG; a WebP at the displayed size would be much smaller (keep the PNG as the tap-to-enlarge target or make a large WebP too).
10. **Footer.** One line per DIRECTION.md (built with React and TypeScript, hosted on Cloudflare Pages, source on GitHub). Drop "Open to opportunities" and its green dot (the Cycle 11 review called it a vague availability claim; the hero already says early 2027). Delete the footer rules from App.css in the same cycle.
11. **README refresh** to match the new site, written in Mev's voice.
12. **Join the page rail to the hero route.** From the Cycle 8 review: the rail starts about 100px below the hero route and 40px left of its first stop, so it reads as a separate ornament. Now that Work uses the two column log, consider running the rail down the log's left column edge and matching its weight to the route.
13. **Load board depth.** When Mev answers question 11, add one true clause on the baseline and any alternative tried. Also a `hashchange` listener in `useHashScroll` so typing an old `/#about` into an open tab works (minor).
14. **His story (low priority).** If there's a natural place, a short plain version of his path into CS, using only the story facts in SITE_LOOP.md and never painting him in a bad light.
