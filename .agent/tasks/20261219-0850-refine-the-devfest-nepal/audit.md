# Audit and IA proposal: DevFest Nepal 2026, Main Festival day

Paths are relative to the repo root. "Archive" below means the new "Past events & resources" area. Design system unchanged (cosmic navy, Google spectrum, existing tokens and fonts).

## 1. Inventory

| Item | Where | What it does | Verdict | Reason (top task) |
|---|---|---|---|---|
| View: Overview | `OverviewView.tsx:19-509` | 6 bands: hero, "Three parts of the day", Builders/Developers split, Season Arc, Sponsors, closing CTA. About 8,800px tall at 375 | simplify | Task 1, 4, 6. Keep hero + Now/Next, venue, 3 parts; cut the rest (below) |
| Hero 2 CTAs + 4 inline links | `OverviewView.tsx:92-144` | View Schedule, Register, Speakers, Cloud Benefits, Schedule PNG, Speakers PNG | simplify | Task 4. Keep Register + Map; PNG and Cloud Benefits go to archive/More |
| Hero mascot frame + star SVG + accents | `OverviewView.tsx:24-72,147-188` | Decoration. Mascot is hidden/stacked on mobile and pushes Now/Next down | simplify | Hide mascot below 900px; keep on desktop |
| Hero telemetry bar | `OverviewView.tsx:191-197` | "Builders & Developers, 6 Speakers, Build Secure Scale" | remove | No task; repeats the lead |
| Band 2 "Three parts of the day" | `OverviewView.tsx:202-275` | 3 time blocks with links | simplify | Task 2. Keep as a compact day timeline; fix contrast (section 3) |
| Dec 18 thank-you line | `OverviewView.tsx:271-273` | Archive note | move | Not today's task; one line in More |
| Band 3 Builders / Developers split | `OverviewView.tsx:278-328` | Audience blurbs, "All 51 Codelabs" link | simplify | Keep audience wording (CLAUDE.md rule) as one line in hero lead; remove the 51 Codelabs link and the band |
| Band 4 Season Arc | `OverviewView.tsx:331-381`, `EVENT_ARC` | Nov to Jan milestones with many links (Dec 5, Dec 18 listings, recordings) | simplify | Task 6. Keep a single "What comes next: 30 Days of Building, Jan 2027" card; rest goes to archive |
| Band 5 Sponsors and Partners | `OverviewView.tsx:384-476`, `SPONSORS_AND_PARTNERS` | 6 tier cards with logos | simplify | Move to bottom of More; one flat logo row, no per-tier cards |
| Band 6 Closing CTA | `OverviewView.tsx:479-506` | Repeats Register and View Schedule | remove | Duplicate of hero |
| View: Schedule | `ScheduleView.tsx:101-636` | Day tabs, Dec 19 timetable, Dec 18 room filter, Dec 5 Room Navigator | simplify | Task 2. Dec 19 only; Dec 18/5 branches go to archive |
| Schedule day tabs (3) | `ScheduleView.tsx:224-248`, `DAY_TABS:35` | Dec 19 / 18 / 5 tablist | remove (from top level) | Archive-only content; Schedule becomes single-day |
| Schedule hero actions | `ScheduleView.tsx:257-286` | Register, Speakers, Schedule PNG | simplify | Drop; Register lives in header/Today, the PNG goes to More |
| Dec 18 room filter pills | `ScheduleView.tsx:302-319` | Filter by room | move | Archive |
| Dec 5 Room Navigator + Brit Cafe rail | `ScheduleView.tsx:322-445,610-630`, `DEC5_ROOMS:51` | Room tabs, session lists, "Browse codelabs in LT-04" | move | Archive |
| Dec 19 slot rows | `ScheduleView.tsx:447-608` | Time, title, speaker, Details and Save buttons | simplify | Keep time/title/speaker; drop per-row Save; keep Details (opens drawer) |
| Slot "Save" button (My Plan) | `ScheduleView.tsx:478-500` | Bookmark to localStorage | remove from Dec 19 UI | Extra tap per row; no top task. See risks for stored data |
| `slot-huddle` "Organizers & volunteers only" | `ScheduleView.tsx:450,520`; `eventData.ts:409` | Internal slot, listed on the public schedule | remove from render | CLAUDE.md: no internal prep slots. Filter it out in the data or the view (builder to confirm it is not in `DEC19_SCHEDULE`) |
| View: Speakers | `SpeakersView.tsx:92-762` | Day tabs, Dec 19 cards, Dec 18 and Dec 5 matrices | simplify | Task 3. Dec 19 only |
| Speakers day tabs | `SpeakersView.tsx:171-195` | 3 tabs | remove (from top level) | Same as above |
| Speakers hero actions | `SpeakersView.tsx:204-242` | Register, View Day Schedule, Speakers PNG | remove | Duplicates; PNG goes to More |
| Partner spotlight strip (Niural AI) | `SpeakersView.tsx:442-452` | 11:00 partner session | keep | Matches source of truth. Inline `style` colours to move to a class |
| Dec 19 filter pills | `SpeakersView.tsx:454-475` | "Builder-friendly + Developer" / "Developer-focused" | remove | Only 6 speakers; the filter adds taps and long labels |
| Dec 19 speaker cards | `SpeakersView.tsx:477-559` | Avatar initials, name, LinkedIn, topic, summary, Details, Save | simplify | Drop Save; keep Details; keep LinkedIn (44px) |
| Dec 18 mentors and Dec 5 speakers sections | `SpeakersView.tsx:256-437, 564-757` | Matrices, setup checklists, slides | move (Dec 18 mentor names: see risks) | Archive. Do not name Buildathon winners |
| View: Codelabs | `CodelabsView.tsx:42-780` | 4 sub-tabs (Start Here, All 51, Prompts, Recipes and Decks), zone filter | move | Dec 5 explorer; no Dec 19 task |
| View: Guide ("Setup & Badges") | `GuideView.tsx:59-...` | Cloud benefits, brochures, badges, credits video | move | Not a top task; badges links stay |
| View: Credits | `CreditsView.tsx:24-...` | Dec 7-15 credit countdowns | move | Completed; keep as archive |
| Plan drawer (My Plan) | `Drawers.tsx:113-403` | Saved sessions and codelabs, copy | move to archive, hide header button | "My Buildathon Plan" is Dec 5 wording; it is also confusing on festival day |
| Speaker drawer | `Drawers.tsx:405-576` | Topic, "Developer Stamp Path", Builder Passport criteria, prerequisites | simplify | Task 3. Keep topic, time, room, summary, LinkedIn; hide stamp, passport and prerequisites on Dec 19 (Dec 5 jargon) |
| Session drawer | `Drawers.tsx:578-...` | Slot details | keep | Task 2. Needs the same trimming as the Speaker drawer |
| Header: brand button, desktop nav, Register, My Plan, hamburger | `SiteHeader.tsx:48-115` | 5 nav items, Register (hidden below 540px, `global.css:324`), My Plan, hamburger | simplify | 5 items is over budget; Register is hidden on mobile; hamburger hides essentials |
| Mobile nav panel | `SiteHeader.tsx:117-175` | Drawer with the same items | remove | Replaced by the bottom tab bar |
| Footer venue block | `SiteFooter.tsx:21-65` | Map, chapter, Discord, Register | simplify | Task 4, 5. Becomes a "Venue" card on Today and community links in More |
| Footer quick links | `SiteFooter.tsx:67-104` | Schedule, Speakers, Codelabs, Guide, Credits | remove | Replaced by tab bar and archive |
| Footer organizers (9 names) | `SiteFooter.tsx:121-131` | Public organizers | move | To bottom of More, collapsed list (`PUBLIC_ORGANIZERS`) |
| Toast, skip link, aria-live | `App.tsx:376-482` | Feedback; keyboard skip | keep | Accessibility |
| NowNextPanel | `NowNextPanel.tsx`, `lib/nowNext.ts` | Live Now / Next, NPT, `?now=` override | keep, restyle | Task 1. Must be sticky (section 3) |
| Deep-link parser + pushState | `App.tsx:46-141,227-316` | `view`, `day`, `tab`, `zone`, `speaker`, `#cloud-credits-video` | keep, extend | See section 2 |
| Tooltips | none found (grep for `title=` / tooltip shows none) | n/a | n/a | Nothing to remove |

