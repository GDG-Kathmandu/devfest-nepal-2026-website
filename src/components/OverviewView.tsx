import { useState } from 'react';
import { Bookmark, Check, Copy, ExternalLink, FileText } from 'lucide-react';
import geminiSparkle from '../assets/svg/gemini-sparkle.svg';
import flutterMark from '../assets/svg/flutter-mark.svg';
import androidMark from '../assets/svg/android-mark.svg';
import editorialAccents from '../assets/svg/editorial-line-accents.svg';
import { LOCAL_STARTER_PROMPTS, VIBE_CODE_PICK } from '../data/codelabs';
import { EVENT_ARC, SPONSORS_AND_PARTNERS, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { CodelabZoneFilter } from './CodelabsView';

interface OverviewViewProps {
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter
  ) => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
}

type BuildPathId = 'own-idea' | 'starter-topic' | 'guided-codelab';

export function OverviewView({
  onNavigateView,
  savedIds,
  onToggleSave,
  copiedKey,
  onCopy,
}: OverviewViewProps) {
  const [selectedPath, setSelectedPath] = useState<BuildPathId>('own-idea');
  const featuredPrompt = LOCAL_STARTER_PROMPTS[0];
  const isVibeSaved = savedIds.includes(VIBE_CODE_PICK.id);
  const promptCopyKey = `overview-${featuredPrompt.id}`;
  const isPromptCopied = copiedKey === promptCopyKey;

  return (
    <>
      {/* Band 1: Airy Cosmic Editorial Hero */}
      <section className="hero-section" aria-labelledby="hero-heading">
        {/* Hero-only subtle starfield & wireframe Kathmandu horizon */}
        <div className="hero-atmosphere" aria-hidden="true">
          <svg
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMax slice"
            className="hero-atmosphere-svg"
          >
            <defs>
              <linearGradient id="hero-star-fade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <mask id="hero-star-mask">
                <rect width="1440" height="760" fill="url(#hero-star-fade)" />
              </mask>
            </defs>

            <g fill="#FFFFFF" mask="url(#hero-star-mask)">
              <circle cx="96" cy="76" r="1.4" opacity="0.48" />
              <circle cx="212" cy="144" r="1.1" opacity="0.35" />
              <circle cx="342" cy="58" r="1.6" opacity="0.52" />
              <circle cx="486" cy="122" r="1.1" opacity="0.32" />
              <circle cx="628" cy="64" r="1.4" opacity="0.45" />
              <circle cx="772" cy="108" r="1.7" opacity="0.55" />
              <circle cx="914" cy="54" r="1.2" opacity="0.36" />
              <circle cx="1058" cy="118" r="1.8" opacity="0.52" />
              <circle cx="1194" cy="74" r="1.3" opacity="0.42" />
              <circle cx="1338" cy="148" r="1.5" opacity="0.48" />
              <circle cx="154" cy="288" r="1.2" opacity="0.35" />
              <circle cx="408" cy="316" r="1.1" opacity="0.30" />
              <circle cx="864" cy="242" r="1.3" opacity="0.38" />
              <circle cx="1276" cy="276" r="1.5" opacity="0.44" />
              <circle cx="112" cy="462" r="1.4" opacity="0.38" />
              <circle cx="534" cy="498" r="1.2" opacity="0.32" />
              <circle cx="984" cy="474" r="1.4" opacity="0.42" />
              <circle cx="1364" cy="444" r="1.3" opacity="0.40" />
            </g>

            {/* Quiet wireframe Kathmandu mountain horizon line */}
            <path
              d="M -20 742 L 138 696 L 236 720 L 368 674 L 478 712 L 604 668 L 718 708 L 842 664 L 966 706 L 1094 672 L 1228 714 L 1356 682 L 1460 726"
              fill="none"
              stroke="#527ABC"
              strokeOpacity="0.28"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="container hero-container">
          <div className="hero-grid">
            <div>
              <p className="hero-context-line tabular">
                Saturday, Dec 5, 2026 · Islington College, Kathmandu
              </p>

              <h1 id="hero-heading" className="hero-title">
                Agents of Change:
                <span className="hero-title-accent">Buildathon</span>
              </h1>

              <p className="hero-lead">
                A non-competitive build day by GDG Kathmandu for both Builders (no coding needed) and Developers. Bring your own idea, pick one of our starter topics, or follow any codelab at your own pace.
              </p>

              <div className="hero-ctas">
                <button
                  type="button"
                  className="btn-primary-amber"
                  onClick={() => onNavigateView('codelabs', 'start-here')}
                >
                  Start Building
                </button>
                <button
                  type="button"
                  className="btn-ghost-light"
                  onClick={() => onNavigateView('schedule')}
                >
                  Explore Dec 5 Schedule
                </button>
                <a
                  href={VENUE_INFO.participantHandbookPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>Participant Handbook (PDF)</span>
                </a>
              </div>
            </div>

            <div className="hero-showcase" aria-hidden="true">
              <div className="hero-notched-frame">
                {/* Pure-SVG Banner 02 stepped-notch contour frame */}
                <svg
                  viewBox="0 0 360 360"
                  fill="none"
                  className="hero-notched-svg"
                >
                  <defs>
                    <linearGradient id="banner02-notch-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#DBC025" />
                      <stop offset="100%" stopColor="#E65F24" />
                    </linearGradient>
                    <linearGradient id="banner02-notch-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4285F4" stopOpacity="0.16" />
                      <stop offset="55%" stopColor="#0F1F3C" stopOpacity="0.72" />
                      <stop offset="100%" stopColor="#E65F24" stopOpacity="0.14" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 218 14 H 34 C 22 14 14 22 14 34 V 142 C 14 154 22 162 34 162 C 44 162 52 170 52 180 V 196 C 52 206 44 214 34 214 C 22 214 14 222 14 234 V 326 C 14 338 22 346 34 346 H 326 C 338 346 346 338 346 326 V 96 C 346 84 338 76 326 76 H 264 C 252 76 244 68 244 56 V 34 C 244 22 236 14 224 14 Z"
                    fill="url(#banner02-notch-glow)"
                    stroke="url(#banner02-notch-stroke)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
                <img
                  src="./assets/mascot-android-gemini.png"
                  alt=""
                  width={720}
                  height={708}
                  className="hero-mascot-img"
                />
              </div>
              <img
                src={editorialAccents}
                alt=""
                width={180}
                height={260}
                className="hero-accents-svg"
              />
            </div>
          </div>

          <div className="hero-telemetry-bar tabular" aria-label="Dec 5 Buildathon highlights">
            <span>4 Build Zones</span>
            <span className="hero-telemetry-dot" aria-hidden="true">·</span>
            <span>51 Codelabs</span>
            <span className="hero-telemetry-dot" aria-hidden="true">·</span>
            <span>Non-Competitive</span>
            <span className="hero-telemetry-dot" aria-hidden="true">·</span>
            <span>Personal <span className="mono" translate="no">@gmail.com</span></span>
          </div>
        </div>
      </section>

      {/* Band 2: How Dec 5 Works — 3 Ways to Build (Interactive 10-Second Path Finder) */}
      <section className="band-light surface-light" aria-labelledby="ways-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 id="ways-heading" className="section-title">
                No rules on how you start — three open paths
              </h2>
              <p className="section-lead">
                Dec 5 is self-paced and non-competitive. Choose the starting line that matches your comfort level and switch paths anytime.
              </p>
            </div>
          </div>

          <div className="ways-grid">
            <div
              className={`way-col ${selectedPath === 'own-idea' ? 'is-selected' : ''}`}
              data-path="1"
            >
              <div className="way-step-row">
                <span className="way-step tabular">01</span>
              </div>
              <h3 className="way-title">Bring Your Own Idea</h3>
              <p className="way-desc">
                Got a campus tool, startup concept, or community workflow in mind? Come build it from scratch with mentors on hand in Brit Cafe.
              </p>
              <button
                type="button"
                className={`way-select-btn ${selectedPath === 'own-idea' ? 'is-active' : ''}`}
                aria-pressed={selectedPath === 'own-idea'}
                onClick={() => setSelectedPath('own-idea')}
              >
                {selectedPath === 'own-idea' ? 'Path 01 selected' : 'Preview Path 01 actions'}
              </button>
            </div>

            <div
              className={`way-col ${selectedPath === 'starter-topic' ? 'is-selected' : ''}`}
              data-path="2"
            >
              <div className="way-step-row">
                <span className="way-step tabular">02</span>
              </div>
              <h3 className="way-title">Pick a Starter Topic</h3>
              <p className="way-desc">
                Looking for inspiration? Pick from 6 Kathmandu &amp; campus prompts or 7 Builder Recipes and launch a working prototype in 15–30 minutes.
              </p>
              <button
                type="button"
                className={`way-select-btn ${selectedPath === 'starter-topic' ? 'is-active' : ''}`}
                aria-pressed={selectedPath === 'starter-topic'}
                onClick={() => setSelectedPath('starter-topic')}
              >
                {selectedPath === 'starter-topic' ? 'Path 02 selected' : 'Preview Path 02 prompt'}
              </button>
            </div>

            <div
              className={`way-col ${selectedPath === 'guided-codelab' ? 'is-selected' : ''}`}
              data-path="3"
            >
              <div className="way-step-row">
                <span className="way-step tabular">03</span>
              </div>
              <h3 className="way-title">Follow Any Codelab</h3>
              <p className="way-desc">
                Want guided steps? Choose from 51 curated Google labs across Gemini, Flutter, Android, Cloud Run, and ADK at your own pace.
              </p>
              <button
                type="button"
                className={`way-select-btn ${selectedPath === 'guided-codelab' ? 'is-active' : ''}`}
                aria-pressed={selectedPath === 'guided-codelab'}
                onClick={() => setSelectedPath('guided-codelab')}
              >
                {selectedPath === 'guided-codelab' ? 'Path 03 selected' : 'Preview Path 03 lab'}
              </button>
            </div>
          </div>

          {/* 10-Second Path Finder Hairline Action Panel */}
          <div className="path-action-panel" aria-live="polite">
            {selectedPath === 'own-idea' && (
              <div className="path-panel-inner">
                <div>
                  <p className="path-panel-kicker">Path 01 · Brit Cafe Builder Zone</p>
                  <h3 className="path-panel-title">
                    Open 10:30 AM – 4:45 PM with 1-on-1 mentors
                  </h3>
                  <p className="path-panel-copy">
                    Sign into Chrome with a personal <span className="mono" translate="no">@gmail.com</span> (required for Starter Tier &amp; Google AI Studio) and bring your idea straight to Brit Cafe for prompt coaching and Passport stamps.
                  </p>
                </div>
                <div className="path-panel-actions">
                  <a
                    href="https://aistudio.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-start-lab"
                  >
                    <span>Open Google AI Studio</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn-save-light"
                    onClick={() => onNavigateView('schedule')}
                  >
                    See Brit Cafe Hours
                  </button>
                </div>
              </div>
            )}

            {selectedPath === 'starter-topic' && (
              <div className="path-panel-inner">
                <div>
                  <p className="path-panel-kicker">
                    Path 02 · Starter Topic (No Code) — Recommended First Demo
                  </p>
                  <h3 className="path-panel-title">{featuredPrompt.title}</h3>
                  <p className="path-panel-copy">
                    Goal: {featuredPrompt.targetFirstDemo} Copy this prompt directly into Google AI Studio in Chrome.
                  </p>
                </div>
                <div className="path-panel-actions">
                  <button
                    type="button"
                    className="btn-start-lab"
                    style={{ border: 0 }}
                    onClick={() =>
                      onCopy(featuredPrompt.copyPrompt, promptCopyKey, featuredPrompt.title)
                    }
                  >
                    {isPromptCopied ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Copied Prompt</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                  <a
                    href="https://aistudio.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-save-light"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>Open AI Studio</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="inline-text-action"
                    style={{ marginTop: 0 }}
                    onClick={() => onNavigateView('codelabs', 'prompts')}
                  >
                    See all 6 prompts
                  </button>
                </div>
              </div>
            )}

            {selectedPath === 'guided-codelab' && (
              <div className="path-panel-inner">
                <div>
                  <p className="path-panel-kicker">
                    Path 03 · Guided Codelab ({VIBE_CODE_PICK.zone} · {VIBE_CODE_PICK.durationDisplay})
                  </p>
                  <h3 className="path-panel-title">{VIBE_CODE_PICK.title}</h3>
                  <p className="path-panel-copy">{VIBE_CODE_PICK.description}</p>
                </div>
                <div className="path-panel-actions">
                  <a
                    href={VIBE_CODE_PICK.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-start-lab"
                  >
                    <span>Start Lab</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className={`btn-save-light ${isVibeSaved ? 'is-saved' : ''}`}
                    aria-pressed={isVibeSaved}
                    onClick={() => onToggleSave(VIBE_CODE_PICK.id, VIBE_CODE_PICK.title)}
                  >
                    {isVibeSaved ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Saved to Plan</span>
                      </>
                    ) : (
                      <>
                        <Bookmark size={14} aria-hidden="true" />
                        <span>Save to My Plan</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="inline-text-action"
                    style={{ marginTop: 0 }}
                    onClick={() => onNavigateView('codelabs', 'all', 'all')}
                  >
                    Browse all 51 codelabs
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Band 3: Builders & Developers + Brit Cafe Preview */}
      <section className="band-alabaster surface-light" aria-labelledby="dual-audience-heading">
        <div className="container">
          <h2 id="dual-audience-heading" className="sr-only">
            Builders and Developers at DevFest Nepal 2026
          </h2>

          <div className="audience-split">
            <div className="audience-col">
              <span className="audience-tag-text audience-tag-builder">
                Builders · No Coding Required
              </span>
              <h3 className="audience-heading">
                Build with plain English inside Brit Cafe
              </h3>
              <p className="audience-copy">
                Prototype directly in Chrome using Google AI Studio and Google Stitch. No local installs, terminals, or prior coding background required.
              </p>
              <div className="audience-visual-row">
                <img
                  src="./assets/mascot-flutter-dash.png"
                  alt="Flutter Dash holding a coffee mug for Brit Cafe Builder Zone"
                  width={640}
                  height={504}
                  className="dash-mascot-img"
                />
                <p className="audience-meta-note">
                  <strong>Brit Cafe Builder Zone:</strong> Always open in parallel from{' '}
                  <span className="tabular">10:30 AM – 4:45 PM NPT</span> with 1-on-1 prompt coaching and Passport stamps.
                </p>
              </div>
              <button
                type="button"
                className="inline-text-action"
                onClick={() => onNavigateView('codelabs', 'start-here')}
              >
                Open Start Here (15–30 min)
              </button>
            </div>

            <div className="audience-col">
              <span className="audience-tag-text audience-tag-developer">
                Developers · Code, Agents &amp; Cloud
              </span>
              <h3 className="audience-heading">
                Dive into ADK (agent builder kit), MCP (tool connectors), Ollama (local offline models), Flutter &amp; Cloud Run
              </h3>
              <p className="audience-copy">
                Join 90-minute Block 1 and 60-minute Block 2 workshops across LT-04, LT-05, and SR-07, or work through 51 hands-on Google labs with facilitator decks.
              </p>
              <div className="audience-visual-row">
                <div className="brand-marks-row" aria-hidden="true">
                  <img src={geminiSparkle} alt="" width={24} height={24} />
                  <img src={flutterMark} alt="" width={24} height={24} />
                  <img src={androidMark} alt="" width={24} height={24} />
                </div>
                <p className="audience-meta-note">
                  <strong>Build Zones:</strong> <span className="mono">LT-04</span> Agentic AI ·{' '}
                  <span className="mono">LT-05</span> Cloud &amp; Product ·{' '}
                  <span className="mono">SR-07</span> Web &amp; Mobile.
                </p>
              </div>
              <button
                type="button"
                className="inline-text-action"
                onClick={() => onNavigateView('codelabs', 'all', 'all')}
              >
                Browse All 51 Codelabs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Nov 2026 – Jan 2027 Season Arc */}
      <section className="band-light surface-light" aria-labelledby="arc-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 id="arc-heading" className="section-title">
                Nov 2026 – Jan 2027 Season Arc
              </h2>
              <p className="section-lead">
                From online Road to DevFest workshops to Dec 5 Buildathon, Dec 18 Doomsday live demos, and Dec 19 Main Festival.
              </p>
            </div>
          </div>

          <div className="arc-list">
            {EVENT_ARC.map((item) => (
              <div
                key={item.step}
                className={`arc-row ${item.isCurrentFocus ? 'is-focus' : ''}`}
              >
                <div>
                  <span className="arc-date tabular">{item.date}</span>
                  {item.time && <span className="arc-time tabular">{item.time}</span>}
                </div>

                <div>
                  <h3 className="arc-title">{item.title}</h3>
                  <p className="arc-scope">{item.scope}</p>
                </div>

                <div className="arc-links">
                  <span className="arc-venue">
                    {item.venue} · {item.scale}
                  </span>
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link-light"
                    >
                      <span>{link.label}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 5: Sponsors & Partners */}
      <section className="band-alabaster surface-light" aria-labelledby="sponsors-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 id="sponsors-heading" className="section-title">
                Sponsors &amp; Partners
              </h2>
              <p className="section-lead">
                Thank you to the partners powering DevFest Nepal 2026 and Agents of Change: Buildathon.
              </p>
            </div>
          </div>

          <div className="sponsors-grid">
            {SPONSORS_AND_PARTNERS.map((tier) => {
              const isPrimary =
                tier.id === 'powered-by' || tier.id === 'in-association-with';
              return (
                <div
                  key={tier.id}
                  className={`sponsor-tier-card ${isPrimary ? 'is-primary' : ''}`}
                  data-accent={tier.accent}
                >
                  <div className="sponsor-tier-header">
                    <span className="sponsor-tier-label">{tier.tierLabel}</span>
                    {tier.scopeNote && (
                      <span className="sponsor-scope-pill">{tier.scopeNote}</span>
                    )}
                  </div>

                  <div className="sponsor-names-row">
                    {tier.partners.map((partner) =>
                      partner.logoSrc ? (
                        <div key={partner.name} className="sponsor-logo-tile">
                          <img
                            src={partner.logoSrc}
                            alt={partner.name}
                            className={`sponsor-logo-img ${partner.logoTall ? 'is-tall' : ''}`}
                            loading="lazy"
                          />
                          {partner.subtitle && (
                            <span className="sponsor-wordmark-sub">{partner.subtitle}</span>
                          )}
                        </div>
                      ) : (
                        <div key={partner.name} className="sponsor-wordmark-chip">
                          <div className="sponsor-wordmark-main">
                            {partner.showGeminiMark && (
                              <img
                                src={geminiSparkle}
                                alt=""
                                aria-hidden="true"
                                width={20}
                                height={20}
                              />
                            )}
                            <span className="sponsor-wordmark-name">{partner.name}</span>
                          </div>
                          {partner.subtitle && (
                            <span className="sponsor-wordmark-sub">{partner.subtitle}</span>
                          )}
                        </div>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
