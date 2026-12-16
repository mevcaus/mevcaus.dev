# Questions for Mev

Answer by writing on the `Answer:` line (edit this file on GitHub, branch `loop-state`). The next run picks it up. Runs never block on these; they work on other items until you answer.

## Open

30. **What you'd change in JavaDropbox now (optional).** Cycle 274 rewrote the JavaDropbox entry from your December design (question 23). Its old "What I'd change" named the N+1 and the orphaned rows, which you've fixed, so the line is gone for now, since the loop can't read your repo to find a current gap. Every other project has one, and engineers like them. One line on what you'd still change or haven't finished (for example something in the README's roadmap) would bring it back. The Contact link that used to say "what I'd change in JavaDropbox" now says "why JavaDropbox moved its source of truth": if you'd rather not be asked that, say so.
   Answer:

31. **encore and Shopify webhooks (optional).** Cycle 276 put your reason for polling on the site: "I'd have made it event driven, but Shopify doesn't send me an event for these changes." Engineers know Shopify has webhooks (for example `products/update`), so a reviewer expects the question "why not webhooks?" Is the reason that webhooks only go to the store's own apps, and these are stores you don't own? If so, the loop can say that in one clause. If it's something else, say what.
   Answer:

32. **GoProxy: why an RWMutex for the alive flag? (optional)** Your README says the counters are `sync/atomic` because "a mutex would be overkill for a single counter", and each backend's alive flag sits behind a `sync.RWMutex`. Two reviewers expect an engineer to ask why the flag isn't an `atomic.Bool` too, since it's also one value. If you remember the reason (for example, the flag guards more than one field, or atomic.Bool wasn't in the Go version you started on), one line would turn the question into a strong bullet. If there wasn't one, say so and the loop will leave it.
   Answer:

34. **The Truckstop entry's numbers (optional).** A reviewer said "about 5 merge requests merged" reads small next to the rest of the entry, and "about 6 weeks from when it was introduced" is unclear (introduced to you, or to the team's plan?). Two choices: keep both as they are, or drop the merge request count from the Work entry (it would stay in the post) and say what the 6 weeks ran from (for example "from when I picked it up to production"). Which, and what did the 6 weeks measure?
   Answer:

35. **What the Boise State job is day to day (optional).** The Work entry for Zone Support Analyst mostly describes the support assistant, which Projects covers too. One plain line on the job itself (what you handle, who for) would let the entry stand on its own. Only what you're OK sharing.
   Answer:

36. **Would you walk an engineer through encore's code? (optional)** encore's repo is private, so an engineer can't read it. A reviewer suggested the entry say something like "Private repo. Happy to walk you through the code." as a reason to email. Only if you'd actually do that.
   Answer:

37. **The JavaDropbox post's December update (optional).** A reviewer in Cycle 299 said the post's title and all four code blocks argue for the filesystem-first design you've since dropped, and the "Update, December 2026" note is the last paragraph, so a reader finds the reversal only at the end. You approved that note at the end (question 24). Would you like it moved to the top of the post as a dated note (same words), so the post reads as "the first design and what replaced it", the way the Projects link already describes it? Or keep it where it is.
   Answer:

38. **The Truckstop post's "Database first" section (optional).** A reviewer in Cycle 299 said the post now repeats the home page except for three sentences under "Database first". In general terms only (no names): roughly how many databases got the new field, in what order did the changes go out, and what happened to Kafka messages already in flight when the event gained the field? Any one of these would make it a real section. Skip what's off limits.
   Answer:

39. **Which LLMs did the support assistant's test compare? (optional)** The bullet says "I tested other LLMs and picked Claude Sonnet 5 for its mix of cost and quality." A reviewer in Cycle 299 called it the weakest bullet on the page, because it names no other models and no test. If you remember which models you tried and how you compared them (for example the same set of past tickets), one line would make it concrete. If not, the loop can cut the bullet and let the scrub and refresh bullets carry the entry.
   Answer:

