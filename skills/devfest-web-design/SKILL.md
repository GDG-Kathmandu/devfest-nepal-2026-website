---
name: devfest-web-design
description: Studio-grade, anti-AI-slop frontend design and engineering skill tailored for the DevFest Nepal 2026 (GDG Kathmandu) static web application, combining Anthropic's frontend-design, pbakaus/impeccable, cesaroeduardo/antiwebslop, nutlope/hallmark, and Vercel's web-interface-guidelines.
upstream_sources:
  - https://github.com/pbakaus/impeccable (.agents/skills/impeccable/SKILL.md, skill/reference/{layout,typeset,colorize,distill,craft-floor,critique,critique-rubric}.md)
  - https://github.com/cesaroeduardo/antiwebslop (skills/antiwebslop/{SKILL.md,references/anti-patterns.md})
  - https://github.com/nutlope/hallmark (skills/hallmark/{SKILL.md,references/{layout,craft}.md})
  - https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md
  - https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/434b7f91364665f2f733b310ec54809bf8f37937/command.md
---

# DevFest Nepal 2026 — Web Design & UX Skill

Build and refine the **DevFest Nepal 2026 (`GDG Kathmandu`)** web experience with the rigor of an editorial design director who refuses congested, card-heavy AI templates. Every token, layout structure, view boundary, and line of copy must serve a real attendee arriving at **Islington College, Kamal Margha, Kathmandu** — whether they are writing their first prompt without code (**Builder**) or shipping multi-agent systems (**Developer**).

---

## 1. Anti-AI-Slop Architecture & Design Discipline

*(Synthesized from `pbakaus/impeccable` (`craft-floor.md`, `distill.md`, `layout.md`, `typeset.md`, `critique-rubric.md`), `cesaroeduardo/antiwebslop` (`anti-patterns.md`), and `nutlope/hallmark` (`craft.md`, `layout.md`))*

### Multi-View Navigation Architecture (Ban 12,000px Vertical Dumps)
- **NEVER dump the entire festival into a congested 12,000px+ endless scroll.** Enforce a clean, single-row top navigation switching across **5 focused views**:
  1. **`Overview`** — Ultra-clean Hero, Dual-Audience (`Builders` vs. `Developers`) quick paths, `Start Here (15–30 min)` gateway, Nov 2026 – Jan 2027 arc, and Venue & Footer.
  2. **`Schedule`** — Role filter + Dec 5 Parallel-Track Timetable (`Kumari Hall`, `LT-04`, `LT-05`, `LT-06`, and unbroken `Brit Cafe` Builder Zone rail) + `MLH OrganizerHQ` / 10-day submission cutoff.
  3. **`Speakers`** — Clean editorial speaker directory with room/time assignments, prerequisites, and Passport stamp criteria.
  4. **`Codelabs`** — Searchable & filterable 51-Codelab Explorer, 3 Official Facilitator Decks, 6 Local Nepal Starter Prompts, and `localStorage` Shortlist (`My Buildathon Plan`).
  5. **`Guide & Badges`** — Pre-Flight Checklist (`@gmail.com`, GDP, Chrome Starter Tier), Dec 1 Gemini Model Migration Alert (`gemini-4-*` / `gemini-3.8-flash`), Official Badge Check-Ins (`#AIBuilders`, `devfest26-attendee`, `vibecode-np`), and downloadable PDF handbooks.
- Persist the active view in URL hash/query (`?view=schedule` or `#schedule`) and support keyboard/screen-reader accessibility (`aria-current="page"` / `role="tablist"`), with automatic scroll-to-top on view switch.
- **Working Memory Cap (`impeccable/critique-rubric.md`):** Keep top-level navigation to **≤ 5 destinations**, decision points to **≤ 4 visible choices**, and visible copy concise (cut redundant label + helper + card restatements).

