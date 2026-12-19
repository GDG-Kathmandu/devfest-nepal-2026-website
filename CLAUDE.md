# DevFest Nepal 2026 website

Static single-page site for GDG Kathmandu's DevFest Nepal 2026. Today's focus (Sat Dec 19, 2026): the Main Festival in Kumari Hall, Islington College, Kamal Margha, Kathmandu, 10:00 AM–4:30 PM NPT. Dec 18 Doomsday Buildathon and Dec 5 Buildathon are completed archive; Jan 2027 is "30 Days of Building".

## Stack and commands
- React 19 + TypeScript + Vite 6, `lucide-react` icons. No backend, no router (views switch via `?view=` and `?day=` query params in `src/App.tsx`).
- `npm install`, `npm run dev`, `npm run build` (runs `tsc -b` then `vite build`, output in `dist/`), `npm run preview`.
- `vite.config.ts` uses `base: './'` so the build works on a GitHub Pages subpath.

## Where things live
- `src/data/eventData.ts` is the single source of event facts: `VENUE_INFO` (links, form URLs), `DEC19_SCHEDULE`, `DEC19_SPEAKERS`, `DEC18_*`, `DEC5_*`, `EVENT_ARC`, sponsors. Edit content here first; views read from it.
- `src/lib/nowNext.ts` and `src/components/NowNextPanel.tsx`: live Now / Next for Dec 19 in NPT (UTC+5:45). Slots need 24h `start`/`end`. Pin the clock for tests with `?now=<ISO with offset>`.
- `src/components/*View.tsx`: Overview, Schedule, Speakers, Codelabs, Credits (archive), Guide & Badges. `Drawers.tsx`: My Plan and session drawers. Styles in `src/styles/`.
- `public/` holds brochures, guides, partner logos; they are served as-is.

## Rules
- Source of truth for Dec 19: the Main Festival stage slideshow and hosting script in the gdg-devfest-2026 repo (`deliverables/`). Do not publish unconfirmed speakers or times, attendee data, or internal prep/wrap-up slots.
- Do not announce or name Buildathon winners unless the owner says so.
- Keep both audiences, Builders and Developers, in event copy. Never use DevFest 2025 material.
- Keep the Dec 19 registration form (`dec19RegistrationUrl`) separate from Dec 18 and Dec 5 forms. Do not change form links without being asked.
- Design: follow `design.md` (cosmic navy tokens, Google spectrum accents, WCAG AA contrast) and `skills/devfest-web-design/SKILL.md` (5 views max, restrained hero with at most 2 CTAs, no card-in-card, no gradient text, no emoji icons, plain-English labels, avoid em-dash overuse). If a Proshore or De Heus design plugin is in play, check before replacing this system.
- Times are NPT. Use `Asia/Kathmandu` or the fixed +5:45 offset; never the viewer's local zone.

## Deploy
GitHub Pages from `main`: `.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`. Pushing is the owner's decision; work on a branch and open a PR.
