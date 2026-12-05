import { Bookmark, Check, ExternalLink, FileText } from 'lucide-react';
import { CONFIRMED_SPEAKERS, VENUE_INFO } from '../data/eventData';
import type { Speaker } from '../data/types';

interface SpeakersViewProps {
  onSelectSpeaker: (speaker: Speaker) => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
}

const TRACK_COLUMNS: { room: Speaker['room']; title: string }[] = [
  { room: 'LT-04', title: 'Agentic AI & Developer Tooling' },
  { room: 'LT-05', title: 'AI on Cloud & Product Engineering' },
  { room: 'LT-06', title: 'Web, Mobile & Applied AI' },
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

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function SpeakersView({
  onSelectSpeaker,
  savedIds,
  onToggleSave,
}: SpeakersViewProps) {
  return (
    <>
      <section className="view-hero-band" aria-labelledby="speakers-heading">
        <div className="container">
          <div className="guide-hero-top">
            <div>
              <h1 id="speakers-heading" className="view-title">
                6 Confirmed Mentors &amp; Parallel Tracks
              </h1>
              <p className="view-subtitle">
                Sessions run concurrently across three lecture theatres — <span className="mono">LT-04</span>, <span className="mono">LT-05</span>, and <span className="mono">LT-06</span> — during Block 1 (<span className="tabular">12:15–1:45 PM</span>) and Block 2 (<span className="tabular">2:30–3:30 PM</span>), while <strong>Track 4: Brit Cafe Builder Zone</strong> stays open continuously (<span className="tabular">10:30 AM–4:45 PM</span>).
              </p>
            </div>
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
      </section>

      <section className="band-dark" aria-label="Parallel speakers and tracks">
        <div className="container">
          {/* Desktop 3-track column headers */}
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

          <div className="speakers-blocks-stack">
            {SESSION_BLOCKS.map((block) => (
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
                    Brit Cafe Builder Zone open in parallel
                  </span>
                </div>

                <div className="speakers-matrix-row">
                  {TRACK_COLUMNS.map((track) => {
                    const speaker = CONFIRMED_SPEAKERS.find(
                      (s) => s.block === block.blockKey && s.room === track.room
                    );
                    if (!speaker) return null;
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
                              Materials &amp; Passport stamps guided live in {speaker.room} and Brit Cafe.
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
