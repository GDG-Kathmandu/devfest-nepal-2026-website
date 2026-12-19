import { useState } from 'react';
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
type Dec5Filter = 'all' | 'LT-04' | 'LT-05' | 'SR-07' | 'builder';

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
  onSelectSpeaker,
  savedIds,
  onToggleSave,
  onNavigateView,
}: SpeakersViewProps) {
  const [dec18Filter, setDec18Filter] = useState<Dec18Filter>('all');
  const [dec5Filter, setDec5Filter] = useState<Dec5Filter>('all');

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
            subtitle: 'Main-stage talks in Kumari Hall (11:30 AM – 3:30 PM NPT).',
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

  return (
    <>
      <section className="view-hero-band is-compact" aria-labelledby="speakers-heading">
        <div className="container">
          <h1 id="speakers-heading" className="view-title">
            {activeDay === 'dec19' ? 'Speakers · Sat, Dec 19' : heroMeta.title}
          </h1>
          <p className="view-subtitle">
            {activeDay === 'dec19'
              ? 'Five talks on the main stage in Kumari Hall, 11:30 AM to 3:30 PM NPT'
              : heroMeta.subtitle}
          </p>
          {activeDay !== 'dec19' && (
            <div className="guide-hero-actions archive-hero-actions">
              <a href={heroMeta.regUrl} target="_blank" rel="noopener noreferrer" className="btn-subtle-dark">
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
                <a href={heroMeta.brochureUrl} download={heroMeta.brochureName} className="btn-subtle-dark">
                  <Download size={14} aria-hidden="true" />
                  <span>{heroMeta.brochureLabel}</span>
                </a>
              ) : (
                <a href={heroMeta.brochureUrl} target="_blank" rel="noopener noreferrer" className="btn-subtle-dark">
                  <span>{heroMeta.brochureLabel}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      <section
        id={`speakers-day-panel-${activeDay}`}
        className="band-dark schedule-band"
        aria-label="Speakers and sessions"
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
                  <span className="slot-partner-badge">Partner session · 11:00 – 11:30 AM NPT</span>
                  <h2 className="speaker-block-title partner-spotlight-title">Niural AI: Roshan Lama</h2>
                </div>
                <span className="mono tabular partner-spotlight-meta">Kumari Hall · 30 min</span>
              </div>

              <div className="speakers-matrix-row is-cols-2">
                {DEC19_SPEAKERS.map((speaker) => {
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
                          <h3 className="speaker-name">{speaker.name}</h3>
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

                      <div className="speaker-footer-actions speaker-actions-dec19">
                        <button
                          type="button"
                          className="btn-subtle-dark"
                          onClick={() => onSelectSpeaker(speaker)}
                        >
                          Session details
                        </button>
                        <a
                          href={speaker.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-subtle-dark"
                        >
                          <span>LinkedIn</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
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
