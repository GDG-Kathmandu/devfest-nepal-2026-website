import { ChevronRight, ExternalLink, MapPin } from 'lucide-react';
import { SPONSORS_AND_PARTNERS, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';
import { CommunityLinks, VenueCheckIn, WhatComesNext } from './FestivalBlocks';

interface OverviewViewProps {
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
  ) => void;
}

/** The day in three parts (times from DEC19_SCHEDULE and the hosting script). */
const DAY_PARTS = [
  {
    id: 'morning',
    time: '10:00 – 11:30 AM',
    title: 'Check-in, keynote and partner session',
    detail: 'Check-in from 10:00, keynote with a GDG Kathmandu intro at 10:45, Niural AI partner session at 11:00.',
    view: 'schedule' as const,
  },
  {
    id: 'talks',
    time: '11:30 AM – 4:00 PM',
    title: 'Six talks',
    detail: 'Three talks before lunch, group photo at 1:00 PM sharp, lunch until 2:30, then three more talks.',
    view: 'speakers' as const,
  },
  {
    id: 'closing',
    time: '4:00 – 4:30 PM',
    title: 'Closing remarks and a surprise',
    detail: 'Giveaways and the start of 30 Days of Building.',
    view: 'schedule' as const,
  },
];

/** Dec 19 partners only: MLH and Google Gemini are scoped to the Dec 5 Buildathon. */
const DEC19_PARTNER_TIERS = SPONSORS_AND_PARTNERS.filter((tier) => !tier.scopeNote);

export function OverviewView({ onNavigateView }: OverviewViewProps) {
  return (
    <>
      <section className="hero-section today-hero" aria-labelledby="hero-heading">
        <div className="container hero-container">
          <div className="hero-grid">
            <div>
              <p className="hero-context-line tabular">Sat, Dec 19, 2026 · 10:00 AM to 4:30 PM NPT</p>

              <h1 id="hero-heading" className="hero-title">
                DevFest Nepal 2026
                <span className="hero-title-accent">Main Festival</span>
              </h1>

              <p className="hero-lead">
                A keynote, a Niural AI partner session and six talks in Kumari Hall, Islington College, for{' '}
                <strong>Builders</strong> and <strong>Developers</strong>.
              </p>

              <div className="hero-ctas">
                <a
                  href={VENUE_INFO.dec19RegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-amber"
                >
                  <span>Register for Dec 19</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                <a
                  href={VENUE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <MapPin size={16} aria-hidden="true" />
                  <span>Open map</span>
                </a>
              </div>
            </div>

            <div className="hero-showcase" aria-hidden="true">
              <img
                src="./assets/mascot-android-gemini.png"
                alt=""
                width={720}
                height={708}
                loading="lazy"
                decoding="async"
                className="hero-mascot-img"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="fest-page is-after-hero">
        <div className="container">
          <section className="fest-section" aria-labelledby="day-heading">
            <div className="fest-section-head">
              <h2 id="day-heading" className="fest-h2">
                The day at a glance
              </h2>
              <button
                type="button"
                className="fest-text-btn"
                onClick={() => onNavigateView('schedule', undefined, undefined, 'dec19')}
              >
                Full schedule
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
            <ol className="day-parts">
              {DAY_PARTS.map((part) => (
                <li key={part.id}>
                  <button
                    type="button"
                    className="day-part"
                    onClick={() => onNavigateView(part.view, undefined, undefined, 'dec19')}
                  >
                    <span className="day-part-time tabular">{part.time}</span>
                    <span className="day-part-body">
                      <span className="day-part-title">{part.title}</span>
                      <span className="day-part-detail">{part.detail}</span>
                    </span>
                    <ChevronRight size={18} aria-hidden="true" className="row-chevron" />
                  </button>
                </li>
              ))}
            </ol>
            <p className="fest-note">All times are Nepal Time (NPT, UTC+5:45).</p>
          </section>

          <VenueCheckIn headingId="today-venue-heading" />
          <CommunityLinks headingId="today-community-heading" />
          <WhatComesNext headingId="today-next-heading" />

          <section className="fest-section" aria-labelledby="partners-heading">
            <h2 id="partners-heading" className="fest-h2">
              Sponsors and partners
            </h2>
            <div className="partner-tiers">
              {DEC19_PARTNER_TIERS.map((tier) => (
                <div key={tier.id} className="partner-tier">
                  <p className="partner-tier-label">{tier.tierLabel}</p>
                  <ul className="partner-row">
                    {tier.partners.map((partner) => (
                      <li key={partner.name} className="partner-item">
                        {partner.logoSrc ? (
                          <img
                            src={partner.logoSrc}
                            alt={partner.name}
                            width={partner.logoWidth}
                            height={partner.logoHeight}
                            loading="lazy"
                            decoding="async"
                            className="partner-logo"
                          />
                        ) : (
                          <span className="partner-wordmark">{partner.name}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
