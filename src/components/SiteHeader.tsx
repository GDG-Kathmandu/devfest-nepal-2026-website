import { useEffect, useRef, useState } from 'react';
import { Bookmark, Menu, X } from 'lucide-react';
import scallopedRibbon from '../assets/svg/scalloped-rainbow-ribbon.svg';
import devfestLogoDark from '../assets/svg/devfest-nepal-logo.svg';
import { NAV_VIEWS, type ViewId } from '../data/nav';

interface SiteHeaderProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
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

  const handleNavClick = (view: ViewId) => {
    setMobileMenuOpen(false);
    onSelectView(view);
  };

  return (
    <>
      <div className="top-ribbon" aria-hidden="true">
        <img
          src={scallopedRibbon}
          alt=""
          width={1700}
          height={76}
          style={{ width: '100%', height: '100%', objectFit: 'fill' }}
        />
      </div>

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
            <button
              type="button"
              className="plan-trigger-btn"
              onClick={onOpenPlan}
              aria-label={`Open My Plan shortlist (${savedCount} saved items)`}
            >
              <Bookmark size={16} aria-hidden="true" />
              <span>My Plan</span>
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
    </>
  );
}
