import { useEffect, useRef, useState } from 'react';
import { Bookmark, ExternalLink, Menu, X } from 'lucide-react';
import devfestLogoDark from '../assets/svg/devfest-nepal-logo.svg';
import {
  formatRemainingDuration,
  getActiveCreditSlot,
  getNextCreditSlot,
} from '../data/credits';
import { VENUE_INFO } from '../data/eventData';
import { NAV_VIEWS, type ViewId } from '../data/nav';

interface SiteHeaderProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  savedCount: number;
  onOpenPlan: () => void;
  onOpenCreditsTab: () => void;
  onOpenCreditsVideo: () => void;
  nowMs: number;
}

export function SiteHeader({
  activeView,
  onSelectView,
  savedCount,
  onOpenPlan,
  onOpenCreditsTab,
  onOpenCreditsVideo,
  nowMs,
}: SiteHeaderProps) {
  const activeSlot = getActiveCreditSlot(nowMs);
  const nextSlot = getNextCreditSlot(nowMs);
  const featuredSlot = activeSlot ?? nextSlot;
  const remainingText = activeSlot
    ? `Ends in ${formatRemainingDuration(activeSlot.endEpochMs - nowMs)}`
    : nextSlot
      ? `Starts in ${formatRemainingDuration(nextSlot.startEpochMs - nowMs)}`
      : null;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (view: ViewId) => {
    setMobileMenuOpen(false);
    onSelectView(view);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => handleNavClick('overview')}
            aria-label="DevFest Nepal 2026 — Return to Overview"
          >
            <img
              src={devfestLogoDark}
              alt="DevFest Nepal 2026"
              width={118}
              height={36}
            />
          </button>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_VIEWS.map((view) => {
              const isActive = activeView === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  className={`nav-tab ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(view.id)}
                >
                  {view.label}
                </button>
              );
            })}
          </nav>

          <div className="header-actions">
            <a
              className="plan-trigger-btn header-submit-link"
              href={VENUE_INFO.gdgSubmissionFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Submit Buildathon project by Dec 15"
            >
              Submit (Dec 15)
            </a>

            <button
              type="button"
              className="plan-trigger-btn"
              onClick={onOpenPlan}
              aria-label={`Open My Plan shortlist (${savedCount} saved items)`}
            >
              <Bookmark size={16} aria-hidden="true" />
              <span className="plan-trigger-label">My Plan</span>
              <span className="plan-count-num tabular">{savedCount}</span>
            </button>

            <button
              ref={mobileBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            className="mobile-nav-panel"
            aria-label="Mobile navigation"
          >
            <div className="mobile-nav-list">
              {NAV_VIEWS.map((view) => {
                const isActive = activeView === view.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavClick(view.id)}
                  >
                    <span>{view.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mobile-nav-actions">
              <a
                href={VENUE_INFO.gdgSubmissionFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-amber"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Submit Project (Due Dec 15)</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>

              <div className="mobile-nav-secondary-row">
                {activeSlot ? (
                  <a
                    href={activeSlot.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-subtle-dark"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>Claim $5 Credits (#{activeSlot.number})</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn-subtle-dark"
                    onClick={() => handleNavClick('credits')}
                  >
                    Daily $5 Credits
                  </button>
                )}

                <button
                  type="button"
                  className="btn-subtle-dark"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPlan();
                  }}
                >
                  <Bookmark size={14} aria-hidden="true" />
                  <span>My Plan ({savedCount})</span>
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>

      <aside className="container cloud-credit-banner" aria-label="Event cloud credits">
        <span>
          {activeSlot ? (
            <>
              <strong>$5 Google Cloud credits</strong> (Link #{activeSlot.number} · {activeSlot.dateLabel} · {activeSlot.shortWindowLabel} NPT · <span className="tabular">{remainingText}</span>), including Google Antigravity.
            </>
          ) : nextSlot ? (
            <>
              <strong>$5 Google Cloud credits</strong> (Next: Link #{nextSlot.number} · {nextSlot.dateLabel} · {nextSlot.shortWindowLabel} NPT · <span className="tabular">{remainingText}</span>).
            </>
          ) : (
            <>
              <strong>Google Cloud credits (Dec 7–15):</strong> All 18 daily claim windows have ended.
            </>
          )}
        </span>
        <div className="cloud-credit-links">
          {featuredSlot ? (
            <a
              href={featuredSlot.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {activeSlot
                ? `Claim now (Link #${activeSlot.number})`
                : `Next window (Link #${featuredSlot.number})`}
            </a>
          ) : (
            <button
              type="button"
              className="cloud-credit-video-btn"
              onClick={onOpenCreditsTab}
            >
              Credits archive
            </button>
          )}
          <button
            type="button"
            className="cloud-credit-video-btn"
            onClick={onOpenCreditsTab}
          >
            All daily links (Dec 7–15)
          </button>
          <a
            href={VENUE_INFO.cloudCreditsGuideUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            How to use credits
          </a>
          <button
            type="button"
            className="cloud-credit-video-btn"
            onClick={onOpenCreditsVideo}
          >
            Watch video guide
          </button>
        </div>
      </aside>
    </>
  );
}