Not found in code: any Wi-Fi details, check-in desk times. Do not add them.

## 2. Proposed IA

Top-level on mobile (bottom tab bar, 4 items, 56px tall, icons from `lucide-react` plus 12px label):
1. **Today** (`?view=overview`, home)
2. **Schedule** (`?view=schedule`)
3. **Speakers** (`?view=speakers`)
4. **More** (`?view=more`, new `MoreView`)

Desktop (>=900px): same four as the top nav in `SiteHeader`, Register pill on the right. No bottom bar. No My Plan button. No hamburger.

### Today (home), in order
1. Sticky Now/Next strip (see section 3).
2. H1 "DevFest Nepal 2026 Main Festival", one context line: "Sat, Dec 19 · 10:00 AM to 4:30 PM NPT" (venue moves to the next block). Lead: Builders and Developers sentence (kept).
3. Two CTAs only: **Register / check in** (primary) and **Open map** (secondary).
4. "Venue" card: Kumari Hall, Islington College, Kamal Margha, Kathmandu, doors 10:00 AM, map link.
5. "Three parts of the day" as a compact vertical timeline (time, title, one line). Each is one tap to Schedule.
6. "Join the community" 6-link grid (GDG Community, Discord, Instagram, LinkedIn, Facebook, X), 2 columns, 48px tall.
7. "What comes next": 30 Days of Building, Jan 2027, one card, one link.
8. Compact footer: GDG Kathmandu lockup, NPT note.

