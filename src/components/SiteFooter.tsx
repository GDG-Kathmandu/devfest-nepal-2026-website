import { ExternalLink, FileText, MapPin } from 'lucide-react';
import { PUBLIC_ORGANIZERS, VENUE_INFO } from '../data/eventData';

export function SiteFooter() {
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
                  href={VENUE_INFO.participantHandbookPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-light"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>Participant Handbook (PDF)</span>
                </a>
                <a
                  href={VENUE_INFO.speakerFormatGuidePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-light"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>Speaker &amp; Format Guide (PDF)</span>
                </a>
                <a
                  href={VENUE_INFO.gdgSubmissionFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-light"
                >
                  <span>Submit Project (goo.gle/gdg-buildathon-form)</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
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
        {/* <img
          src={geometricAccent}
          alt=""
          aria-hidden="true"
          width={1728}
          height={960}
          className="footer-shapes-accent"
        /> */}
        <div className="container footer-dark-inner">
          {/* <div className="footer-dark-lockup">
            <img
              src={devfestLogoDark}
              alt="DevFest Nepal 2026"
              width={118}
              height={36}
            />
          </div> */}
          <p className="footer-dark-note tabular">
            DevFest Nepal 2026 · All event times in Nepal Time (NPT · UTC+05:45)
          </p>
        </div>
      </div>
    </footer>
  );
}
