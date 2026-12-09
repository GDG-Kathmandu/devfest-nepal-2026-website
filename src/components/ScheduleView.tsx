import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Bookmark, Check, ExternalLink } from 'lucide-react';
import { CODELABS } from '../data/codelabs';
import { DEC5_SCHEDULE, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { BuildZoneId, ScheduleSession } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';

interface ScheduleViewProps {
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  onOpenSession: (session: ScheduleSession, slotTime: string) => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter
  ) => void;
}

interface RoomGuideEntry {
  room: BuildZoneId;
  slug: string;
  title: string;
  purpose: string;
  hours: string;
  codelabZone?: 'LT-04' | 'LT-05' | 'SR-07';
  highlights?: { time: string; detail: string }[];
}

const ROOM_NAVIGATOR_DATA: RoomGuideEntry[] = [
  {
    room: 'Kumari Hall',
    slug: 'kumari-hall',
    title: 'Main Auditorium · Orientation & Closing',
    purpose:
      'Morning kickoff (10:00–10:30 AM), Builder Passport orientation, and afternoon wrap-up announcements for all 300 attendees.',
    hours: '10:00 – 10:30 AM · 5:00 – 6:00 PM NPT',
    highlights: [
      {
        time: '10:00 – 10:30 AM NPT',
        detail: 'Opening orientation, Builder Passport overview, and zone walkthrough',
      },
      {
        time: '2:00 PM NPT',
        detail: 'Official Buildathon group photo with all Builders, Developers, and mentors',
      },
      {
        time: '5:00 – 6:00 PM NPT',
        detail: 'Closing wrap-up, Dec 15 submission reminders, and DevFest 2026 badge check-in',
      },
    ],
  },
  {
    room: 'LT-04',
    slug: 'lt-04',
    title: 'Agentic AI & Developer Tooling',
    purpose:
      'Single-agent loops, MCP connectors, Antigravity workflows, and offline local multi-agent systems with Google ADK & Ollama.',
    hours: 'Block 1 (12:15–1:45 PM) · Block 2 (2:30–3:30 PM)',
    codelabZone: 'LT-04',
  },
  {
    room: 'LT-05',
    slug: 'lt-05',
    title: 'AI on Cloud & Product Engineering',
    purpose:
      'Production RAG agents with Google ADK & Cloud Run, Vertex AI Gemini, SKILL.md agentic software workflows, and facilitator decks.',
    hours: 'Block 1 (12:15–1:45 PM) · Block 2 (2:30–3:30 PM)',
    codelabZone: 'LT-05',
  },
  {
    room: 'SR-07',
    slug: 'sr-07',
    title: 'Web, Mobile & Applied AI',
    purpose:
      'On-device Gemma mobile agents in Flutter, Gemini function calling on your phone (Hisaab), and browser-first AI Studio builds.',
    hours: 'Block 1 (12:15–1:45 PM) · Block 2 (2:30–3:30 PM)',
    codelabZone: 'SR-07',
  },
  {
    room: 'Brit Cafe',
    slug: 'brit-cafe',
    title: 'Always-Open Builder Zone (No Coding Needed)',
    purpose:
      'Continuous parallel space for plain-English prototyping in Google AI Studio & Stitch, 1-on-1 mentor help, team pairing, and Passport stamps.',
    hours: '10:30 AM – 4:45 PM NPT (Unbroken)',
    highlights: [
      {
        time: 'No-Code Prototyping',
        detail: 'Plain-English prompt coaching in Google AI Studio & Google Stitch',
      },
      {
        time: '1-on-1 Mentor Help',
        detail: 'Live debugging, Google Cloud Starter Tier setup, and architecture advice',
      },
      {
        time: 'Team Pairing & Stamps',
        detail: 'Team matching for solo attendees plus Builder Passport stamp verification',
      },
    ],
  },
];