Cut from Today: telemetry bar, Builders/Developers band, Season Arc, sponsor tier cards, closing CTA, organizers.

At 375x667 above the fold: header (56px) + Now/Next strip (about 96px) + H1 + two CTAs (Register and Map) + tab bar (56px). The mascot is hidden on mobile. Venue card begins at the fold edge.

### Schedule
Dec 19 only. Page title, then the timetable. Auto-scroll to the live slot on open (`.slot-row.is-live`), with a "Jump to now" chip. Rows: time, title, speaker, room, Details. No filters, tabs or Save. Schedule PNG link moves to More.

### Speakers
Six cards in one column on mobile, two on desktop, plus the Niural AI partner card (11:00) placed in time order. Each card: initials avatar, name, affiliation, time, topic, two buttons (Details, LinkedIn). No filter pills.

### More (= "Past events & resources")
Sections, in order:
1. Venue and map, Register, community links (repeated so they are reachable from every tab).
2. "Take home": Schedule PNG, Speakers PNG, badge links (goo.gle/devfest26-attendee, goo.gle/builders, g.dev/ai/vibecode-np).
3. "Past events & resources" (single labelled accordion or list): Dec 18 Doomsday Buildathon (completed, no winners named), Dec 5 Buildathon (codelab explorer, starter prompts, room navigator), Cloud credits Dec 7-15, Setup guide and Cloud Benefits, My Plan.
4. Sponsors and Partners (one flat logo row), organizers (collapsed).

The archive content lives in the existing components rendered under `view=archive`, reached from More with one tap, so no feature is deleted (builder lists any that are retired in result.md).

### Two-tap reach from Today
Register: 1 tap (hero CTA). Map: 1 tap (hero CTA). Discord: 1 tap (community grid on Today) or More, 2 taps. 3:00 talk: Schedule tab, 2 taps (live slot scrolled into view). Speakers: 1 tap. Next: 0 taps.

### Deep links
| Old URL | Lands on |
|---|---|
| (none), `?view=overview` | Today |
| `?view=schedule` / `?view=speakers` with `day=dec19` or no day | Schedule / Speakers (Dec 19) |
| `?view=schedule&day=dec18` / `day=dec5`, `?view=speakers&day=...` | Archive, the matching Dec 18 or Dec 5 section (reuse existing branches) |
| `?day=dec18` / `?day=dec5` (no view) | Archive, matching section |
| `?view=codelabs` (any `tab`, `zone`) | Archive, Dec 5 codelab explorer (existing params preserved) |
| `?view=guide`, `#cloud-credits-video` | Archive, Setup guide / cloud benefits (hash scroll kept) |
| `?view=credits` | Archive, credits section |
| `?speaker=<id>` | Opens the speaker drawer over Speakers (Dec 19 ids) or over the Archive for Dec 18 / Dec 5 ids. Look up by `ALL_SPEAKERS` as now |
| Unknown view | Today (existing fallback, `App.tsx:56-61`) |

Implement by keeping `ViewId` values and mapping them in `readUrlNavState`: `codelabs|guide|credits` render inside one `ArchiveView` wrapper, and `NAV_VIEWS` (`nav.ts:5`) is cut to four items. Add `more` and `archive` to `VALID_VIEWS`; have `buildUrl` keep old params so back/forward still works.

## 3. UI fixes

