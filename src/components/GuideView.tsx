import { Check, Copy, Download, ExternalLink, FileText, PlayCircle } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/codelabs';
import {
  CHALLENGE_OVERVIEW,
  EVALUATION_RUBRICS,
  EVENT_BENEFIT_LINKS,
  HANDBOOK_USE_CASES,
  MODEL_MIGRATION_DATA,
  OFFICIAL_BADGES,
  SUBMISSION_MILESTONES,
  VENUE_INFO,
} from '../data/eventData';

interface GuideViewProps {
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
  onOpenCreditsTab: () => void;
  nowMs: number;
}

const DEC18_WORKSHOP_SETUP = [
  {
    id: 'setup-dhiraj',
    room: 'LT-04 · 3:45 – 4:45 PM',
    speaker: 'Dhiraj Khanal',
    topic: 'Building AI Agents When Every Cent Counts',
    bullets: [
      '8 GB RAM or more',
      'Approximately 6 GB of free disk space',
      'Python 3.9+, Ollama, and a web browser',
      'Gemma 4 E2B (4.6 GB model download)',
      'Offline replay option included for lower-spec laptops — no paid accounts or API keys required',
    ],
  },
  {
    id: 'setup-rupak',
    room: 'LT-06 · 3:45 – 4:45 PM',
    speaker: 'Rupak Raj Ghimire',
    topic: 'Beyond the LLM Hype: Why and How to Build Your Own Embedding Models',
    bullets: [
      'Basic Python & Pandas familiarity',
      'Laptop with a modern web browser',
      'Personal Google account ready for Google Colab',
    ],
  },
];

const BROCHURE_FILES = [
  {
    title: 'Dec 18 · Schedule Brochure (PNG)',
    url: VENUE_INFO.dec18ScheduleBrochurePath,
    filename: 'Doomsday_Buildathon_Schedule_Brochure.png',
  },
  {
    title: 'Dec 18 · Speakers Brochure (PNG)',
    url: VENUE_INFO.dec18SpeakersBrochurePath,
    filename: 'Doomsday_Buildathon_Speakers_Brochure.png',
  },
  {
    title: 'Dec 19 · Schedule Brochure (PNG)',
    url: VENUE_INFO.dec19ScheduleBrochurePath,
    filename: 'DevFest_Nepal_2026_Schedule_Brochure.png',
  },
  {
    title: 'Dec 19 · Speakers Brochure (PNG)',
    url: VENUE_INFO.dec19SpeakersBrochurePath,
    filename: 'DevFest_Nepal_2026_Speakers_Brochure.png',
  },
];

const ARCHIVE_PDFS = [
  {
    title: 'Dec 5 Participant Handbook (PDF)',
    url: VENUE_INFO.participantHandbookPath,
  },
  {
    title: 'Dec 5 Speaker Format Guide (PDF)',
    url: VENUE_INFO.speakerFormatGuidePath,
  },
  {
    title: "Simar Preet's Function Calling Guide (PDF)",
    url: VENUE_INFO.simarGuidePath,
  },
];

