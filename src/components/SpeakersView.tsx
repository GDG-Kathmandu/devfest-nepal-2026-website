import { useRef, useState, type KeyboardEvent } from 'react';
import { Bookmark, Check, Download, ExternalLink, FileText } from 'lucide-react';
import {
  CONFIRMED_SPEAKERS,
  DEC18_SPEAKERS,
  DEC19_SPEAKERS,
  VENUE_INFO,
} from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId, Speaker } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';

interface SpeakersViewProps {
  activeDay: EventDayId;
  onChangeDay: (day: EventDayId) => void;
  onSelectSpeaker: (speaker: Speaker) => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
  ) => void;
}

type Dec18Filter = 'all' | 'LT-04' | 'LT-05' | 'LT-06' | 'setup';
type Dec19Filter = 'all' | 'builder' | 'developer';
type Dec5Filter = 'all' | 'LT-04' | 'LT-05' | 'SR-07' | 'builder';

const DAY_TABS: { id: EventDayId; label: string; countLabel: string }[] = [
  { id: 'dec19', label: 'Dec 19 · Main Festival Speakers', countLabel: '6' },
  { id: 'dec18', label: 'Dec 18 · Doomsday Mentors (Completed)', countLabel: '6' },
  { id: 'dec5', label: 'Dec 5 · Archive & Slides', countLabel: '6' },
];

const DEC18_COLUMNS: { room: 'LT-04' | 'LT-05' | 'LT-06'; title: string }[] = [
  { room: 'LT-04', title: 'Agentic Web & Local Gemma' },
  { room: 'LT-05', title: 'Production ADK & Flutter' },
  { room: 'LT-06', title: 'Multi-Agent & Embeddings' },
];

const DEC18_BLOCKS = [
  {
    id: 'dec18-block-1',
    label: 'Parallel Mentor Sessions — Block 1',
    time: '2:30 – 3:30 PM NPT',
    duration: '45m + 15m Q&A',
    blockKey: 'Session Block 1 (2:30–3:30 PM NPT)',
  },
  {
    id: 'dec18-block-2',
    label: 'Parallel Mentor Sessions — Block 2',
    time: '3:45 – 4:45 PM NPT',
    duration: '45m + 15m Q&A',
    blockKey: 'Session Block 2 (3:45–4:45 PM NPT)',
  },
];

const DEC5_COLUMNS: { room: 'LT-04' | 'LT-05' | 'SR-07'; title: string }[] = [
  { room: 'LT-04', title: 'Agentic AI & Developer Tooling' },
  { room: 'LT-05', title: 'AI on Cloud & Product Engineering' },
  { room: 'SR-07', title: 'Web, Mobile & Applied AI' },
];