### P1 (do today)
1. **"Three parts of the day" contrast** (`.way-title`, `.way-desc`, `.way-step`, `.way-select-btn`, `global.css:741-821`; markup `OverviewView.tsx:202`). Cause: the band is `.band-dark` (transparent over the navy page) but the card text uses light-surface tokens (`--text-light-primary/secondary/muted`), so dark grey text sits on navy (visible as faint text in `overview-375-full.jpg`). Fix: switch to dark tokens: `.band-dark .way-title {color: var(--text-dark-primary)}`, `.way-desc {color: var(--text-dark-secondary)}`, `.way-step {color: var(--builder-dark)}`, `.way-select-btn {color: var(--google-blue-bright)}`, and `.way-col` border to `--surface-dark-border` with the colour-coded top borders brightened (`#f59e0b`, `#60a5fa`, `#4ade80`). Target 4.5:1 or better on navy. Restyle as a vertical timeline rather than three columns on mobile.
2. **Four-tab bottom bar** (new `BottomNav` in `SiteHeader.tsx` or a new component, CSS `.bottom-nav`): fixed bottom, 56px + `env(safe-area-inset-bottom)`, tabs >=44px wide targets, active state uses `--google-blue-bright` with a 2px top bar, `aria-current="page"`. Add `padding-bottom: 72px` to `main` and the footer on mobile so content is not hidden.
3. **Header on mobile**: remove hamburger (`.mobile-menu-btn`, `SiteHeader.tsx:103-113`) and My Plan (`.plan-trigger-btn`); show logo and Register pill (un-hide `.header-submit-link`, `global.css:324`). Header height 56px.
4. **Sticky Now/Next** (`.now-next`, `NowNextPanel.tsx:49`): make it `position: sticky; top: 56px` (below the header) on Today, Schedule and Speakers; single-line "Now: ... / Next: ... at 12:30 PM" with ellipsis on mobile, expand on tap to the two-cell view. Reserve a fixed `min-height` so the 30s refresh cannot shift layout. Use solid `--surface-dark-raised` (not translucent) background, no green 1px border on a gradient (screenshot: border looks cheap). The long "Self-Improving Agents with Harness²" titles wrap to 3 lines at 375; clamp to 2 lines.
5. **Hero title wraps to 4 lines at 375** (`.hero-title`, `global.css:481`, `clamp(2.5rem, ...)`): lower the mobile minimum to 2rem and drop the "Today:" prefix and em dash ("DevFest Nepal 2026 Main Festival"). Hide `.hero-showcase` below 900px. Without this, Now/Next sits below the fold (see `overview-375-fold.png`: only half of Now/Next is visible).
6. **Gradient text** (`.hero-title-accent`, `global.css:495-502`): violates SKILL.md "no gradient text". Remove the `@supports` block; keep solid `#fbbf24`.
7. **Header and hero CTAs duplicate** (Register x3 on Overview: header, hero, closing band, footer). One in the header, one hero primary. Remove `.closing-cta-band`.
8. **Tap targets under 44px**: `.cloud-credit-video-btn` (36px, `global.css:201`), the 36px link at `global.css:192`, 36px rule near `global.css:3305` (drawer / plan controls). Raise to 44px. `.btn-save-dark` is already 44px but goes away on Dec 19.
9. **Day switchers stacked as 3 full-width pills on mobile** (`.event-day-tab`, `global.css:3932`; `schedule-375-fold.png` and `speakers-375-fold.png` show about 150px of pills before the title). Removing them (Dec 19 only) recovers the fold: the first slot row should be visible at 667px.
10. **Duplicate action rows above the content** (`.guide-hero-top`, `.guide-hero-actions` on Schedule and Speakers): remove, as the title and first content must sit in the first 300px.

