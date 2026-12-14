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
