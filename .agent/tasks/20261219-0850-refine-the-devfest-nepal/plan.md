# Plan: festival-day simplification of the DevFest Nepal 2026 site

Branch: feature/simplify-festival-day-site. Inputs: brief.md, audit.md (designer), baseline screenshots in screenshots/before/, Lighthouse baselines in lighthouse/.
Baseline Lighthouse mobile (local, gzip): Home P98 A96 BP100 SEO100 · Schedule P77 (TBT 1.0 s) A97 · Speakers P99 A97. Failing a11y audits: color-contrast, label-content-name-mismatch.

## Navigation (src/data/nav.ts, SiteHeader.tsx, new BottomNav.tsx, App.tsx)
1. Top-level items cut to 4: Today (`overview`), Schedule, Speakers, More (new `more` view).
2. Mobile (<900px): fixed bottom tab bar, 4 items, icon + label, ≥56px tall + safe-area inset, `aria-current`. Header shows logo + "Register" pill (44px). Hamburger menu and the mobile nav panel are removed. Desktop: same 4 items in the top nav + Register; My Plan button removed from the header.
3. Archive views (`codelabs`, `guide`, `credits`, and schedule/speakers with `day=dec18|dec5`) keep working at their old URLs, highlight "More" in the nav, and show a banner "Past events & resources · Back to More" in place of the day tabs. Day tabs are removed from Schedule and Speakers.
4. Archive views (Codelabs, Guide, Credits) load with React.lazy so today's pages do not ship the 51-codelab data; a fixed-height fallback avoids layout shift.

## Sticky Now/Next (NowNextPanel.tsx, lib/nowNext.ts unchanged)
5. A compact Now/Next strip, sticky under the header on Today, Schedule, Speakers and More: "Now" and "Next ... at 12:30 PM", 2-line clamp each, fixed min-height (no shift on the 30 s refresh), solid surface. Tapping it opens Schedule. Before/between/ended phases keep today's wording. NPT logic and `?now=` stay as they are.

## Today page (OverviewView.tsx)
6. Hero: context line (Sat, Dec 19 · 10:00 AM to 4:30 PM NPT · Kumari Hall, Islington College), H1 "DevFest Nepal 2026 Main Festival" (no gradient text, no em dash, smaller mobile size), one sentence naming Builders and Developers, 2 CTAs: Register (form) and Open map. Mascot hidden and lazy below 900px; telemetry bar removed.
7. "Getting there and check-in": Kumari Hall, Islington College, Kamal Margha; check-in 10:00 to 10:45 AM at Kumari Hall (ID badge, welcome kit, from the hosting script); map link.
8. "The day at a glance": replaces the low-contrast "Three parts of the day" cards with a dark-token list (morning, talks + lunch/photo 1:00 PM, closing 4:00 PM), each row one tap to Schedule. Text uses --text-dark-* tokens (AA on navy).
9. "Join the community": 6 links from the stage slideshow (GDG Community, Discord, Instagram @gdg.kathmandu, LinkedIn company/gdg-kathmandu, Facebook fb.com/gdg.kathmandu, X @gdgkathmandu), 2-column, 48px rows. Added to VENUE_INFO as COMMUNITY_LINKS.
10. "What comes next": 30 Days of Building, Jan 2027 (weekly Google Skills and codelabs, biweekly Discord sessions, Builder Stories; Islington College and online Discord), Discord link.
11. Partners: one flat logo section (tier labels as small text, no tier cards). Removed from Today: Builders/Developers band, Season Arc, closing CTA band, Dec 18 thank-you line (moved to More).

## Schedule and Speakers
12. Schedule (Dec 19): title + venue line, then the slot list; live slot highlighted with a "Jump to now" link; per-row Save removed; Details drawer kept; "Download schedule image" link at the end. Dec 18 room filter and Dec 5 room navigator remain only in their archive URLs.
13. Speakers (Dec 19): no day tabs, no filter pills, no hero action row, no Save; partner session card kept; cards keep Details + LinkedIn (44px).
14. Speaker and session drawers: hide Dec 5 jargon for Dec 19 items (already gated on eventDay; check and trim the remaining "Prerequisites" heading wording and Save button for Dec 19).

## More page (new MoreView.tsx)
15. Sections: Venue and check-in (map, register), Community links, What comes next, Take home (Schedule PNG, Speakers PNG, badge links goo.gle/devfest26-attendee, goo.gle/builders, g.dev/ai/vibecode-np), "Past events & resources" (Dec 18 Doomsday Buildathon schedule and mentors, no winners; Dec 5 Buildathon schedule, room navigator, speakers and slides; Codelabs and prompts; Setup guide and cloud benefits; Cloud credits Dec 7 to 15; Road to DevFest workshops with recording links from EVENT_ARC; My saved plan (N) opening the existing Plan drawer), GDG Kathmandu organizers.
16. Footer: compact (GDG Kathmandu lockup, NPT note); quick links and venue block removed (now on Today/More). Page bottom padding clears the tab bar.

