import { Bookmark, Check, ExternalLink } from 'lucide-react';
import { CONFIRMED_SPEAKERS } from '../data/eventData';
import type { Speaker } from '../data/types';

interface SpeakersViewProps {
  onSelectSpeaker: (speaker: Speaker) => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
}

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
          <h1 id="speakers-heading" className="view-title">
            6 Confirmed Mentors &amp; Sessions
          </h1>
          <p className="view-subtitle">
            Parallel hands-on tracks across <span className="mono">LT-04</span>, <span className="mono">LT-05</span>, and <span className="mono">LT-06</span> during Block 1 (<span className="tabular">12:15–1:45 PM</span>) and Block 2 (<span className="tabular">2:30–3:30 PM</span>). Open any speaker for technical depth, prerequisites, and Builder Passport stamp criteria.
          </p>
        </div>
      </section>

      <section className="band-dark" aria-label="Speaker directory">
        <div className="container">
          <div className="speakers-grid">
            {CONFIRMED_SPEAKERS.map((speaker) => {
              const shortBlock = speaker.block.includes('Block 1')
                ? '12:15–1:45 PM'
                : '2:30–3:30 PM';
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
                        <h2 className="speaker-name">{speaker.name}</h2>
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
                    <span className="tabular"> · {shortBlock}</span>
                    <span> · {speaker.audienceFit}</span>
                  </p>

                  <h3 className="speaker-topic">{speaker.topic}</h3>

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
                      Details &amp; Passport Stamp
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
                          <span>Save Session</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
