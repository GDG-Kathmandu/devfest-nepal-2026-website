# DevFest Nepal 2026 — Visual Design System (`design.md`)

> **Source Provenance:** Reverse-engineered from the 4 official DevFest Nepal 2026 SVG banners (`Banner for devfest -01.svg` .. `-04.svg`), the official Speaker Poster (`Aatiz Ghimire` — *Agents of Change: Buildathon*), and the `GDG Kathmandu logo.png` asset.
> **Audience:** `website-builder` (implementation tokens, layout & component rules) and `uiux-critic` (brand fidelity, contrast & responsive audit checklist).

---

## 1. Brand Aesthetic & Visual Direction

DevFest Nepal 2026 blends **Google Material precision** with **deep-space cosmic engineering** and **Kathmandu cultural craft**. Across all four source banners and the speaker poster, five visual pillars anchor the identity:

1. **Cosmic Midnight Canvas (`Banner 01–04`, Poster):** A rich vertical dark-navy gradient (`#0A0D12` → `#0F1F3C` → `#0E131E`) overlaid in `Banner 02–04` with a subtle starfield night-sky texture. This establishes an "Agents of Change" engineering atmosphere where glowing spectrum accents and crisp white typography command focus.
2. **Scalloped Google Spectrum Header (`Banner 01–04`, Poster):** Every primary composition opens with a playful scalloped wave ribbon spanning full-bleed across the top edge, transitioning smoothly across Google's DevFest spectrum (Lime → Green → Gold → Coral-Red → Magenta → Google Blue → Cyan).
3. **Warm Amber-to-Orange "Buildathon" Highlight (`Banner 01–02`, Poster):** The word **"Buildathon"**, `"Speaker"`/`"Topic:"` badges, and notched developer frames use a warm gold-to-burnt-orange linear gradient (`#DBC025` → `#E65F24`) to energize the cosmic navy background and distinguish hands-on builder moments.
4. **Notched Developer Frames & Editorial Line Marks (`Banner 02`, Poster):** Speaker portraits (`Poster`) and mascot windows (`Banner 02`) sit inside rounded containers with signature corner notches/steps, `2px–3px` amber-orange gradient strokes, crisp `1px–2px` white outline circles, 8-ray editorial asterisk stars, and slender downward directional arrows.
5. **High-Contrast White Partner & Venue Cards (`Banner 01–04`):** Institutional and sponsor lockups (Islington College, ING, Niural AI, Red Bull, UBA Solutions, MLH, Gemini, GDG Kathmandu) sit cleanly inside generous rounded white cards (`#FFFFFF` / `#F2F3F3`) with hairline `#2B2B2B` inner group frames and `#58595B` vertical dividers—guaranteeing legibility for dark-ink partner logos.

---

## 2. Exact Color Tokens

### 2.1 Surfaces & Backgrounds (Observed Hexes)

| Token | Hex / Value | Source Observation | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-cosmos-top` | `#0A0D12` | `linear-gradient` stop `0%` (`Banner 01–04`) | Top navbar / hero edge canvas |
| `--bg-cosmos-mid` | `#0E1C35` | `linear-gradient` stop `38%` (`Banner 01–04`) | Primary dark section background |
| `--bg-cosmos-core` | `#0F1F3C` | `linear-gradient` stop `54%` (`Banner 01–04`) | Hero radial glow / elevated dark panel |
| `--bg-cosmos-bottom` | `#0E131E` | `linear-gradient` stop `100%` (`Banner 01–04`) | Footer & deep backdrop base |
| `--surface-dark-elevated` | `#132445` | Derived 1-step lighter than `#0F1F3C` | Dark cards (schedule slots, prompt cards) |
| `--surface-dark-border` | `rgba(255, 255, 255, 0.14)` | Subtle dark-mode hairline | Card borders on dark navy |
| `--surface-light-card` | `#FFFFFF` | Sponsor card (`Banner 02–04`), Poster photo frame | Partner/sponsor cards, light sections |
| `--surface-light-cool` | `#F2F3F3` | Venue card (`Banner 01`) | Secondary light surface / FAQ / tables |
| `--surface-light-tint` | `#F8FAFC` | Web alternating light band | Codelabs / schedule light band |
| `--border-light-hairline` | `#E5E6EA` | Geometric silver (`Banner 01`) | Light-mode card borders & dividers |
| `--divider-muted` | `#58595B` | Vertical divider (`Banner 01` Islington \| ING) | Logo group separators |
| `--border-sponsor-frame` | `#2B2B2B` | Inner sponsor pills (`Banner 02–04`) | Subtle framed sponsor tiers |