## Visual polish (global.css, tokens.css)
17. Mobile type scale: H1 2rem, H2 1.5rem, item 1.125rem, body 1rem, meta ≥0.875rem; band padding 2.5–3rem on mobile. Tap targets ≥44px (fix 36px rules). Fix the label-content-name-mismatch on the brand button and any color-contrast failures Lighthouse lists. No new fonts, colours or dependencies.

## Removed or moved (listed in result.md)
Removed: hamburger/mobile panel, header My Plan button, hero telemetry bar, hero inline links, closing CTA band, Builders/Developers band, footer quick links, Dec 19 Save buttons, Dec 19 speaker filter pills, day tabs. Moved to More > Past events & resources: Dec 18 and Dec 5 schedule/speakers, codelab explorer and prompts, guide/badges/cloud benefits, credits, Season Arc, My Plan, organizers.

## Checks
- `npm run build` passes; no console errors.
- After screenshots at 375/768/1440 for Today, Schedule, Speakers, More, and archive deep links; Lighthouse after on the same 3 pages.
- Now/Next at 09:00, 12:10, 14:40, 16:45 NPT Dec 19 and Dec 20; deep links `?view=codelabs`, `?view=guide`, `?view=credits`, `?view=schedule&day=dec18`, `?speaker=kshitiz-rimal` render content.
- Verifier (diff mode): 5-task walkthrough ≤2 taps from home at 375.
- Content diff: Dec 19 times, speakers and form URL unchanged in eventData.ts; no winners named.

