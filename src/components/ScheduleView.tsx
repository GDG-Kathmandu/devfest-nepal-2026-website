import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Bookmark, Check, Download, ExternalLink } from 'lucide-react';
import { CODELABS } from '../data/codelabs';
import { DEC5_SCHEDULE, DEC18_SCHEDULE, DEC19_SCHEDULE, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { BuildZoneId, EventDayId, ScheduleSession, ScheduleSlot } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';
import { NowNextPanel, useClockMs } from './NowNextPanel';
import { getNowNext } from '../lib/nowNext';

interface ScheduleViewProps {
  activeDay: EventDayId;
  onChangeDay: (day: EventDayId) => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  onOpenSession: (session: ScheduleSession, slotTime: string) => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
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

const DAY_TABS: { id: EventDayId; label: string; badge: string }[] = [
  { id: 'dec19', label: 'Dec 19 · Main Festival', badge: 'Today' },
  { id: 'dec18', label: 'Dec 18 · Doomsday Buildathon', badge: 'Completed' },
  { id: 'dec5', label: 'Dec 5 · Archive', badge: 'Wrapped' },
];

type Dec18RoomFilter = 'all' | 'Kumari Hall' | 'LT-04' | 'LT-05' | 'LT-06';

const DEC18_ROOM_FILTERS: { id: Dec18RoomFilter; label: string }[] = [
  { id: 'all', label: 'All Rooms' },
  { id: 'Kumari Hall', label: 'Kumari Hall' },
  { id: 'LT-04', label: 'LT-04' },
  { id: 'LT-05', label: 'LT-05' },
  { id: 'LT-06', label: 'LT-06' },
];

const DEC5_ROOMS: RoomGuideEntry[] = [
  {
    room: 'Kumari Hall',
    slug: 'kumari-hall',
    title: 'Main Auditorium · Orientation & Closing',
    purpose: 'Morning kickoff, group photo, and afternoon wrap-up.',
    hours: '10:00 – 10:30 AM · 5:00 – 6:00 PM NPT',
    highlights: [
      { time: '10:00 – 10:30 AM NPT', detail: 'Opening orientation & zone walkthrough' },
      { time: '2:00 PM NPT', detail: 'Official Buildathon group photo' },
      { time: '5:00 – 6:00 PM NPT', detail: 'Closing wrap-up & badge check-in' },
    ],
  },
  {
    room: 'LT-04',
    slug: 'lt-04',
    title: 'Agentic AI & Developer Tooling',
    purpose: 'Single-agent loops, MCP connectors, and local multi-agent ADK with Ollama.',
    hours: 'Block 1 (12:15–1:45 PM) · Block 2 (2:30–3:30 PM)',
    codelabZone: 'LT-04',
  },
  {
    room: 'LT-05',
    slug: 'lt-05',
    title: 'AI on Cloud & Product Engineering',
    purpose: 'Production RAG agents on Cloud Run & SKILL.md workflows.',
    hours: 'Block 1 (12:15–1:45 PM) · Block 2 (2:30–3:30 PM)',
    codelabZone: 'LT-05',
  },
  {
    room: 'SR-07',
    slug: 'sr-07',
    title: 'Web, Mobile & Applied AI',
    purpose: 'On-device Flutter Gemma agents and Gemini function calling.',
    hours: 'Block 1 (12:15–1:45 PM) · Block 2 (2:30–3:30 PM)',
    codelabZone: 'SR-07',
  },
  {
    room: 'Brit Cafe',
    slug: 'brit-cafe',
    title: 'Always-Open Builder Zone (No Coding Needed)',
    purpose: 'Plain-English prototyping in Google AI Studio & Stitch plus 1-on-1 mentor help.',
    hours: '10:30 AM – 4:45 PM NPT (Unbroken)',
    highlights: [
      { time: 'No-Code Prototyping', detail: 'Prompt coaching in Google AI Studio & Stitch' },
      { time: '1-on-1 Mentor Help', detail: 'Live debugging & architecture advice' },
    ],
  },
];

export function ScheduleView({
  activeDay,
  onChangeDay,
  savedIds,
  onToggleSave,
  onOpenSession,
  onNavigateView,
}: ScheduleViewProps) {
  const nowMs = useClockMs();
  const liveSlotId = activeDay === 'dec19' ? getNowNext(nowMs).current?.id : undefined;
  const [dec18RoomFilter, setDec18RoomFilter] = useState<Dec18RoomFilter>('all');
  const [selectedDec5Room, setSelectedDec5Room] = useState<BuildZoneId>('LT-04');
  const roomTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dayTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const zoneCounts = useMemo(() => {
    return {
      'LT-04': CODELABS.filter((l) => l.zone === 'LT-04').length,
      'LT-05': CODELABS.filter((l) => l.zone === 'LT-05').length,
      'SR-07': CODELABS.filter((l) => l.zone === 'SR-07').length,
    };
  }, []);

  const activeSchedule: ScheduleSlot[] =
    activeDay === 'dec18'
      ? DEC18_SCHEDULE
      : activeDay === 'dec19'
        ? DEC19_SCHEDULE
        : DEC5_SCHEDULE;

  const filteredDec18Schedule = useMemo(() => {
    if (dec18RoomFilter === 'all') return DEC18_SCHEDULE;
    return DEC18_SCHEDULE.map((slot) => {
      if (slot.sessions) {
        const matchingSessions = slot.sessions.filter((s) => s.room === dec18RoomFilter);
        if (matchingSessions.length === 0) return null;
        return { ...slot, sessions: matchingSessions };
      }
      if (slot.room === dec18RoomFilter) return slot;
      return null;
    }).filter((slot): slot is ScheduleSlot => Boolean(slot));
  }, [dec18RoomFilter]);

  const dec5RoomSessions = useMemo(() => {
    const items: { session: ScheduleSession; slotTime: string }[] = [];
    for (const slot of DEC5_SCHEDULE) {
      if (!slot.sessions) continue;
      for (const s of slot.sessions) {
        if (s.room === selectedDec5Room) {
          items.push({ session: s, slotTime: slot.time });
        }
      }
    }
    return items;
  }, [selectedDec5Room]);

  const activeDec5RoomInfo =
    DEC5_ROOMS.find((r) => r.room === selectedDec5Room) ?? DEC5_ROOMS[0];

  const handleDayKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = DAY_TABS.length;
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      onChangeDay(DAY_TABS[nextIndex].id);
      dayTabRefs.current[nextIndex]?.focus();
    }
  };

  const handleRoomTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = DEC5_ROOMS.length;
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setSelectedDec5Room(DEC5_ROOMS[nextIndex].room);
      roomTabRefs.current[nextIndex]?.focus();
    }
  };

  const heroMeta =
    activeDay === 'dec18'
      ? {
          title: 'Dec 18 · Doomsday Buildathon (Completed)',
          subtitle: 'Fri, Dec 18 · Wrapped. Thank you to every finalist team and mentor. Schedule kept below as an archive.',
          regUrl: VENUE_INFO.dec18EventUrl,
          regLabel: 'Dec 18 Event Page',
          brochureUrl: VENUE_INFO.dec18ScheduleBrochurePath,
          brochureName: 'Doomsday_Buildathon_Schedule_Brochure.png',
        }
      : activeDay === 'dec19'
        ? {
            title: 'Today: DevFest Nepal 2026 — Main Festival',
            subtitle: 'Sat, Dec 19, 2026 · 10:00 AM – 4:30 PM NPT · Kumari Hall, Islington College, Kathmandu',
            regUrl: VENUE_INFO.dec19RegistrationUrl,
            regLabel: 'Register (Dec 19)',
            brochureUrl: VENUE_INFO.dec19ScheduleBrochurePath,
            brochureName: 'DevFest_Nepal_2026_Schedule_Brochure.png',
          }
        : {
            title: 'Dec 5 · Buildathon Archive',
            subtitle: 'Sat, Dec 5 · Kumari Hall, LT-04, LT-05, SR-07 & Brit Cafe',
            regUrl: VENUE_INFO.dec5EventUrl,
            regLabel: 'Dec 5 Event Page',
            brochureUrl: VENUE_INFO.participantHandbookPath,
            brochureName: 'Dec5_Buildathon_Participant_Handbook.pdf',
          };

  const displaySchedule = activeDay === 'dec18' ? filteredDec18Schedule : activeSchedule;

  return (
    <>
      <section className="view-hero-band" aria-labelledby="schedule-heading">
        <div className="container">
          <div className="event-day-switcher" role="tablist" aria-label="Select DevFest event day">
            {DAY_TABS.map((tab, index) => {
              const isActive = activeDay === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    dayTabRefs.current[index] = el;
                  }}
                  id={`schedule-day-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`schedule-day-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`event-day-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => onChangeDay(tab.id)}
                  onKeyDown={(e) => handleDayKeyDown(e, index)}
                >
                  <span>{tab.label}</span>
                  <span className="event-day-tab-badge tabular">{tab.badge}</span>
                </button>
              );
            })}
          </div>

          <div className="guide-hero-top" style={{ marginTop: '1.35rem' }}>
            <div>
              <h1 id="schedule-heading" className="view-title">
                {heroMeta.title}
              </h1>
              <p className="view-subtitle">{heroMeta.subtitle}</p>
            </div>
            <div className="guide-hero-actions">
              <a
                href={heroMeta.regUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-amber"
              >
                <span>{heroMeta.regLabel}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={() => onNavigateView('speakers', undefined, undefined, activeDay)}
              >
                {activeDay === 'dec18'
                  ? 'Dec 18 Mentors'
                  : activeDay === 'dec19'
                    ? 'Dec 19 Speakers'
                    : 'Dec 5 Slides'}
              </button>
              <a
                href={heroMeta.brochureUrl}
                download={heroMeta.brochureName}
                className="btn-subtle-dark"
              >
                <Download size={14} aria-hidden="true" />
                <span>{activeDay === 'dec5' ? 'Handbook PDF' : 'Schedule PNG'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id={`schedule-day-panel-${activeDay}`}
        role="tabpanel"
        aria-labelledby={`schedule-day-tab-${activeDay}`}
        className="band-dark"
        aria-label="Event schedule"
      >
        <div className="container">
          {activeDay === 'dec19' && <NowNextPanel onDark />}

          {/* Clean inline room filter pills for Dec 18 */}
          {activeDay === 'dec18' && (
            <div className="speakers-filter-bar" role="group" aria-label="Filter Dec 18 schedule by room">
              {DEC18_ROOM_FILTERS.map((opt) => {
                const isActive = dec18RoomFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`dark-toggle-pill ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => setDec18RoomFilter(opt.id)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Dec 5 Archive Room Navigator */}
          {activeDay === 'dec5' && (
            <div className="room-navigator" aria-labelledby="room-nav-heading">
              <div className="room-nav-top">
                <div>
                  <h2 id="room-nav-heading" className="room-nav-heading">
                    Dec 5 Room Navigator
                  </h2>
                </div>
                <div className="room-nav-tabs" role="tablist" aria-label="Islington College rooms">
                  {DEC5_ROOMS.map((entry, index) => {
                    const isActive = selectedDec5Room === entry.room;
                    return (
                      <button
                        key={entry.slug}
                        ref={(el) => {
                          roomTabRefs.current[index] = el;
                        }}
                        id={`room-tab-${entry.slug}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls="room-nav-panel"
                        tabIndex={isActive ? 0 : -1}
                        className={`room-nav-tab ${isActive ? 'is-active' : ''}`}
                        data-room={entry.room}
                        onClick={() => setSelectedDec5Room(entry.room)}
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
                aria-labelledby={`room-tab-${activeDec5RoomInfo.slug}`}
                tabIndex={0}
                className="room-nav-panel"
                data-room={activeDec5RoomInfo.room}
              >
                <div className="room-nav-info">
                  <p className="room-nav-hours tabular">{activeDec5RoomInfo.hours}</p>
                  <h3 className="room-nav-title">{activeDec5RoomInfo.title}</h3>
                  <p className="room-nav-purpose">{activeDec5RoomInfo.purpose}</p>

                  {activeDec5RoomInfo.codelabZone && (
                    <div style={{ marginTop: '0.85rem' }}>
                      <button
                        type="button"
                        className="btn-subtle-dark"
                        onClick={() =>
                          onNavigateView('codelabs', 'all', activeDec5RoomInfo.codelabZone)
                        }
                      >
                        Browse {zoneCounts[activeDec5RoomInfo.codelabZone]} codelabs in{' '}
                        {activeDec5RoomInfo.codelabZone}
                      </button>
                    </div>
                  )}
                </div>

                {dec5RoomSessions.length > 0 ? (
                  <div className="room-nav-sessions">
                    {dec5RoomSessions.map(({ session, slotTime }) => {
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
                  activeDec5RoomInfo.highlights && (
                    <div className="room-nav-sessions">
                      {activeDec5RoomInfo.highlights.map((item) => (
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
          )}

          <div className={`schedule-layout ${activeDay !== 'dec5' ? 'is-single-col' : ''}`}>
            <div className="timetable-list">
              {displaySchedule.map((slot) => {
                const isOpsHuddle = slot.id === 'slot-huddle';
                const singleTalk =
                  slot.kind === 'talk' && slot.sessions && slot.sessions.length === 1
                    ? slot.sessions[0]
                    : null;

                if (singleTalk) {
                  const isSaved = savedIds.includes(singleTalk.id);
                  return (
                    <article key={slot.id} className="slot-row">
                      <div className="slot-row-head">
                        <div className="slot-time tabular">{slot.time}</div>
                        <div className="dec19-talk-row">
                          <div>
                            <h2 className="slot-title">{singleTalk.title}</h2>
                            <p className="slot-subtitle">
                              <strong>{singleTalk.speaker}</strong>
                              {singleTalk.affiliation ? ` · ${singleTalk.affiliation}` : ''}
                            </p>
                          </div>
                          <div className="dec19-talk-actions">
                            <button
                              type="button"
                              className="btn-subtle-dark"
                              onClick={() => onOpenSession(singleTalk, slot.time)}
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              className={`btn-save-dark ${isSaved ? 'is-saved' : ''}`}
                              aria-pressed={isSaved}
                              aria-label={
                                isSaved
                                  ? `Remove ${singleTalk.title} from My Plan`
                                  : `Save ${singleTalk.title} to My Plan`
                              }
                              onClick={() => onToggleSave(singleTalk.id, singleTalk.title)}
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
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={slot.id}
                    className={`slot-row ${isOpsHuddle ? 'is-tucked-ops' : ''} ${slot.id === liveSlotId ? 'is-live' : ''}`}
                    aria-current={slot.id === liveSlotId ? 'time' : undefined}
                  >
                    <div className="slot-row-head">
                      <div className="slot-time tabular">{slot.time}</div>

                      <div>
                        <div className="slot-title-row">
                          <h2 className="slot-title">{slot.title}</h2>
                          {isOpsHuddle && (
                            <span className="ops-only-label">Organizers &amp; volunteers only</span>
                          )}
                          {slot.kind === 'partner' && (
                            <span className="slot-partner-badge">Partner Session</span>
                          )}
                        </div>
                        <p className="slot-subtitle">{slot.subtitle}</p>

                        {slot.room && (
                          <span className="slot-keynote-note">{slot.room}</span>
                        )}

                        {slot.britCafeActive && (
                          <span className="slot-brit-note">
                            Brit Cafe Builder Zone open in parallel
                          </span>
                        )}
                      </div>
                    </div>

                    {slot.sessions && (
                      <div
                        className={`parallel-grid ${
                          slot.sessions.length === 1 ? 'is-cols-1' : ''
                        }`}
                      >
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

            {activeDay === 'dec5' && (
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
                  Continuous parallel Builder Zone during Dec 5.
                </p>
                <ul className="brit-rail-list">
                  <li>No-code prompt coaching in Google AI Studio &amp; Stitch</li>
                  <li>1-on-1 debugging &amp; Starter Tier setup help</li>
                  <li>Builder Passport stamps &amp; submission checks</li>
                </ul>
              </aside>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
