import { Check, Copy, ExternalLink, PlayCircle } from 'lucide-react';
import {
  DAILY_CREDIT_DAYS,
  getNptDateKey,
  getSlotStatus,
  type CreditDay,
  type CreditSlot,
} from '../data/credits';
import { EVENT_BENEFIT_LINKS, VENUE_INFO } from '../data/eventData';

interface CreditsViewProps {
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
  onOpenCreditsVideo: () => void;
  nowMs: number;
}

const STATUS_LABEL = {
  live: 'Live Now',
  upcoming: 'Upcoming',
  ended: 'Ended',
} as const;

export function CreditsView({
  copiedKey,
  onCopy,
  onOpenCreditsVideo,
  nowMs,
}: CreditsViewProps) {
  const nptToday = getNptDateKey(nowMs);

  const renderSlotCell = (slot: CreditSlot) => {
    const status = getSlotStatus(slot, nowMs);
    const copyId = `credit-copy-${slot.id}`;
    const isCopied = copiedKey === copyId;
    const isEnded = status === 'ended';

    return (
      <div
        key={slot.id}
        className={`credits-slot-cell is-${status}`}
      >
        <div className="credits-slot-top">
          <span className="credits-slot-window tabular">{slot.shortWindowLabel} NPT</span>
          <span className={`credits-status-pill is-${status}`}>
            {status === 'live' && <span className="credits-live-dot" aria-hidden="true" />}
            <span>{STATUS_LABEL[status]}</span>
          </span>
        </div>

        <div className="credits-slot-actions">
          {isEnded ? (
            <span className="credits-slot-link is-disabled" aria-disabled="true">
              Window Ended (#{slot.number})
            </span>
          ) : (
            <a
              href={slot.url}
              target="_blank"
              rel="noopener noreferrer"
              className={status === 'live' ? 'btn-primary-amber credits-slot-btn' : 'credits-slot-link'}
            >
              <span>{status === 'live' ? `Claim Link #${slot.number}` : `Open Link #${slot.number}`}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          {!isEnded && (
            <button
              type="button"
              className="credits-copy-btn"
              onClick={() => onCopy(slot.url, copyId, `${slot.dateLabel} (${slot.shortWindowLabel})`)}
              aria-label={`Copy Link #${slot.number} for ${slot.dateLabel} ${slot.shortWindowLabel}`}
            >
              {isCopied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{isCopied ? 'Copied' : 'Copy'}</span>
            </button>
          )}
        </div>

        <code className="credits-slot-slug" translate="no">
          g.dev/credits/...-2026-{slot.number}
        </code>
      </div>
    );
  };

  const renderDayRow = (day: CreditDay) => {
    const isToday = day.dateKey === nptToday;
    return (
      <div
        key={day.dateKey}
        id={isToday ? 'credits-today-row' : undefined}
        className={`credits-day-row ${isToday ? 'is-today' : ''}`}
      >
        <div className="credits-day-cell">
          <div className="credits-day-title-row">
            <span className="credits-day-date tabular">
              {day.dayName}, {day.dateShort}
            </span>
            {isToday && <span className="credits-today-pill">Today</span>}
          </div>
          <span className="credits-day-sub tabular">
            Links #{day.am.number} &amp; #{day.pm.number}
          </span>
        </div>

        {renderSlotCell(day.am)}
        {renderSlotCell(day.pm)}
      </div>
    );
  };

  return (
    <>
      <section className="view-hero-band view-hero-guide" aria-labelledby="credits-heading">
        <div className="container">
          <div className="guide-hero-top">
            <div>
              <h1 id="credits-heading" className="view-title">
                Event Cloud Benefits &amp; Credits
              </h1>
              <p className="view-subtitle">
                Claim your Dec 18 Doomsday Buildathon and Dec 19 DevFest Nepal 2026 Google Developer benefits using a personal <span className="mono" translate="no">@gmail.com</span> Chrome profile.
              </p>
            </div>
            <div className="guide-hero-actions">
              <a
                href={VENUE_INFO.dec18RegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-subtle-dark"
              >
                <span>Register: Dec 18 Doomsday</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={onOpenCreditsVideo}
              >
                <PlayCircle size={14} aria-hidden="true" />
                <span>Watch 74s video guide</span>
              </button>
              <a
                href={VENUE_INFO.cloudCreditsGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-subtle-dark"
              >
                <span>Redemption slides</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band-dark" aria-label="Event benefits and Cloud credit archive">
        <div className="container">
          <div className="setup-cards-grid" style={{ marginBottom: '2.5rem' }}>
            {EVENT_BENEFIT_LINKS.map((group) => (
              <article key={group.id} className="handbook-download-card">
                <div style={{ width: '100%' }}>
                  <p className="mono tabular" style={{ fontSize: '0.75rem', color: 'var(--builder-dark)' }}>
                    {group.dateLabel}
                  </p>
                  <h2 className="handbook-download-title" style={{ marginTop: '0.25rem' }}>
                    {group.eventTitle}
                  </h2>

                  <div className="benefit-link-list">
                    {group.links.map((item) => {
                      const copyId = `credits-${item.id}`;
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

          <details className="credits-past-details">
            <summary className="credits-past-summary">
              <span>Dec 7–15 Buildathon Credits Archive (18 ended windows)</span>
            </summary>
            <div
              className="credits-schedule-wrap"
              style={{ marginTop: '0.85rem' }}
              role="region"
              aria-label="Past ended Cloud credit windows"
            >
              <div className="credits-schedule-header" aria-hidden="true">
                <div>Date (NPT)</div>
                <div>Morning Window (12:00 AM – 12:00 PM)</div>
                <div>Afternoon / Night Window (12:00 PM – 12:00 AM)</div>
              </div>
              {DAILY_CREDIT_DAYS.map(renderDayRow)}
            </div>
          </details>

          {/* Important Redemption Notes */}
          <div className="credits-rules-grid" aria-label="Important Google Cloud credit rules">
            <div className="credits-rule-item">
              <p className="credits-rule-title">1. Personal @gmail.com Required</p>
              <p className="credits-rule-copy">
                Sign into Chrome with a personal <span className="mono" translate="no">@gmail.com</span> account and active Google Developer Profile (avoid college or work Workspace accounts).
              </p>
            </div>
            <div className="credits-rule-item">
              <p className="credits-rule-title">2. 12-Hour Claim &amp; Billing Window</p>
              <p className="credits-rule-copy">
                Each link is claimable only during its <span className="tabular">12-hour</span> window, and the free billing account remains valid for <span className="tabular">12 hours</span> after redemption.
              </p>
            </div>
            <div className="credits-rule-item">
              <p className="credits-rule-title">3. Generate Activity Within 1 Hour</p>
              <p className="credits-rule-copy">
                Start your lab, run your code, or send a Gemini/Antigravity API call within <span className="tabular">1 hour</span> of claiming so credits don&apos;t expire early.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
