import { ChevronRight, ExternalLink, MapPin } from 'lucide-react';
import { SPONSORS_AND_PARTNERS, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';
import { CommunityLinks, VenueCheckIn } from './FestivalBlocks';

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
    tone: 'blue',
    time: '10:00 – 11:30 AM',
    title: 'Check-in, keynote and partner session',
    detail: 'Check-in from 10:00, keynote with a GDG Kathmandu intro at 10:45, Niural AI partner session at 11:00.',
    view: 'schedule' as const,
  },
  {
    id: 'talks',
    tone: 'gold',
    time: '11:30 AM – 4:00 PM',
    title: 'Six talks',
    detail: 'Three talks before lunch, group photo at 1:00 PM sharp, lunch until 2:30, then three more talks.',
    view: 'speakers' as const,
  },
  {
    id: 'closing',
    tone: 'green',
    time: '4:00 – 4:30 PM',
    title: 'Closing remarks and a surprise',
    detail: 'Closing remarks, giveaways and a special community surprise in Kumari Hall.',
    view: 'schedule' as const,
  },
];

/** Dec 19 partners only: MLH and Google Gemini are scoped to the Dec 5 Buildathon. */
const DEC19_PARTNER_TIERS = SPONSORS_AND_PARTNERS.filter((tier) => !tier.scopeNote);
const LEAD_TIER = DEC19_PARTNER_TIERS.find((tier) => tier.id === 'powered-by');
const OTHER_TIERS = DEC19_PARTNER_TIERS.filter((tier) => tier !== LEAD_TIER);

function HeroSky() {
  return (
    <div className="hero-sky" aria-hidden="true">
      <svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" className="hero-sky-svg">
        <g fill="#FFFFFF">
          <circle cx="96" cy="76" r="1.4" opacity="0.5" />
          <circle cx="212" cy="164" r="1.1" opacity="0.35" />
          <circle cx="342" cy="58" r="1.6" opacity="0.5" />
          <circle cx="628" cy="44" r="1.4" opacity="0.45" />
          <circle cx="772" cy="128" r="1.7" opacity="0.5" />
          <circle cx="914" cy="54" r="1.2" opacity="0.4" />
          <circle cx="1058" cy="118" r="1.8" opacity="0.5" />
          <circle cx="1194" cy="74" r="1.3" opacity="0.42" />
          <circle cx="1338" cy="148" r="1.5" opacity="0.48" />
          <circle cx="1276" cy="296" r="1.5" opacity="0.4" />
          <circle cx="1394" cy="420" r="1.3" opacity="0.4" />
          <circle cx="1010" cy="470" r="1.2" opacity="0.32" />
        </g>
        <path
          d="M -20 622 L 138 576 L 236 600 L 368 554 L 478 592 L 604 548 L 718 588 L 842 544 L 966 586 L 1094 552 L 1228 594 L 1356 562 L 1460 606"
          fill="none"
          stroke="#527ABC"
          strokeOpacity="0.35"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function HeroShowcase() {
  return (
    <div className="hero-showcase" aria-hidden="true">
      <div className="hero-notched-frame">
        <svg viewBox="0 0 360 360" fill="none" className="hero-notched-svg">
          <defs>
            <linearGradient id="hero-notch-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DBC025" />
              <stop offset="100%" stopColor="#E65F24" />
            </linearGradient>
            <linearGradient id="hero-notch-fill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" stopOpacity="0.18" />
              <stop offset="55%" stopColor="#0F1F3C" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#E65F24" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <path
            d="M 218 14 H 34 C 22 14 14 22 14 34 V 142 C 14 154 22 162 34 162 C 44 162 52 170 52 180 V 196 C 52 206 44 214 34 214 C 22 214 14 222 14 234 V 326 C 14 338 22 346 34 346 H 326 C 338 346 346 338 346 326 V 96 C 346 84 338 76 326 76 H 264 C 252 76 244 68 244 56 V 34 C 244 22 236 14 224 14 Z"
            fill="url(#hero-notch-fill)"
            stroke="url(#hero-notch-stroke)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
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
  );
}

export function OverviewView({ onNavigateView }: OverviewViewProps) {
  return (
    <>
      <section className="hero-section today-hero" aria-labelledby="hero-heading">
        <HeroSky />
        <div className="container hero-container">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-context-line tabular">
                <span className="hero-date-chip">Sat, Dec 19</span>
                <span>10:00 AM to 4:30 PM NPT</span>
              </p>

              <h1 id="hero-heading" className="hero-title">
                DevFest Nepal 2026
                <span className="hero-title-accent">Main Festival</span>
              </h1>
              <span className="google-bar hero-google-bar" aria-hidden="true" />

              <p className="hero-lead">
                A keynote, a Niural AI partner session and six talks in Kumari Hall, Islington College, for{' '}
                <strong className="audience-builders">Builders</strong> and{' '}
                <strong className="audience-developers">Developers</strong>.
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

            <HeroShowcase />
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
                <li key={part.id} data-tone={part.tone}>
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
        </div>
      </div>

      <section className="partners-band" aria-labelledby="partners-heading">
        <div className="container">
          <h2 id="partners-heading" className="partners-title">
            Sponsors and partners
          </h2>
          <p className="partners-lead">DevFest Nepal 2026 is made possible by</p>

          {LEAD_TIER && (
            <div className="partner-tier is-lead">
              <p className="partner-tier-label">{LEAD_TIER.tierLabel}</p>
              <ul className="partner-row">
                {LEAD_TIER.partners.map((partner) => (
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
          )}

          <div className="partner-tier-grid">
            {OTHER_TIERS.map((tier) => (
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
        </div>
      </section>
    </>
  );
}
