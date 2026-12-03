import { useEffect, useState } from 'react';
import { ArrowDown, Check, Copy, ExternalLink, FileText, RotateCcw } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/codelabs';
import {
  MODEL_MIGRATION_DATA,
  OFFICIAL_BADGES,
  ROLE_CONFIGS,
  VENUE_INFO,
} from '../data/eventData';
import type { RoleId } from '../data/types';

interface GuideViewProps {
  activeRole: RoleId;
  onSelectRole: (role: RoleId) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
}

const PREFLIGHT_STORAGE_KEY = 'devfest-nepal-2026-preflight';

const UNIVERSAL_PREFLIGHT_STEPS = [
  {
    id: 'universal-gmail',
    label:
      'Personal @gmail.com signed into Chrome (never college or work Google Workspace, which often blocks Starter Tier and #AIBuilders).',
  },
  {
    id: 'universal-gdp',
    label:
      'Active Google Developer Profile (GDP) + Cloud Starter Tier ready (unlocks event badges and up to 2 Cloud Run apps with no credit card).',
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

export function GuideView({
  activeRole,
  onSelectRole,
  copiedKey,
  onCopy,
}: GuideViewProps) {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(getInitialCheckedMap);
  const currentRole = ROLE_CONFIGS.find((r) => r.id === activeRole) ?? ROLE_CONFIGS[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFLIGHT_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage issues
    }
  }, [checkedMap]);

  const fiveSteps = [
    ...UNIVERSAL_PREFLIGHT_STEPS,
    ...currentRole.checklistFocus.map((text, idx) => ({
      id: `${activeRole}-step-${idx}`,
      label: text,
    })),
  ];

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

  const jumpToAcronyms = () => {
    const el = document.getElementById('acronym-decoder');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="view-hero-band view-hero-guide" aria-labelledby="guide-heading">
        <div className="container">
          <div className="guide-hero-top">
            <div>
              <h1 id="guide-heading" className="view-title">
                Pre-Flight Guide, Badges &amp; Submissions
              </h1>
              <p className="view-subtitle">
                Account requirements before entering Kumari Hall, the Dec 1 Gemini model migration alert, downloadable PDF handbooks, submission rules, and plain-English acronym definitions.
              </p>
            </div>
            <button
              type="button"
              className="btn-subtle-dark"
              onClick={jumpToAcronyms}
            >
              <span>Acronym guide</span>
              <ArrowDown size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="role-tab-bar" role="group" aria-label="Role checklist focus">
            <span className="role-filter-label">Checklist focus:</span>
            {ROLE_CONFIGS.map((role) => {
              const isSelected = activeRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  className={`role-tab-btn ${isSelected ? 'is-active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectRole(role.id)}
                >
                  {role.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-dark" aria-label="Guide sections">
        <div className="container">
          {/* 1. Interactive 5-Step Pre-Flight Checklist */}
          <div className="guide-block">
            <div className="preflight-header-row">
              <div>
                <h2 className="guide-block-title">1. Pre-Flight Check ({currentRole.label})</h2>
                <p className="guide-block-lead" style={{ marginBottom: 0 }}>
                  {currentRole.recommendationBanner}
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

          {/* 2. Dec 1, 2026 Gemini Model Migration Alert */}
          <div className="guide-block">
            <h2 className="guide-block-title">
              2. Gemini Model Migration Alert ({MODEL_MIGRATION_DATA.effectiveDate})
            </h2>
            <p className="guide-block-lead">
              For Developers writing code or configuring ADK/Vertex AI: note the Dec 1 model ID updates. If you are a Builder using Google AI Studio in Chrome without code, AI Studio handles defaults automatically.
            </p>

            <div className="migration-callout">
              <p className="migration-callout-title">
                Never pin gemini-2.5-pro or gemini-2.5-flash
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

          {/* 3. Official Badges & Downloadable PDF Handbooks */}
          <div className="guide-block">
            <h2 className="guide-block-title">3. Official Badges &amp; PDF Guides</h2>
            <p className="guide-block-lead">
              Sign into your Google Developer Profile with a personal @gmail.com account to claim badges, and download the event handbooks for offline reference.
            </p>

            <div className="guide-list-grid">
              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                  Google Developer Profile Check-Ins
                </h3>
                {OFFICIAL_BADGES.map((badge) => (
                  <div key={badge.id} className="guide-row-item">
                    <h4 className="guide-row-title">{badge.title}</h4>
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

              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                  Downloadable PDF Handbooks
                </h3>
                {PDF_GUIDES.map((pdf) => (
                  <div key={pdf.url} className="guide-row-item">
                    <h4 className="guide-row-title">{pdf.title}</h4>
                    <p className="guide-row-desc">{pdf.desc}</p>
                    <a
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link-dark"
                    >
                      <FileText size={14} aria-hidden="true" />
                      <span>Open PDF</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Submission Pipelines */}
          <div className="guide-block">
            <h2 className="guide-block-title">4. Submission Pipelines (Dec 5 &amp; 10-Day Window)</h2>
            <p className="guide-block-lead">
              Agents of Change: Buildathon supports both same-day MLH check-ins and a 10-day continuation sprint. No-code Google AI Studio and Stitch builds qualify in both pipelines.
            </p>

            <div className="guide-list-grid">
              <div className="guide-row-item">
                <h3 className="guide-row-title">
                  Path 1 · Same-Day MLH Hack Days (Dec 5, 8:00 PM NPT)
                </h3>
                <p className="guide-row-desc">
                  Check in and submit same-day builds strictly via <strong>MLH OrganizerHQ</strong> by{' '}
                  <span className="tabular">8:00 PM NPT</span> on Dec 5. Never substitute Devpost or an unofficial form for MLH records.
                </p>
                <a
                  href={VENUE_INFO.dec5EventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-dark"
                >
                  <span>Official Dec 5 Buildathon Page</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="guide-row-item">
                <h3 className="guide-row-title">
                  Path 2 · 10-Day GDG Continuation (Dec 5–15 → Dec 18 Showcase)
                </h3>
                <p className="guide-row-desc">
                  Keep refining your prototype through Dec 15 and share your update via the GDG Kathmandu participant channel and continuation form opened at the Dec 5 closing wrap-up (<span className="tabular">5:00–6:00 PM</span>). Qualifying artifacts include a live web URL, screen recordings or screenshots, a GitHub repo, or a no-code Google AI Studio / Google Stitch prototype. Five selected projects present live demos at the Dec 18 Doomsday Buildathon.
                </p>
                <a
                  href={VENUE_INFO.dec18EventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-dark"
                >
                  <span>Official Dec 18 Doomsday Showcase Page</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* 5. Plain-English Acronym Decoder */}
          <div id="acronym-decoder" className="guide-block">
            <h2 className="guide-block-title">5. Plain-English Acronym Decoder</h2>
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
