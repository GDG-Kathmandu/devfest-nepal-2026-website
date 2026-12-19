import { ArrowLeft, ExternalLink, Facebook, Instagram, Linkedin, MapPin, MessageCircle, Navigation, Twitter, Users } from 'lucide-react';
import { COMMUNITY_LINKS, VENUE_INFO } from '../data/eventData';

const COMMUNITY_ICONS: Record<string, typeof Users> = {
  gdg: Users,
  discord: MessageCircle,
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  x: Twitter,
};

/** The six community links from the stage slideshow, as a 2-column list. */
export function CommunityLinks({ headingId }: { headingId: string }) {
  return (
    <section className="fest-section" aria-labelledby={headingId}>
      <h2 id={headingId} className="fest-h2">
        Join the community
      </h2>
      <p className="fest-lead">GDG Kathmandu on every channel. Tag us with #DevFestNepal.</p>
      <ul className="community-grid">
        {COMMUNITY_LINKS.map((link) => {
          const Icon = COMMUNITY_ICONS[link.id] ?? Users;
          return (
            <li key={link.id}>
              <a
                className="community-link"
                data-tone={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="community-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="community-text">
                  <span className="community-name">{link.label}</span>
                  <span className="community-handle">{link.handle}</span>
                </span>
                <ExternalLink size={15} aria-hidden="true" className="community-out" />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Venue and check-in facts from the Dec 19 hosting script run of show. */
export function VenueCheckIn({ headingId }: { headingId: string }) {
  return (
    <section className="fest-section" aria-labelledby={headingId}>
      <h2 id={headingId} className="fest-h2">
        Getting there and check-in
      </h2>
      <div className="venue-card">
        <a
          className="venue-map-tile"
          href={VENUE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="venue-map-art" aria-hidden="true">
            <MapPin size={30} strokeWidth={2.2} />
          </span>
          <span className="venue-map-text">
            <span className="venue-map-title">Kumari Hall</span>
            <span className="venue-map-sub">Islington College, Kamal Margha, Kathmandu</span>
            <span className="venue-map-cta">
              <Navigation size={15} aria-hidden="true" />
              Open in Google Maps
            </span>
          </span>
        </a>
        <dl className="fest-facts">
          <div>
            <dt>Check-in</dt>
            <dd>10:00 to 10:45 AM in Kumari Hall: attendee check-in, ID badges and welcome kit</dd>
          </div>
          <div>
            <dt>Registration</dt>
            <dd>
              <a
                className="fest-inline-link"
                href={VENUE_INFO.dec19RegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Dec 19 registration form
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <span className="fest-facts-note">Separate from the Dec 18 and Dec 5 forms.</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/** Banner shown on every "Past events & resources" page instead of the old day tabs. */
export function ArchiveBanner({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="archive-banner">
      <div className="container archive-banner-inner">
        <button type="button" className="archive-back" onClick={onBack}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Back to More</span>
        </button>
        <p className="archive-label">
          Past events &amp; resources · <span>{title}</span>
        </p>
      </div>
    </div>
  );
}