40. **JavaDropbox: why an admin import for outside files? (optional)** Cycle 301 gave the JavaDropbox entry a "What I gave up" note: since the database decides what exists, a file copied into an account's folder outside the app waits until an admin runs an import. A reviewer expects an engineer to ask why that's acceptable, or why not a scheduled scan. If you remember the reason (for example, outside copies are rare for a self-hosted single user, or a scan is what the startup cleanup avoids), one clause would answer it. If not, the note stays as it is.
   Answer:

41. **Two layout changes to your JavaDropbox post (optional).** A reviewer in Cycle 306 said (a) "What I ruled out" is five paragraphs with no labels, so a reader can't find the "four designs" the summary promises; short labels over each (for example "Database only", "Filesystem only", "Scan on boot", "WatchService") would fix that without changing a word of your text; and (b) all four code blocks are captioned "FileServingService.java", so they look alike; the method name in each caption (for example "FileServingService.java: buildTreeRecursively()", and "the upload's catch block" for the last) would tell them apart. It's your post, so the loop won't touch it unless you say which (or both).
   Answer:

42. **The join: what did testing look at? (optional)** A reviewer in Cycle 309 said the load board story leaves an engineer's first question open: why does one join cost about 200 ms, and was it the only way (an index, or the consumer storing a "has a contact method" flag when it writes the load)? If you remember what was checked or what you'd try next, one sentence in general terms (no table or query names) would turn "a slow query" into a decision. If it's off limits or you don't know, say so and the loop leaves it.
   Answer:

43. **The Truckstop route shows "database" twice (optional).** A reviewer in Cycle 314 read the post's route (Salesforce, database, producer, Kafka, consumer, database, GraphQL, Angular) as a circle: is it one database or two? If they're two (for example a sync copy and the one the app reads), a generic label for each (no names) would fix it. Also, "I updated the SQL" is vague: in general terms, what did the SQL change do (a column, a stored procedure, a query)?
   Answer:

44. **Why the JavaDropbox redesign (optional, your text).** The same reviewer said the "Update, December 2026" note says what changed but not why, and that it now accepts the tradeoff the post argued against (outside files stay hidden until an admin import). One or two sentences from you on why you went database-first after all would answer the obvious engineer question. The loop won't touch your post without your words.
   Answer:

45. **encore: what sets off an alert for a variant that doesn't track stock? (optional)** The encore entry says these variants "always read as available" and that you still alert on them, with a warning, because "activity on a listing usually means something will happen soon." A reviewer in Cycle 318 asked the obvious engineer question: if the stock reading never changes, what activity does encore see (for example a price change, the listing being edited, the variant appearing or being republished)? One clause would answer it. If you'd rather not, the bullet stays as it is.
   Answer:

46. **Support assistant: names in the tickets? (optional)** A critic in Cycle 342 said the scrub bullet ("regex to strip phone numbers, emails, and other personal info", checked by searching for leftover addresses and phone numbers) invites a skeptic's question: regex can't catch people's names, the most common personal info in help desk tickets. Were names handled (a name list, a library, left in because the tool is internal), and what exactly did the regex strip? One line, only what you're OK sharing. If names stayed in, the loop can say that plainly in "What I'd change".
   Answer:

47. **JavaDropbox: a failed database write after the redesign (optional).** The post's catch was a file that lands on disk when its database row fails to save ("or should i?"). With the database now deciding what exists, that file would be invisible, the reason the post first ruled the design out. A critic in Cycle 342 expects a reader who reaches the Update to ask what happens now. Does the upload delete the file when the row fails, or does the startup cleanup or the admin import pick it up? One sentence in your words could join the Update (same rule as question 44: the loop won't touch your post without them).
   Answer:

48. **encore's 15-second tools (optional).** The bullet ends "The alert lets you watch it with one of encore's 15-second tools." A critic in Cycle 342 said nobody outside encore knows what those tools are. What are they called or what does one do (for example a command that tracks a listing every 15 seconds until it changes)? A few words would replace "15-second tools". (Cycle 360: the bullet now says "The alert lets you watch that listing more closely with one of encore's tools that check it every 15 seconds.", from your Dec 15 "track-every-15-seconds tools". A name for the tools would still make it sharper.)
   Answer:

49. **Your path in the hero? (optional)** A critic in Cycle 349, playing a hiring manager skimming 30 portfolios, said the most memorable human detail on the page is your path (economics, a mentor, teaching yourself, Hack Reactor, then computer science at Boise State), and that it sits in gray in the Education entry, below the fold. You said your story is low priority, so the loop left it there. If you'd like one plain clause of it in the hero (for example "I started in economics and taught myself to code before computer science at Boise State"), say so; otherwise nothing changes.
   Answer:

50. **Where GoProxy's design came from (optional).** A critic in Cycle 353, playing a senior engineer, said the GoProxy entry's design (an atomic round robin index, an `RWMutex` alive flag, active health checks, and walking to the next live backend) is also the design of a widely shared "simple load balancer in Go" tutorial, so an engineer who knows it may wonder what was yours. If GoProxy started from a tutorial or guide, one honest clause on what you added (least connections, the race test, something else) would answer that before anyone asks. If it didn't, say so and nothing changes.
   Answer:

51. **Section circles on phones (optional).** Two critics (Cycles 333 and 361) said that on phones the small open circle beside each section heading ("○ Work", "○ Projects") reads like a list bullet or a radio button, since it's nearly the same ring as the bullets under each project, and it pushes the headings 27px in from the left edge everything else shares. On desktop the circles sit on the page rail and nobody minded. Your Dec 15 note says the section stops are good, so the loop kept them. Do you want them on phones too, or only beside the rail on wide screens (headings would then start on the shared left edge at 390)? One word is enough: "keep" or "desktop only".
   Answer:

## Answered

1. **encore subscribers.** The live site says shop-watch has "10 paying subscribers." In October you said 2 remained after Shopify blocking. What is the true number now, and should the site call it encore?
   Answer (Dec 14): Call it encore. Currently 1 subscriber, so don't mention a subscriber count anywhere. Applied in setup chat (commit `baf9df7`).

2. **Resume PDF.** `public/resume.pdf` is from Oct. 14 and doesn't include Truckstop. Will you upload a new one?
   Answer (Dec 14): Yes, eventually. Keep the current one for now.

3. **Your story.** Do you want your path into CS on the site?
   Answer (Dec 14): Everything is OK to use, as long as it doesn't paint him in a bad light. Low priority; he's not sure it matters much.

4. **Truckstop numbers.** Anything countable you're OK sharing publicly?
   Answer (Dec 14): Roughly 5 merge requests merged. The feature took about 6 weeks from when it was introduced to done.

5. **Photo.** Do you want a photo of yourself on the site?
   Answer (Dec 14): Not really. No photo.

6. **RAG project name.** Any name you like for the Boise State support agent?
   Answer (Dec 14): Pick a plain one.

7. **A decision at Truckstop.** For the phone field feature, is there one problem you hit or one choice you made that you're OK describing in general terms (no service, table, topic, or team names)? For example how you tested it, what broke along the way, or what was hardest about learning .NET or Angular. Engineers will respect one real decision more than the list of stops.
   Answer (Dec 14): On the load board, the team wanted to hide loads that had no contact method showing. He wrote the SQL, but testing showed the new join made the page load about 200 ms slower. Fewer than 20 active loads had the problem, so they decided to keep showing those loads. Not ideal for the end user, but the performance hit wasn't worth it.

8. **What you'd change.** For each project (JavaDropbox, GoProxy, encore, the Boise State support assistant), one thing you'd change or haven't finished. One line each is plenty. Honest gaps read well to engineers.
   Answer (Dec 14): He asked Claude to come up with them. Picked from things he has said or written before, and checked against code where possible (see SITE_LOOP.md, Answers from Mev).

9. **The new look (optional).** Cycle 2 picked a direction in `DIRECTION.md`: ink on paper with one blue accent, IBM Plex type, and a thin "route line" that traces your Truckstop feature from Salesforce to Angular. Cycles 3 and up will build it. If any of that feels wrong, say what, here or under "Mev's notes".
   Answer (Dec 14): Looks good.