**Primary Background Gradient CSS:**
```css
background: linear-gradient(
  180deg,
  #0A0D12 0%,
  #0C1524 17%,
  #0E1C35 38%,
  #0F1F3C 54%,
  #0E1D37 70%,
  #0E1728 90%,
  #0E131E 100%
);
```

### 2.2 Google Spectrum & Brand Gradients

| Token | Value | Source Observation | Usage |
| :--- | :--- | :--- | :--- |
| `--google-blue` | `#4285F4` | Google brand / GDG Kathmandu Stupa | Primary interactive & Developer accent |
| `--google-blue-banner` | `#527ABC` | `Banner 01–04` lockup & `"2026"` pill | Lockup bracket, muted blue accent |
| `--google-blue-bright` | `#5495FB` | `Banner 02` UI highlight | Focus rings, dark-mode links |
| `--google-red` | `#EA4335` | Google brand | Error / alert states |
| `--google-red-coral` | `#EF5246` | `Banner 01` geometric capsule | Expressive coral geometric accents |
| `--google-red-lockup` | `#E24334` | `Banner 01–04` GDG `<` top stroke | Lockup mark |
| `--google-yellow` | `#FBBC04` | Google brand | Highlights |
| `--google-gold-shape` | `#FCB614` | `Banner 01` geometric semicircle | Geometric accent & stamp badges |
| `--google-gold-lockup` | `#F0A31F` | `Banner 01–04` GDG `>` bottom stroke | Lockup mark & Stupa pinnacle |
| `--google-green` | `#34A853` | Google brand | Success / live status |
| `--google-green-shape` | `#46B656` | `Banner 01` geometric semicircle | Geometric accent |
| `--google-green-lockup` | `#34A053` | `Banner 01–04` GDG `>` top stroke | Lockup mark |

**Signature Brand Gradients:**
- **Buildathon Amber-Orange Gradient (`--grad-buildathon`):**
  `linear-gradient(135deg, #DBC025 0%, #E65F24 100%)` *(exact stops from `linear-gradient-2` in `Banner 01–02`)*
- **Scalloped Spectrum Gradient (`--grad-spectrum`):**
  `linear-gradient(90deg, #CBCE2C 0%, #22BA5E 18%, #F8B92A 35%, #EB3949 52%, #D4406E 68%, #4285F4 84%, #02A8F2 100%)`
- **Lockup Arrow Gradient (`--grad-arrow`):**
  `linear-gradient(90deg, #008BA5 0%, #14A27C 45%, #67BD4C 80%, #C8CF2C 100%)`

### 2.3 Semantic Audience & Build Zone Tokens

Must clearly distinguish the **Dual Audience** (**Builders** + **Developers**) and the **4 Dec 5 Zones** while guaranteeing WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text/UI):

| Semantic Role | Dark-Surface Accent (on `#0E1C35`) | Light-Surface Text (on `#FFFFFF`) | Badge Tint (Dark / Light) |
| :--- | :--- | :--- | :--- |
| **Builders** *(No-code / Product / Startup)* | `#FBBF24` (Warm Amber Gold, `10.1:1`) | `#B45309` (`5.0:1`) | `rgba(240,163,31,0.16)` / `#FEF3C7` |
| **Developers** *(Code / Infra / ADK)* | `#60A5FA` (Google Sky Blue, `6.8:1`) | `#1D4ED8` (`6.7:1`) | `rgba(66,133,244,0.18)` / `#DBEAFE` |
| **Track 1 — Agentic AI & Dev Tooling (`LT-04`)** | `#60A5FA` (Blue) | `#1D4ED8` | `rgba(66,133,244,0.18)` / `#DBEAFE` |
| **Track 2 — AI on Cloud & Product Eng (`LT-05`)** | `#FB923C` (Amber-Orange, `7.6:1`) | `#C2410C` (`5.2:1`) | `rgba(230,95,36,0.18)` / `#FFEDD5` |
| **Track 3 — Web, Mobile & Applied AI (`LT-06`)** | `#4ADE80` (Emerald Green, `9.5:1`) | `#15803D` (`5.1:1`) | `rgba(52,168,83,0.18)` / `#DCFCE7` |
| **Track 4 — Always-Open Builder Zone (`Brit Cafe`)** | `#2DD4BF` (Teal, `9.8:1`) | `#0F766E` (`5.4:1`) | `rgba(20,162,124,0.18)` / `#CCFBF1` |
| **Main Festival / Keynote (`Kumari Hall`, Dec 19)** | `#F87171` (Coral, `5.9:1`) | `#B91C1C` (`6.4:1`) | `rgba(239,82,70,0.18)` / `#FEE2E2` |

