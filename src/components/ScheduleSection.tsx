import { Bookmark, Check, Coffee, HelpCircle, MapPin } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/codelabs';
import { DEC5_SCHEDULE } from '../data/eventData';
import type { RoleId } from '../data/types';

interface ScheduleSectionProps {
  activeRole: RoleId;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
}

const ROOM_CLASS: Record<string, string> = {
  'LT-04': 'session-mini-card--lt04',
  'LT-05': 'session-mini-card--lt05',
  'LT-06': 'session-mini-card--lt06',
};

const ROOM_TAG_CLASS: Record<string, string> = {
  'LT-04': 'tag-lt04-dark',
  'LT-05': 'tag-lt05-dark',
  'LT-06': 'tag-lt06-dark',
};

export function ScheduleSection({ activeRole, savedIds, onToggleSave }: ScheduleSectionProps) {
  return (
    <>
      <section className="band-dark" aria-labelledby="how-it-works-heading">
        <div className="container">
          <details id="acronym-decoder" className="acronym-decoder-dark">
            <summary className="acronym-decoder-summary">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <HelpCircle size={18} style={{ color: 'var(--developer-dark)', flexShrink: 0 }} aria-hidden="true" />
                <span>
                  Plain-English Acronym Decoder (ADK, MCP, RAG, Ollama, GDP, Starter Tier, BYOK, MLH OrganizerHQ)
                </span>
              </span>
              <span style={{ fontSize: '0.84rem', color: 'var(--builder-dark)', fontWeight: 600 }}>
                Tap to decode terms
              </span>
            </summary>
            <div className="acronym-decoder-grid">
              {GLOSSARY_TERMS.map((item) => (
                <div key={item.term} className="acronym-decoder-item">
                  <div style={{ fontWeight: 700, color: 'var(--text-dark-primary)' }}>
                    <span className="mono" style={{ color: 'var(--builder-dark)' }}>{item.term}</span> — {item.expansion}
                  </div>
                  <p style={{ color: 'var(--text-dark-secondary)', marginTop: '0.2rem' }}>
                    {item.plainEnglish}
                  </p>
                </div>
              ))}
            </div>
          </details>

          <div className="section-header">
            <h2 id="how-it-works-heading" className="section-title">
              One Buildathon, Two Welcoming Paths
            </h2>
            <p className="section-lead">
              Whether you build with plain-English prompts or deploy multi-agent code, everyone follows the same hands-on rhythm and leaves with a demonstrable prototype and Builder Passport stamps.
            </p>
          </div>

          <div className="loop-steps">
            <div className="loop-step-card">
              <span className="step-badge-num">01</span>
              <h3>Think</h3>
              <p>
                Pick a local Nepal starter prompt, bring your own problem statement, or start a 15–30 minute codelab after the 10:00 AM Kumari Hall kickoff.
              </p>
            </div>
            <div className="loop-step-card">
              <span className="step-badge-num">02</span>
              <h3>Build</h3>
              <p>
                Work at your own pace across LT-04, LT-05, LT-06, and the always-open Brit Cafe Builder Zone with mentors ready for setup and debugging.
              </p>
            </div>
            <div className="loop-step-card">
              <span className="step-badge-num">03</span>
              <h3>Publish</h3>
              <p>
                Submit same-day MLH Hack Days builds by 8:00 PM NPT via MLH OrganizerHQ, then polish during the 10-day GDG window (Dec 5–15) for Dec 18 demos.
              </p>
            </div>
          </div>

          <div className="dual-compare-grid">
            <article className="compare-card compare-card--builder">
              <div className="compare-card-head">
                <h3>Builders</h3>
                <span className="tag-pill tag-builder-dark">No Coding Required</span>
              </div>
              <ul className="compare-list">
                <li>
                  <strong>Who it fits:</strong> Product managers, designers, entrepreneurs, marketers, domain creators, and first-time students.
                </li>
                <li>
                  <strong>Entry tools:</strong> Google Stitch (wireframes or sketches to UI) and Google AI Studio (<span className="mono" translate="no">ai.studio/build</span>) on Starter Tier.
                </li>
                <li>
                  <strong>Recommended flow:</strong> Use <strong>Brit Cafe</strong> as home base, try the 6 local Nepal starter prompts or 7 Builder Recipes, and drop into LT-04 / LT-05 talks.
                </li>
              </ul>
            </article>

            <article className="compare-card compare-card--developer">
              <div className="compare-card-head">
                <h3>Developers</h3>
                <span className="tag-pill tag-developer-dark">Code, Agents &amp; Cloud</span>
              </div>
              <ul className="compare-list">
                <li>
                  <strong>Who it fits:</strong> Software engineers, CS/IT students, and technical practitioners ready to orchestrate and scale AI systems.
                </li>
                <li>
                  <strong>Entry tools:</strong> Google Antigravity 2.0 + Skills (<span className="mono" translate="no">g.dev/ai/agentskills</span>), Gemini CLI, Google ADK, Ollama, Flutter, and Cloud Run.
                </li>
                <li>
                  <strong>Recommended flow:</strong> Join Block 1 &amp; Block 2 sessions in <span className="mono">LT-04 / LT-05 / LT-06</span>, and use Brit Cafe anytime for integration and Cloud deploys.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="schedule" className="band-dark" aria-labelledby="schedule-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="schedule-heading" className="section-title">
              Dec 5 Timetable &amp; Parallel Build Zones
            </h2>
            <p className="section-lead">
              All times in Nepal Time (<span className="mono">NPT, UTC+05:45</span>) at Islington College. Your active role (<strong style={{ textTransform: 'capitalize' }}>{activeRole}</strong>) highlights key blocks below, and <strong>Brit Cafe</strong> never closes between 10:30 AM and 4:45 PM.
            </p>
          </div>

          <div className="brit-mobile-banner" role="note" aria-label="Brit Cafe Builder Zone continuous hours">
            <div className="brit-badge-live">
              <span className="brit-pulse-dot" aria-hidden="true" />
              Always open in parallel (10:30 AM – 4:45 PM NPT)
            </div>
            <strong>Track 4: Brit Cafe (Builder Zone — Free Space with Mentors)</strong>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-secondary)' }}>
              Open continuously alongside Ideation, Block 1, Lunch, Block 2, and Networking for hands-on setup, prompt coaching, debugging, and Builder Passport stamps.
            </p>
          </div>

          <div className="schedule-board">
            {DEC5_SCHEDULE.map((slot) => {
              const isHighlighted = slot.highlightForRoles?.includes(activeRole) ?? false;
              const isOrganizerOnlyMuted = slot.id === 'slot-huddle' && activeRole !== 'organizer';
              return (
                <article
                  key={slot.id}
                  className={`schedule-row ${isHighlighted ? 'schedule-row--highlighted' : ''} ${
                    isOrganizerOnlyMuted ? 'schedule-row--muted' : ''
                  }`}
                >
                  <div className="schedule-time tabular">{slot.time}</div>
                  <div className="schedule-main">
                    {(slot.id === 'slot-huddle' || slot.id === 'slot-kickoff') && (
                      <div className="schedule-slot-badges">
                        {slot.id === 'slot-huddle' && (
                          <span className="tag-pill tag-ops-muted">Organizers &amp; Volunteers Only</span>
                        )}
                        {slot.id === 'slot-kickoff' && (
                          <span className="tag-pill tag-keynote-dark mono">
                            <MapPin size={12} aria-hidden="true" />
                            Kumari Hall
                          </span>
                        )}
                      </div>
                    )}
                    <h3>{slot.title}</h3>
                    <p>{slot.subtitle}</p>

                    {slot.britCafeActive && (
                      <div className="brit-slot-pill">
                        <span className="brit-pulse-dot" aria-hidden="true" />
                        <span>Track 4: Brit Cafe Builder Zone open right now (10:30 AM – 4:45 PM)</span>
                      </div>
                    )}

                    {slot.sessions && (
                      <div className="schedule-sessions-grid">
                        {slot.sessions.map((session) => {
                          const isSaved = savedIds.includes(session.id);
                          return (
                            <div
                              key={session.id}
                              className={`session-mini-card ${ROOM_CLASS[session.room] ?? ''}`}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                                <span className={`tag-pill ${ROOM_TAG_CLASS[session.room] ?? ''} mono`}>
                                  <MapPin size={12} aria-hidden="true" />
                                  {session.room}
                                </span>
                                <span
                                  className={`tag-pill ${
                                    session.audienceTag === 'Builder-friendly'
                                      ? 'tag-builder-dark'
                                      : 'tag-developer-dark'
                                  }`}
                                >
                                  {session.audienceTag}
                                </span>
                              </div>

                              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-dark-muted)' }}>
                                {session.zoneName}
                              </div>
                              <div className="session-mini-title">{session.title}</div>
                              {session.speaker && (
                                <div className="session-mini-speaker">{session.speaker}</div>
                              )}
                              <p className="session-mini-summary">{session.summary}</p>

                              <button
                                type="button"
                                className="session-save-btn"
                                aria-pressed={isSaved}
                                onClick={() => onToggleSave(session.id, `${session.room}: ${session.title}`)}
                              >
                                {isSaved ? (
                                  <>
                                    <Check size={14} aria-hidden="true" />
                                    Saved to Plan
                                  </>
                                ) : (
                                  <>
                                    <Bookmark size={14} aria-hidden="true" />
                                    Save Session
                                  </>
                                )}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}

            <aside
              className="brit-cafe-rail"
              aria-label="Track 4 Brit Cafe Builder Zone — Always Open 10:30 AM to 4:45 PM"
            >
              <div className="brit-sticky-body">
                <div className="brit-badge-live">
                  <span className="brit-pulse-dot" aria-hidden="true" />
                  Always open (10:30 AM – 4:45 PM)
                </div>

                <div>
                  <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--zone-brit-dark)' }}>
                    Track 4 — Parallel Zone
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginTop: '0.2rem' }}>
                    <Coffee size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: '6px' }} aria-hidden="true" />
                    Brit Cafe — Builder Zone
                  </h3>
                </div>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-dark-secondary)' }}>
                  Free space with mentors that stays open uninterrupted across Ideation, Block 1, Lunch, Block 2, and Afternoon Networking.
                </p>

                <ul className="brit-list">
                  <li>First-time setup, personal @gmail.com &amp; GDP check</li>
                  <li>Prompt coaching with AI Studio &amp; Google Stitch</li>
                  <li>1-on-1 debugging for ADK, Cloud Run &amp; Flutter</li>
                  <li>Codelab catch-up &amp; Builder Passport stamps</li>
                </ul>
              </div>

              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--zone-brit-dark)', marginTop: '1rem' }}>
                Continuous until 4:45 PM wrap
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
