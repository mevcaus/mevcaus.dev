# Backlog

Ranked by impact on the goal in SITE_LOOP.md. The top unblocked item goes next. Each item should fit in one cycle; split anything bigger.

1. **Write DIRECTION.md.** Screenshot the current site and score it with the rubric. Look at 8 to 10 strong software engineer portfolios for patterns (inspiration only, never copy). Then commit to one fresh direction on one page: type pairing, color palette (light and dark), layout and spacing system, tone of copy, homepage structure (Truckstop first), and one signature detail people will remember. Include what to remove.
2. **New design tokens.** Implement DIRECTION.md's type, color, and spacing as CSS custom properties, replacing the old ones. Load only the font weights used.
3. **New hero.** Rebuild the hero for the 10-second test: name, one line on what he does, the Truckstop production work as proof, the role he wants, and a clear contact action. Remove the animated orbs unless DIRECTION.md keeps them.
4. **Homepage structure.** Reorder and cut sections per DIRECTION.md. Experience leads with Truckstop.
5. **Experience section redesign.** Make the Truckstop entry the standout, with the end to end feature told as a short flow (Salesforce to database to Kafka producer to consumer to GraphQL to Angular).
6. **Project presentation.** Redesign project cards per DIRECTION.md: outcome first, one simple mark per project, stack as quiet metadata. Give the RAG project a plain descriptive name (not "help desk agent").
7. **Truckstop write-up.** A short `/writing` post on shipping a field end to end in a stack he learned on the job, with a generic diagram drawn in SVG. Follow the internal info rule strictly.
8. **Contact flow.** Make reaching out effortless: obvious email, copy-to-clipboard, LinkedIn, a working form with clear success and error states. No promises about reply times.
9. **Evaluate moving off Create React App** (deprecated, engineers notice). If worth it, migrate to Vite with `npm run build` still writing to `build/`, add `.node-version`, and keep every route working. Split into steps if needed.
10. **SEO and sharing.** New `og-image.png` in the new direction, updated title, description, and JSON-LD (no location).
11. **Accessibility pass.** Keyboard, focus, contrast, landmarks, reduced motion.
12. **Performance pass.** Bundle size, fonts, image sizes, first paint.
13. **README refresh** to match the new site, written in Mev's voice.
14. **His story (low priority).** If DIRECTION.md has a natural place for it, a short plain-language version of his path into CS, using only the story facts in SITE_LOOP.md and never painting him in a bad light.
15. **Writing section.** Decide with DIRECTION.md how writing appears (homepage link, nav, or both) and restyle `/writing` pages to match.