### Ultra-Clean Hero Restraint
- Keep the Hero strictly uncluttered above the fold on both `1440×900` and `390×844`:
  1. **Single quiet context line** (e.g., `Saturday, Dec 5, 2026 · Islington College, Kathmandu`) — never stacked floating pill clusters, `"INTRODUCING"` kickers, or `"BETA"` / `"LIVE"` pulse dots.
  2. **Giant `Product Sans` display headline** (`700`, `clamp(2.5rem, 5.5vw, 4.25rem)`, `line-height: 1.05`, tracking `-0.02em` to `-0.03em`, `text-wrap: balance`, solid high-contrast ink rather than rainbow gradient-text clutter).
  3. **One calm, plain-English sentence** welcoming both **Builders** (plain-English prompts, no code required) and **Developers** (ADK, MCP, Cloud Run, Gemini 4).
  4. **Maximum 2 CTAs:** One primary filled action (`Explore Schedule` or `Start Here`) + one quiet secondary link/button (`Claim Builder Badge` or `View 51 Codelabs`).
- **HARD BAN inside Hero:** **Zero** nested 4-role switcher widgets, **zero** dual sub-cards, **zero** stat/metric rows (`300+ | 51 | 4`), and **zero** scroll-down chevrons stuffed inside the hero box. Role selection belongs cleanly inside the `Schedule` / `Codelabs` / `Guide & Badges` views (or as a compact, non-nested filter strip below).

