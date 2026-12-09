import { useEffect, useState } from 'react';
import { Check, Clock, Copy, ExternalLink, PlayCircle } from 'lucide-react';
import {
  ALL_CREDIT_SLOTS,
  DAILY_CREDIT_DAYS,
  formatNptTimeNow,
  getActiveCreditSlot,
  getNextCreditSlot,
  getNptDateKey,
  getSlotStatus,
  type CreditSlot,
} from '../data/credits';
import { VENUE_INFO } from '../data/eventData';

interface CreditsViewProps {
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
  onOpenCreditsVideo: () => void;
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
}: CreditsViewProps) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlot = getActiveCreditSlot(nowMs);
  const nextSlot = getNextCreditSlot(nowMs);
  const nptToday = getNptDateKey(nowMs);
  const nptClock = formatNptTimeNow(nowMs);
  const isLiveCopied = activeSlot ? copiedKey === `spotlight-${activeSlot.id}` : false;

  const renderSlotCell = (slot: CreditSlot) => {
    const status = getSlotStatus(slot, nowMs);
    const copyId = `credit-copy-${slot.id}`;
    const isCopied = copiedKey === copyId;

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
          <a
            href={slot.url}
            target="_blank"
            rel="noopener noreferrer"
            className={status === 'live' ? 'btn-primary-amber credits-slot-btn' : 'credits-slot-link'}
          >
            <span>{status === 'live' ? `Claim Link #${slot.number}` : `Open Link #${slot.number}`}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="credits-copy-btn"
            onClick={() => onCopy(slot.url, copyId, `${slot.dateLabel} (${slot.shortWindowLabel})`)}
            aria-label={`Copy Link #${slot.number} for ${slot.dateLabel} ${slot.shortWindowLabel}`}
          >
            {isCopied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            <span>{isCopied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <code className="credits-slot-slug" translate="no">
          g.dev/credits/...-2026-{slot.number}
        </code>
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
                Daily $5 Google Cloud Credits (Dec 7–15)
              </h1>
              <p className="view-subtitle">
                Every day has two separate <span className="tabular">12-hour</span> claim windows in Nepal Time (<span className="tabular">NPT</span>): morning (<span className="tabular">12:00 AM – 12:00 PM</span>) and afternoon/night (<span className="tabular">12:00 PM – 12:00 AM</span>). Pick the currently active link below to claim your <span className="tabular">$5</span> billing account.
              </p>
            </div>
            <div className="guide-hero-actions">
              <a
                href={VENUE_INFO.gdgSubmissionFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-subtle-dark"
              >
                <span>Submit Project (Dec 15)</span>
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

      <section className="band-dark" aria-label="Active and scheduled Cloud credit windows">
        <div className="container">
          {/* Active Window Spotlight */}
          <div className={`credits-spotlight-card ${activeSlot ? 'has-live' : ''}`}>
            <div className="credits-spotlight-main">
              <div className="credits-spotlight-meta">
                {activeSlot ? (
                  <span className="credits-status-pill is-live">
                    <span className="credits-live-dot" aria-hidden="true" />
                    <span>LIVE WINDOW NOW</span>
                  </span>
                ) : (
                  <span className="credits-status-pill is-upcoming">
                    <span>{nextSlot ? 'NEXT WINDOW' : 'WINDOW CLOSED'}</span>
                  </span>
                )}
                <span className="credits-npt-clock tabular">
                  <Clock size={14} aria-hidden="true" />
                  <span>{nptClock}</span>
                </span>
              </div>

              {activeSlot ? (
                <>
                  <h2 className="credits-spotlight-title">
                    {activeSlot.dateLabel} · {activeSlot.windowLabel}
                  </h2>
                  <p className="credits-spotlight-sub">
                    Active claim link <strong>#{activeSlot.number}</strong>:{' '}
                    <code className="mono" translate="no">{activeSlot.url}</code>
                  </p>
                  {nextSlot && (
                    <p className="credits-spotlight-next">
                      Next rotation: <strong>{nextSlot.dateLabel}</strong> ({nextSlot.windowLabel}) · Link #{nextSlot.number}
                    </p>
                  )}
                </>
              ) : nextSlot ? (
                <>
                  <h2 className="credits-spotlight-title">
                    Next Claim Window: {nextSlot.dateLabel} · {nextSlot.windowLabel}
                  </h2>
                  <p className="credits-spotlight-sub">
                    Link <strong>#{nextSlot.number}</strong> opens automatically when the window starts:{' '}
                    <code className="mono" translate="no">{nextSlot.url}</code>
                  </p>
                </>
              ) : (
                <>
                  <h2 className="credits-spotlight-title">
                    All Dec 7–15 Cloud Credit Windows Have Ended
                  </h2>
                  <p className="credits-spotlight-sub">
                    All {ALL_CREDIT_SLOTS.length} 12-hour windows through Dec 15 (<span className="tabular">11:59 PM NPT</span>) have concluded.
                  </p>
                </>
              )}
            </div>

            {(activeSlot ?? nextSlot) && (
              <div className="credits-spotlight-actions">
                <a
                  href={(activeSlot ?? nextSlot)!.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-amber"
                >
                  <span>
                    {activeSlot
                      ? `Claim $5 Credits Now (#${activeSlot.number})`
                      : `Open Link #${nextSlot!.number}`}
                  </span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                {activeSlot && (
                  <button
                    type="button"
                    className="btn-subtle-dark"
                    onClick={() =>
                      onCopy(
                        activeSlot.url,
                        `spotlight-${activeSlot.id}`,
                        `Active Link #${activeSlot.number}`
                      )
                    }
                  >
                    {isLiveCopied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    <span>{isLiveCopied ? 'Copied' : 'Copy Active Link'}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Dec 7–15 Daily Schedule */}
          <div className="credits-section-head">
            <div>
              <h2 className="guide-block-title" style={{ marginBottom: '0.25rem' }}>
                All 18 Daily Claim Windows (Dec 7 – Dec 15)
              </h2>
              <p className="guide-block-lead" style={{ marginBottom: 0 }}>
                Links activate automatically during their 12-hour <span className="tabular">NPT</span> slot (<span className="tabular">Links #3 – #20</span>).
              </p>
            </div>
          </div>

          <div className="credits-schedule-wrap" role="region" aria-label="Dec 7 to Dec 15 Cloud credit schedule">
            <div className="credits-schedule-header" aria-hidden="true">
              <div>Date (NPT)</div>
              <div>Morning Window (12:00 AM – 12:00 PM)</div>
              <div>Afternoon / Night Window (12:00 PM – 12:00 AM)</div>
            </div>

            {DAILY_CREDIT_DAYS.map((day) => {
              const isToday = day.dateKey === nptToday;
              return (
                <div
                  key={day.dateKey}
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
            })}
          </div>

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
