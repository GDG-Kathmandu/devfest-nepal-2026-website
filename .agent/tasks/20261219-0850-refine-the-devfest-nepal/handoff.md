# Handoff
Goal: Make the DevFest Nepal 2026 site easy for participants to use on phones during the Dec 19 Main Festival, within the existing DevFest design system.

Done:
- Designer audit (audit.md): every view, drawer, filter and link group marked keep / simplify / move / remove.
- Plan (plan.md) reviewed in two verifier rounds (critique.md: 5 blocking issues, all accepted, plan changed).
- Navigation cut to 4 items: Today, Schedule, Speakers, More. Phones get a fixed bottom tab bar (64px, icon + label); desktop gets the same 4 items in the top nav. The header always shows a Register pill. The hamburger menu, mobile nav panel and header My Plan button were removed.
- Sticky Now/Next strip inside the sticky header on the 4 top-level pages, fixed 64px height (no layout shift on the 30 s refresh), tap opens Schedule (or scrolls to the live slot on Schedule). NPT logic in src/lib/nowNext.ts is unchanged.
- Today page: short hero (date line, title without gradient text or em dash, one sentence naming Builders and Developers, 2 CTAs: Register, Open map); "The day at a glance" (replaces the low-contrast "Three parts of the day" cards, dark-surface tokens); Getting there and check-in; Join the community (6 links); What comes next (30 Days of Building); Dec 19 sponsors and partners in white tiles (MLH and Gemini are Dec 5 only, so they are not listed for Dec 19).
- More page: venue and check-in, community, what comes next, Take home (schedule and speakers PNGs, 3 badge links), Past events & resources (Dec 18 schedule and mentors, Dec 5 schedule and speakers, codelabs and prompts, setup guide, cloud credits, Road to DevFest recordings, My saved plan), organizers. "My saved plan (N)" shows at the top when the visitor has saved items.
- Schedule and Speakers: Dec 19 only, no day tabs, filters or Save buttons; "Jump to what is on now"; live slot marked; "Save the schedule as an image". Archive days keep their old content behind a "Past events & resources · Back to More" banner.
- Drawers: Dec 19 sessions and speakers no longer show Dec 5 prep wording or Save buttons.
- Codelabs, Guide, Credits and the Plan drawer load on demand (React.lazy). Main JS went from 414 KB to 340 KB (115 KB to 100 KB gzip).
- Compact footer (GDG Kathmandu lockup, NPT note).

Files touched: src/App.tsx, src/main.tsx, src/data/nav.ts, src/data/eventData.ts (COMMUNITY_LINKS, DEC19_BADGE_LINKS added; nothing existing changed), src/components/{SiteHeader,NowNextPanel,OverviewView,ScheduleView,SpeakersView,Drawers,SiteFooter}.tsx, new src/components/{MoreView,FestivalBlocks,PlanDrawer}.tsx, new src/styles/festival.css.

How to verify:
- `npm install && npm run build && npx vite preview`, then open on a phone-sized window (375×667).
- Clock tests: `?now=2026-12-19T12:10:00%2B05:45` (Now Arindam Majumder, Next 12:30 PM Jitendra Gupta), `T14:40` (Abhishek Sharma, next 3:00 PM Senthil Kumar), `T09:59` (Starts today at 10:00 AM), `T16:30` and `2026-12-20` (ended, 30 Days of Building next).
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

Open questions: none