export function ScheduleView({
  savedIds,
  onToggleSave,
  onOpenSession,
  onNavigateView,
}: ScheduleViewProps) {
  const [selectedRoom, setSelectedRoom] = useState<BuildZoneId>('LT-04');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const zoneCounts = useMemo(() => {
    return {
      'LT-04': CODELABS.filter((l) => l.zone === 'LT-04').length,
      'LT-05': CODELABS.filter((l) => l.zone === 'LT-05').length,
      'SR-07': CODELABS.filter((l) => l.zone === 'SR-07').length,
    };
  }, []);

  const roomSessions = useMemo(() => {
    const items: { session: ScheduleSession; slotTime: string }[] = [];
    for (const slot of DEC5_SCHEDULE) {
      if (!slot.sessions) continue;
      for (const s of slot.sessions) {
        if (s.room === selectedRoom) {
          items.push({ session: s, slotTime: slot.time });
        }
      }
    }
    return items;
  }, [selectedRoom]);

  const activeRoomInfo =
    ROOM_NAVIGATOR_DATA.find((r) => r.room === selectedRoom) ?? ROOM_NAVIGATOR_DATA[0];

  const handleRoomTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = ROOM_NAVIGATOR_DATA.length;
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const nextRoom = ROOM_NAVIGATOR_DATA[nextIndex].room;
      setSelectedRoom(nextRoom);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <>
      <section className="view-hero-band" aria-labelledby="schedule-heading">
        <div className="container">
          <div className="guide-hero-top">
            <div>
              <h1 id="schedule-heading" className="view-title">
                Dec 5 Buildathon · Schedule Archive
              </h1>
              <p className="view-subtitle">
                The Sat, Dec 5 in-person build day at Islington College has wrapped. Review rooms and sessions (<span className="mono">Kumari Hall</span>, <span className="mono">LT-04</span>, <span className="mono">LT-05</span>, <span className="mono">SR-07</span>, <strong>Brit Cafe</strong>) below — 10-day building &amp; project submissions stay open until <strong>Dec 15</strong>.
              </p>
            </div>
            <div className="guide-hero-actions">
              <a
                href={VENUE_INFO.gdgSubmissionFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-amber"
              >
                <span>Submit Project (Due Dec 15)</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={() => onNavigateView('credits')}
              >
                Daily $5 Credits (Dec 7–15)
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark" aria-label="Dec 5 schedule slots and Islington Room Navigator">
        <div className="container">
          {/* Islington Room Navigator (5 rooms + live codelab deep-links) */}
          <div className="room-navigator" aria-labelledby="room-nav-heading">
            <div className="room-nav-top">
              <div>
                <h2 id="room-nav-heading" className="room-nav-heading">
                  Islington Room Navigator
                </h2>
                <p className="room-nav-sub">
                  Pick any room to check its schedule, purpose, and paired codelabs.
                </p>
              </div>
              <div className="room-nav-tabs" role="tablist" aria-label="Islington College rooms">
                {ROOM_NAVIGATOR_DATA.map((entry, index) => {
                  const isActive = selectedRoom === entry.room;
                  return (
                    <button
                      key={entry.room}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`room-tab-${entry.slug}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="room-nav-panel"
                      tabIndex={isActive ? 0 : -1}
                      className={`room-nav-tab ${isActive ? 'is-active' : ''}`}
                      data-room={entry.room}
                      onClick={() => setSelectedRoom(entry.room)}
                      onKeyDown={(e) => handleRoomTabKeyDown(e, index)}
                    >
                      {entry.room}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id="room-nav-panel"
              role="tabpanel"
              aria-labelledby={`room-tab-${activeRoomInfo.slug}`}
              tabIndex={0}
              className="room-nav-panel"
              data-room={activeRoomInfo.room}
            >
              <div className="room-nav-info">
                <p className="room-nav-hours tabular">{activeRoomInfo.hours}</p>
                <h3 className="room-nav-title">{activeRoomInfo.title}</h3>
                <p className="room-nav-purpose">{activeRoomInfo.purpose}</p>

                {activeRoomInfo.codelabZone && (
                  <div style={{ marginTop: '0.85rem' }}>
                    <button
                      type="button"
                      className="btn-subtle-dark"
                      onClick={() =>
                        onNavigateView('codelabs', 'all', activeRoomInfo.codelabZone)
                      }
                    >
                      Browse {zoneCounts[activeRoomInfo.codelabZone]} codelabs in{' '}
                      {activeRoomInfo.codelabZone}
                    </button>
                  </div>
                )}

                {activeRoomInfo.room === 'Brit Cafe' && (
                  <div style={{ marginTop: '0.85rem' }}>
                    <button
                      type="button"
                      className="btn-subtle-dark"
                      onClick={() => onNavigateView('codelabs', 'start-here', 'all')}
                    >
                      Open Start Here (No-Code Picks)
                    </button>
                  </div>
                )}
              </div>

              {roomSessions.length > 0 ? (
                <div className="room-nav-sessions">
                  {roomSessions.map(({ session, slotTime }) => {
                    const isSaved = savedIds.includes(session.id);
                    return (
                      <div key={session.id} className="room-nav-session-row">
                        <div>
                          <p className="mono tabular room-nav-session-time">
                            {slotTime} · {session.speaker}
                          </p>
                          <p className="room-nav-session-title">{session.title}</p>
                        </div>
                        <div className="room-nav-session-actions">
                          <button
                            type="button"
                            className="btn-subtle-dark"
                            onClick={() => onOpenSession(session, slotTime)}
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            className={`btn-save-dark ${isSaved ? 'is-saved' : ''}`}
                            aria-pressed={isSaved}
                            aria-label={
                              isSaved
                                ? `Remove ${session.title} from My Plan`
                                : `Save ${session.title} to My Plan`
                            }
                            onClick={() => onToggleSave(session.id, session.title)}
                          >
                            {isSaved ? (
                              <>
                                <Check size={15} aria-hidden="true" />
                                <span>Saved</span>
                              </>
                            ) : (
                              <>
                                <Bookmark size={15} aria-hidden="true" />
                                <span>Save</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                activeRoomInfo.highlights && (
                  <div className="room-nav-sessions">
                    {activeRoomInfo.highlights.map((item) => (
                      <div key={item.time} className="room-nav-session-row">
                        <div>
                          <p className="mono tabular room-nav-session-time">{item.time}</p>
                          <p className="room-nav-session-title">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Single mobile Brit Cafe banner (never repeated per row) */}
          <div className="mobile-brit-banner">
            <img
              src="./assets/mascot-flutter-dash.png"
              alt=""
              aria-hidden="true"
              width={640}
              height={504}
            />
            <div>
              <p className="mobile-brit-title">
                Brit Cafe — Always Open (<span className="brit-hours-nowrap tabular">10:30 AM – 4:45 PM</span>)
              </p>
              <p className="mobile-brit-sub">
                Builder Zone runs continuously alongside lunch &amp; all parallel session blocks.
              </p>
            </div>
          </div>

          <div className="schedule-layout">
            <div className="timetable-list">
              {DEC5_SCHEDULE.map((slot) => {
                const isOpsHuddle = slot.id === 'slot-huddle';

                return (
                  <article
                    key={slot.id}
                    className={`slot-row ${isOpsHuddle ? 'is-tucked-ops' : ''}`}
                  >
                    <div className="slot-row-head">
                      <div className="slot-time tabular">{slot.time}</div>

                      <div>
                        <div className="slot-title-row">
                          <h2 className="slot-title">{slot.title}</h2>
                          {isOpsHuddle && (
                            <span className="ops-only-label">Organizers &amp; volunteers only</span>
                          )}
                        </div>
                        <p className="slot-subtitle">{slot.subtitle}</p>

                        {slot.kind === 'keynote' && (
                          <span className="slot-keynote-note">
                            Room: Kumari Hall · All participants
                          </span>
                        )}

                        {slot.britCafeActive && (
                          <span className="slot-brit-note">
                            Brit Cafe Builder Zone open in parallel
                          </span>
                        )}
                      </div>
                    </div>

                    {slot.sessions && (
                      <div className="parallel-grid">
                        {slot.sessions.map((session) => {
                          const isSaved = savedIds.includes(session.id);
                          return (
                            <div
                              key={session.id}
                              className="parallel-session"
                              data-room={session.room}
                            >
                              <div>
                                <span className="session-room-meta">{session.room}</span>
                                <span className="session-zone-label"> · {session.zoneName}</span>
                              </div>

                              <h3 className="session-title">{session.title}</h3>

                              <p className="session-meta-line">
                                {session.speaker} · {session.audienceTag}
                              </p>

                              <p className="session-summary">{session.summary}</p>

                              <div className="session-actions">
                                <button
                                  type="button"
                                  className="btn-subtle-dark"
                                  onClick={() => onOpenSession(session, slot.time)}
                                >
                                  Details
                                </button>
                                <button
                                  type="button"
                                  className={`btn-save-dark ${isSaved ? 'is-saved' : ''}`}
                                  aria-pressed={isSaved}
                                  aria-label={
                                    isSaved
                                      ? `Remove ${session.title} from My Plan`
                                      : `Save ${session.title} to My Plan`
                                  }
                                  onClick={() => onToggleSave(session.id, session.title)}
                                >
                                  {isSaved ? (
                                    <>
                                      <Check size={15} aria-hidden="true" />
                                      <span>Saved</span>
                                    </>
                                  ) : (
                                    <>
                                      <Bookmark size={15} aria-hidden="true" />
                                      <span>Save</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Sticky Brit Cafe Marginalia Rail on Desktop */}
            <aside className="brit-rail" aria-label="Brit Cafe Builder Zone details">
              <img
                src="./assets/mascot-flutter-dash.png"
                alt="Flutter Dash holding a coffee mug at Brit Cafe"
                width={640}
                height={504}
                className="brit-rail-mascot"
              />
              <h2 className="brit-rail-title">Brit Cafe — Always Open</h2>
              <p className="brit-rail-hours tabular">10:30 AM – 4:45 PM NPT</p>
              <p className="brit-rail-copy">
                Continuous parallel Builder Zone running during ideation, Block 1, lunch, Block 2, and afternoon networking.
              </p>
              <ul className="brit-rail-list">
                <li>No-code prompt coaching with Google AI Studio &amp; Stitch</li>
                <li>1-on-1 debugging &amp; Starter Tier setup help</li>
                <li>Team pairing for under-18 or first-time attendees</li>
                <li>Builder Passport stamps &amp; submission checks</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
