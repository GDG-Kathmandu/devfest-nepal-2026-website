# Task result
Status: done
Summary: The site is now four tabs (Today, Schedule, Speakers, More) with a sticky Now/Next strip, a short Today page and a More page that holds all past events and resources, all in the existing DevFest design. Old URLs still work, and Lighthouse Accessibility is now 100 on every page.
Evidence: `npm run build` passes. Verifier (diff mode) reported Blocking: 0: the 5-task walkthrough takes ≤1 tap from home at 375×667, there are 0 console errors, Now/Next is correct from 09:30 to 16:45 (also with the browser in America/New_York), and ?view=codelabs and ?view=guide land on their content. Lighthouse mobile median before→after (Perf/A11y/BP/SEO): Today 97/96/100/100 → 99/100/100/100, Schedule 100/97/100/100 → 99/100/100/100, Speakers 99/97/100/100 → 100/100/100/100.
Files changed: src/App.tsx, src/main.tsx, src/data/nav.ts, src/data/eventData.ts (adds COMMUNITY_LINKS and DEC19_BADGE_LINKS), src/components/{SiteHeader,NowNextPanel,OverviewView,ScheduleView,SpeakersView,Drawers,SiteFooter}.tsx, new src/components/{MoreView,FestivalBlocks,PlanDrawer}.tsx, new src/styles/festival.css, task files in .agent/tasks/20261219-0850-refine-the-devfest-nepal/
Branch: feature/simplify-festival-day-site
Open questions: none
Next step: The owner reviews the change, then pushes the branch and opens a PR into main (or merges to main) so the Pages workflow publishes it. Pushing is the owner's call.
Live change: yes. It takes effect on the first deploy, with no manual steps. GitHub Pages can cache the old page for up to about 10 minutes, and a reload fixes that.
Lesson candidate: On event-day sites, put Now/Next inside the sticky header with a fixed height and route old views under a "Past events" hub instead of deleting them; deep links keep working and the change stays small.

## What changed for participants
Simplified:
- Navigation: 5 tabs + hamburger menu + My Plan button → 4 tabs, as a bottom tab bar on phones and a top nav on desktop. Register is always in the header.
- Today page: from 6 bands (about 8,800 px tall at 375) to hero + day at a glance + venue/check-in + community + what comes next + partners (about 3,500 px).
- Schedule and Speakers: Dec 19 only, with "Jump to what is on now" and the live slot marked.
- "Three parts of the day" cards (low contrast) → "The day at a glance" list using the dark-surface tokens (AA).
- Footer: compact lockup and NPT note.

Moved to More > "Past events & resources" (same URLs still work): Dec 18 schedule and mentors, Dec 5 schedule/room navigator and speakers/slides, codelab explorer and starter prompts, setup guide/brochures/cloud benefits/badges page, cloud credits (Dec 7–15), Road to DevFest recordings (from Season Arc), My saved plan (shown at the top of More when the visitor has saved items), organizers.

Removed:
- Hamburger menu and mobile nav panel
- Header My Plan button
- Hero telemetry bar, hero inline links (Speakers, Cloud Benefits, Schedule PNG, Speakers PNG; the PNGs are now under More > Take home)
- Hero gradient text, mascot on phones, starfield behind the hero text
- Builders/Developers band (both audiences are named in the hero sentence instead)
- Season Arc band (recordings are now under More)
- Closing CTA band, footer quick links and footer venue block
- Schedule/Speakers day tabs and their action rows
- Dec 19 Save buttons (rows, cards and drawers)
- Dec 19 speaker filter pills
- The large Now/Next panel (replaced by the sticky strip)
- The Dec 5 codelab count in the room navigator button

Community links: the Discord and GDG Community URLs are exactly as in the source. The Instagram, LinkedIn, Facebook and X URLs are derived from the slideshow handles (@gdg.kathmandu, company/gdg-kathmandu, fb.com/gdg.kathmandu, @gdgkathmandu); each returned HTTP 200 on Dec 19. The registration URL is unchanged.
Winner check: `grep -rniE 'winner|\bwon\b|champion|prize'` over src/ and public text assets finds one generic Dec 5 MLH rule ("winner contenders") that names no one.
Screenshots: .agent/tasks/20261219-0850-refine-the-devfest-nepal/screenshots/before/ and screenshots/after/ (<page>-<375|768|1440>-fold.png and -full.jpg). Lighthouse: lighthouse/summary.md.
Merge: I fetched origin/main before writing this. It has no new commits since 76e6845, so no merge was needed and the branch already contains it.
