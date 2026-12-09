import { useEffect, useRef, useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';
import devfestLogoDark from '../assets/svg/devfest-nepal-logo.svg';
import { getActiveCreditSlot, getNextCreditSlot } from '../data/credits';
import { VENUE_INFO } from '../data/eventData';
import { NAV_VIEWS, type ViewId } from '../data/nav';

interface SiteHeaderProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  savedCount: number;
  onOpenPlan: () => void;
  onOpenCreditsTab: () => void;
  onOpenCreditsVideo: () => void;
}

export function SiteHeader({
  activeView,
  onSelectView,
  savedCount,
  onOpenPlan,
  onOpenCreditsTab,
  onOpenCreditsVideo,
}: SiteHeaderProps) {
  const nowMs = Date.now();
  const activeSlot = getActiveCreditSlot(nowMs);
  const featuredSlot = activeSlot ?? getNextCreditSlot(nowMs);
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
              <span className="plan-count-num tabular" aria-live="polite">
                {savedCount}
              </span>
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
          </nav>
        )}
      </header>

      <aside className="container cloud-credit-banner" aria-label="Event cloud credits">
        <span>
          <strong>$5 in Google Cloud credits</strong> ({activeSlot ? `Active now: ${activeSlot.dateLabel} · ${activeSlot.shortWindowLabel}` : 'Dec 7–15, 12 AM / 12 PM NPT'}), including Google Antigravity.
        </span>
        <div className="cloud-credit-links">
          <a
            href={featuredSlot?.url ?? VENUE_INFO.cloudCreditsPrimaryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {activeSlot ? `Claim now (Link #${activeSlot.number})` : 'Claim credits'}
          </a>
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
