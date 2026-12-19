# Handoff
Goal: Make the DevFest Nepal 2026 site easy for participants to use on phones during the Dec 19 Main Festival, within the existing DevFest design system.

Done:
- Designer audit (audit.md): every view, drawer, filter and link group marked keep / simplify / move / remove.
- Plan (plan.md) reviewed in two verifier rounds (critique.md: 5 blocking issues, all accepted, plan changed).
- Navigation cut to 4 items: Today, Schedule, Speakers, More. Phones get a fixed bottom tab bar (64px, icon + label); desktop gets the same 4 items in the top nav. The header always shows a Register pill. The hamburger menu, mobile nav panel and header My Plan button were removed.
- Sticky Now/Next strip inside the sticky header on the 4 top-level pages, fixed 64px height (no layout shift on the 30 s refresh), tap opens Schedule (or scrolls to the live slot on Schedule). NPT logic in src/lib/nowNext.ts is unchanged.
- Today page: short hero (date line, title without gradient text or em dash, one sentence naming Builders and Developers, 2 CTAs: Register, Open map); "The day at a glance" (replaces the low-contrast "Three parts of the day" cards, dark-surface tokens); Getting there and check-in; Join the community (6 links); a centred full-width band of Dec 19 sponsors and partners (MLH and Gemini are Dec 5 only, so they are not listed for Dec 19).
- More page: venue and check-in, community, what comes next, Take home (schedule and speakers PNGs, 3 badge links), Past events & resources (Dec 18 schedule and mentors, Dec 5 schedule and speakers, codelabs and prompts, setup guide, cloud credits, Road to DevFest recordings, My saved plan), organizers. "My saved plan (N)" shows at the top when the visitor has saved items.
- Schedule and Speakers: Dec 19 only, no day tabs, filters or Save buttons; "Jump to what is on now"; live slot marked; "Save the schedule as an image". Archive days keep their old content behind a "Past events & resources · Back to More" banner.
- Drawers: Dec 19 sessions and speakers no longer show Dec 5 prep wording or Save buttons.
- Codelabs, Guide, Credits and the Plan drawer load on demand (React.lazy). Main JS went from 414 KB to 340 KB (115 KB to 100 KB gzip).
- Compact footer (GDG Kathmandu lockup, NPT note).

Files touched: src/App.tsx, src/main.tsx, src/data/nav.ts, src/data/eventData.ts (COMMUNITY_LINKS, DEC19_BADGE_LINKS added; nothing existing changed), src/components/{SiteHeader,NowNextPanel,OverviewView,ScheduleView,SpeakersView,Drawers,SiteFooter}.tsx, new src/components/{MoreView,FestivalBlocks,PlanDrawer}.tsx, new src/styles/festival.css.

How to verify:
- `npm install && npm run build && npx vite preview`, then open on a phone-sized window (375×667).
- Clock tests: `?now=2026-12-19T12:10:00%2B05:45` (Now Arindam Majumder, Next 12:30 PM Jitendra Gupta), `T14:40` (Abhishek Sharma, next 3:00 PM Senthil Kumar), `T09:59` (Starts today at 10:00 AM), `T16:30` and `2026-12-20` (ended; Next says stay in touch on Discord).
- Negative test (old deep links): `?view=codelabs`, `?view=guide`, `?view=guide#cloud-credits-video`, `?view=credits`, `?view=schedule&day=dec18`, `?view=speakers&day=dec5` all show their content under the "Past events & resources" banner with More highlighted; `?view=bogus` shows Today; `?view=speakers&speaker=kshitiz-rimal` opens the speaker drawer.
- Saved plan: put `["b1-lt06"]` in localStorage key `devfest-nepal-2026-plan`, open `?view=more`: "My saved plan (1)" appears and opens the plan drawer; the key and the legacy id migration are unchanged.

Deploy (live changes only):
- Owner decision. Push the branch and open a PR into main (`git push -u origin feature/simplify-festival-day-site`, then `gh pr create --base main`), or merge into main and push. `.github/workflows/deploy.yml` builds and publishes dist/ to GitHub Pages on every push to main; no settings, secrets or caches to change.
- Smoke test after the workflow finishes: load the Pages URL on a phone, check the 4-tab bar, the Now/Next strip at the real time, Register (opens forms.gle/E8pidJNnysTVJfBc8), Discord (discord.gg/QgmVbeUSJE), and `?view=codelabs`.
- Rollback: `git revert -m 1 <merge commit>` (or revert 93e3828 and later task commits) and push to main; Pages republishes the previous build.
- Limits: static site; nothing beyond GitHub Pages' usual cache (up to ~10 min). Lazy chunks use relative paths, so they work under the Pages subpath (`base: './'`); browsers holding an old tab open may fetch a removed chunk name only if they navigate to an archive page after the deploy, and a reload fixes it.

How to check the live app (live changes only): open https://gdg-kathmandu.github.io/devfest-nepal-2026-website/ on a phone. Healthy: bottom bar with Today, Schedule, Speakers, More; a Now/Next strip under the header showing the current Kumari Hall slot for Kathmandu time; Today shows "DevFest Nepal 2026 Main Festival" with Register and Open map; More lists "Past events & resources". Hard-refresh if the old menu still shows (Pages cache).

