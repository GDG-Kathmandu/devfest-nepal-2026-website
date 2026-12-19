# Handoff
Goal: Update the DevFest Nepal 2026 site for Sat Dec 19 Main Festival, replacing the Dec 18 focus.
Done:
- Overview hero "Today: DevFest Nepal 2026 — Main Festival", Dec 19 10:00–4:30 PM NPT, Kumari Hall; Builders and Developers kept; Dec 19 registration link on all CTAs (header, footer, drawers, guide, credits).
- Schedule and Speakers open on Dec 19; Dec 18 tabs are labelled Completed (thanks only, no winners); Dec 5 archive untouched. Jan 2027 "30 Days of Building" mentioned without dates.
- Live Now/Next (src/lib/nowNext.ts, NowNextPanel) on Overview and Schedule; current slot highlighted. Test clock: `?now=2026-12-19T11:40:00+05:45`.
- Added Creative Partner (Veel) and Stationery Partner (Om Stationery Center) as text chips (no logo assets in repo); Discord link in footer. MLH/Gemini stay scoped to Dec 5.
- index.html title/description/OG, README, new CLAUDE.md.
Next: owner push; optionally add Veel/Om logos.
Files touched: see result.md.
How to verify: `npm install && npm run build && npx vite preview`; open `/?now=2026-12-18T10:00:00%2B05:45` (expect "Starts Sat, Dec 19 at 10:00 AM NPT") and `/?now=2026-12-20T10:00:00%2B05:45` (expect "Event ended"); `?now=2026-12-19T11:40:00%2B05:45` shows Damián Siré now, Arindam Majumder next at 12:00 PM.
Deploy (live changes only): owner pushes branch / merges to main; `.github/workflows/deploy.yml` publishes dist/ to GitHub Pages. Rollback: revert the merge commit and push. No size/timeouts concerns (static).
How to check the live app (live changes only): open the Pages URL; Overview shows "Today: DevFest Nepal 2026 — Main Festival" and a Now/Next strip matching the real Kathmandu time; Schedule opens on Dec 19; footer/header register links go to forms.gle/E8pidJNnysTVJfBc8.
Decisions:
- The orchestrator's message (commit e08723b of gdg-devfest-2026) superseded the brief: I verified the hosting script and slideshow, so Kshitiz Rimal IS included, exact talk times used, no panel, no 9–5, no AfterParty. This matches what the repo already had for Dec 19; I restored it and added start/end for Now/Next.
- Slides' Niural AI partner slot is a Dec 19 slot at 11:00.
- Event is treated as ended after 4:30 PM NPT.
- Mobile screenshots are cropped on the right by headless Chrome's minimum window width (also affects untouched text); not verified at a true 390px viewport.
Open questions: none
