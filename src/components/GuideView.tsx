import { useEffect, useState } from 'react';
import { ArrowDown, Check, Copy, Download, ExternalLink, FileText, PlayCircle, RotateCcw } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/codelabs';
import { getActiveCreditSlot, getNextCreditSlot } from '../data/credits';
import {
  CHALLENGE_OVERVIEW,
  EVALUATION_RUBRICS,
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

const PREFLIGHT_STORAGE_KEY = 'devfest-nepal-2026-preflight';

const PREFLIGHT_STEPS = [
  {
    id: 'step-gmail',
    label:
      'Personal @gmail.com signed into Chrome (never college or work Google Workspace, which often blocks Starter Tier and #AIBuilders).',
  },
  {
    id: 'step-gdp',
    label:
      'Active Google Developer Profile (GDP) + Cloud Starter Tier ready (unlocks event badges and up to 2 Cloud Run apps with no credit card).',
  },
  {
    id: 'step-tools',
    label:
      'No-code Builders: open Google AI Studio or Stitch in Chrome. Code tracks: check Flutter + Android phone (SR-07), Python 3.10+ & 8–16 GB RAM (LT-04), or free AI Studio Gemini API key.',
  },
  {
    id: 'step-models',
    label:
      'For coded agents & apps, pin gemini-4-* or gemini-3.8-flash (never deprecated gemini-2.5-pro / gemini-2.5-flash).',
  },
  {
    id: 'step-badges',
    label:
      'Claim #AIBuilders and 2026 DevFest Attendee badges on your personal Google Developer Profile below before submitting your Dec 15 project (Dec 5 in-person Passport check-in completed).',
  },
];

const PDF_GUIDES = [
  {
    title: 'Dec 5 Buildathon Participant Handbook (PDF)',
    desc: 'Complete arrival checklist, Build Zones, Builder Passport stamps, 6 starter prompts, and submission guide.',
    url: VENUE_INFO.participantHandbookPath,
  },
  {
    title: 'Dec 5 Speaker & Event Format Guide (PDF)',
    desc: 'Room specifications, session block timings (90 min Block 1 / 60 min Block 2), and Passport stamp protocols.',
    url: VENUE_INFO.speakerFormatGuidePath,
  },
  {
    title: "Simar Preet Singh's Function Calling Participant Guide (PDF)",
    desc: '5-minute pre-session setup for Hisaab (Track A phone-only, Track B TypeScript, Track C offline phone).',
    url: VENUE_INFO.simarGuidePath,
  },
];

function getInitialCheckedMap(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(PREFLIGHT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, boolean>;
    }
  } catch {
    // Ignore storage issues
  }
  return {};
}