### Anti-Card-Soup, Anti-Box-in-Box & Negative Space Rules
- **Follow the Surface Ladder (`hallmark/craft.md` & `impeccable/distill.md`):**
  1. **Whitespace first** (`80–112px` vertical section padding on desktop, `56–72px` on mobile) and alignment carry grouping before any box is drawn.
  2. **1px hairline rule** (`1px solid var(--surface-dark-border)` or `--border-light-hairline`) separates rows and sections — never `border-top` + `border-bottom` double borders on every list row (`antiwebslop` #51).
  3. **Tinted well** (a quiet surface step with **no** border) groups a distinct band.
  4. **Card** (a crisp `1px` border **or** subtle elevation — **never** both a hairline border AND a wide soft shadow on the same element, `antiwebslop` #48) is reserved ONLY for independently interactive or genuinely distinct objects.
- **HARD BAN on Box-in-Box Nesting (`craft-floor.md`, `antiwebslop` #10):** Never nest bordered/shadowed cards inside bordered/shadowed cards (max 1 level of containment). Replace card-soup grids (`icon tile + title + 2-line blurb + stacked pills`) with clean **editorial hairline lists, definition lists (`<dl>`), and full-width tables**.
- **Pill & Badge Discipline:** Max **1–2** compact metadata tags per item (prefer plain mono metadata or hairline separators over rounded pill clutter). Never stack pill rows above headings or wrap every attribute in a colored capsule.
- **Anti-AI-Slop Blacklist (Never Ship These Tells):**
  - **Banned Palettes:** Generic purple/indigo SaaS gradients (`#6366F1` → `#EC4899`), warm-cream + `#D97757` terracotta editorial clones, or pure `#000` + neon acid-green hacker clichés.
  - **Banned Template Chrome:** Tracked-out `ALL-CAPS` eyebrow kickers stacked above every heading (`craft-floor.md`, `antiwebslop` #24); `gradient-text` headlines (`antiwebslop` #2); `backdrop-filter: blur()` glassmorphism as default card skin (`antiwebslop` #3); side-stripe `border-left: 4px` on ordinary cards (`craft-floor.md`, `antiwebslop` #27); decorative `01 / 02 / 03` numbering on non-sequential content; appending `→` to every link/button; single italic-serif accent words; blinking cursors on static copy; `animate-ping` / `animate-pulse` decorative status dots; and emojis (`🚀 ✨ ⚡ 🔥`) used as UI icons or bullets (`antiwebslop` #17).
  - **Banned Copy Patterns (`antiwebslop` #20, #32, #33):** Never write *"Unlock the power of"*, *"Supercharge"*, *"Seamless"*, *"Not X. A Y."*, *"Fast. Secure. Reliable."*, or overuse em dashes (`—`). Use active-voice, plain-English labels (`"Save to plan"`, `"Reset filters"`, `"Copy model ID"`).
- **Evidence & Accuracy Guardrail:** Never publish unconfirmed Draft policies, internal speaker coordination notes, expired Workshop #2 12-hour credit URLs, DevFest 2025 dates, or unverified forms (`forms.gle/5iu7cq8EGY9mt6c46`). Keep Dec 19 registration (`https://forms.gle/E8pidJNnysTVJfBc8`) strictly distinct from Dec 5.

---

## 2. Aesthetic Fidelity & Mandatory Typography (`design.md`)

Always inspect `design.md` in the project root as the canonical token sheet and preserve these brand invariants:
- **Primary Canvas & Surface Hierarchy:** Deep DevFest cosmic navy (`#0A0D12` → `#0E1C35` → `#0F1F3C` → `#0E131E`, `color-scheme: dark`), elevated slate/navy steps (`#132445`) with crisp `1px` hairlines (`rgba(255, 255, 255, 0.14)`), and high-contrast white partner/table cards (`#FFFFFF` / `#F2F3F3`) where light bands earn contrast.
- **Signature DevFest Lockup & Scalloped Rainbow Border:** Preserve the `{ DevFest Nepal 2026 }` typographic lockup and the scalloped Google 4-color rainbow ribbon (`16–36px` height) as the singular brand frame at the top edge/footer — never plastered onto inner cards.
- **Mandatory Font Stack (Verified HTTP 200 Google Fonts WOFF2):**
  Load via this exact `<link>` in `index.html` (remove `Plus Jakarta Sans` and `Inter`):
  ```html
  <link
    href="https://fonts.googleapis.com/css2?family=Product+Sans:wght@400;700&family=Google+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap"
    rel="stylesheet"
  />
  ```
  - **Display & Headings:** `'Product Sans', 'Google Sans', system-ui, -apple-system, sans-serif` (`400;700`), `text-wrap: balance`, tracking `-0.02em` to `-0.03em` (never tighter than `-0.04em`).
  - **Body & UI:** `'Google Sans', system-ui, -apple-system, sans-serif` (`400;500;700`), `>= 16px` base size, `1.55–1.6` line-height (slightly increased on dark navy for perceptual legibility), `text-wrap: pretty`, prose line lengths `45–75ch` (`< 80ch`).
  - **Code, Model IDs, Room Codes & Timestamps:** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (`400;500`) with `font-variant-ligatures: none` and `translate="no"`. Never use monospace as body copy (`antiwebslop` #65).
  - Use `font-variant-numeric: tabular-nums` on all schedule times, durations, counts, and figures.

---

## 3. Dual-Audience UX: Builders, Developers & Non-Tech Empathy

- **Unmistakable Dual-Audience Clarity:** Make it immediately clear that **non-coders are first-class participants** (*"No coding required — build with plain-English prompts in Brit Cafe, or dive into ADK, MCP & Cloud Run in LT-04/05/06"*).
  - **Builders** (`#FBBF24` dark / `#B45309` light): prompt-first prototyping with Google AI Studio & Stitch.
  - **Developers** (`#60A5FA` dark / `#1D4ED8` light): Antigravity 2.0, ADK, MCP, Ollama, Flutter, and Cloud Run.
- **Plain-English Jargon Empathy:** Every first appearance of technical acronyms (`ADK`, `MCP`, `RAG`, `Ollama`, `Starter Tier`, `GDP`, `BYOK`, `MLH OrganizerHQ`) must include an accessible plain-English tooltip, `<abbr>` expansion, or inline micro-gloss.
- **"Start Here (15–30 min)" Gateway Before the 51-Codelab Catalog:**
  - Never dump all **51 codelabs + 3 facilitator decks** onto a newcomer on the `Overview` view.
  - On `Overview`, surface a clean **"Start Here (15–30 min)"** fast-track list (editorial rows, not heavy cards) featuring:
    1. **Browser-First (No Install):** *Vibe Code with Gemini in Google AI Studio* / *Launch your portfolio website with AI* (`LT-06`, ~15 min).
    2. **Agentic Tooling Quick-Start:** *Developer Knowledge MCP in Antigravity* (`LT-04`, 25 min).
    3. **Cloud + Database Quick-Start:** *Build a database-backed web app with Cloud SQL* (`LT-05`, ~30 min).
    4. **6 Local Nepal / Campus Starter Prompts** (Buildathon Session Finder, Campus Lost & Found, Nepali–English Notice Simplifier, Neighborhood Repair Map, Community Resource Directory, Volunteer Shift Board) + **7 Builder Recipes** (`g.dev/ai/builderrecipes`).
  - Link straight to the dedicated **`Codelabs`** view for full search, filters, and all 51 labs + 3 facilitator decks.

---

## 4. Required Interactive Capabilities Across Views

1. **Role Filter (`Builder` | `Developer` | `Speaker/Mentor` | `Organizer/Volunteer`):**
   - Accessible segmented control (`role="tablist"` / `aria-pressed`) placed cleanly inside **`Schedule`** / **`Guide & Badges`** (NOT nested inside the Hero). Persisted in URL query param or `localStorage`.
   - Highlights relevant timetable tracks, prerequisites, and checklist items per role (`Builder` → `Brit Cafe` + approachable labs; `Developer` → `LT-04`/`LT-05`/`LT-06` ADK/MCP/Cloud Run prereqs; `Speaker/Mentor` → room specs & Passport stamps; `Organizer/Volunteer` → `8:00 AM` huddle & `MLH OrganizerHQ` closeout).
2. **Dec 5 Parallel-Track Schedule (`Kumari Hall`, `LT-04`, `LT-05`, `LT-06`, `Brit Cafe`):**
   - Preserve exact Islington College room codes, exact Build Zone names, and the authoritative Dec 1 NPT timetable:
     - **`Kumari Hall` (`10:00–10:30 AM`):** Buildathon Introduction & Format Explanation.
     - **Parallel Block 1 (`12:15–1:45 PM`, 90 min):**
       - **`LT-04` (`Agentic AI & Developer Tooling`):** Siman Giri — *From Next Token to Real Action: What Agents Are and How They Work*
       - **`LT-05` (`AI on Cloud & Product Engineering`):** Vo Tu Duc — *Deploying Your First Production RAG Agent (ADK & Cloud Run)*
       - **`LT-06` (`Web, Mobile & Applied AI`):** Akansha Jain — *Build an AI Agent That Lives on Your Phone*
     - **Parallel Block 2 (`2:30–3:30 PM`, 60 min):**
       - **`LT-04` (`Agentic AI & Developer Tooling`):** Aatiz Ghimire — *Local Multi-Agent Systems with Google ADK & Ollama*
       - **`LT-05` (`AI on Cloud & Product Engineering`):** Rashika Karki — *The art of building software that didn't exist yesterday using Gemini*
       - **`LT-06` (`Web, Mobile & Applied AI`):** Simar Preet Singh — *Function Calling with Gemini: Let Your App's Features Become Tools*
     - **`Brit Cafe` (`Builder Zone — Always Open in Parallel, 10:30 AM – 4:45 PM`):** Render as a **continuous, unbroken parallel rail / spanning band** alongside `10:30 AM – 12:00 PM` ideation, Block 1, Lunch (`1:45–2:30 PM`, Group Photo `2:00 PM`), Block 2, and `3:30–4:45 PM` Builder Zone / Networking.
     - Include `9:00–10:00 AM` Registration, `5:00–6:00 PM` Wrap-up, and `6:00–8:00 PM` Post-Event Submissions (`MLH 8:00 PM` + GDG 10-day window `Dec 5–15`).
     - On `390px` mobile, stack cleanly without horizontal overflow while keeping the `Brit Cafe` open-status strip visible.
3. **Searchable & Filterable 51-Codelab Explorer + 3 Facilitator Decks (`Codelabs` view):**
   - Real-time search input (with explicit `<label htmlFor>`, `type="search"`, `autocomplete="off"`) + clean filter controls for **Build Zone** (`LT-04`, `LT-05`, `LT-06`, `Starter / General`), **Audience** (`Builder-friendly`, `Developer`), and **Duration** (`<= 30 min`, `30–60 min`, `Deep Dive`).
   - Dedicated top strip for the **3 Official Facilitator Decks** (`LT-04`, `LT-06`, `LT-05`).
   - **LocalStorage Shortlist ("My Buildathon Plan"):** One-tap save/remove toggle on codelabs and sessions, persisted in `localStorage` with a live count (`aria-live="polite"`) and saved-only filter. Render codelab rows as a crisp, scannable hairline list/index rather than 51 identical shadowed cards.
4. **Pre-Flight Checklist & Dec 1 Gemini Model Migration Alert (`Guide & Badges` view):**
   - **Pre-Flight Check:** Personal `@gmail.com` account (warn against Workspace/Education accounts for Starter Tier & `#AIBuilders`), active **Google Developer Profile (GDP)**, and Chrome signed-in profile.
   - **Dec 1, 2026 Model Migration Alert:** Warn participants and speakers **NEVER** to pin `gemini-2.5-pro` or `gemini-2.5-flash` (auto-routing to `gemini-3.8-flash` / `gemini-3.5-flash-lite` at new pricing). Provide one-click copyable current IDs with `translate="no"`:
     - `gemini-4-hydrogen`, `gemini-4-neon`, `gemini-4-carbon`, `gemini-4-argon`, `gemini-3.8-flash`.
5. **Official Badge Check-Ins & Submission Pipelines (`Guide & Badges` + `Schedule`):**
   - Official links (`rel="noopener noreferrer"`):
     - **Builder Member Badge (`#AIBuilders`):** `https://goo.gle/builders`
     - **2026 DevFest Attendee Badge:** `https://goo.gle/devfest26-attendee`
     - **Build with AI / Vibe Coding Handbook:** `https://g.dev/ai/vibecode-np`
   - Clearly separate **Same-Day MLH Hack Days (`Dec 5, 8:00 PM NPT` via MLH OrganizerHQ)** from **GDG Kathmandu 10-Day Continuation (`Dec 5–15`)** feeding into **Dec 18 Doomsday Buildathon** (`5` live demos).
6. **Full Nov 2026 – Jan 2027 Event Timeline (`Overview`):**
   - Clean, scannable 6-milestone editorial list:
     1. **Sat, Nov 21:** Road to DevFest Workshop #1 (Online — Sajeetharan Sinnathurai, recording linked)
     2. **Sat, Nov 28:** Road to DevFest Workshop #2 (Online — Tarun Jain, recording linked)
     3. **Sat, Dec 5:** Agents of Change: Buildathon (Islington College — 300 participants, 4 parallel tracks)
     4. **Fri, Dec 18:** Doomsday Buildathon (Islington College — 151 participants, 3 tracks, 5 live demos)
     5. **Sat, Dec 19:** DevFest Nepal 2026 Main Festival (Islington College — 350 participants, 1 main track, separate `forms.gle/E8pidJNnysTVJfBc8`)
     6. **Jan 2027:** 30 Days of Building / Learning (Islington College / Online Discord)

---

## 5. Technical, Accessibility & Visual QA Standards

*(Integrating Vercel's `web-interface-guidelines` + `impeccable`/`hallmark` QA gates)*

- **Stack:** Static **Vite + React** (`base: './'` in `vite.config.*`), `<meta name="theme-color" content="#0B1528" />`, `color-scheme: dark`, explicit `width` and `height` on all `<img>` and SVG marks (`CLS < 0.1`).
- **Accessibility & Keyboard Craft:** Semantic `<button>`, `<a href>`, `<label htmlFor>`, `<dl>`, `<table>`; visually hidden-until-focused `"Skip to main content"` link; `<header>`, `<nav>`, `<main>`, `<footer>`; visible `:focus-visible` ring (`2px` solid accent + `2px` offset); `aria-label` on icon-only buttons; `aria-hidden="true"` on decorative icons/scallops; `aria-live="polite"` on filter counts, shortlist updates, and copy confirmations; WCAG AA contrast (`>= 4.5:1` body/muted text, `>= 3:1` large headings/controls).
- **Mobile-First `390px` Ergonomics & Motion:** `>= 44×44px` touch targets (`>= 8px` gap, `touch-action: manipulation`); `document.documentElement.scrollWidth <= window.innerWidth` at both `1440px` and `390px`; animate `transform` and `opacity` only (never `transition: all`); wrap animations in `@media (prefers-reduced-motion: reduce)`; use real typographic ellipsis `…` and curly quotes where appropriate.
- **Mandatory Post-Build Headless Chrome Visual QA:**
  1. Run `npm run build` and serve `dist/` locally.
  2. Capture screenshots at **`1440×900`** and **`390×844`** across the views (`Overview`, `Schedule`, `Speakers`, `Codelabs`, `Guide & Badges`) and inspect them with `read_file`.
  3. Verify zero console/network/font errors (confirming `Product Sans`, `Google Sans`, and `JetBrains Mono` load cleanly), zero horizontal overflow (`scrollWidth <= innerWidth`), uncluttered above-the-fold hero height, unbroken `Brit Cafe` parallel track, and `localStorage` shortlist persistence.
