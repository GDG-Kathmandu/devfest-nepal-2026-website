import { Award, Download, ExternalLink, FileText, Globe, Layers, Presentation } from 'lucide-react';
import { CONFIRMED_SPEAKERS } from '../data/eventData';

const ROOM_BADGE: Record<string, string> = {
  'LT-04': 'tag-lt04-dark',
  'LT-05': 'tag-lt05-dark',
  'LT-06': 'tag-lt06-dark',
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function ResourceIcon({ kind }: { kind: string }) {
  if (kind === 'slides') return <Presentation size={14} aria-hidden="true" />;
  if (kind === 'doc') return <FileText size={14} aria-hidden="true" />;
  if (kind === 'codelab') return <Layers size={14} aria-hidden="true" />;
  if (kind === 'download') return <Download size={14} aria-hidden="true" />;
  return <Globe size={14} aria-hidden="true" />;
}

export function SpeakersSection() {
  return (
    <section id="speakers" className="band-dark" aria-labelledby="speakers-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="speakers-heading" className="section-title">
            Confirmed Dec 5 Speakers &amp; Passport Stamps
          </h2>
          <p className="section-lead">
            Six practical sessions across <span className="mono">LT-04</span>, <span className="mono">LT-05</span>, and <span className="mono">LT-06</span>. Each card gives both the plain-English takeaway and technical depth, plus prerequisites and Builder Passport stamp milestones.
          </p>
        </div>

        <div className="speakers-grid">
          {CONFIRMED_SPEAKERS.map((speaker) => (
            <article key={speaker.id} className="speaker-card-shell">
              <div className="speaker-head">
                <div className="speaker-identity">
                  <div className="speaker-avatar-frame" aria-hidden="true">
                    <div className="speaker-avatar-inner">{getInitials(speaker.name)}</div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h3 className="speaker-name">{speaker.name}</h3>
                    {speaker.affiliation && (
                      <div className="speaker-affil">{speaker.affiliation}</div>
                    )}
                  </div>
                </div>

                <a
                  href={speaker.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="speaker-linkedin"
                  aria-label={`${speaker.name} on LinkedIn`}
                >
                  LinkedIn
                  <ExternalLink size={13} style={{ marginLeft: '4px' }} aria-hidden="true" />
                </a>
              </div>

              <div className="speaker-meta-tags">
                <span className={`tag-pill ${ROOM_BADGE[speaker.room]} mono`}>
                  {speaker.room} — {speaker.zoneName}
                </span>
                <span className="tag-pill" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-dark-primary)' }}>
                  <span className="tabular">{speaker.block}</span>
                </span>
                <span
                  className={`tag-pill ${
                    speaker.audienceFit.includes('Builder-friendly')
                      ? 'tag-builder-dark'
                      : 'tag-developer-dark'
                  }`}
                >
                  {speaker.audienceFit}
                </span>
              </div>

              <h4 className="speaker-topic">{speaker.topic}</h4>

              <div className="speaker-split-notes">
                <div>
                  <div className="speaker-note-label">Plain-English Takeaway</div>
                  <p style={{ color: 'var(--text-dark-secondary)' }}>{speaker.plainEnglishSummary}</p>
                </div>
                <div>
                  <div className="speaker-note-label speaker-note-label--dev">Technical &amp; Developer Depth</div>
                  <p style={{ color: 'var(--text-dark-secondary)' }}>{speaker.developerTakeaway}</p>
                </div>
                <div>
                  <div className="speaker-note-label" style={{ color: 'var(--zone-brit-dark)' }}>
                    Prerequisites
                  </div>
                  <p style={{ color: 'var(--text-dark-secondary)' }}>{speaker.prerequisites}</p>
                </div>
              </div>

              {speaker.resources && speaker.resources.length > 0 && (
                <div>
                  <div
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: 'var(--zone-lt05-dark)',
                      marginBottom: '0.45rem',
                    }}
                  >
                    {speaker.resourcesHeading ?? 'Session slides, lab docs, and live resources'}
                  </div>
                  <div className="speaker-resources">
                    {speaker.resources.map((res) => (
                      <a
                        key={res.url}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resource-chip-link"
                      >
                        <ResourceIcon kind={res.kind} />
                        {res.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="stamp-box">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontWeight: 700,
                    color:
                      speaker.audienceFit === 'Developer-focused'
                        ? 'var(--developer-dark)'
                        : 'var(--builder-dark)',
                  }}
                >
                  <Award size={15} aria-hidden="true" />
                  {speaker.audienceFit === 'Developer-focused'
                    ? 'Optional Developer Stamp Path'
                    : 'Builder Passport Stamp Outcome'}
                </div>
                {speaker.audienceFit === 'Developer-focused' && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-dark-muted)', marginTop: '0.25rem' }}>
                    Builders earn Passport stamps in Brit Cafe and beginner tracks without writing code.
                  </p>
                )}
                <ul>
                  {speaker.stampCriteria.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