> **Contrast Rule:** NEVER place raw `#4285F4` or `#E65F24` as small body text directly on `#0A0D12`–`#0F1F3C` (`#4285F4` is ~4.5:1 borderline on `#0F1F3C`; `#E65F24` is ~4.3:1). Use `#60A5FA` / `#93C5FD` for small blue copy and `#FB923C` / `#FBBF24` for small amber/orange copy on dark navy, reserving `#E65F24` and `#4285F4` for large display headings, gradient fills, borders, and button backgrounds with dark/white high-contrast labels.

---

## 3. Typography Scale & Font Pairings

Observed in `Banner 02–04` (`font-family: GoogleSans-Medium, 'Google Sans'`) and the Speaker Poster (`Google Sans` + geometric sans):

- **Display & Headings:** `'Google Sans', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif`
  - Load `Plus Jakarta Sans` (or `Space Grotesk` / Google Fonts fallback) alongside `'Google Sans'` / `'Google Sans Text'` via Google Fonts / CSS `@import` so browsers without local `Google Sans` render an authentic geometric humanist grotesque.
- **Body & UI:** `'Google Sans Text', 'Inter', system-ui, -apple-system, sans-serif`
- **Code, Room Codes (`LT-04`, `LT-05`, `LT-06`), Timestamps & CLI:** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`

| Role | Size (Desktop / Mobile) | Weight | Line Height | Tracking | Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `clamp(2.5rem, 5.5vw, 4.25rem)` (`40–68px`) | `700` | `1.05` | `-0.025em` | `Agents of Change: Buildathon` |
| **Section Title (H2)** | `clamp(1.875rem, 3.2vw, 2.75rem)` (`30–44px`) | `700` | `1.12` | `-0.02em` | `Dec 5 Timetable & Zones` |
| **Card Title (H3)** | `1.25rem–1.5rem` (`20–24px`) | `600` | `1.25` | `-0.01em` | `Local Multi-Agent Systems` |
| **Lead / Subtitle** | `1.125rem–1.25rem` (`18–20px`) | `400–500` | `1.55` | `0` | Hero subcopy & track intros |
| **Body** | `1rem` (`16px`) | `400` | `1.6` | `0` | Descriptions & instructions |
| **Meta / Mono Tag** | `0.75rem–0.875rem` (`12–14px`) | `500–600` | `1.4` | `+0.04em` | `LT-04 · 10:30–12:00 NPT` |

---

## 4. Shapes, Radii, Tactile Borders & Elevation

1. **Corner Radii (from Banners & Poster):**
   - **Major Partner / Hero Cards:** `24px–32px` (`rounded-3xl`, scaled from `rx="86.63"` on `1728px` banner = ~`5%` of width)
   - **Standard Content / Speaker / Track Cards:** `16px–20px` (`rounded-2xl`)
   - **Speaker Portrait Frame (`Poster`):** `16px–20px` rounded square with offset amber-to-orange gradient backplate (`+6px` bottom-right shadow/frame)
   - **Badges, CTAs & Year Pills:** `9999px` (`rounded-full`, matching the `"Nepal 2026"` pill `rx="48.76"` on height `97.53`)
2. **Notched Folder / Window Cards (`Banner 02` Signature Motif):**
   - For featured hero highlights, keynote spotlights, or track callouts, use a `2px` gradient border (`#DBC025` → `#E65F24`) or CSS `clip-path`/SVG frame echoing the notched folder silhouette in `hero-motif.svg`.
3. **Tactile Borders & Shadows:**
   - **Dark Mode Cards:** Avoid muddy drop shadows; use crisp `1px solid rgba(255, 255, 255, 0.14)` borders + `backdrop-filter: blur(8px)` on `#0E1C35/80` or `#132445`, hovering to `rgba(255, 255, 255, 0.28)` or `#DBC025`/`#4285F4` accent glow.
   - **Light Mode Cards:** `1px solid #E5E6EA` + subtle elevation `0 8px 28px -8px rgba(10, 13, 18, 0.10)`.
4. **Starfield & Texture Discipline:**
   - Subtle CSS radial starfield dots (`opacity: 0.35–0.65`) behind hero and CTA dark sections only; keep schedule tables, speaker bios, and codelab catalogs clean so text legibility is never compromised.