10. **Resume PDF details.** The site never shows your city or state, but `public/resume.pdf` (now a main button in the hero) prints "Boise, ID" and your phone number. Fine as is, or should the new PDF leave those off? The loop won't touch the PDF either way.
   Answer (Dec 14): Boise, ID on the PDF is fine. He's open to relocating. Keep the PDF as is.

11. **Load board numbers.** The Work entry now tells the load board story (the join made the page about 200 ms slower, fewer than 20 loads, the team kept showing them). An engineer's next question is "200 ms out of what?" Roughly how long did the page take before the join? Did you run that test yourself (the site says "testing showed")? And did anyone try another way (an index, or a flag set when the contact info is saved) before deciding? Say if any of that is off limits.
   Answer: (Dec 15, in chat) The page takes about 1,200 ms now; the extra join would have added about 200 ms. (He didn't say who ran the test or whether other fixes were tried, so don't state either.)

12. **Your Boise State title.** The site says "IT Help Desk Technician". A note in your Claude memory says your official OIT title is "Zone Support Analyst". Which one should the site use?
   Answer: (Dec 15, in chat) "Zone support analyst probably." Use Zone Support Analyst.

13. **Why, for encore and GoProxy.** The Projects entries now list what you built, but engineers look for the reason behind each choice. One line each, only if you remember: why poll Shopify every 30 seconds with jitter (rate limits, getting blocked, something else)? Why a 15-minute dead-man switch? In GoProxy, why sync/atomic counters instead of a mutex? Skip any you don't have a real answer for.
   Answer: (Dec 15, in chat) encore: polling every 30 seconds with jitter so it doesn't spam the store's server or create unnecessary traffic. He'd have made it event driven, but Shopify doesn't emit an event for this. (No answer on the 15-minute dead-man switch.) GoProxy: he said the answer is written down somewhere; Claude found it in his public GoProxy README (Concurrency Model table, checked Dec 15): the round robin index and the connection counts are `sync/atomic` because "a mutex would be overkill for a single counter", and each backend's alive flag is behind a `sync.RWMutex` because the health checker writes rarely and request handlers read constantly, so reads don't block each other.

14. **Run overlap (loop setup, optional).** This run fired at 4:09 PM and, per the time box, worked until 5:22 PM. The next run fires at 5:09 PM, finds the lock, waits 10 minutes, and gives up, so as set up now about every other hourly run does nothing. If you want every run to work, either move the schedule so runs start just after :22 (for example :25), or make the deadline the next :05. Nothing changes until you say.
   Answer: (Dec 15, in chat) OK. Runs now start at :32 and end by :22, so nothing to change.

