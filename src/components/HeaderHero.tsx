import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Calendar,
  Code2,
  Compass,
  MapPin,
  Menu,
  Rocket,
  Sparkles,
  X,
} from 'lucide-react';
import scallopedRibbon from '../assets/svg/scalloped-rainbow-ribbon.svg';
import devfestLogoDark from '../assets/svg/devfest-nepal-logo.svg';
import heroMotif from '../assets/svg/hero-motif.svg';
import { ROLE_CONFIGS, VENUE_INFO } from '../data/eventData';
import type { RoleId } from '../data/types';

interface HeaderHeroProps {
  activeRole: RoleId;
  onSelectRole: (role: RoleId) => void;
  savedCount: number;
  onJumpToSaved: () => void;
}

const NAV_LINKS = [
  { href: '#schedule', label: 'Dec 5 Schedule' },
  { href: '#speakers', label: 'Speakers' },
  { href: '#preflight', label: 'Pre-Flight & Badges' },
  { href: '#start-here', label: 'Start Here' },
  { href: '#codelabs', label: '51 Codelabs' },
  { href: '#submissions', label: 'Nov–Jan Arc' },
];

export function HeaderHero({
  activeRole,
  onSelectRole,
  savedCount,
  onJumpToSaved,
}: HeaderHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const currentRole = ROLE_CONFIGS.find((r) => r.id === activeRole) ?? ROLE_CONFIGS[0];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => {
          menuBtnRef.current?.focus();
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <div className="top-scallop-wrap" aria-hidden="true">
        <img
          src={scallopedRibbon}
          alt=""
          className="top-scallop-img"
          width={1700}
          height={28}
        />
      </div>

      <header className="site-header">
        <div className="container site-header-inner">
          <a href="#top" className="brand-link" aria-label="DevFest Nepal 2026 Home">
            <img
              src={devfestLogoDark}
              alt="DevFest Nepal 2026"
              className="brand-logo-img"
              width={138}
              height={42}
            />
          </a>

          <nav className="header-nav" aria-label="Primary sections">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="plan-pill-btn"
              onClick={onJumpToSaved}
              aria-label={`Jump to saved Buildathon plan (${savedCount} saved)`}
            >
              <Bookmark size={16} aria-hidden="true" />
              <span className="tabular">My Plan ({savedCount})</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            className="mobile-nav-drawer"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" className="hero-section">
        <div className="hero-backdrop" aria-hidden="true">
          <img
            src={heroMotif}
            alt=""
            className="hero-motif-img"
            width={1200}
            height={720}
          />
        </div>

        <div className="container hero-grid">
          <div>
            <div className="hero-meta-row">
              <span className="meta-chip meta-chip-theme">
                <Sparkles size={14} aria-hidden="true" />
                Build, Secure, Scale
              </span>
              <span className="meta-chip tabular">
                <Calendar size={14} aria-hidden="true" />
                Sat, Dec 5, 2026 (10:00 AM – 6:00 PM NPT)
              </span>
              <span className="meta-chip">
                <MapPin size={14} aria-hidden="true" />
                Islington College, Kathmandu
              </span>
            </div>

            <h1 className="hero-title">
              Agents of Change:{' '}
              <span className="hero-title-highlight">Buildathon</span>
            </h1>

            <p className="hero-lead">
              A hands-on, non-competitive build day by GDG Kathmandu where{' '}
              <strong>Builders (no coding required)</strong> and{' '}
              <strong>Developers</strong> ship practical AI prototypes side by side—then continue into Dec 18 Doomsday Showcase and Dec 19 Main Festival.
            </p>

            <div className="dual-audience-pills">
              <div className="audience-pill audience-pill--builder">
                <div className="audience-pill-head">
                  <Compass size={17} aria-hidden="true" />
                  <span>For Builders (No Code Needed)</span>
                </div>
                <p>
                  Build with plain-English prompts in Google AI Studio &amp; Stitch inside{' '}
                  <strong>Brit Cafe</strong> (open 10:30 AM – 4:45 PM with mentors).
                </p>
              </div>

              <div className="audience-pill audience-pill--developer">
                <div className="audience-pill-head">
                  <Code2 size={17} aria-hidden="true" />
                  <span>For Developers</span>
                </div>
                <p>
                  Ship production RAG, local multi-agent systems, and mobile AI with ADK (agent builder kit), MCP (tool connectors), Ollama (local offline models) &amp; Cloud Run in{' '}
                  <span className="mono">LT-04 / LT-05 / LT-06</span>.
                </p>
              </div>
            </div>

            <div className="hero-quick-links">
              <a href="#start-here" className="btn btn-primary-amber">
                <Rocket size={17} aria-hidden="true" />
                Start in 15 min (No Code)
              </a>
              <a
                href={VENUE_INFO.participantHandbookPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-dark"
              >
                <BookOpen size={17} aria-hidden="true" />
                Participant Handbook (PDF)
              </a>
            </div>
          </div>

          <aside className="role-panel" aria-label="Choose your role to tailor this guide">
            <div className="role-panel-inner">
              <h2 className="role-panel-title">Choose your role for Dec 5</h2>

              <div className="role-tabs" role="group" aria-label="Choose your Dec 5 role">
                {ROLE_CONFIGS.map((role) => {
                  const selected = role.id === activeRole;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      aria-pressed={selected}
                      className="role-tab-btn"
                      onClick={() => onSelectRole(role.id)}
                    >
                      <span className="role-tab-name">{role.label}</span>
                      <span className="role-tab-sub">{role.shortDesc}</span>
                    </button>
                  );
                })}
              </div>

              <div className="role-brief" aria-live="polite">
                {currentRole.recommendationBanner}
              </div>

              <div className="role-cta-group">
                <a
                  href={currentRole.heroActionHref}
                  target={currentRole.heroActionHref.endsWith('.pdf') ? '_blank' : undefined}
                  rel={currentRole.heroActionHref.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                  className="btn btn-primary-blue"
                >
                  {currentRole.heroActionLabel}
                </a>
                <a
                  href={currentRole.secondaryActionHref}
                  target={currentRole.secondaryActionHref.endsWith('.pdf') ? '_blank' : undefined}
                  rel={currentRole.secondaryActionHref.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                  className="btn btn-secondary-dark"
                >
                  {currentRole.secondaryActionLabel}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