---

## 5. Brand SVG & Image Asset Inventory

> **CRITICAL HYGIENE:** Raw `.svg` files in `Downloads.rar` are 28–34 MB each due to embedded raster images and **must never** be added to the repo. Only the lightweight pure-vector assets below (`1 KB – 15 KB`) and the optimized PNG logo (`99 KB`) are permitted.

| File Path | Dimensions / `viewBox` | Size | Placement & Usage Rules |
| :--- | :--- | :--- | :--- |
| `src/assets/svg/scalloped-rainbow-ribbon.svg` | `viewBox="0 0 1700 76"` (`preserveAspectRatio="none"`) | `~1.0 KB` | **Top Page Border & Section Edge:** Pin full-width (`w-full`) at the very top of the viewport above the navbar (`h-4 sm:h-6 md:h-8`, proportional so scallops never squish) and optionally as the top cap of the dark footer. |
| `src/assets/svg/devfest-nepal-logo.svg` | `viewBox="0 0 1138 348"` | `~14.5 KB` | **Primary Dark-Canvas Lockup:** White `DevFest` + `{ }` braces, 4-color GDG `<>`, cyan-to-lime arrow, spectrum `Nepal` pill, white `2026` pill. Use in dark Navbar (`h-9 md:h-11`), Hero lockup, and dark Footer. |
| `src/assets/svg/devfest-nepal-logo-light.svg` | `viewBox="0 0 1138 348"` | `~14.5 KB` | **Light-Surface Lockup:** `#0E1C35` deep navy `DevFest` + `{ }` braces and dark `2026` pill. Use ONLY on light backgrounds (`#FFFFFF`, `#F2F3F3`, `#F8FAFC`). |
| `src/assets/svg/hero-motif.svg` | `viewBox="0 0 1200 720"` | `~3.9 KB` | **Hero Graphic Backdrop:** Atmospheric navy halo, starfield dots, `Banner 02` amber-gradient notched developer frame, left circle pair, 8-ray editorial star, downward arrow, and subtle Kathmandu mountain horizon line. Place behind/beside hero content (`pointer-events-none`, `aria-hidden="true"`). |
| `src/assets/svg/geometric-shapes-accent.svg` | `viewBox="0 0 1728 960"` | `~1.0 KB` | **Expressive Footer / CTA Accent:** Exact `Banner 01` bottom Material cluster (yellow semicircle, coral capsule, blue circle, green semicircle, silver tilted rect). Anchor bottom-right or bottom edge of dark CTA/Footer bands at controlled opacity or overflow-hidden crop. |
| `public/assets/gdg-kathmandu-logo.png` | `1909 × 1668 px` | `~99 KB` | **Host Chapter Lockup:** Boudhanath Stupa line-art + GDG `<>` + `"Google Developer Groups Kathmandu"`. **CONTRAST RULE:** Because wordmark text is black on transparent background, ALWAYS render inside a light card/pill (`bg-white rounded-2xl px-4 py-3`) when placed in dark navbars/footers, or directly on light sections. |

---

## 6. Accessibility & UI/UX Critic Checklist

1. **Dual-Audience Parity:** Hero and Dec 5 invitation sections must visibly address both **Builders** (amber token) and **Developers** (blue token) with equal visual hierarchy.
2. **Dark/Light Logo Discipline:** Never render `devfest-nepal-logo.svg` on a light surface or `gdg-kathmandu-logo.png` directly on dark navy without a white pill/card container.
3. **Scallop Ribbon Proportions:** Keep `scalloped-rainbow-ribbon.svg` height between `16px` and `36px` across viewports; never stretch it vertically beyond `44px`.
4. **WCAG AA Text Contrast:**
   - Body copy on dark navy (`#0A0D12`–`#0F1F3C`): `#F8FAFC` (primary, `> 15:1`) and `#CBD5E1` (secondary, `> 10:1`). Never use slate darker than `#94A3B8` (`~5.7:1`) on `#0F1F3C`.
   - Body copy on white/light cards (`#FFFFFF` / `#F2F3F3`): `#0E1C35` (primary, `> 15:1`) and `#475569` (secondary, `> 6.8:1`).
5. **Interactive States:** Every link, tab, track filter, and CTA button must have visible `:focus-visible` outlines (`2px solid #5495FB` or `#FBBF24` with `2px` offset) and minimum `44×44px` touch targets on mobile.
6. **Clean Asset Hygiene:** Zero references to `/tmp/`, `Downloads.rar`, or any SVG larger than `50 KB`.