export function GuideView({ copiedKey, onCopy, onOpenCreditsTab }: GuideViewProps) {
  const autoOpenArchive =
    typeof window !== 'undefined' && window.location.hash === '#cloud-credits-video';

  return (
    <>
      <section className="view-hero-band view-hero-guide" aria-labelledby="guide-heading">
        <div className="container">
          <div className="guide-hero-top">
            <div>
              <h1 id="guide-heading" className="view-title">
                Setup, Brochures &amp; Badges
              </h1>
              <p className="view-subtitle">
                Laptop setup for Dec 18 workshops, downloadable brochures, and Google Developer Profile badges.
              </p>
            </div>
            <div className="guide-hero-actions">
              <a
                href={VENUE_INFO.dec18RegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-amber"
              >
                <span>Register (Dec 18)</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark" aria-label="Setup, brochures, badges, and archive">
        <div className="container">
          {/* 1. Dec 18 Hands-On Workshop Laptop Setup */}
          <div className="guide-block">
            <h2 className="guide-block-title">Dec 18 Workshop Laptop Setup</h2>
            <p className="guide-block-lead">
              Install and verify these prerequisites before Block 2 sessions begin.
            </p>

            <div className="setup-cards-grid">
              {DEC18_WORKSHOP_SETUP.map((item) => (
                <article key={item.id} className="handbook-download-card">
                  <div style={{ width: '100%' }}>
                    <p className="mono tabular" style={{ fontSize: '0.75rem', color: 'var(--builder-dark)' }}>
                      {item.room} · {item.speaker}
                    </p>
                    <h3 className="handbook-download-title" style={{ marginTop: '0.35rem' }}>
                      {item.topic}
                    </h3>
                    <ul className="speaker-prereq-list" style={{ marginTop: '0.75rem' }}>
                      {item.bullets.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 2. Event Cloud Benefits (Dec 18 & Dec 19) */}
          <div className="guide-block">
            <div className="credits-section-head">
              <div>
                <h2 className="guide-block-title">Event Cloud Benefits (Dec 18 &amp; Dec 19)</h2>
                <p className="guide-block-lead" style={{ marginBottom: 0 }}>
                  Claim with a personal <span className="mono" translate="no">@gmail.com</span> Chrome profile and Google Developer Profile.
                </p>
              </div>
              <a
                href={VENUE_INFO.cloudCreditsGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-dark"
              >
                <span>How to redeem</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="setup-cards-grid">
              {EVENT_BENEFIT_LINKS.map((group) => (
                <article key={group.id} className="handbook-download-card">
                  <div style={{ width: '100%' }}>
                    <p className="mono tabular" style={{ fontSize: '0.75rem', color: 'var(--builder-dark)' }}>
                      {group.dateLabel}
                    </p>
                    <h3 className="handbook-download-title" style={{ marginTop: '0.25rem' }}>
                      {group.eventTitle}
                    </h3>

                    <div className="benefit-link-list">
                      {group.links.map((item) => {
                        const copyId = `guide-${item.id}`;
                        const isCopied = copiedKey === copyId;
                        return (
                          <div key={item.id} className="benefit-link-row">
                            <div className="benefit-link-actions">
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-start-lab benefit-claim-btn"
                              >
                                <span>{item.label}</span>
                                <ExternalLink size={13} aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                className="credits-copy-btn"
                                onClick={() => onCopy(item.url, copyId, `${group.eventTitle} ${item.label}`)}
                                aria-label={`Copy ${group.eventTitle} ${item.label}`}
                              >
                                {isCopied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                                <span>{isCopied ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                            <code className="benefit-slug" translate="no">
                              {item.slug}
                            </code>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 2. Official Brochures */}
          <div className="guide-block">
            <h2 className="guide-block-title">Official Schedule &amp; Speaker Brochures</h2>
            <div className="setup-cards-grid">
              {BROCHURE_FILES.map((file) => (
                <article key={file.url} className="handbook-download-card" style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <h3 className="handbook-download-title" style={{ marginBottom: 0 }}>
                    {file.title}
                  </h3>
                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-subtle-dark"
                    >
                      <span>View</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                    <a
                      href={file.url}
                      download={file.filename}
                      className="btn-subtle-dark"
                      aria-label={`Download ${file.title}`}
                    >
                      <Download size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 3. Official Badges */}
          <div className="guide-block">
            <h2 className="guide-block-title">Official Google Developer Badges</h2>
            <p className="guide-block-lead">
              Sign into Chrome with a personal <span className="mono" translate="no">@gmail.com</span> Google Developer Profile.
            </p>

            <div className="guide-list-grid">
              {OFFICIAL_BADGES.map((badge) => (
                <div key={badge.id} className="guide-row-item">
                  <h3 className="guide-row-title">{badge.title}</h3>
                  <p className="guide-row-desc">{badge.description}</p>
                  <a
                    href={badge.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-dark"
                  >
                    <span>{badge.cta}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Gemini Model Migration Alert */}
          <div className="guide-block">
            <h2 className="guide-block-title">
              Gemini Model IDs ({MODEL_MIGRATION_DATA.effectiveDate})
            </h2>

            <div className="migration-callout" style={{ marginTop: '1rem' }}>
              <p className="migration-callout-title">
                Never pin {MODEL_MIGRATION_DATA.deprecatedIds.join(' or ')}
              </p>
              <p className="migration-callout-copy">{MODEL_MIGRATION_DATA.warning}</p>
            </div>

            <div className="model-rows">
              {MODEL_MIGRATION_DATA.currentModels.map((model) => {
                const key = `model-${model.id}`;
                const isCopied = copiedKey === key;
                return (
                  <div key={model.id} className="model-row">
                    <div className="model-id-info">
                      <code className="model-id-code" translate="no">
                        {model.id}
                      </code>
                      <span className="model-id-note tabular">{model.note}</span>
                    </div>
                    <button
                      type="button"
                      className="btn-subtle-dark"
                      onClick={() => onCopy(model.id, key, model.id)}
                    >
                      {isCopied ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy model ID</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5. Collapsed Buildathon Archive (PDF Handbooks, Credits Video, Rubrics & Acronyms) */}
          <div className="guide-block">
            <details className="archive-accordion" open={autoOpenArchive}>
              <summary className="archive-accordion-summary">
                <span>Dec 5 Buildathon Archive — PDF Handbooks, Credits Video, Rubrics &amp; Acronyms</span>
              </summary>

              <div className="archive-accordion-body">
                <div>
                  <h3 className="guide-sub-heading">Dec 5 PDF Handbooks</h3>
                  <div className="setup-cards-grid">
                    {ARCHIVE_PDFS.map((pdf) => (
                      <a
                        key={pdf.url}
                        href={pdf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-subtle-dark"
                        style={{ justifyContent: 'space-between' }}
                      >
                        <span>{pdf.title}</span>
                        <FileText size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div id="cloud-credits-video" tabIndex={-1}>
                  <h3 className="guide-sub-heading">Cloud Credits &amp; Antigravity Video Guide (Archive)</h3>
                  <div className="credits-video-shell">
                    <video
                      className="credits-video-player"
                      controls
                      playsInline
                      preload="metadata"
                      poster={VENUE_INFO.cloudCreditsPosterPath}
                    >
                      <source src={VENUE_INFO.cloudCreditsVideoPath} type="video/mp4" />
                      <track
                        kind="captions"
                        src="./guides/credits-walkthrough.vtt"
                        srcLang="en"
                        label="English captions"
                      />
                    </video>
                  </div>
                  <div className="credits-video-actions">
                    <button
                      type="button"
                      className="btn-subtle-dark"
                      onClick={onOpenCreditsTab}
                    >
                      <PlayCircle size={14} aria-hidden="true" />
                      <span>Open Dec 7–15 Credits Archive</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="guide-sub-heading">Buildathon Challenge, Rubrics &amp; Timeline</h3>
                  <p className="guide-block-lead" style={{ marginBottom: '1rem' }}>
                    {CHALLENGE_OVERVIEW.challengeStatement}
                  </p>
                  <div className="rubrics-grid">
                    {EVALUATION_RUBRICS.map((rubric) => (
                      <div key={rubric.id} className="rubric-col" data-tone={rubric.tone}>
                        <div className="rubric-head">
                          <h4 className="rubric-title">{rubric.title}</h4>
                          <span className="rubric-weight tabular">{rubric.weight}</span>
                        </div>
                        <ul className="rubric-points">
                          {rubric.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="submission-timeline-list" style={{ marginTop: '1.5rem' }}>
                    {SUBMISSION_MILESTONES.map((item) => (
                      <div key={item.date + item.activity} className="submission-timeline-row">
                        <div className="submission-timeline-date tabular">{item.date}</div>
                        <div className="submission-timeline-desc">{item.activity}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="guide-sub-heading">Example Challenge Use Cases</h3>
                  <dl className="usecases-list">
                    {HANDBOOK_USE_CASES.map((item) => (
                      <div key={item.title} className="usecase-row">
                        <dt>{item.title}</dt>
                        <dd>{item.description}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="guide-sub-heading">Acronym Glossary</h3>
                  <dl className="glossary-dl">
                    {GLOSSARY_TERMS.map((entry) => (
                      <div key={entry.term} className="glossary-entry">
                        <dt>
                          <span className="mono">{entry.term}</span>
                          <span>{entry.expansion}</span>
                        </dt>
                        <dd>{entry.plainEnglish}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