const DEC5_BLOCKS = [
  {
    id: 'dec5-block-1',
    label: 'Session Block 1',
    time: '12:15 – 1:45 PM NPT',
    duration: '90 min',
    blockKey: 'Block 1 (12:15–1:45 PM NPT)',
  },
  {
    id: 'dec5-block-2',
    label: 'Session Block 2',
    time: '2:30 – 3:30 PM NPT',
    duration: '60 min',
    blockKey: 'Block 2 (2:30–3:30 PM NPT)',
  },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function SpeakersView({
  activeDay,
  onChangeDay,
  onSelectSpeaker,
  savedIds,
  onToggleSave,
  onNavigateView,
}: SpeakersViewProps) {
  const [dec18Filter, setDec18Filter] = useState<Dec18Filter>('all');
  const [dec19Filter, setDec19Filter] = useState<Dec19Filter>('all');
  const [dec5Filter, setDec5Filter] = useState<Dec5Filter>('all');
  const dayTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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

  const heroMeta =
    activeDay === 'dec18'
      ? {
          title: 'Dec 18 · Doomsday Mentors (Completed)',
          subtitle: 'Thank you to every mentor who taught across LT-04, LT-05, and LT-06. Kept here as an archive.',
          regUrl: VENUE_INFO.dec18EventUrl,
          regLabel: 'Dec 18 Event Page',
          brochureUrl: VENUE_INFO.dec18SpeakersBrochurePath,
          brochureName: 'Doomsday_Buildathon_Speakers_Brochure.png',
          brochureLabel: 'Speakers PNG',
        }
      : activeDay === 'dec19'
        ? {
            title: 'Today: DevFest Nepal 2026 Speakers',
            subtitle: 'Main-stage talks in Kumari Hall (11:30 AM – 4:00 PM NPT).',
            regUrl: VENUE_INFO.dec19RegistrationUrl,
            regLabel: 'Register (Dec 19)',
            brochureUrl: VENUE_INFO.dec19SpeakersBrochurePath,
            brochureName: 'DevFest_Nepal_2026_Speakers_Brochure.png',
            brochureLabel: 'Speakers PNG',
          }
        : {
            title: 'Dec 5 · Archive, Slides & Repos',
            subtitle: 'Slide decks, starter repos, and codelabs from Sat, Dec 5.',
            regUrl: VENUE_INFO.speakerFormatGuidePath,
            regLabel: 'Format Guide (PDF)',
            brochureUrl: VENUE_INFO.dec5EventUrl,
            brochureName: '',
            brochureLabel: 'Dec 5 Event Page',
          };

  const visibleDec18Columns =
    dec18Filter === 'LT-04' || dec18Filter === 'LT-05' || dec18Filter === 'LT-06'
      ? DEC18_COLUMNS.filter((c) => c.room === dec18Filter)
      : DEC18_COLUMNS;

  const visibleDec5Columns =
    dec5Filter === 'LT-04' || dec5Filter === 'LT-05' || dec5Filter === 'SR-07'
      ? DEC5_COLUMNS.filter((c) => c.room === dec5Filter)
      : DEC5_COLUMNS;

  const filteredDec19Speakers = DEC19_SPEAKERS.filter((s) => {
    if (dec19Filter === 'all') return true;
    if (dec19Filter === 'builder') return s.audienceFit === 'Builder-friendly + Developer';
    return s.audienceFit === 'Developer-focused';
  });

  return (
    <>
      <section className="view-hero-band" aria-labelledby="speakers-heading">
        <div className="container">
          <div className="event-day-switcher" role="tablist" aria-label="Select speaker lineup day">
            {DAY_TABS.map((tab, index) => {
              const isActive = activeDay === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    dayTabRefs.current[index] = el;
                  }}
                  id={`speakers-day-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`speakers-day-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`event-day-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => onChangeDay(tab.id)}
                  onKeyDown={(e) => handleDayKeyDown(e, index)}
                >
                  <span>{tab.label}</span>
                  <span className="event-day-tab-badge tabular">{tab.countLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="guide-hero-top" style={{ marginTop: '1.5rem' }}>
            <div>
              <h1 id="speakers-heading" className="view-title">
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
                {activeDay === 'dec5' && <FileText size={15} aria-hidden="true" />}
                <span>{heroMeta.regLabel}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={() => onNavigateView('schedule', undefined, undefined, activeDay)}
              >
                View Day Schedule
              </button>
              {activeDay !== 'dec5' ? (
                <a
                  href={heroMeta.brochureUrl}
                  download={heroMeta.brochureName}
                  className="btn-subtle-dark"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>{heroMeta.brochureLabel}</span>
                </a>
              ) : (
                <a
                  href={heroMeta.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-subtle-dark"
                >
                  <span>{heroMeta.brochureLabel}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id={`speakers-day-panel-${activeDay}`}
        role="tabpanel"
        aria-labelledby={`speakers-day-tab-${activeDay}`}
        className="band-dark"
        aria-label="Speakers and technical workshops"
      >
        <div className="container">
          {/* DEC 18 DOOMSDAY BUILDATHON MENTORS */}
          {activeDay === 'dec18' && (
            <>
              <div className="speakers-filter-bar" role="group" aria-label="Filter Dec 18 mentors by room or setup">
                {(
                  [
                    { id: 'all', label: 'All Mentors (6)' },
                    { id: 'LT-04', label: 'LT-04' },
                    { id: 'LT-05', label: 'LT-05' },
                    { id: 'LT-06', label: 'LT-06' },
                    { id: 'setup', label: 'Has Setup Checklist' },
                  ] as { id: Dec18Filter; label: string }[]
                ).map((opt) => {
                  const isActive = dec18Filter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`dark-toggle-pill ${isActive ? 'is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setDec18Filter(opt.id)}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {dec18Filter === 'all' && (
                <div className="speakers-track-headers" aria-hidden="true">
                  {DEC18_COLUMNS.map((track) => (
                    <div
                      key={track.room}
                      className="track-col-head"
                      data-room={track.room}
                    >
                      <span className="mono track-col-room">{track.room}</span>
                      <span className="track-col-title">{track.title}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="speakers-blocks-stack">
                {DEC18_BLOCKS.map((block) => {
                  const speakersInBlock = visibleDec18Columns
                    .map((track) =>
                      DEC18_SPEAKERS.find((s) => {
                        if (s.block !== block.blockKey || s.room !== track.room) return false;
                        if (dec18Filter === 'setup') return Boolean(s.setupChecklist?.length);
                        return true;
                      })
                    )
                    .filter((s): s is Speaker => Boolean(s));

                  if (speakersInBlock.length === 0) return null;

                  return (
                    <section
                      key={block.id}
                      className="speaker-block-section"
                      aria-labelledby={`heading-${block.id}`}
                    >
                      <div className="speaker-block-header">
                        <div className="speaker-block-heading-group">
                          <h2 id={`heading-${block.id}`} className="speaker-block-title">
                            {block.label}
                          </h2>
                          <span className="speaker-block-time tabular">
                            {block.time} · {block.duration}
                          </span>
                        </div>
                        <span className="speaker-block-parallel-note">
                          LT-04 · LT-05 · LT-06 run concurrently
                        </span>
                      </div>

                      <div
                        className={`speakers-matrix-row ${
                          speakersInBlock.length === 1
                            ? 'is-cols-1'
                            : speakersInBlock.length === 2
                              ? 'is-cols-2'
                              : ''
                        }`}
                      >
                        {speakersInBlock.map((speaker) => {
                          const isSaved = savedIds.includes(speaker.sessionId);

                          return (
                            <article
                              key={speaker.id}
                              className="speaker-panel"
                              data-room={speaker.room}
                            >
                              <div className="speaker-top">
                                <div className="speaker-avatar" aria-hidden="true">
                                  {getInitials(speaker.name)}
                                </div>
                                <div>
                                  <div className="speaker-name-row">
                                    <h3 className="speaker-name">{speaker.name}</h3>
                                    <a
                                      href={speaker.linkedinUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-link-dark"
                                      style={{ fontSize: '0.8125rem' }}
                                      aria-label={`${speaker.name} on LinkedIn`}
                                    >
                                      <span>LinkedIn</span>
                                      <ExternalLink size={12} aria-hidden="true" />
                                    </a>
                                  </div>
                                  {speaker.affiliation && (
                                    <p className="speaker-affiliation">{speaker.affiliation}</p>
                                  )}
                                </div>
                              </div>

                              <p className="speaker-meta-line">
                                <span className="mono speaker-room-code">{speaker.room}</span>
                                <span> · {speaker.audienceFit}</span>
                              </p>

                              <h4 className="speaker-topic">{speaker.topic}</h4>

                              <p className="speaker-summary">{speaker.plainEnglishSummary}</p>

                              {speaker.setupChecklist && speaker.setupChecklist.length > 0 && (
                                <div className="speaker-prereq-box">
                                  <p className="speaker-prereq-label">Workshop Setup:</p>
                                  <ul className="speaker-prereq-list">
                                    {speaker.setupChecklist.map((item) => (
                                      <li key={item}>{item}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              <div className="speaker-footer-actions" style={{ marginTop: 'auto' }}>
                                <button
                                  type="button"
                                  className="btn-subtle-dark"
                                  onClick={() => onSelectSpeaker(speaker)}
                                >
                                  Details
                                </button>

                                <button
                                  type="button"
                                  className={`btn-save-dark ${isSaved ? 'is-saved' : ''}`}
                                  aria-pressed={isSaved}
                                  aria-label={
                                    isSaved
                                      ? `Remove ${speaker.topic} from My Plan`
                                      : `Save ${speaker.topic} to My Plan`
                                  }
                                  onClick={() => onToggleSave(speaker.sessionId, speaker.topic)}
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
                            </article>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </>
          )}

          {/* DEC 19 DEVFEST NEPAL 2026 MAIN CONFERENCE SPEAKERS */}
          {activeDay === 'dec19' && (
            <>
              <div className="partner-spotlight-strip">
                <div>
                  <span className="slot-partner-badge">Partner Session · 11:00 – 11:30 AM NPT</span>
                  <h2 className="speaker-block-title" style={{ marginTop: '0.35rem' }}>
                    Niural AI — Roshan Lama
                  </h2>
                </div>
                <span className="mono tabular" style={{ color: '#fdba74', fontSize: '0.875rem', fontWeight: 600 }}>
                  Kumari Hall · 30 min
                </span>
              </div>

              <div className="speakers-filter-bar" role="group" aria-label="Filter Dec 19 speakers">
                {(
                  [
                    { id: 'all', label: 'All Speakers (6)' },
                    { id: 'builder', label: 'Builder-friendly + Developer' },
                    { id: 'developer', label: 'Developer-focused' },
                  ] as { id: Dec19Filter; label: string }[]
                ).map((opt) => {
                  const isActive = dec19Filter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`dark-toggle-pill ${isActive ? 'is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setDec19Filter(opt.id)}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="speakers-matrix-row is-cols-2">
                {filteredDec19Speakers.map((speaker) => {
                  const isSaved = savedIds.includes(speaker.sessionId);

                  return (
                    <article
                      key={speaker.id}
                      className="speaker-panel"
                      data-room={speaker.room}
                    >
                      <div className="speaker-top">
                        <div className="speaker-avatar" aria-hidden="true">
                          {getInitials(speaker.name)}
                        </div>
                        <div>
                          <div className="speaker-name-row">
                            <h3 className="speaker-name">{speaker.name}</h3>
                            <a
                              href={speaker.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link-dark"
                              style={{ fontSize: '0.8125rem' }}
                              aria-label={`${speaker.name} on LinkedIn`}
                            >
                              <span>LinkedIn</span>
                              <ExternalLink size={12} aria-hidden="true" />
                            </a>
                          </div>
                          {speaker.affiliation && (
                            <p className="speaker-affiliation">{speaker.affiliation}</p>
                          )}
                        </div>
                      </div>

                      <p className="speaker-meta-line tabular">
                        <span className="mono speaker-room-code">
                          {speaker.slotTime ?? speaker.block}
                        </span>
                        <span> · {speaker.room} · {speaker.audienceFit}</span>
                      </p>

                      <h4 className="speaker-topic">{speaker.topic}</h4>

                      <p className="speaker-summary">{speaker.plainEnglishSummary}</p>

                      <div className="speaker-footer-actions" style={{ marginTop: 'auto' }}>
                        <button
                          type="button"
                          className="btn-subtle-dark"
                          onClick={() => onSelectSpeaker(speaker)}
                        >
                          Session Details
                        </button>

                        <button
                          type="button"
                          className={`btn-save-dark ${isSaved ? 'is-saved' : ''}`}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? `Remove ${speaker.topic} from My Plan`
                              : `Save ${speaker.topic} to My Plan`
                          }
                          onClick={() => onToggleSave(speaker.sessionId, speaker.topic)}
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
                    </article>
                  );
                })}
              </div>
            </>
          )}

          {/* DEC 5 ARCHIVE SPEAKERS (PRESERVED WITH SLIDES & REPOS) */}
          {activeDay === 'dec5' && (
            <>
              <div className="speakers-filter-bar" role="group" aria-label="Filter Dec 5 speakers by track or audience">
                {(
                  [
                    { id: 'all', label: 'All Mentors (6)' },
                    { id: 'LT-04', label: 'LT-04' },
                    { id: 'LT-05', label: 'LT-05' },
                    { id: 'SR-07', label: 'SR-07' },
                    { id: 'builder', label: 'Builder-friendly' },
                  ] as { id: Dec5Filter; label: string }[]
                ).map((opt) => {
                  const isActive = dec5Filter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`dark-toggle-pill ${isActive ? 'is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setDec5Filter(opt.id)}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {dec5Filter === 'all' && (
                <div className="speakers-track-headers" aria-hidden="true">
                  {DEC5_COLUMNS.map((track) => (
                    <div
                      key={track.room}
                      className="track-col-head"
                      data-room={track.room}
                    >
                      <span className="mono track-col-room">{track.room}</span>
                      <span className="track-col-title">{track.title}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="speakers-blocks-stack">
                {DEC5_BLOCKS.map((block) => {
                  const speakersInBlock = visibleDec5Columns
                    .map((track) =>
                      CONFIRMED_SPEAKERS.find((s) => {
                        if (s.block !== block.blockKey || s.room !== track.room) return false;
                        if (dec5Filter === 'builder') {
                          return s.audienceFit === 'Builder-friendly + Developer';
                        }
                        return true;
                      })
                    )
                    .filter((s): s is Speaker => Boolean(s));

                  if (speakersInBlock.length === 0) return null;

                  return (
                    <section
                      key={block.id}
                      className="speaker-block-section"
                      aria-labelledby={`heading-${block.id}`}
                    >
                      <div className="speaker-block-header">
                        <div className="speaker-block-heading-group">
                          <h2 id={`heading-${block.id}`} className="speaker-block-title">
                            {block.label}
                          </h2>
                          <span className="speaker-block-time tabular">
                            {block.time} · {block.duration}
                          </span>
                        </div>
                        <span className="speaker-block-parallel-note">
                          Brit Cafe Builder Zone ran in parallel
                        </span>
                      </div>

                      <div
                        className={`speakers-matrix-row ${
                          speakersInBlock.length === 1
                            ? 'is-cols-1'
                            : speakersInBlock.length === 2
                              ? 'is-cols-2'
                              : ''
                        }`}
                      >
                        {speakersInBlock.map((speaker) => {
                          const isSaved = savedIds.includes(speaker.sessionId);

                          return (
                            <article
                              key={speaker.id}
                              className="speaker-panel"
                              data-room={speaker.room}
                            >
                              <div className="speaker-top">
                                <div className="speaker-avatar" aria-hidden="true">
                                  {getInitials(speaker.name)}
                                </div>
                                <div>
                                  <div className="speaker-name-row">
                                    <h3 className="speaker-name">{speaker.name}</h3>
                                    <a
                                      href={speaker.linkedinUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-link-dark"
                                      style={{ fontSize: '0.8125rem' }}
                                      aria-label={`${speaker.name} on LinkedIn`}
                                    >
                                      <span>LinkedIn</span>
                                      <ExternalLink size={12} aria-hidden="true" />
                                    </a>
                                  </div>
                                  {speaker.affiliation && (
                                    <p className="speaker-affiliation">{speaker.affiliation}</p>
                                  )}
                                </div>
                              </div>

                              <p className="speaker-meta-line">
                                <span className="mono speaker-room-code">{speaker.room}</span>
                                <span> · {speaker.audienceFit}</span>
                              </p>

                              <h4 className="speaker-topic">{speaker.topic}</h4>

                              <p className="speaker-summary">{speaker.plainEnglishSummary}</p>

                              <div className="speaker-inline-resources">
                                {speaker.resources && speaker.resources.length > 0 ? (
                                  speaker.resources.map((res) => (
                                    <a
                                      key={res.url}
                                      href={res.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-link-dark"
                                    >
                                      <span>{res.label}</span>
                                      <ExternalLink size={13} aria-hidden="true" />
                                    </a>
                                  ))
                                ) : (
                                  <p className="speaker-resources-note">
                                    Session ran live on Dec 5 in {speaker.room} — check Details &amp; Stamp for architecture notes and Codelabs for follow-up labs.
                                  </p>
                                )}
                              </div>

                              <div className="speaker-footer-actions">
                                <button
                                  type="button"
                                  className="btn-subtle-dark"
                                  onClick={() => onSelectSpeaker(speaker)}
                                >
                                  Details &amp; Stamp
                                </button>

                                <button
                                  type="button"
                                  className={`btn-save-dark ${isSaved ? 'is-saved' : ''}`}
                                  aria-pressed={isSaved}
                                  aria-label={
                                    isSaved
                                      ? `Remove ${speaker.topic} from My Plan`
                                      : `Save ${speaker.topic} to My Plan`
                                  }
                                  onClick={() => onToggleSave(speaker.sessionId, speaker.topic)}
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
                            </article>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
