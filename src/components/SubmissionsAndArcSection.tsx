import { Calendar, CheckCircle2, ExternalLink, Flag, ShieldAlert } from 'lucide-react';
import { EVENT_ARC, VENUE_INFO } from '../data/eventData';

export function SubmissionsAndArcSection() {
  return (
    <section id="submissions" className="band-dark" aria-labelledby="submissions-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="submissions-heading" className="section-title">
            Submissions Pipeline &amp; Nov 2026 – Jan 2027 Event Arc
          </h2>
          <p className="section-lead">
            Both coded apps and no-code Google AI Studio builds qualify. Follow the two submission paths after Dec 5 building—and see the six-part DevFest Nepal 2026 series.
          </p>
        </div>

        <div className="submissions-grid">
          <article className="submission-card" style={{ borderColor: 'rgba(96, 165, 250, 0.45)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tag-pill tag-developer-dark mono">Deadline: Dec 5, 8:00 PM NPT</span>
              <span className="tag-pill" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-dark-primary)' }}>
                Same-Day Record
              </span>
            </div>

            <h3 style={{ fontSize: '1.3rem' }}>
              Path 1: Same-Day MLH Hack Days (MLH OrganizerHQ)
            </h3>

            <p style={{ color: 'var(--text-dark-secondary)', fontSize: '0.95rem' }}>
              On-site organizers share the <strong>MLH OrganizerHQ</strong> (Major League Hacking&apos;s official portal) submission link via the <strong>Challenges</strong> section on the MLH event page before <strong>8:00 PM NPT</strong>. Both <strong>no-code Google AI Studio builds</strong> and coded apps qualify (submit a live URL, clickable prototype, Git repo, or screenshots).
            </p>

            <div
              style={{
                display: 'flex',
                gap: '0.55rem',
                padding: '0.8rem 0.95rem',
                borderRadius: '12px',
                background: 'rgba(127, 29, 29, 0.35)',
                border: '1px solid rgba(248, 113, 113, 0.5)',
                fontSize: '0.88rem',
                color: '#fecaca',
              }}
            >
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <span>
                <strong>Never substitute</strong> Devpost or a Google Form for MLH OrganizerHQ on Dec 5 Hack Day records. Keep API keys and private data out of public repos.
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <a
                href={VENUE_INFO.dec5EventUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary-blue"
              >
                Dec 5 Buildathon Event Page
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href="https://hackdays-guide.mlh.com/partner-programs/google-gemini"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-dark"
              >
                MLH Google Gemini Guide
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/MLH/mlh-policies/blob/main/code-of-conduct.md"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-dark"
              >
                MLH Code of Conduct
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="submission-card" style={{ borderColor: 'rgba(251, 191, 36, 0.45)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tag-pill tag-builder-dark mono">Dec 5 – Dec 15 (10-day window)</span>
              <span className="tag-pill tag-brit-dark">Feeds Dec 18 Showcase</span>
            </div>

            <h3 style={{ fontSize: '1.3rem' }}>
              Path 2: GDG Kathmandu 10-Day Continuation to Dec 18 Showcase
            </h3>

            <p style={{ color: 'var(--text-dark-secondary)', fontSize: '0.95rem' }}>
              Keep polishing after Saturday! During the <strong>10-day GDG Kathmandu continuation window (Dec 5–15)</strong>, Cloud credits refresh daily so you can refine Google AI Studio or Antigravity prototypes and submit updates via the <strong>GDG Kathmandu participant channel and continuation form shared at the Dec 5 wrap-up</strong>.
            </p>

            <ul className="compare-list" style={{ marginTop: '0.25rem' }}>
              <li>
                <CheckCircle2 size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--zone-lt06-dark)' }} aria-hidden="true" />
                Include a title, problem statement, work summary, and one reviewable artifact (Git repo, live URL, clickable prototype, or screenshots).
              </li>
              <li>
                <Flag size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px', color: 'var(--builder-dark)' }} aria-hidden="true" />
                <strong>5 selected projects</strong> present 10-minute live demos at the <strong>Dec 18 Doomsday Buildathon</strong>, alongside a community highlight reel.
              </li>
            </ul>
          </article>
        </div>

        <h3 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>
          Full DevFest Nepal 2026 Series (Nov 2026 – Jan 2027)
        </h3>

        <div className="timeline-grid">
          {EVENT_ARC.map((milestone) => (
            <article
              key={milestone.step}
              className={`milestone-card ${milestone.isCurrentFocus ? 'milestone-card--current' : ''}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <span className="step-badge-num" style={{ marginBottom: 0 }}>
                  0{milestone.step}
                </span>
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--builder-dark)', fontWeight: 600 }}>
                  {milestone.date}
                </span>
              </div>

              <h4 style={{ fontSize: '1.12rem', color: 'var(--text-dark-primary)' }}>
                {milestone.title}
              </h4>

              <div style={{ fontSize: '0.85rem', color: 'var(--text-dark-muted)' }}>
                <Calendar size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }} aria-hidden="true" />
                {milestone.venue} — {milestone.scale}
                {milestone.time ? ` (${milestone.time})` : ''}
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-secondary)' }}>
                {milestone.scope}
              </p>

              <div style={{ marginTop: 'auto', paddingTop: '0.45rem', display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {milestone.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary-dark"
                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.84rem' }}
                  >
                    {link.label}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
