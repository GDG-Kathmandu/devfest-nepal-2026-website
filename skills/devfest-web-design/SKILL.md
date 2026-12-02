---
name: devfest-web-design
description: Studio-grade, anti-AI-slop frontend design and engineering skill tailored for the DevFest Nepal 2026 (GDG Kathmandu) static web application, combining Anthropic's frontend-design aesthetic discipline with Vercel's Web Interface Guidelines accessibility and UX rigor.
upstream_source: https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md
complementary_source: https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/434b7f91364665f2f733b310ec54809bf8f37937/command.md
---

# DevFest Nepal 2026 — Web Design & UX Skill

Build and refine the **DevFest Nepal 2026 (`GDG Kathmandu`)** web experience with the point of view of a design lead who refuses generic AI templates. Every visual token, layout structure, interactive flow, and line of copy must serve a real attendee arriving at **Islington College, Kamal Margha, Kathmandu** — whether they are writing their first prompt without code (**Builder**) or shipping multi-agent systems (**Developer**).

---

## 1. Core Design Philosophy & Anti-Slop Calibration

*(Preserved and adapted from Anthropic's `frontend-design` skill)*

### Ground Design in the Subject Matter
- **Subject & Theme:** DevFest Nepal 2026 — *"Build, Secure, Scale"* across the Nov 2026 – Jan 2027 arc, centered on the **Dec 5 Agents of Change: Buildathon**.
- **Two-Pass Workflow (Mandatory Before Coding New Views):**
  1. **Pass 1 — Design Plan:** Define 4–6 named hex tokens (referencing `design.md`), typography roles, one-sentence layout prose + ASCII wireframe, alignment rule (left-aligned editorial reading flow; tabular/grid alignment for schedules), and the single bold visual signature.
  2. **Pass 2 — Anti-Slop Critique:** Compare the plan against the cliché checklist below. If any surface reads like a generic hackathon/SaaS template rather than GDG Kathmandu's tactile DevFest identity, revise it before writing code.

### Anti-AI-Slop Blacklist (Never Ship These Tells)
- **Banned Palettes:** Generic purple/indigo SaaS gradients (`#6366F1` → `#EC4899`), warm-cream + `#D97757` terracotta editorial clones, or near-black + neon acid-green hacker clichés.
- **Banned Card Soup:** Chopping every section into identical rounded cards with `rgba(0,0,0,.1)` drop shadows, uniform `border-radius`, and decorative gradient washes.
- **Banned Template Chrome:**
  - Tracked-out `ALL-CAPS` eyebrow labels stacked above every heading.
  - Meta strings glued with middle dots (`A · B · C`) or `WORD — fragment` labels.
  - Appending `→` to every link and button label.
  - Accenting a random single word in every headline with italic/gradient text.
  - Decorative numbering (`01 / 02 / 03`) on non-sequential content (only number genuine sequences like the Nov–Jan timeline, 3-step Think → Build → Publish flow, or Passport stamp steps).
- **Restraint & Motion Discipline:** Spend boldness in one memorable place (the DevFest hero lockup + scalloped rainbow framing and tactile `Brit Cafe` parallel track band); keep supporting UI calm and disciplined. Use one purposeful load/reveal sequence rather than scattered fade-slide-up cards on scroll.

### UX Writing Discipline
- Write for the attendee in plain, active-voice English (`"Save to shortlist"`, `"Claim Builder Badge"`, `"Reset filters"` — never `"Submit"` or `"Continue"`).
- Name features by what people achieve, not internal architecture (`"Quick-Start Paths (15–30 min)"`, not `"Curated Tier-1 Codelab Matrix"`).
- Treat empty states (zero matching codelabs, empty shortlist) as helpful invitations to act with a one-click reset or recommended starter pick.
- **Evidence & Accuracy Guardrail:** Never publish unconfirmed Draft policies, internal speaker coordination notes, expired Workshop #2 12-hour credit URLs, DevFest 2025 dates, or unverified forms (`forms.gle/5iu7cq8EGY9mt6c46`). Keep Dec 19 registration (`https://forms.gle/E8pidJNnysTVJfBc8`) strictly distinct from Dec 5.

---

## 2. Aesthetic Fidelity (`design.md` & DevFest Visual System)

Always inspect `design.md` (when present in the project root) as the canonical token sheet and preserve these brand invariants:
- **Primary Canvas & Surface Hierarchy:** Deep DevFest navy `#0B1528`-era dark backdrop (`color-scheme: dark`), elevated slate/navy panels with crisp hairline or tactile block borders (`#20344B` / high-contrast surface steps) — never muddy gray-on-gray.
- **Signature DevFest Lockup & Scalloped Rainbow Border:** Preserve the `{ DevFest Nepal 2026 }` typographic lockup and the scalloped Google 4-color rainbow border (`#4285F4` Blue, `#EA4335` Red, `#FBBC04` Yellow, `#34A853` Green) as the signature brand frame — used deliberately, not plastered onto every inner card.
- **Typography:**
  - Display & Headings: **`Google Sans`** (500/700) with `text-wrap: balance`.
  - Body Copy: **`Google Sans Text`** (400/500/700), `>= 16px` base size, `1.5` line-height, line lengths `< 80ch`.
  - Code, Model IDs, Room Codes & Shortlinks: **`JetBrains Mono`** (400/500) with `font-variant-ligatures: none` and `translate="no"`.
  - Use `font-variant-numeric: tabular-nums` on all schedule times, durations, counts, and pricing figures.

---

## 3. Dual-Audience UX: Builders, Developers & Non-Tech Empathy

### Immediate Hero Clarity (Above the Fold)
- Within the first screen on both `1440px` desktop and `390px` mobile, make it unmistakable that **non-coders are first-class participants** (*"No coding required — build with plain-English prompts in Brit Cafe, or dive into ADK, MCP & Cloud Run in LT-04/05/06"*).
- Visually pair **Builders** (warm amber-tinted accent `#FBBC04` / `#FEF7E0` contrast tokens for prompt-first prototyping with Google AI Studio & Stitch) and **Developers** (Google Blue `#4285F4` / `#E8F0FE` contrast tokens for Antigravity 2.0, ADK, Ollama, Flutter, and Cloud Run).

### Plain-English Jargon Empathy
- Every first appearance of technical acronyms (`ADK`, `MCP`, `RAG`, `Ollama`, `Starter Tier`, `GDP`, `BYOK`, `MLH OrganizerHQ`) must include an accessible plain-English tooltip, `<abbr>` expansion, or inline micro-gloss (e.g., *"MCP — a standard plug that lets AI read tools and docs safely"*).

### "Start Here (15–30 min)" Gateway Before the 51-Codelab Catalog
- **Never** dump all **51 codelabs + 3 facilitator decks** onto a newcomer immediately.
- Render an obvious **"Start Here (15–30 min)"** fast-track gateway directly above or at the top of the curriculum section featuring:
  1. **Browser-First (No Install):** *Vibe Code with Gemini in Google AI Studio* / *Launch your portfolio website with AI* (`LT-06`, ~15 min).
  2. **Agentic Tooling Quick-Start:** *Developer Knowledge MCP in Antigravity* (`LT-04`, 25 min).
  3. **Cloud + Database Quick-Start:** *Build a database-backed web app with Cloud SQL* (`LT-05`, ~30 min).
  4. **6 Local Nepal / Campus Starter Prompts** (Buildathon Session Finder, Campus Lost & Found, Nepali–English Notice Simplifier, Neighborhood Repair Map, Community Resource Directory, Volunteer Shift Board) + **7 Builder Recipes** (`g.dev/ai/builderrecipes`).
- Only after that gateway offer the progressive **"Explore All 51 Codelabs & 3 Facilitator Decks"** browser.

---

## 4. Required Interactive Architecture

### 1. Role Switcher (`Builder` | `Developer` | `Speaker/Mentor` | `Organizer/Volunteer`)
- Implement as an accessible tablist or segmented `<button>` group with `aria-pressed` / `role="tab"`, persisted in URL query param (`?role=...`) or `localStorage`.
- Dynamically tailor:
  - Hero recommended starting action and Pre-Flight checklist emphasis.
  - Default schedule highlight (e.g., `Builder` spotlights `Brit Cafe` + approachable `LT-04`/`LT-05` blocks; `Developer` highlights `LT-04`/`LT-05`/`LT-06` prereqs and ADK/MCP/Cloud Run labs; `Speaker/Mentor` surfaces room specs, prereqs, and Passport stamp criteria; `Organizer/Volunteer` surfaces `8:00 AM` huddle, registration checks, and MLH OrganizerHQ closeout rules).

### 2. Vertical Parallel-Track Dec 5 Schedule (`Kumari Hall`, `LT-04`, `LT-05`, `LT-06`, `Brit Cafe`)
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
  - **`Brit Cafe` (`Builder Zone — Always Open in Parallel, 10:30 AM – 4:45 PM`):** Render as a **continuous, unbroken vertical rail / spanning band** alongside `10:30 AM – 12:00 PM` ideation, Block 1, Lunch (`1:45–2:30 PM`, Group Photo `2:00 PM`), Block 2, and `3:30–4:45 PM` Builder Zone / Networking — visibly communicating that mentors and help never close during talks.
  - Include `9:00–10:00 AM` Registration, `5:00–6:00 PM` Wrap-up, and `6:00–8:00 PM` Post-Event Submissions (`MLH 8:00 PM` + GDG 10-day window `Dec 5–15`).
  - On `390px` mobile, keep the schedule readable without horizontal table overflow (stacked time-block cards with an always-visible `Brit Cafe` open-status banner/strip).

### 3. Searchable & Filterable 51-Codelab Explorer + 3 Facilitator Decks
- Real-time search input (with explicit `<label>`, `type="search"`, `autocomplete="off"`) + filter chips for **Build Zone** (`LT-04`, `LT-05`, `LT-06`, `Starter / General`), **Audience** (`Builder-friendly`, `Developer`), and **Duration** (`<= 30 min`, `30–60 min`, `Deep Dive`).
- Separate prominent strip/drawer for the **3 Official Facilitator Decks** (`LT-04`, `LT-06`, `LT-05`) so mentors and self-paced learners can jump straight to slides.
- **LocalStorage Shortlist ("My Buildathon Plan"):** One-tap save/remove toggle on every codelab and session, persisted in `localStorage` with a live count badge (`aria-live="polite"`) and quick filter to view only saved items.
- Use `content-visibility: auto` or clean slice rendering so filtering 51+ items remains instant on mobile.

### 4. Pre-Flight Checklist & Dec 1 Gemini Model Migration Callout
- **Pre-Flight Check:** Personal `@gmail.com` account (warn against Workspace/Education accounts for Starter Tier & `#AIBuilders`), active **Google Developer Profile (GDP)**, and Chrome signed-in profile for Cloud Starter Tier / Credits.
- **Dec 1, 2026 Model Migration Alert (High-Contrast Banner):** Clearly warn participants and speakers **NEVER** to pin `gemini-2.5-pro` or `gemini-2.5-flash` (which auto-route to `gemini-3.8-flash` / `gemini-3.5-flash-lite` at new pricing). Provide one-click copyable current IDs with `translate="no"`:
  - `gemini-4-hydrogen`, `gemini-4-neon`, `gemini-4-carbon`, `gemini-4-argon`, `gemini-3.8-flash`.

### 5. Official Badge Check-Ins & Submission Pipelines
- Surface official check-in buttons with `rel="noopener noreferrer"` and plain instructions:
  - **Builder Member Badge (`#AIBuilders`):** `https://goo.gle/builders`
  - **2026 DevFest Attendee Badge:** `https://goo.gle/devfest26-attendee`
  - **Build with AI / Vibe Coding Handbook:** `https://g.dev/ai/vibecode-np`
- Clarify the two submission paths cleanly:
  - **Same-Day MLH Hack Days (`Dec 5, 8:00 PM NPT`):** Must submit via **MLH OrganizerHQ** (never substitute Devpost or a Google Form for MLH records).
  - **GDG Kathmandu 10-Day Continuation (`Dec 5–15`):** Cloud credits refreshing daily, feeding into the **Dec 18 Doomsday Buildathon** showcase (`5` selected live demos).

### 6. Full Nov 2026 – Jan 2027 Event Timeline
- Compact, scannable progression across all 6 milestones:
  1. **Sat, Nov 21:** Road to DevFest Workshop #1 (Online — Sajeetharan Sinnathurai, recording linked)
  2. **Sat, Nov 28:** Road to DevFest Workshop #2 (Online — Tarun Jain, recording linked)
  3. **Sat, Dec 5:** Agents of Change: Buildathon (Islington College — 300 participants, 4 parallel tracks)
  4. **Fri, Dec 18:** Doomsday Buildathon (Islington College — 151 participants, 3 tracks, 5 live demos)
  5. **Sat, Dec 19:** DevFest Nepal 2026 Main Festival (Islington College — 350 participants, 1 main track, separate `forms.gle/E8pidJNnysTVJfBc8`)
  6. **Jan 2027:** 30 Days of Building / Learning (Islington College / Online Discord)

---

## 5. Technical, Accessibility & Visual QA Standards

*(Integrating Vercel's `web-interface-guidelines` checklist)*

### Build & Static Portability
- **Stack:** Static **Vite + React** (`base: './'` in `vite.config.*`) so the compiled `dist/` bundle works cleanly on subpaths, GitHub Pages, or local file/static servers.
- Include `<meta name="theme-color" content="#0B1528" />` and `color-scheme: dark` on `<html>`.
- Place explicit `width` and `height` on all `<img>` and SVG brand marks to prevent CLS (`< 0.1`).

### Accessibility & Keyboard Craft
- **Semantic Elements:** `<button>` for actions/tabs/filters, `<a href>` for navigation/external links, `<label htmlFor>` on every search/filter input. Never use `<div onClick>` or `<span>` click handlers.
- **Skip Link & Landmarks:** Include a visually hidden-until-focused `"Skip to main content"` link, `<header>`, `<nav>`, `<main>`, `<footer>`, and `scroll-margin-top` on every section heading anchor so sticky navs never obscure jumped headings.
- **Focus Rings:** Visible `:focus-visible` ring (`2px` solid high-contrast accent + offset) on every interactive element. Never write `outline: none` without a visible replacement.
- **ARIA & Screen Readers:** `aria-label` on icon-only buttons (copy buttons, drawer close, shortlist star), `aria-hidden="true"` on decorative icons/scallops, `aria-live="polite"` on filter result counts, shortlist updates, and copy-to-clipboard confirmations.
- **WCAG AA Contrast:** Verify `>= 4.5:1` contrast for all body/muted text and `>= 3:1` for large headings, badges, and interactive borders against `#0B1528` and panel backgrounds.

### Mobile-First `390px` Ergonomics & Motion
- **Touch Targets:** Minimum `44×44px` hit target on every button, tab, filter chip, and shortlist toggle, with `>= 8px` spacing and `touch-action: manipulation`.
- **Zero Horizontal Overflow:** Test at `390px` width — `document.documentElement.scrollWidth <= window.innerWidth`. Apply `min-w-0` on flex children and `break-words` on long URLs/model IDs.
- **Modals & Drawers:** Use `overscroll-behavior: contain`, Escape-key close, and focus return to trigger.
- **Safe Motion:** Animate `transform` and `opacity` only (never `transition: all`). Wrap animations and smooth-scroll behavior in `@media (prefers-reduced-motion: reduce)` fallbacks.
- **Typography Polish:** Use real typographic ellipsis `…`, curly quotes where appropriate, and `…` on loading/status indicators.

### Mandatory Post-Build Headless Chrome Visual QA
Before declaring any UI milestone complete:
1. Run `npm run build` and serve `dist/` locally (e.g. `npx vite preview` or `python3 -m http.server`).
2. Launch headless Chrome/Playwright to capture full-page and above-the-fold screenshots at:
   - **Desktop:** `1440×900`
   - **Mobile:** `390×844`
3. Verify via automated DOM checks + visual inspection of the screenshots (`read_file` on the PNGs):
   - Zero console errors or failed asset/PDF/font requests.
   - `document.documentElement.scrollWidth <= window.innerWidth` at both `1440px` and `390px`.
   - Role switcher changes visible recommendations, codelab search/filter updates result count and empty state cleanly, shortlist persists across reload, and the `Brit Cafe` parallel track renders unbroken alongside Blocks 1 & 2.
   - No clipped text, overlapping sticky headers, broken SVG lockups, or unreadable low-contrast labels.
