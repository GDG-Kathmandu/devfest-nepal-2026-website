import { ExternalLink, MapPin } from 'lucide-react';
import { PUBLIC_ORGANIZERS, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';

interface SiteFooterProps {
  onNavigateView: (view: ViewId, subTab?: CodelabsSubTab) => void;
}

export function SiteFooter({ onNavigateView }: SiteFooterProps) {
  return (
    <footer aria-label="Venue and GDG Kathmandu community directory">
      <div className="site-footer-light">
        <div className="container">
          <div className="footer-venue-grid">
            <div>
              <h2 className="footer-venue-title">{VENUE_INFO.name}</h2>
              <p className="footer-venue-address">
                {VENUE_INFO.address} · Hosts Dec 5 Buildathon, Dec 18 Doomsday Buildathon, and Dec 19 Main Festival.
              </p>

              <div className="footer-venue-links">
                <a
                  href={VENUE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-light"
                >
                  <MapPin size={16} aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
                <a
                  href={VENUE_INFO.gdgChapterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-light"
                >
                  <span>GDG Kathmandu Chapter</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={VENUE_INFO.gdgSubmissionFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-light"
                >
                  <span>Submit Project (Due Dec 15)</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              <nav className="footer-quick-nav" aria-label="Footer quick links">
                <span className="footer-quick-label">Quick Links</span>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('credits')}
                >
                  Daily $5 Credits
                </button>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('speakers')}
                >
                  Speaker Slides &amp; Repos
                </button>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('codelabs', 'start-here')}
                >
                  51 Codelabs &amp; Prompts
                </button>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('schedule')}
                >
                  Dec 5 Schedule Archive
                </button>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('guide')}
                >
                  Guide, Video &amp; Badges
                </button>
              </nav>
            </div>

            <div className="footer-chapter-lockup">
              <img
                src="./assets/gdg-kathmandu-logo.png"
                alt="Google Developer Groups Kathmandu"
                width={1909}
                height={1668}
                className="gdg-logo-img"
              />
              <span style={{ fontSize: '0.875rem', color: 'var(--text-light-secondary)' }}>
                Hosted by GDG Kathmandu
              </span>
            </div>
          </div>

          <div className="footer-organizers-wrap">
            <h3 className="footer-organizers-heading">GDG Kathmandu Organizers</h3>
            <ul className="organizers-3col">
              {PUBLIC_ORGANIZERS.map((org) => (
                <li key={org.name} className="organizer-item">
                  <span className="organizer-name">{org.name}</span>
                  <span className="organizer-role">{org.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="site-footer-dark">
        <div className="container footer-dark-inner">
          <p className="footer-dark-note tabular">
            DevFest Nepal 2026 · All event times in Nepal Time (NPT · UTC+05:45)
          </p>
        </div>
      </div>
    </footer>
  );
}
