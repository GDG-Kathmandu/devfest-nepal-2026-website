# Task brief
Project: devfest-website
Path: /Users/gauravgiri/Developer/devfest-nepal-2026-website
Goal: Refine the DevFest Nepal 2026 website completely so participants at today's Main Festival (Sat Dec 19, 2026) find what they need in seconds on their phones, with a clean, polished UI/UX in the existing DevFest design.
Owner's words: "refine completely the website using L3. make sure that the participants find the website very easy for them to navigate, don't complex things. ensure, the website looks good in UI/UX".
Done when:
- Audit first (designer subagent): list every view, drawer, filter, tooltip and link; mark each keep / simplify / move to archive / remove, judged by a participant's top tasks today: (1) what is on now and next, (2) the full day schedule with times, (3) who the speakers are, (4) where (Kumari Hall, Islington College) and how to register / check in, (5) Wi-Fi-free basics: community links (GDG Community, Discord, Instagram, LinkedIn, Facebook, X), (6) what comes next (30 Days of Building). Everything else (Dec 5 codelab explorer, Path Finder, Room Navigator, credit countdowns, badges, Dec 18 material) goes to one clearly labelled "Past events & resources" area or is removed if unused; no feature is deleted without listing it in result.md.
- Navigation: at most 4 top-level items on mobile (e.g. Today, Schedule, Speakers, More), reachable with one thumb; no hidden essentials; sticky Now/Next; every page answers "what do I do now" above the fold on a 375×667 phone.
- Visual polish within the existing DevFest/GDG design system (design.md, skills/devfest-web-design/SKILL.md; owner chose to keep it, not Proshore): consistent type scale and spacing, readable contrast (WCAG AA), tap targets ≥44px, no text over busy imagery, fix the low-contrast section headings seen in the current screenshot ("Three parts of the day" cards), no layout shift, fast first load (report Lighthouse mobile scores before/after: Performance, Accessibility, Best Practices, SEO; aim ≥90 on Accessibility).
- Content stays exactly the final source of truth: /Users/gauravgiri/Developer/temp/gdg-devfest-2026/deliverables/DevFest_Nepal_2026_Main_Festival_Stage_Slideshow.html and main_festival_hosting_script.md (10:00–4:30, Kumari Hall, Niural AI partner session 11:00, six speakers incl. Kshitiz Rimal with exact times, closing 4:00). No Dec 18 winners named. No invented facts.
- Verify (verifier subagent, diff mode): headless screenshots at 375, 768 and 1440 px for every top-level page before and after (in the task folder); a 5-task walkthrough on mobile ("find the 3:00 talk", "register", "find Discord", "what is next", "where is the hall") each done in ≤2 taps from the home page, recorded with the tap path; `npm run build` passes; no console errors; Now/Next correct for a clock before, during (e.g. 12:10, 2:40) and after the event. Negative check: an old deep link (`?view=codelabs`, `?view=guide`) still lands somewhere sensible, not a blank page.
- result.md lists what was simplified/moved/removed, before/after Lighthouse scores and the screenshot paths.
Context: today is the event; site is live on GitHub Pages from main (last commit 76e6845, the Dec 19 update by task 20261219-0830-bootstrap-claude-md; see its handoff.md). Keep the change shippable within the budget: polish and simplify rather than rebuild the stack.
Read first: the project's CLAUDE.md, design.md, skills/devfest-web-design/SKILL.md, src/data/eventData.ts, the previous task's handoff.md.
Tools: npm, vite, headless Chrome / Lighthouse.
Helper: plan, because L3: lead plus up to 3 subagents — designer (audit + IA + UI proposal), builder (implementation, if parts are independent), verifier (diff mode against the criteria above).
Fixes: none
Trial: none
Live change: yes. handoff.md: how to publish (push to main, Pages workflow) and what to check on the live site.
Time check: Lighthouse and screenshot runs; time one first.
Out of bounds: no push; no new backend or third-party trackers; no attendee personal data; keep the registration and community links exactly as in the source.
Needs owner approval for: push, deploy, delete, production changes
Final message: use the task result format.
