import { ExternalLink, MapPin, Users } from 'lucide-react';
import geometricAccent from '../assets/svg/geometric-shapes-accent.svg';
import devfestLogoDark from '../assets/svg/devfest-nepal-logo.svg';
import { PUBLIC_ORGANIZERS, VENUE_INFO } from '../data/eventData';

export function VenueAndFooter() {
  return (
    <>
      <section id="community" className="band-dark" aria-labelledby="venue-community-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="venue-community-heading" className="section-title">
              Venue, Directions &amp; GDG Kathmandu Organizers
            </h2>
            <p className="section-lead">
              All three in-person December dates—Dec 5 Agents of Change: Buildathon, Dec 18 Doomsday Buildathon, and Dec 19 Main Festival—take place at Islington College in Kathmandu.
            </p>
          </div>

          <div className="venue-organizers-grid">
            <article className="venue-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1d4ed8', fontWeight: 700 }}>
                <MapPin size={20} aria-hidden="true" />
                <span>In-Person Venue</span>
              </div>

              <h3 style={{ fontSize: '1.45rem', color: 'var(--text-light-primary)' }}>
                {VENUE_INFO.name}
              </h3>

              <p style={{ color: 'var(--text-light-secondary)' }}>
                {VENUE_INFO.address}
                <br />
                Buildathon rooms: <span className="mono">Kumari Hall</span> (10:00 AM kickoff),{' '}
                <span className="mono">LT-04</span>, <span className="mono">LT-05</span>,{' '}
                <span className="mono">LT-06</span>, and <span className="mono">Brit Cafe</span> (Always-Open Builder Zone).
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <a
                  href={VENUE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary-blue"
                >
                  Open in Google Maps
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a
                  href={VENUE_INFO.gdgChapterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary-light"
                >
                  GDG Kathmandu Chapter
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </article>

            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={19} style={{ color: 'var(--builder-dark)' }} aria-hidden="true" />
                GDG Kathmandu Public Chapter Organizers
              </h3>
              <div className="organizers-grid">
                {PUBLIC_ORGANIZERS.map((org) => (
                  <div key={org.name} className="organizer-chip">
                    <div className="organizer-name">{org.name}</div>
                    <div className="organizer-role">{org.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <img
          src={geometricAccent}
          alt=""
          aria-hidden="true"
          className="footer-accent-art"
          width={1728}
          height={960}
        />

        <div className="container footer-inner">
          <div className="footer-brand-stack">
            <img
              src={devfestLogoDark}
              alt="DevFest Nepal 2026"
              width={150}
              height={46}
              style={{ height: '46px', width: 'auto' }}
            />

            <div className="gdg-logo-pill">
              <img
                src="./assets/gdg-kathmandu-logo.png"
                alt="Google Developer Groups Kathmandu"
                className="gdg-logo-img"
                width={73}
                height={64}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.55rem' }}>
            <div className="footer-links">
              <a href={VENUE_INFO.dec5EventUrl} target="_blank" rel="noopener noreferrer">
                Dec 5 Buildathon Listing
              </a>
              <a href={VENUE_INFO.dec18EventUrl} target="_blank" rel="noopener noreferrer">
                Dec 18 Doomsday Showcase
              </a>
              <a href={VENUE_INFO.dec19EventUrl} target="_blank" rel="noopener noreferrer">
                Dec 19 Main Festival
              </a>
              <a href={VENUE_INFO.dec19RegistrationUrl} target="_blank" rel="noopener noreferrer">
                Dec 19 Registration Form
              </a>
              <a href={VENUE_INFO.participantHandbookPath} target="_blank" rel="noopener noreferrer">
                Participant Handbook (PDF)
              </a>
              <a href={VENUE_INFO.speakerFormatGuidePath} target="_blank" rel="noopener noreferrer">
                Speaker Guide (PDF)
              </a>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dark-muted)' }}>
              DevFest Nepal 2026 · Hosted by GDG Kathmandu at Islington College, Kamal Margha, Kathmandu · All times NPT (UTC+05:45).
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