export function GuideView({ copiedKey, onCopy, onOpenCreditsTab, nowMs }: GuideViewProps) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(getInitialCheckedMap);
  const activeSlot = getActiveCreditSlot(nowMs);
  const nextSlot = getNextCreditSlot(nowMs);
  const featuredSlot = activeSlot ?? nextSlot;

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFLIGHT_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage issues
    }
  }, [checkedMap]);

  const fiveSteps = PREFLIGHT_STEPS;

  const completedCount = fiveSteps.filter((step) => Boolean(checkedMap[step.id])).length;

  const toggleStep = (id: string) => {
    setCheckedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetChecklist = () => {
    setCheckedMap((prev) => {
      const next = { ...prev };
      for (const step of fiveSteps) {
        delete next[step.id];
      }
      return next;
    });
  };

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      el.focus({ preventScroll: true });
    }
  };

  return (
    <>
      <section className="view-hero-band view-hero-guide" aria-labelledby="guide-heading">
        <div className="container">
          <div className="guide-hero-top">
            <div>
              <h1 id="guide-heading" className="view-title">
                Setup Guide, Credits Video &amp; Dec 15 Submission
              </h1>
              <p className="view-subtitle">
                Official GDG Kathmandu project submission form (due Dec 15), Cloud Credits &amp; Antigravity video guide, Gemini model migration alert, downloadable PDF handbooks, and plain-English acronym definitions.
              </p>
            </div>
            <div className="guide-hero-actions">
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={() => jumpToSection('cloud-credits-video')}
              >
                <PlayCircle size={14} aria-hidden="true" />
                <span>Credits video</span>
              </button>
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={() => jumpToSection('acronym-decoder')}
              >
                <span>Acronym guide</span>
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark" aria-label="Guide sections">
        <div className="container">
          {/* Event Handbooks & Downloadable PDF Guides */}
          <div id="event-handbooks" className="guide-block">
            <h2 className="guide-block-title">Event Handbooks &amp; PDF Guides</h2>
            <p className="guide-block-lead">
              Official downloadable PDFs for participants, speakers, and facilitator-led sessions.
            </p>

            <div className="handbooks-top-grid">
              {PDF_GUIDES.map((pdf) => (
                <article key={pdf.url} className="handbook-download-card">
                  <div>
                    <h3 className="handbook-download-title">{pdf.title}</h3>
                    <p className="handbook-download-desc">{pdf.desc}</p>
                  </div>
                  <a
                    href={pdf.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-subtle-dark"
                  >
                    <FileText size={14} aria-hidden="true" />
                    <span>Open PDF</span>
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* 1. Interactive 5-Step Pre-Flight Checklist */}
          <div className="guide-block">
            <div className="preflight-header-row">
              <div>
                <h2 className="guide-block-title">1. Setup &amp; Submission Check</h2>
                <p className="guide-block-lead" style={{ marginBottom: 0 }}>
                  Verify these 5 quick setup checks as you finish and deploy your Buildathon project for Dec 15. Progress saves automatically in your browser.
                </p>
              </div>
              <div className="preflight-status-actions">
                <span className="preflight-counter tabular" aria-live="polite">
                  {completedCount} / {fiveSteps.length} Ready
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    className="btn-subtle-dark"
                    onClick={resetChecklist}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <ul className="checklist-items" style={{ marginTop: '1.5rem' }}>
              {fiveSteps.map((step) => {
                const isChecked = Boolean(checkedMap[step.id]);
                return (
                  <li key={step.id}>
                    <label
                      htmlFor={`check-${step.id}`}
                      className={`preflight-check-row ${isChecked ? 'is-checked' : ''}`}
                    >
                      <input
                        id={`check-${step.id}`}
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleStep(step.id)}
                        className="preflight-checkbox-input"
                      />
                      <span className="preflight-checkbox-box" aria-hidden="true">
                        {isChecked && <Check size={14} strokeWidth={3} />}
                      </span>
                      <span className="preflight-check-text">{step.label}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 2. Video Walkthrough: Claim $5/Day Cloud Credits & Link Antigravity */}
          <div id="cloud-credits-video" tabIndex={-1} className="guide-block">
            <h2 className="guide-block-title">
              2. Claim $5/Day Cloud Credits &amp; Link Antigravity (Video Walkthrough)
            </h2>
            <p className="guide-block-lead">
              A 74-second annotated step-by-step walkthrough showing how to claim your event credits with a personal <span className="mono" translate="no">@gmail.com</span>, link a GCP project billing account, connect Google Antigravity (Business Account → Pay As You Go), and enable Gemini Platform APIs.
            </p>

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
                Your browser does not support embedded MP4 playback.{' '}
                <a href={VENUE_INFO.cloudCreditsVideoPath}>Download the video guide (MP4)</a>.
              </video>
            </div>

            <div className="credits-video-actions">
              {featuredSlot ? (
                <a
                  href={featuredSlot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-amber"
                >
                  <span>
                    {activeSlot
                      ? `Claim Active Credits (Link #${activeSlot.number})`
                      : `Next Window (Link #${featuredSlot.number})`}
                  </span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn-primary-amber"
                  onClick={onOpenCreditsTab}
                >
                  <span>View Credits Archive (Ended)</span>
                </button>
              )}
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={onOpenCreditsTab}
              >
                <span>All Daily Links (Dec 7–15)</span>
              </button>
              <a
                href={VENUE_INFO.cloudCreditsGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-dark"
              >
                <span>Redemption Guide</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href={VENUE_INFO.cloudCreditsVideoPath}
                download="Claim_Cloud_Credits_and_Link_Antigravity.mp4"
                className="text-link-dark"
              >
                <Download size={14} aria-hidden="true" />
                <span>Download MP4</span>
              </a>
            </div>
          </div>

          {/* 3. Dec 1, 2026 Gemini Model Migration Alert */}
          <div className="guide-block">
            <h2 className="guide-block-title">
              3. Gemini Model Migration Alert ({MODEL_MIGRATION_DATA.effectiveDate})
            </h2>
            <p className="guide-block-lead">
              For Developers writing code or configuring ADK/Vertex AI: note the Dec 1 model ID updates. If you are a Builder using Google AI Studio in Chrome without code, AI Studio handles defaults automatically.
            </p>

            <div className="migration-callout">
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

          {/* 4. Official Badges & Check-Ins */}
          <div className="guide-block">
            <h2 className="guide-block-title">4. Official Badges &amp; Check-Ins</h2>
            <p className="guide-block-lead">
              Sign into your Google Developer Profile with a personal @gmail.com account to claim your DevFest 2026 attendee and #AIBuilders badges.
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

          {/* 5. Challenge Statement, Rubrics & Submissions */}
          <div className="guide-block">
            <h2 className="guide-block-title">5. Challenge, Evaluation Rubrics &amp; Submissions</h2>
            <p className="guide-block-lead">
              <em>{CHALLENGE_OVERVIEW.tagline}</em> {CHALLENGE_OVERVIEW.challengeStatement}
            </p>

            {/* Key Rules & Restrictions */}
            <div className="handbook-rules-list" aria-label="Submission restrictions and Cloud credits">
              {CHALLENGE_OVERVIEW.restrictions.map((rule) => (
                <div key={rule} className="handbook-rule-item">
                  {rule}
                </div>
              ))}
            </div>

            {/* 3-Column Hairline Evaluation Rubrics */}
            <div className="rubrics-subsection">
              <h3 className="guide-sub-heading">Evaluation Rubrics</h3>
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
            </div>

            {/* Official Timeline & Submission Paths */}
            <div className="rubrics-subsection">
              <h3 className="guide-sub-heading">Submission Timeline &amp; Portals</h3>
              <div className="submission-timeline-list">
                {SUBMISSION_MILESTONES.map((item) => (
                  <div key={item.date + item.activity} className="submission-timeline-row">
                    <div className="submission-timeline-date tabular">{item.date}</div>
                    <div className="submission-timeline-desc">{item.activity}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-list-grid" style={{ marginTop: '2rem' }}>
              <div className="guide-row-item">
                <h3 className="guide-row-title">
                  Open Now · GDG Kathmandu Submission Form (Due Dec 15)
                </h3>
                <p className="guide-row-desc">
                  Receive <span className="tabular">$5/day</span> in Google Cloud credits through Dec 15, build with AI Studio and/or Antigravity, and submit 1 entry per team (AI Studio or deployed app link, problem/solution/uniqueness summary, and team contacts) by <strong>Dec 15</strong>. Finalists are announced Dec 17 and present live Dec 18.
                </p>
                <div className="guide-cta-row">
                  <a
                    href={VENUE_INFO.gdgSubmissionFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-amber"
                  >
                    <span>Submit Project (Due Dec 15)</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={VENUE_INFO.dec18EventUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-dark"
                  >
                    <span>Dec 18 Showcase Page</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="guide-row-item">
                <h3 className="guide-row-title">
                  Closed · MLH Hack Day (Dec 5, 8:00 PM NPT)
                </h3>
                <p className="guide-row-desc">
                  Same-day MLH Hack Day submissions via <strong>MLH OrganizerHQ</strong> closed on Dec 5 at{' '}
                  <span className="tabular">8:00 PM NPT</span>. Use the Dec 15 GDG Kathmandu form above for the ongoing Buildathon challenge.
                </p>
                <div className="guide-cta-row">
                  <a
                    href={VENUE_INFO.mlhEventUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-dark"
                  >
                    <span>MLH Event Archive</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={VENUE_INFO.dec5EventUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-dark"
                  >
                    <span>Dec 5 Buildathon Page</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* 5 Official Example Use Cases */}
            <div className="rubrics-subsection">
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
          </div>

          {/* 6. Plain-English Acronym Decoder */}
          <div id="acronym-decoder" tabIndex={-1} className="guide-block">
            <h2 className="guide-block-title">6. Plain-English Acronym Decoder</h2>
            <p className="guide-block-lead">
              Every technical abbreviation used in Dec 5 sessions, codelabs, and checklists explained plainly.
            </p>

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
      </section>
    </>
  );
}
