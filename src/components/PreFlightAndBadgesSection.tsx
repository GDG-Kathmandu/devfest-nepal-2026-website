import { AlertTriangle, Award, Check, CheckCircle2, Copy, ExternalLink, ShieldCheck } from 'lucide-react';
import { MODEL_MIGRATION_DATA, OFFICIAL_BADGES, ROLE_CONFIGS } from '../data/eventData';
import type { RoleId } from '../data/types';

interface PreFlightAndBadgesSectionProps {
  activeRole: RoleId;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
}

export function PreFlightAndBadgesSection({
  activeRole,
  copiedKey,
  onCopy,
}: PreFlightAndBadgesSectionProps) {
  const currentRole = ROLE_CONFIGS.find((r) => r.id === activeRole) ?? ROLE_CONFIGS[0];

  return (
    <section id="preflight" className="band-dark" aria-labelledby="preflight-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="preflight-heading" className="section-title">
            Pre-Flight Setup, Gemini Model Alert &amp; Official Badges
          </h2>
          <p className="section-lead">
            Complete these quick account checks before stepping into Islington College so Google Cloud Starter Tier, credits, and official developer badges work without friction.
          </p>
        </div>

        <div className="preflight-grid">
          <div className="checklist-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: '1.25rem' }}>
                <ShieldCheck size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: '6px', color: 'var(--zone-lt06-dark)' }} aria-hidden="true" />
                Pre-Flight Checklist ({currentRole.label})
              </h3>
              <span className="tag-pill tag-builder-dark">Personal @gmail.com Required</span>
            </div>

            <ul className="checklist-items">
              <li className="checklist-item">
                <CheckCircle2 size={18} style={{ color: 'var(--zone-lt06-dark)', marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <strong>Use a personal <span className="mono" translate="no">@gmail.com</span> account:</strong> College or work Google Workspace accounts block Google Cloud Starter Tier and the <span className="mono">#AIBuilders</span> badge unless admin-enabled.
                </div>
              </li>
              <li className="checklist-item">
                <CheckCircle2 size={18} style={{ color: 'var(--zone-lt06-dark)', marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <strong>Activate your Google Developer Profile (GDP):</strong> Sign into Chrome with that personal account before claiming cloud credits or event badges.
                </div>
              </li>
              <li className="checklist-item">
                <CheckCircle2 size={18} style={{ color: 'var(--zone-lt06-dark)', marginTop: '2px' }} aria-hidden="true" />
                <div>
                  <strong>Starter Tier vs. Bring Your Own Key (BYOK):</strong> Cloud Starter Tier gives up to 2 full-stack Cloud Run services without a billing card; for browser or React apps you can also paste your own free Gemini API key from Google AI Studio.
                </div>
              </li>
              {currentRole.checklistFocus.map((tip) => (
                <li key={tip} className="checklist-item">
                  <CheckCircle2 size={18} style={{ color: 'var(--builder-dark)', marginTop: '2px' }} aria-hidden="true" />
                  <div>{tip}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="migration-alert" role="region" aria-labelledby="migration-alert-title">
            <div className="migration-alert-head">
              <AlertTriangle size={20} aria-hidden="true" />
              <h3 id="migration-alert-title" style={{ fontSize: '1.2rem' }}>
                Gemini Model Migration Alert ({MODEL_MIGRATION_DATA.effectiveDate})
              </h3>
            </div>

            <p style={{ fontSize: '0.94rem', color: '#fee2e2', lineHeight: 1.55 }}>
              <strong>Never pin</strong>{' '}
              <code className="mono" translate="no" style={{ background: 'rgba(0,0,0,0.45)', padding: '2px 6px', borderRadius: '6px' }}>
                gemini-2.5-pro
              </code>{' '}
              or{' '}
              <code className="mono" translate="no" style={{ background: 'rgba(0,0,0,0.45)', padding: '2px 6px', borderRadius: '6px' }}>
                gemini-2.5-flash
              </code>
              —starting Dec 1, 2026 they auto-route to{' '}
              <code className="mono" translate="no">gemini-3.8-flash</code> and{' '}
              <code className="mono" translate="no">gemini-3.5-flash-lite</code> at new pricing. Copy and pin one of these current model IDs:
            </p>

            <div
              style={{
                marginTop: '0.85rem',
                padding: '0.75rem 0.95rem',
                borderRadius: '12px',
                background: 'rgba(251, 191, 36, 0.14)',
                border: '1px solid rgba(251, 191, 36, 0.45)',
                color: '#fef3c7',
                fontSize: '0.88rem',
                lineHeight: 1.5,
              }}
            >
              <strong>Builders note:</strong> No-code Builders using Google AI Studio in Chrome don&apos;t need to configure API model strings or pay per-token charges.
            </div>

            <div className="model-id-grid">
              {MODEL_MIGRATION_DATA.currentModels.map((model) => {
                const isCopied = copiedKey === `model-${model.id}`;
                return (
                  <div key={model.id} className="model-copy-row">
                    <div style={{ minWidth: 0 }}>
                      <code
                        className="mono"
                        translate="no"
                        style={{ color: '#93c5fd', fontWeight: 700, fontSize: '0.92rem' }}
                      >
                        {model.id}
                      </code>
                      <div className="tabular" style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>
                        {model.note}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="model-copy-btn"
                      aria-label={`Copy model ID ${model.id}`}
                      onClick={() => onCopy(model.id, `model-${model.id}`, model.id)}
                    >
                      {isCopied ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          Copy ID
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div id="badges" className="badges-row" aria-label="Official Check-In Badges and Handbook">
          {OFFICIAL_BADGES.map((badge) => (
            <article key={badge.id} className="badge-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem' }}>
                  <Award
                    size={18}
                    style={{
                      color:
                        badge.tone === 'builder'
                          ? 'var(--builder-dark)'
                          : badge.tone === 'developer'
                            ? 'var(--developer-dark)'
                            : 'var(--zone-lt06-dark)',
                    }}
                    aria-hidden="true"
                  />
                  <h3 style={{ fontSize: '1.1rem' }}>{badge.title}</h3>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-dark-secondary)' }}>
                  {badge.description}
                </p>
              </div>

              <a
                href={badge.url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  badge.tone === 'builder'
                    ? 'btn btn-primary-amber'
                    : badge.tone === 'developer'
                      ? 'btn btn-primary-blue'
                      : 'btn btn-secondary-dark'
                }
              >
                {badge.cta}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