### P2 (if time allows)
11. **Type scale**: headings use `clamp()` in four different ranges (`.hero-title` 2.5-4.25rem, `.section-title` 1.875-2.75rem, `.view-title` 2-3rem, `.way-title` 1.375rem). Define on mobile: H1 2rem, H2 1.5rem, card title 1.125rem, body 1rem, meta 0.875rem. No text below 0.8125rem (`.hero-telemetry-bar`, `.way-step`, `.footer` notes are 0.8125rem; raise meta text to 0.875rem).
12. **Inline styles** (`style={{marginTop...}}`, `OverviewView.tsx:230,271`, `SpeakersView.tsx:445,449`, `SiteFooter.tsx:115`): move to classes; the partner strip uses hard-coded `#fdba74` (contrast on navy is fine, but use a token).
13. **Card-in-card**: `.parallel-session` inside `.slot-row` and `.speaker-panel` inside `.band-dark` plus `.speaker-prereq-box`. Use hairline row separators on the schedule instead of nested boxed cards.
14. **Spacing**: `--band-pad` is large on mobile (about 5rem). Use 2.5rem vertical on <600px; consistent 16px gutters; 12/16/24px gap scale.
15. **Text over imagery**: `.hero-atmosphere` (stars/line SVG) sits behind the hero text at 0.3-0.5 opacity; keep it but mask the text area, or drop below 900px. The mascot frame must never sit under text.
16. **Layout shift risks**: images without reserved aspect (`.hero-mascot-img`, sponsor logos have width/height already; the GDG footer logo is 1909x1668 with CSS-scaled width; confirm `aspect-ratio` set), the `.live-toast` appearing in flow, the Now/Next text changing length. Give `.now-next` a min-height and the toast `position: fixed`.
17. **Sponsor tier cards** (`.sponsor-tier-card`, `.sponsor-scope-pill`): replace with a single flat 3 to 4 per row logo grid under one heading "Partners".
18. **Active state of tabs** uses colour alone on some pills; add weight or underline (WCAG 1.4.1).
19. **Performance**: `public/assets/mascot-android-gemini.png` (720x708 PNG) and the `.hero-atmosphere` SVG both load on mobile where hidden; use `loading="lazy"` / do not render below 900px with `matchMedia`; route-level split archive views (`React.lazy`) to cut the JS (CodelabsView has 51 codelabs data).

## 4. Risks and what to keep

- **Deep links**: `?view=codelabs`, `?view=guide`, `?view=credits`, `?day=dec18|dec5`, `?speaker=<id>`, `#cloud-credits-video` must still render something sensible. `readUrlNavState` currently runs once at load and `popstate`; keep both and test with the table in section 2. `buildUrl` (`App.tsx:103`) deletes `day` unless view is schedule/speakers; make sure the archive view keeps `day`.
- **`?speaker=<id>`**: speaker IDs for Dec 19 must keep resolving (`ALL_SPEAKERS`, `App.tsx:71`); the drawer opens over the current view, so open it over Speakers if there is no view.
- **localStorage plan** (`devfest-nepal-2026-plan`, `App.tsx:15,88`): keep the key, the migration (`migrateLegacyPlanId`) and write effect so users who saved items on Dec 5 or 18 do not lose them; only hide the Save buttons for Dec 19. My Plan drawer stays reachable from the archive. Do not delete the key.
- **Now/Next**: keep `lib/nowNext.ts`, NPT (+5:45) maths and the `?now=` override. Verify at 09:00 (before), 12:10 (live, Arindam Majumder, next Jitendra Gupta 12:30), 2:40, a gap between sessions and 4:45 PM (ended, mentions Jan 2027). Sticky must not hide the first schedule row (use `scroll-margin-top` on `.slot-row` and anchors).
- **Two clocks**: `App.tsx:152` `nowMs` (Date.now, 30s) is used for credits countdowns and `useClockMs` in Now/Next honours `?now=`. After moving credits to the archive, keep them on the real clock only.
- **Content rules**: keep the Dec 19 registration form URL unchanged (`dec19RegistrationUrl`), do not touch Dec 18 and Dec 5 forms; do not name Buildathon winners; keep "Builders and Developers" wording; no unconfirmed speakers or times; the huddle slot (`slot-huddle`) must stay out of the public render.
- **Document title** per view (`App.tsx:22-36`): add titles for `more` and `archive`.
- **Community links**: use exactly: gdg.community.dev/gdg-kathmandu, discord.gg/QgmVbeUSJE, Instagram @gdg.kathmandu, LinkedIn company/gdg-kathmandu, Facebook fb.com/gdg.kathmandu, X @gdgkathmandu. Today's source has only chapter and Discord links in code (`SiteFooter.tsx:39-55`), so Instagram, LinkedIn, Facebook and X URLs are new data: add to `VENUE_INFO` and confirm against the stage slideshow.
- **Accessibility**: keep focus trapping in drawers (`useModalDrawer`, `Drawers.tsx:25`), skip link, `aria-current`; the bottom bar needs an `aria-label` and must not trap focus.
- **Build budget**: every change above is CSS or component-level in the current stack; no new dependency. The biggest piece is the new `BottomNav` plus `MoreView`/`ArchiveView` wrappers; the rest is deletion.
