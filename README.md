# DevFest Nepal 2026 — Official Event Website (GDG Kathmandu)

Static React + TypeScript + Vite web application for **DevFest Nepal 2026** (*"Build, Secure, Scale"*), focused today on **Sat, Dec 19, 2026 (`Conference Day`)**, 10:00 AM–4:00 PM NPT in Kumari Hall at **Islington College, Kamal Margha, Kathmandu**, for **Builders and Developers**. The **Dec 18 Doomsday Buildathon** and **Dec 5 Agents of Change: Buildathon** are completed and kept as archive; **Jan 2027 (`30 Days of Building`)** comes next.

## Features

- **Clean 5-View Navigation (`?view=...`)**: Focused pages for `Overview`, `Schedule`, `Speakers`, `Codelabs`, and `Guide & Badges` with interactive Path Finder, Room Navigator, slide-over drawers, and `localStorage` shortlist (`My Plan`).
- **Dual-Audience Clarity**: Equal pathways for **Builders** (plain-English prompts, Google AI Studio, Stitch, always-open `Brit Cafe` Builder Zone) and **Developers** (Antigravity 2.0, Google ADK, MCP, Ollama, Cloud Run).
- **Dec 19 Run of Show + Live Now / Next**: Registration 10:00 AM through Closing 4:00 PM NPT, with a live Now / Next strip on Overview and Schedule driven by Asia/Kathmandu time (UTC+5:45). Test any moment with `?now=2026-12-19T11:30:00+05:45` in the URL.
- **Dec 5 Archive Timetable & Unbroken `Brit Cafe` Parallel Rail**: Full NPT timetable with `Kumari Hall`, `LT-04`, `LT-05`, `SR-07`, and continuous `Brit Cafe` (`10:30 AM – 4:45 PM`) parallel coverage.
- **Start Here (15–30 min) Gateway + 51-Codelab Explorer + 3 Official Facilitator Decks**: Real-time search, Build Zone / audience / duration / cloud-credit filters, plain-English jargon micro-gloss tooltips, 6 copyable local Nepal starter prompts, and `localStorage` shortlist (`My Buildathon Plan`).
- **Dec 1 Gemini Model Migration Alert & Official Badges**: Copyable current model IDs (`gemini-4-hydrogen`, `gemini-4-neon`, `gemini-4-carbon`, `gemini-4-argon`, `gemini-3.8-flash`), pre-flight `@gmail.com` + GDP check, and official badge check-in links.
- **Handbooks & Guides**: Direct downloads for `Dec5_Buildathon_Participant_Handbook.pdf`, `Dec5_Buildathon_Speaker_Event_Format_Guide.pdf`, and `SimarPreet_Function_Calling_Participant_Guide.pdf`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build (`dist/`)

Configured with `base: './'` in `vite.config.ts` for subpath and GitHub Pages portability:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

Push to `main` to trigger `.github/workflows/deploy.yml` and publish `./dist` to GitHub Pages.