15. **The Truckstop post.** Cycle 19 added a post, "One Field, Eight Stops" (`/writing/one-field-eight-stops`, preview link in HISTORY.md), written in your voice from the facts you gave. Please read it before merging. Right now it mostly repeats the home page, because that's all the loop knows. One or two of these would give it real depth, in general terms only: how did you test the phone field across all the stops? What broke or surprised you along the way? What was hardest about picking up .NET and Angular, and what helped? Skip anything you'd rather not share.
   Answer: (Dec 15, in chat) "C# is basically Java, everything was pretty easy to learn, but learning the whole codebase is really hard, I still don't know how everything works." Use it plainly: the languages came fast (C# is close to Java); the hard part is a large codebase. Frame it as a fact about the work, never as a weakness.

16. **JavaDropbox demo and GoProxy repo (backlog 1).** The loop can't check either one: this sandbox's network settings block javadropbox.mevcaus.dev, and its GitHub access only covers the mevcaus.dev repo, so it can't read github.com/mevcaus/goproxy. Two quick answers would unblock it: is javadropbox.mevcaus.dev up and fine to link as a live demo? And does `GetNextBackend` in GoProxy's `serverpool.go` still hand a down backend's whole share to the next one in line (the "What I'd change" line in SITE_LOOP.md)? Or allow those hosts for the loop and it will check itself.
   Answer: (Dec 15, in chat) Demo: don't link javadropbox.mevcaus.dev now, but add a switch (one flag in the code) that turns on a "Live demo" link when he brings it back up. GoProxy: Claude read `serverpool.go` on Dec 15. `GetNextBackend` still takes the next index from the atomic counter and, if that backend is down, walks forward to the next live one, so a down backend's whole share goes to the backend after it. The "What I'd change" line in SITE_LOOP.md is still true; add it.

17. **Why Sonnet 5 for the support assistant?** The Projects entry says "I built it on Claude Sonnet 5, which I picked after testing other LLMs." Engineers will ask what made it win: answer quality on your tickets, cost, speed, context size, something else? One line is plenty. If there was no real reason beyond "it worked best", say so and the loop will cut the line (the model is already named in the diagram and stack).
   Answer: (Dec 15, in chat) It was a good mix of cost and quality. It didn't need the biggest context window, because the whole KB was chunked for RAG.

18. **Unknown URLs return 200 (optional).** Right now `_redirects` sends every unknown path to `index.html` with status 200, and the page then shows "not found". Search engines call that a soft 404, and an engineer who curls a bad URL sees 200. The fix is to build a real `404.html` and drop the catch-all line, so Cloudflare answers unknown paths with a 404 status. That replaces the SPA fallback, which SITE_LOOP.md says to keep (every real page is prerendered now, so nothing else needs it). OK to make that swap?
   Answer: (Dec 15, in chat) Sure. Build a real 404.html and drop the catch-all, so unknown paths return 404. This replaces the SPA fallback rule in SITE_LOOP.md.

20. **encore: variants that don't track stock (optional).** The Discord screenshot on the site shows an alert saying "This variant does not track inventory, so it reads as available whether or not stock exists. Checkout may still refuse." A reviewer pointed out that's a real edge case you handled, but no bullet explains it. If you remember, one line on what you decided and why (alert anyway with a warning, rather than skip those variants?) would make a strong bullet.
   Answer: (Dec 15, in chat) Activity on a listing usually means something will happen soon, so the alert lets you watch it more closely with one of encore's track-every-15-seconds tools. (So it alerts with a warning instead of skipping the variant.)

22. **Support assistant: the index and the scrub (optional).** A reviewer said the entry never says what "index" is, while JavaDropbox names its stores. What does it run on (for example the vector store or search service, and the embedding model, or a platform that handles it)? And how did you check the regex scrub caught personal info (spot checks, a test set, something else)? One line each, only what you're OK sharing.
   Answer: (Dec 15, in chat) The index is a vector store. He checked the scrub by searching the scrubbed tickets for addresses, phone numbers, and other personal info with Python.

25. **How would you describe Truckstop in a few words?** A reviewer pointed out that a recruiter outside freight may not know what Truckstop is, and the hero just says "a software engineering intern at Truckstop". The only fact the loop has is that the load board is Truckstop's public product. How would you put it in four to eight words (for example "a freight marketplace for carriers and brokers")? Or leave the hero as is if you'd rather not describe the company.
   Answer: (Dec 15, in chat) "A freight marketplace for carriers and brokers" is right, but it also has factoring, a TMS, and other products; it's mostly all SaaS.

26. **Two engineer questions about the phone field (optional).** A reviewer in Cycle 165 said the Truckstop post is the page's production proof but adds little beyond the home page. Either of these, in general terms only, would give it a real section: how did existing customer accounts get the new field (left empty, backfilled from Salesforce, something else)? And when the Kafka event gained the new field, how did you keep it safe for consumers that didn't know about it yet? Skip either if it's off limits or you don't remember.
   Answer: (Dec 15, in chat) He made sure the databases got the new field first, because transactions would fail if they were sent a field they didn't expect. When a write doesn't include the field, the database defaults it to null.

27. **Who the repo says built the site.** Most commits on the `loop` branch are authored by Claude (with the session link in each message), and the site's footer and Projects invite people to read its code. When you merge, do you want anything said about that, for example a short "How this site is built" note in the README saying you direct an automated Claude loop and review what it ships? The loop won't write anything about this until you say how you'd put it.
   Answer: (Dec 15, in chat) No. Don't add anything about it.

29. **Your resume PDF still says "10 paying subscribers".** The site links `resume.pdf` from the hero's second button, the header, Contact, and the footer. The PDF (Oct. 14) still calls encore "shop-watch" and says it "alerts 10 paying subscribers", while your Dec 14 answer says to call it encore and never mention a subscriber count. It also lists the help desk job as "Present" and has no Truckstop. The loop can't edit the PDF (hard rule 7). Do you want to upload a new one before merging, or should the site keep linking this one until then?
   Answer: (Dec 15, in chat) Keep linking the current PDF. He'll update it eventually.

19. **Two lines in your JavaDropbox post (optional).** In "Two Sources of Truth, Zero Reconciliation", two paragraphs open with a fragment that reads like a lost subheading: "Startup reconciliation scan." and "Java WatchService for real-time sync." The loop could make them "The first was a startup reconciliation scan: ..." and "The second was Java's `WatchService`: ...". A reviewer also flagged "hiding in plain sight" and "the kind of thing that ages poorly" as stock phrases. It's your writing, so the loop won't touch it unless you say which of these to change.
   Answer: (Dec 15, in chat) Take both, worded as in question 24's answer: (a) yes to the two fragment openers; (b) "sure, whatever you think": cut "hiding in plain sight" only (leave "ages poorly").

21. **encore: "hardened systemd unit" (optional).** The encore entry says you run it "under a hardened systemd unit". Engineers will ask what that means. Which settings did you use (for example a dedicated user, `NoNewPrivileges`, `ProtectSystem=strict`, `PrivateTmp`)? Name two or three and the loop will put them in, or say so if "hardened" should go.
   Answer: (Dec 15, in chat) He isn't sure and asked Claude to look into it. Claude can't see encore (private repo, his server) and sent him a command to check. Until he answers, leave the line as it is. Follow-up (Dec 15): he can't check it right now. Leave the encore line as it is.

23. **JavaDropbox's N+1 (optional).** The Projects entry's "What I'd change" says the tree view runs one SELECT per file, and your July post names the batch lookup that would fix it. A reviewer asked whether that's still true in December. If you've fixed it in the repo, say so and the loop will move it to a decision bullet and keep the orphaned rows as the open gap.
   Answer: (Dec 15, in chat) "I think I fixed it but verify." Claude checked his public repo on Dec 15: `FileTreeService` now builds the tree from the account's rows in one query (`findAllOf`), so the N+1 is gone, and the README says recursive delete removes the metadata and versions of everything inside, so the orphaned rows gap is gone too. The README also says the database is now the list of what exists (files added outside the app show up once imported) and storage can be S3, so the entry's first bullet and diagram are out of date. Claude asked Mev whether the loop may rewrite the JavaDropbox entry from his README; wait for that answer under "Mev's notes" or here before changing it. Follow-up (Dec 15): Mev said OK. Rewrite the JavaDropbox Projects entry (summary, decisions, diagram, and "What I'd change") from his public README and code: the database is the list of what exists, the tree is one query, deleting a folder removes its metadata and versions, outside files come in through an admin import, and storage can be the serving directory or S3. Re-read the README when you do it, and don't link the live demo (question 16).

24. **Three more spots in your JavaDropbox post (optional).** A reviewer in Cycle 142 flagged these in "Two Sources of Truth, Zero Reconciliation". It's your writing, so the loop won't change it unless you say which to take. (a) "has documented issues with overflow events where changes get dropped silently": `WatchService` does drop events when its queue overflows, but it reports that with an `OVERFLOW` event, so it isn't silent. A possible fix: "when its queue overflows it drops events and only sends an OVERFLOW event, so you'd need a full rescan anyway." (b) The post turns down a startup reconciliation scan, then the last paragraph recommends "a lightweight reconciliation on boot". One sentence on how they differ (for example, cleanup running beside the live filesystem walk, so it doesn't block requests or need to catch every file) would stop an engineer from reading it as a contradiction. (c) At about 1,500 words with no headings, it reads as one long column on phones. Headings like "What I ruled out", "What I built", and "What I don't love" would break it up (the Truckstop post already has headings).
   Answer: (Dec 15, in chat) Mev approved these edits to "Two Sources of Truth, Zero Reconciliation" (`src/data/posts.ts`). Use this wording; change nothing else in his text.
   - (a) "Startup reconciliation scan. Walk the entire directory tree when the application boots, compare it against `file_metadata`, create rows for anything missing." becomes "The first was a startup reconciliation scan: walk the entire directory tree when the application boots, compare it against `file_metadata`, and create rows for anything missing." And "Java `WatchService` for real-time sync. Register a filesystem watcher on the serving directory, react to create/modify/delete events by updating the database." becomes "The second was Java's `WatchService` for real-time sync: register a filesystem watcher on the serving directory and react to create/modify/delete events by updating the database."
   - (b) "There's also an N+1 query problem hiding in plain sight." becomes "There's also an N+1 query problem."
   - (c) "It's unreliable for large directory trees and has documented issues with overflow events where changes get dropped silently." becomes "It's unreliable for large directory trees, and when its queue overflows it drops events and only sends an `OVERFLOW` event, so you'd need a full rescan anyway."
   - (d) He said "look it up". Claude's sentence, from the post's own reasoning, goes right after "...narrow the gap between the two sources over time.": "Unlike the scan I ruled out, it wouldn't be how the database learns about files, only a cleanup for what slips through, so it could run in the background instead of blocking the first request."
   - (e) Three headings: "What I ruled out" before "The straightforward approach would be...", "What I built" before "What I actually built: ...", and "What I don't love" before "The part I'm least satisfied with...".
   - (f) A dated note at the end, as a heading "Update, December 2026" and this paragraph (every fact is from his public JavaDropbox README and `FileTreeService`, checked Dec 15): "I went a different way. The database is now the list of what exists: the file tree comes from the account's rows in one query, so the N+1 above is gone. Deleting a folder removes the metadata and versions of everything inside it, so rows no longer outlive their files. Files copied into an account's folder outside the app come in when an admin runs an import, and on startup the app cleans up what a crash leaves behind." Keep the post's July 1 date.

28. **The encore screenshot (optional).** A reviewer in Cycle 191 pointed out that the Discord alert on the site shows a real store's domain and an album title. It isn't against any rule, but a visitor could read it as a drop bot pointed at one shop. Keep it as is, or should the loop blur those two details (or swap in a different alert)?
   Answer: (Dec 15, in chat) Use a different screenshot entirely: a mock alert with the encore logo as the bot's avatar and Radiohead's OK Computer as the product. Claude is making it in chat; install it only after Mev approves it (it will be noted here or under "Mev's notes"). The caption must say it's a sample alert, not a real one. Follow-up (Dec 15): Mev saw the draft and named the bot "encore". Install it: the 1336x756 PNG is `assets/encore-alert-mock.png` on this branch, and its source is `assets/encore-alert-mock.html` (render at 668x378, deviceScaleFactor 2). Move the source into the site repo (for example `scripts/encore-alert.html`, beside `encore_alert.py`, the way `og-image.html` sits beside `og_image.py`), replace `public/encore-alert.png`, rerun `scripts/encore_alert.py` (the old `PHONE_CROP` still frames Price, Store, and Stock), and update the alt text and caption to say it's a sample alert with a stand-in listing (the price and store.example.com are made up). The blue "e" avatar is a placeholder: Mev has an encore logo but hasn't sent the file, so swap it in when he does. Keep the `/shop-watch-alert.png` redirect working.

33. **Which stops of the Truckstop route did you write code at? (optional)** A reviewer in Cycle 292 suggested the hero's route line (Salesforce, database, producer, Kafka, consumer, database, GraphQL, Angular) could fill the stops where you wrote code, with a caption like "I wrote code at N of 8", so the site's signature drawing becomes proof of your part. The site already says you shipped it end to end and wrote the SQL. Did you write code at every stop, or which ones? Skip if you'd rather not split it up.
   Answer: (withdrawn in Cycle 297: your Dec 15 note took the route out of the hero, so this no longer applies)
