import { ArrowLeft, ExternalLink, Facebook, Instagram, Linkedin, MapPin, MessageCircle, Twitter, Users } from 'lucide-react';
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
              <a className="community-link" href={link.url} target="_blank" rel="noopener noreferrer">
                <Icon size={20} aria-hidden="true" className="community-icon" />
                <span className="community-text">
                  <span className="community-name">{link.label}</span>
                  <span className="community-handle">{link.handle}</span>
                </span>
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
      <dl className="fest-facts">
        <div>
          <dt>Where</dt>
          <dd>Kumari Hall, Islington College, Kamal Margha, Kathmandu</dd>
        </div>
        <div>
          <dt>Check-in</dt>
          <dd>10:00 to 10:45 AM in Kumari Hall: attendee check-in, ID badges and welcome kit</dd>
        </div>
        <div>
          <dt>Registration</dt>
          <dd>Dec 19 registration form (separate from the Dec 18 and Dec 5 forms)</dd>
        </div>
      </dl>
      <div className="fest-actions">
        <a className="fest-btn" href={VENUE_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">
          <MapPin size={18} aria-hidden="true" />
          <span>Open in Google Maps</span>
        </a>
        <a
          className="fest-btn"
          href={VENUE_INFO.dec19RegistrationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Dec 19 registration form</span>
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/** "What comes next": 30 Days of Building (Jan 2027), wording from the closing slide. */
export function WhatComesNext({ headingId }: { headingId: string }) {
  return (
    <section className="fest-section" aria-labelledby={headingId}>
      <h2 id={headingId} className="fest-h2">
        What comes next
      </h2>
      <div className="next-card">
        <p className="next-when tabular">January 2027 · dates to be announced</p>
        <h3 className="next-title">30 Days of Building</h3>
        <ul className="next-list">
          <li>Weekly Google Skills and codelabs</li>
          <li>Biweekly Discord sessions with mentors and builders</li>
          <li>Community Builder Stories</li>
        </ul>
        <p className="next-where">Islington College and online on Discord</p>
        <a className="fest-btn" href="https://discord.gg/QgmVbeUSJE" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} aria-hidden="true" />
          <span>Join the Discord to hear first</span>
        </a>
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
