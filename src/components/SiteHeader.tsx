import { useEffect, useRef, useState } from 'react';
import { Bookmark, ExternalLink, Menu, X } from 'lucide-react';
import devfestLogoDark from '../assets/svg/devfest-nepal-logo.svg';
import { VENUE_INFO } from '../data/eventData';
import { NAV_VIEWS, type CodelabsSubTab, type ViewId } from '../data/nav';
import type { EventDayId } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';

interface SiteHeaderProps {
  activeView: ViewId;
  onSelectView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
  ) => void;
  savedCount: number;
  onOpenPlan: () => void;
}

export function SiteHeader({
  activeView,
  onSelectView,
  savedCount,
  onOpenPlan,
}: SiteHeaderProps) {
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

  const handleNavClick = (view: ViewId, day?: EventDayId) => {
    setMobileMenuOpen(false);
    onSelectView(view, undefined, undefined, day);
  };

  return (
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
            href={VENUE_INFO.dec18RegistrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Register for Doomsday Buildathon on Fri, Dec 18"
          >
            Register (Dec 18)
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
              href={VENUE_INFO.dec18RegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-amber"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Register (Dec 18)</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>

            <div className="mobile-nav-secondary-row">
              <button
                type="button"
                className="btn-subtle-dark"
                onClick={() => handleNavClick('schedule', 'dec18')}
              >
                Dec 18 Schedule
              </button>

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
  );
}
