import { useState } from 'react';
import { Bookmark, Check, ExternalLink, FileText } from 'lucide-react';
import { CONFIRMED_SPEAKERS, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { Speaker } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';

interface SpeakersViewProps {
  onSelectSpeaker: (speaker: Speaker) => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter
  ) => void;
}

type SpeakerFilter = 'all' | 'LT-04' | 'LT-05' | 'SR-07' | 'builder';

const TRACK_COLUMNS: { room: Speaker['room']; title: string }[] = [
  { room: 'LT-04', title: 'Agentic AI & Developer Tooling' },
  { room: 'LT-05', title: 'AI on Cloud & Product Engineering' },
  { room: 'SR-07', title: 'Web, Mobile & Applied AI' },
];

const SESSION_BLOCKS: {
  id: string;
  label: string;
  time: string;
  duration: string;
  blockKey: Speaker['block'];
}[] = [
  {
    id: 'block-1',
    label: 'Session Block 1',
    time: '12:15 – 1:45 PM NPT',
    duration: '90 min',
    blockKey: 'Block 1 (12:15–1:45 PM NPT)',
  },
  {
    id: 'block-2',
    label: 'Session Block 2',
    time: '2:30 – 3:30 PM NPT',
    duration: '60 min',
    blockKey: 'Block 2 (2:30–3:30 PM NPT)',
  },
];

const FILTER_OPTIONS: { id: SpeakerFilter; label: string }[] = [
  { id: 'all', label: 'All Speakers (6)' },
  { id: 'LT-04', label: 'LT-04' },
  { id: 'LT-05', label: 'LT-05' },
  { id: 'SR-07', label: 'SR-07' },
  { id: 'builder', label: 'Builder-friendly' },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function matchesSpeakerFilter(speaker: Speaker, filter: SpeakerFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'builder') return speaker.audienceFit === 'Builder-friendly + Developer';
  return speaker.room === filter;
}

export function SpeakersView({
  onSelectSpeaker,
  savedIds,
  onToggleSave,
  onNavigateView,
}: SpeakersViewProps) {
  const [filter, setFilter] = useState<SpeakerFilter>('all');

  const visibleTrackColumns =
    filter === 'LT-04' || filter === 'LT-05' || filter === 'SR-07'
      ? TRACK_COLUMNS.filter((t) => t.room === filter)
      : TRACK_COLUMNS;

  return (
    <>
      <section className="view-hero-band" aria-labelledby="speakers-heading">
        <div className="container">
          <div className="guide-hero-top">
            <div>
              <h1 id="speakers-heading" className="view-title">
                Dec 5 Mentors, Slides &amp; Resources
              </h1>
              <p className="view-subtitle">
                Revisit slides, starter repos, live demos, and codelabs from all 6 Sat, Dec 5 Buildathon sessions across <span className="mono">LT-04</span>, <span className="mono">LT-05</span>, and <span className="mono">SR-07</span> as you finish your project for Dec 15.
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
                Daily $5 Credits
              </button>
              <a
                href={VENUE_INFO.speakerFormatGuidePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-subtle-dark"
              >
                <FileText size={15} aria-hidden="true" />
                <span>Speaker &amp; Format Guide (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark" aria-label="Parallel speakers and tracks">
        <div className="container">
          <div className="speakers-filter-bar" role="group" aria-label="Filter speakers by track or audience">
            {FILTER_OPTIONS.map((opt) => {
              const isActive = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`dark-toggle-pill ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setFilter(opt.id)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Desktop track column headers (shown when displaying all 3 columns) */}
          {filter === 'all' && (
            <div className="speakers-track-headers" aria-hidden="true">
              {TRACK_COLUMNS.map((track) => (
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
            {SESSION_BLOCKS.map((block) => {
              const speakersInBlock = visibleTrackColumns
                .map((track) =>
                  CONFIRMED_SPEAKERS.find(
                    (s) =>
                      s.block === block.blockKey &&
                      s.room === track.room &&
                      matchesSpeakerFilter(s, filter)
                  )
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
        </div>
      </section>
    </>
  );
}
