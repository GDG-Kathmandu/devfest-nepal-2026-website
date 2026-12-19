# Task brief
Project: devfest-website
Path: /Users/gauravgiri/Developer/devfest-nepal-2026-website
Goal: Update the DevFest Nepal 2026 website completely for today, Sat Dec 19, 2026 (Main Festival / Conference Day), replacing the Dec 18 Doomsday Buildathon focus.
Done when:
- Home/Overview leads with "Today: DevFest Nepal 2026 — Main Festival", Sat Dec 19, 2026, Islington College, Kamal Margha, Kathmandu, 9:00 AM–5:00 PM NPT, audiences Builders AND Developers (keep both), registration link https://forms.gle/E8pidJNnysTVJfBc8 (separate from any Dec 18 form). Countdowns and "upcoming" copy no longer point at Dec 18 or earlier dates.
- Schedule view opens on Dec 19 with this run of show (NPT): 10:00–10:45 Registration; 10:45–11:00 Keynote + GDG Intro; 11:00–1:00 Sessions & Lightning Talks; 1:00–1:15 Photo Session; 1:15–2:00 Lunch; 2:00–3:00 Panel Discussion (4 panelists + 1 moderator); 3:00–3:40 Lightning Talks 2 & 3; 4:00–4:30 Closing + Intro to 30 Days of Building; 4:30–5:30 Networking; 6:30–8:30 Community Dinner / AfterParty. Show a live "Now / Next" based on Asia/Kathmandu time (UTC+5:45), correct before, during and after the event. Do not publish the internal 8:00 prep or 5:30 wrap-up slots. Do not invent per-speaker slot times; if exact talk times are unknown, list talks under their block.
- Speakers for Dec 19 (with talk titles): Abhishek Sharma — Accelerating Enterprise Development: Building an Intelligent Self-Service Platform on Google Cloud with Google AI & Cloud Native; Arindam Majumder — Fix the Harness, Not the Model: Self-Improving Agents with Harness²; Damian Sire — Building an AI-Powered Game Engine for the Web; Senthil Kumar — From "Waaah" to "Why": How I Built a Baby Cry Translator with Google AI; Jitendra Gupta — Engineering the Agentic SDLC: Specs, Skills & MCP with Antigravity CLI. Do NOT list Kshitiz Rimal (unconfirmed). Reuse existing speaker photos/data in the repo where they exist; no invented bios.
- Dec 18 Doomsday Buildathon is shown as completed (past tense, thanks to finalists/mentors). Owner instruction: do NOT announce or name winners. Dec 5 content stays as past/archive. Jan 2027 "30 Days of Building" is mentioned as what comes next (closing session intro), without invented dates.
- Every view (Overview, Schedule, Speakers, Codelabs, Guide & Badges), footer, drawers, index.html meta/title/OG text and README are consistent with Dec 19; grep finds no stale "upcoming Dec 18"/"tomorrow" style copy.
- `npm run build` passes; the built site checked in a browser or headless at desktop and mobile widths (screenshots in the task folder) for the Overview and Schedule views. Negative check: with the clock set to Dec 18 and to Dec 20 (inject the time in the Now/Next logic or test), the Now/Next display shows "starts at…" and "event ended" respectively, not a wrong live slot.
- Also write a short CLAUDE.md for the repo (stack, commands, data file src/data/eventData.ts, design rules from design.md and skills/devfest-web-design/SKILL.md, deploy = GitHub Pages from main) — this repo had none.
Context: source of truth for event facts is /Users/gauravgiri/Developer/temp/gdg-devfest-2026/context/dec18-and-dec19.md (section 2) and that repo's AGENTS.md rules (never use 2025 materials; keep Builders and Developers). Last site commit 78f7fce focused it on Dec 18. Event is happening today, so keep the change focused and ship fast. The site deploys to GitHub Pages when main is pushed: that is the owner's push.
Read first: README.md, design.md, skills/devfest-web-design/SKILL.md, src/data/eventData.ts.
Tools: npm, vite, a headless browser for screenshots if available.
Helper: none, because it is a content update on one data file and a few views.
Fixes: none
Trial: none
Live change: yes. handoff.md: how to publish (push main / Pages workflow) and what to check on the live site.
Time check: npm install and build; start them first.
Out of bounds: no push; no new third-party services; no personal data of attendees; do not change form links other than the Dec 19 registration link above.
Needs owner approval for: push, deploy, delete, production changes
Final message: use the task result format.