## Review round 1: answers (verifier, plan mode)
Blocking items (5 marked BLOCKING; the reviewer's count line said 4):
- R1-1 community URLs derived from handles: ACCEPTED. Discord and GDG Community URLs stay exactly as in code/source. Instagram, LinkedIn, Facebook, X are built from the slideshow handles as https://www.instagram.com/gdg.kathmandu/, https://www.linkedin.com/company/gdg-kathmandu/, https://www.facebook.com/gdg.kathmandu, https://x.com/gdgkathmandu. Each returned HTTP 200 with curl on Dec 19 (Facebook redirects to /gdgkathmandu). Visible labels show the handle exactly as on the slide. result.md lists them as "derived from slideshow handles".
- R1-2 deep links and saved plan: ACCEPTED. `more` is added to ViewId, VALID_VIEWS, VIEW_TITLES and the nav. `view` + `day` parsing is unchanged, so `?view=schedule&day=dec18` still renders Dec 18 (archive banner instead of tabs) and buildUrl keeps `day`. `?speaker=<id>` still resolves through ALL_SPEAKERS for every day. `#cloud-credits-video` still opens the guide. PLAN_STORAGE_KEY, the migration and the saved-ID format are unchanged. More shows "My saved plan (N)" as its first item when N > 0, and Save buttons stay in archive views and drawers for Dec 5/18 items.
- R1-4 sticky stacking: ACCEPTED. Strip has a fixed height (2 rows, reserved min-height) so the 30 s refresh cannot shift layout; `html { scroll-padding-top / scroll-padding-bottom }` set to header + strip and tab bar heights; slot rows get scroll-margin. Check added: at 375×667 the Today H1 and Register CTA are visible above the fold with both bars present.
- R1-5 clock checks: ACCEPTED. Now/Next is checked at 09:59, 10:00, 10:45, 12:10, 13:00, 14:29, 14:40, 16:29, 16:30 NPT on Dec 19, Dec 18 and Dec 20 (all with explicit +05:45), plus one run with Chrome in a non-NPT zone (TZ=America/New_York) and the real clock. Strip tap opens Schedule.
- R1-8 winner wording: ACCEPTED. After build: `grep -rniE 'winner|won |champion|prize' src/ public/*.txt public/*.md` (text assets only), result recorded in result.md.
Non-blocking:
- R1-3 accepted: result.md names the removed Dec 19 Save buttons and header My Plan button.
- R1-6, R1-7 accepted: check-in copy limited to the run-of-show wording; 30 Days copy only from the script/EVENT_ARC, "Jan 2027", "dates to be announced".
- R1-9 accepted: Suspense fallback reads "Loading…" in a reserved-height box; lazy chunks tested with `vite preview` on the built `base: './'` output.
- R1-10 partly accepted: work is committed in stages (1 nav + strip + Today/More + contrast; 2 Schedule/Speakers/drawers; 3 partners/footer/polish), with build + screenshots after stage 1 and full checks at the end. Partners and footer simplification stay in scope (cheap and on the Today page the brief asks to simplify). PNG files confirmed in public/brochures/ before linking.
- R1-11 accepted: tokens --text-dark-primary/secondary/muted exist in tokens.css; the strip is a link to Schedule (not a CTA); Register appears only in the header and hero.

## Round 2: owner reply (relayed)
Owner: remove 30 Days of Building; the left-aligned sponsors section leaves the right half empty, so fix it; make the site "a little fancy" with the best design skills. The DevFest design system stays (not Proshore).
1. Remove 30 Days of Building from every page: the Today and More "What comes next" blocks, the Now/Next "ended" text, the closing-slot copy (DEC19_SCHEDULE subtitle and the Today day-at-a-glance), EVENT_ARC step 6, the SUBMISSION_MILESTONES Jan 2027 row, and the CodelabsView copy. The closing slot becomes "Closing remarks, giveaways and a community surprise" (hosting script wording).
2. Sponsors: a full-width light band (design.md pillar 5, white partner surfaces) with a centred heading and centred tier groups, so no half-empty row.
3. Visual interest, all within design.md and with motion off under prefers-reduced-motion:
   - Scalloped spectrum ribbon at the top edge (asset already in the repo).
   - A faint starfield and Kathmandu horizon line behind the hero only.
   - Mascot in the amber notched frame on desktop.
   - Staggered fade-up of the hero on load.
   - A Google 4-colour accent bar on section headings (not gradient text).
   - Day at a glance as a timeline with spectrum nodes.
   - Venue block with a map tile.
   - Community tiles with colour-coded icons and a hover lift.
   - Speaker avatars with a spectrum ring.
   - A static (not pulsing) live dot in the strip.
   - The ribbon repeated as the footer cap.
4. Re-run the build, the checks (clock, deep links, tap targets, images), Lighthouse and the screenshots, then the verifier in diff mode.

## Round 3: owner reply (relayed)
Owner: add the Veel logo (find the official one) and make every logo equally big.
- Veel's official logo is from veelapp.com, the site that ships it: https://cdn.veelapp.com/REVAMP/Icons/veel_logo.svg (light-surface version, 6 KB, no scripts). It is saved as public/assets/partners/veel.svg under the existing Creative Partner tier.
- Partners become one uniform grid of identical white tiles, with the tier name as a caption. Every logo is sized to the same visual area (6,400 px², capped at 168×84). Islington's crest gets a small boost for its built-in whitespace. Om Stationery Center has no logo in any source, so it stays a wordmark.

## Round 4: owner reply (relayed)
The owner asked to change "Main Festival" to "Conference Day". The rename covers all visible text: hero, page and tab titles, meta, OG and Twitter tags, the schedule title, credits, the plan drawer, event data and README. URLs and query params are unchanged. The slideshow and handbook in the other repo are not touched.

## Round 5: owner reply (relayed)
Owner: reschedule the afternoon. Kshitiz Rimal's talk moves to 3:00–3:30 PM and Closing to 3:30–4:00 PM, so the day ends at 4:00 PM. Senthil Kumar is removed silently from the schedule and speakers, with no cancellation text. Counts change from six talks to five. The Dec 19 schedule and speaker PNG downloads are hidden because those images still show the old afternoon. Saved plans drop the removed session id.

## Round 6: owner reply (relayed)
Owner: add a Credits section to the top navigation with today's credit links and guides on how to claim them ("It was already there in the website in previous version").
- The links come from EVENT_BENEFIT_LINKS group 'dec19-benefits', which was added in commit 78f7fce and is still in eventData.ts: Claim Link 1 and 2 (me.developers.google.com/benefits/claim/gdg-kathmandu-devfest-nepal-2026 and -2). Dec 18 and Dec 5 links are not shown.
- The nav grows to 5 items (Today, Schedule, Speakers, Credits, More). On phones each bottom tab is 75 px wide at 375 and the labels fit at 320.
- The Credits page has three sections: today's claim links (each with a Claim button and a Copy button), 3 how-to steps from the existing rules (personal @gmail.com account, Google Developer Profile, open a link), and guides (the 74 s video walkthrough labelled as from the Dec 5 Buildathon, the g.dev/ai/usecloudcredits guide, and the video download).
- The Dec 7–15 window archive is gone from this page. The Dec 18 links are still on the Guide archive page.

## Round 7: owner reply (relayed)
Kshitiz Rimal and Jitendra Gupta swap places. Kshitiz is now at 12:30–1:00 PM (Talk #3) and Jitendra at 3:00–3:30 PM (Talk #5). Titles and bios move with each speaker. The schedule order, speaker card order and Now/Next follow from the data. The slides are handled by another session.

## Round 8: owner reply (relayed)
Add the Strategic Partner: Islington College Research & Development. A search of islington.edu.np found no official R&D logo file, so the logo was cropped from the white card on the owner's poster (.agent/inbox/strategic-partner-islington-rnd-2026-12-19.png, crop box 295,789 to 785,1015, no poster background) into public/assets/partners/islington-college-rnd.png at 491×227. It is a new 'Strategic Partner' tier after "In Association with", using the same equal-area tile, with a 1.3× optical boost for its two-line wordmark.
