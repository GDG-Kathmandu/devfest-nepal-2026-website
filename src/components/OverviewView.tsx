import { ArrowRight, ExternalLink } from 'lucide-react';
import geminiSparkle from '../assets/svg/gemini-sparkle.svg';
import editorialAccents from '../assets/svg/editorial-line-accents.svg';
import { EVENT_ARC, SPONSORS_AND_PARTNERS, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';

interface OverviewViewProps {
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
  ) => void;
}

export function OverviewView({ onNavigateView }: OverviewViewProps) {
  return (
    <>
      {/* Band 1: Hero */}
      <section className="hero-section" aria-labelledby="hero-heading">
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
                Fri, Dec 18, 2026 · 11:30 AM – 5:00 PM NPT · Islington College
              </p>

              <h1 id="hero-heading" className="hero-title">
                Doomsday
                <span className="hero-title-accent">Buildathon</span>
              </h1>

              <p className="hero-lead">
                Live Buildathon finalist demos, 6 hands-on mentor workshops, and closing pizza party for <strong>Builders</strong> and <strong>Developers</strong>.
              </p>

              <div className="hero-ctas">
                <button
                  type="button"
                  className="btn-primary-amber"
                  onClick={() => onNavigateView('schedule', undefined, undefined, 'dec18')}
                >
                  View Schedule
                </button>
                <a
                  href={VENUE_INFO.dec18RegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <span>Register (Dec 18)</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="hero-secondary-links">
                <button
                  type="button"
                  className="hero-inline-link"
                  onClick={() => onNavigateView('speakers', undefined, undefined, 'dec18')}
                >
                  Mentors &amp; Setup
                </button>
                <button
                  type="button"
                  className="hero-inline-link"
                  onClick={() => onNavigateView('guide')}
                >
                  Cloud Benefits
                </button>
                <a
                  href={VENUE_INFO.dec18ScheduleBrochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-dark"
                >
                  <span>Schedule PNG</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a
                  href={VENUE_INFO.dec18SpeakersBrochurePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-dark"
                >
                  <span>Speakers PNG</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-showcase" aria-hidden="true">
              <div className="hero-notched-frame">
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

          <div className="hero-telemetry-bar tabular" aria-label="Event highlights">
            <span>Kumari Hall + LT-04, LT-05, LT-06</span>
            <span className="hero-telemetry-dot" aria-hidden="true">·</span>
            <span>5 Finalist Demos</span>
            <span className="hero-telemetry-dot" aria-hidden="true">·</span>
            <span>6 Mentor Workshops</span>
          </div>
        </div>
      </section>

      {/* Band 2: Three Parts of the Day */}
      <section className="band-light surface-light" aria-labelledby="ways-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 id="ways-heading" className="section-title">
                Three parts of the day
              </h2>
              <p className="section-lead">
                Kumari Hall plenary first, parallel workshops in the afternoon.
              </p>
            </div>
          </div>

          <div className="ways-grid">
            <div className="way-col" data-path="1">
              <div className="way-step-row">
                <span className="way-step tabular">01 · 11:30 AM – 1:30 PM</span>
              </div>
              <h3 className="way-title">Demos &amp; Results</h3>
              <p className="way-desc">
                Check-in at Kumari Hall, Niural AI space, highlight reel, and 5 finalist live demos.
              </p>
              <button
                type="button"
                className="way-select-btn"
                onClick={() => onNavigateView('schedule', undefined, undefined, 'dec18')}
              >
                <span>View schedule</span>
                <ArrowRight size={15} aria-hidden="true" style={{ marginLeft: '0.3rem' }} />
              </button>
            </div>

            <div className="way-col" data-path="2">
              <div className="way-step-row">
                <span className="way-step tabular">02 · 2:30 – 4:45 PM</span>
              </div>
              <h3 className="way-title">6 Mentor Workshops</h3>
              <p className="way-desc">
                Two parallel blocks in <span className="mono">LT-04</span>, <span className="mono">LT-05</span>, and <span className="mono">LT-06</span> on WebMCP, ADK, Lyzr, local Gemma 4, Flutter &amp; embeddings.
              </p>
              <button
                type="button"
                className="way-select-btn"
                onClick={() => onNavigateView('speakers', undefined, undefined, 'dec18')}
              >
                <span>Mentors &amp; laptop setup</span>
                <ArrowRight size={15} aria-hidden="true" style={{ marginLeft: '0.3rem' }} />
              </button>
            </div>

            <div className="way-col" data-path="3">
              <div className="way-step-row">
                <span className="way-step tabular">03 · 4:45 – 5:00 PM</span>
              </div>
              <h3 className="way-title">Townhall &amp; Pizza Party</h3>
              <p className="way-desc">
                Community wrap-up, games, and celebration ahead of Sat, Dec 19 DevFest.
              </p>
              <button
                type="button"
                className="way-select-btn"
                onClick={() => onNavigateView('schedule', undefined, undefined, 'dec19')}
              >
                <span>Preview Sat, Dec 19</span>
                <ArrowRight size={15} aria-hidden="true" style={{ marginLeft: '0.3rem' }} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Dual Audience — Builders & Developers */}
      <section className="band-alabaster surface-light" aria-labelledby="dual-audience-heading">
        <div className="container">
          <h2 id="dual-audience-heading" className="sr-only">
            Builders and Developers at Doomsday Buildathon
          </h2>

          <div className="audience-split">
            <div className="audience-col">
              <span className="audience-tag-text audience-tag-builder">
                Builders · No Coding Required
              </span>
              <h3 className="audience-heading">
                Live demos &amp; visual AI workflows
              </h3>
              <p className="audience-copy">
                Watch 5 finalist pitches in Kumari Hall, join Lyzr Studio in <span className="mono">LT-06</span>, or explore browser-only starter prompts.
              </p>
              <button
                type="button"
                className="inline-text-action"
                onClick={() => onNavigateView('codelabs', 'start-here')}
              >
                <span>Start Here Labs</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="audience-col">
              <span className="audience-tag-text audience-tag-developer">
                Developers · Hands-On Tracks
              </span>
              <h3 className="audience-heading">
                WebMCP, ADK, local Gemma 4 &amp; Flutter
              </h3>
              <p className="audience-copy">
                Check Dhiraj Khanal&apos;s Gemma 4 E2B + Ollama setup and Rupak Raj Ghimire&apos;s Colab setup before Block 2.
              </p>
              <div className="audience-actions-row">
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('guide')}
                >
                  <span>Workshop Setup</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('codelabs', 'all', 'all')}
                >
                  <span>All 51 Codelabs</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Season Arc */}
      <section className="band-light surface-light" aria-labelledby="arc-heading">
        <div className="container">
          <div className="section-header-row">
            <div>
              <h2 id="arc-heading" className="section-title">
                Season Arc
              </h2>
              <p className="section-lead">
                Nov 2026 – Jan 2027 · GDG Kathmandu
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
                        partner.url ? (
                          <a
                            key={partner.name}
                            href={partner.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sponsor-logo-tile sponsor-logo-link"
                            aria-label={`${partner.name} (opens in new tab)`}
                          >
                            <img
                              src={partner.logoSrc}
                              alt={partner.name}
                              width={partner.logoWidth}
                              height={partner.logoHeight}
                              className={`sponsor-logo-img ${partner.logoTall ? 'is-tall' : ''}`}
                              loading="lazy"
                            />
                            {partner.subtitle && (
                              <span className="sponsor-wordmark-sub">{partner.subtitle}</span>
                            )}
                          </a>
                        ) : (
                          <div key={partner.name} className="sponsor-logo-tile">
                            <img
                              src={partner.logoSrc}
                              alt={partner.name}
                              width={partner.logoWidth}
                              height={partner.logoHeight}
                              className={`sponsor-logo-img ${partner.logoTall ? 'is-tall' : ''}`}
                              loading="lazy"
                            />
                            {partner.subtitle && (
                              <span className="sponsor-wordmark-sub">{partner.subtitle}</span>
                            )}
                          </div>
                        )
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

      {/* Band 6: Closing CTA Strip */}
      <section className="band-dark closing-cta-band" aria-labelledby="closing-cta-heading">
        <div className="container closing-cta-inner">
          <div>
            <p className="closing-cta-kicker tabular">Fri, Dec 18 · 11:30 AM – 5:00 PM NPT</p>
            <h2 id="closing-cta-heading" className="closing-cta-title">
              See you at Islington College
            </h2>
          </div>
          <div className="closing-cta-actions">
            <a
              href={VENUE_INFO.dec18RegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-amber"
            >
              <span>Register (Dec 18)</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn-ghost-light"
              onClick={() => onNavigateView('schedule', undefined, undefined, 'dec18')}
            >
              View Schedule
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