Decisions:
- Built by the lead only: the parts share App.tsx, global styles and data, so separate builders would have collided on files. Subagents used: designer (audit), verifier (plan review, 2 rounds), verifier (diff mode).
- New styles live in src/styles/festival.css, loaded after global.css, instead of editing the 4,200-line global.css; it only uses tokens from tokens.css.
- Instagram, LinkedIn, Facebook and X URLs are derived from the slideshow handles (@gdg.kathmandu, company/gdg-kathmandu, fb.com/gdg.kathmandu, @gdgkathmandu); each returned HTTP 200 on Dec 19 (Facebook redirects to /gdgkathmandu). Labels show the handles exactly as on the slide.
- Sponsors stay on Today (bottom) for partner visibility, flattened into one section; the designer suggested moving them to More.
- The community links appear on both Today and More so Discord is never more than one tap plus scroll away.
- `?day=dec18` without a view still lands on Today (same as before); `?speaker=<Dec 5 id>` opens the drawer over Today.
- Old components that are no longer rendered on Dec 19 were left in place in archive branches rather than deleted, to keep the change small on event day.

Verification: verifier (diff mode) found Blocking: 0. Its non-blocking notes: (1) the Dec 18 archive slot title "Introduction & Buildathon Results" names no one, but "Results" could read as an announcement. I left it because it is Dec 18 source wording; the owner can rename it. (2) The URL gains `view=overview` on load, which is harmless and is old behaviour. (3) Do not commit tsconfig.tsbuildinfo; I reverted it. (4) The 3:00 talk and Discord need a scroll after one tap. Lighthouse medians are in lighthouse/summary.md.
Small follow-up fix after verification: the compact page title band no longer draws a second divider above the first schedule row (CSS only).

Owner round 2 (relayed reply, after the first result): 30 Days of Building removed site-wide. The sponsors section is now a centred full-width light band, and sections use the full width on desktop. A visual layer was added in src/styles/festival.css: ribbon, hero sky, motion behind prefers-reduced-motion, Google accent bars, a timeline, a venue map tile, community tones, speaker rings, a live dot and a footer accent. Checks rerun after the change: functional checks pass, and Lighthouse is 98/100/100/100 on all four pages. A second verifier pass in diff mode covered this round; its result is in result.md.
Subagents used: designer (audit), verifier (plan review, 2 rounds), verifier (diff mode), and verifier (diff mode for owner round 2). The verifier role ran three times as separate instances.
CLAUDE.md still describes Jan 2027 as "30 Days of Building". I left it because it is project documentation, not site content; the owner may want it updated.

Owner round 3 (relayed reply): Veel logo added from Veel's official site (https://cdn.veelapp.com/REVAMP/Icons/veel_logo.svg, found on https://veelapp.com; Veel is the US AI creator-marketing platform with a Kathmandu office). Partners are now a uniform grid with equal-area logo sizing (OverviewView.tsx logoBox, festival.css .partner-grid). The verifier's round-2 defects ("In Association with" left-aligned at 375, Islington logo tiny) are fixed by this grid. The footer logo is lazy and loads on scroll (checked). This round I ran the checks myself (both verify-fix rounds were already used): build, the clock, deep links, saved plan, images, tap targets, above-the-fold and Lighthouse all pass. The after screenshots were regenerated with scrolling so the logos appear.

Owner round 4 (relayed): "Main Festival" is renamed to "Conference Day" in all site text: hero, document title, meta/OG/Twitter, schedule, credits, plan drawer, event data and README (12 places). Links and deep links are unchanged. The build has no "Main Festival" left. Checks rerun: Now/Next, deep links, tap targets and console all pass. CLAUDE.md still says "Main Festival" because it is project documentation, so it is left for the owner.

Owner round 5 (relayed): the Dec 19 afternoon changed. Kshitiz Rimal's talk is now 3:00–3:30 PM and Closing is 3:30–4:00 PM, so the day ends at 4:00 PM NPT. Senthil Kumar's talk and speaker card were removed silently, with no cancellation text. Talk counts went from six to five across Today, Speakers, meta and README. The Dec 19 schedule and speaker PNG downloads are hidden because those images still show the old afternoon. Plans saved before the change no longer count the removed session. Now/Next checks: 15:05 shows Kshitiz with Closing next at 3:30; 15:35 shows Closing with "Event ends at 4:00 PM"; 16:05 shows the event as ended.

Owner round 6 (relayed): there is a new top-level Credits tab, so the nav has 5 items: Today, Schedule, Speakers, Credits, More. It shows only today's claim links (Dec 19, from EVENT_BENEFIT_LINKS added in commit 78f7fce), 3 how-to steps, and guides: the video walkthrough (labelled as from the Dec 5 Buildathon), g.dev/ai/usecloudcredits and the video download. Checks: links, Copy, no tap target under 44px, bottom tabs 75 px each at 375 with labels fitting at 320, no overflow and no errors. Lighthouse on Credits is 93/100/100/100 (3 runs) and on Today 98/100/100/100.

Owner round 7 (relayed): Kshitiz Rimal and Jitendra Gupta swap slots. Kshitiz is now at 12:30–1:00 PM and Jitendra at 3:00–3:30 PM. Checks: at 12:10 Next is Kshitiz at 12:30; at 12:35 Now is Kshitiz; at 15:05 Now is Jitendra with Closing next at 3:30. Schedule rows and speaker cards are in the new order, the Jitendra speaker deep link shows 3:00–3:30 PM, and there are no errors.

Owner round 8 (relayed): Islington College Research & Development is added as Strategic Partner. islington.edu.np has no official logo file for it, so the logo is cropped cleanly from the owner's poster white card (public/assets/partners/islington-college-rnd.png). The partner grid now has 8 tiles: 4×2 on desktop and 2 per row on phones. Build passes, the logo loads at 375 and 1440, and there are no errors.

Open questions: none
