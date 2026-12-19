import { CalendarDays, ExternalLink, Gift, House, LayoutGrid, Mic } from 'lucide-react';
import devfestLogoDark from '../assets/svg/devfest-nepal-logo.svg';
import spectrumRibbon from '../assets/svg/scalloped-rainbow-ribbon.svg';
import { VENUE_INFO } from '../data/eventData';
import { NAV_VIEWS, type NavSectionId } from '../data/nav';
import { NowNextStrip } from './NowNextPanel';

interface SiteHeaderProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  /** Show the sticky Now / Next strip (top-level pages only). */
  showNowNext: boolean;
  onOpenSchedule: () => void;
}

const NAV_ICONS: Record<NavSectionId, typeof House> = {
  overview: House,
  schedule: CalendarDays,
  speakers: Mic,
  credits: Gift,
  more: LayoutGrid,
};

export function SiteHeader({
  activeSection,
  onSelectSection,
  showNowNext,
  onOpenSchedule,
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <img className="site-ribbon" src={spectrumRibbon} alt="" aria-hidden="true" width={1700} height={76} />
      <div className="container header-inner">
        <a
          className="brand-btn"
          href="./"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection('overview');
          }}
        >
          <img src={devfestLogoDark} alt="DevFest Nepal 2026" width={118} height={36} />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_VIEWS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-tab ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectSection(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <a
          className="header-register-btn"
          href={VENUE_INFO.dec19RegistrationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Register</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>

      {showNowNext && <NowNextStrip onOpenSchedule={onOpenSchedule} />}
    </header>
  );
}

/** One-thumb bottom tab bar for phones and small tablets (hidden on desktop). */
export function BottomNav({
  activeSection,
  onSelectSection,
}: Pick<SiteHeaderProps, 'activeSection' | 'onSelectSection'>) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {NAV_VIEWS.map((item) => {
        const isActive = activeSection === item.id;
        const Icon = NAV_ICONS[item.id];
        return (
          <button
            key={item.id}
            type="button"
            className={`bottom-nav-item ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelectSection(item.id)}
          >
            <Icon size={22} aria-hidden="true" strokeWidth={isActive ? 2.4 : 1.9} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
