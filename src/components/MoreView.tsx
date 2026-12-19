import { Bookmark, ChevronRight, Download, ExternalLink } from 'lucide-react';
import { DEC19_BADGE_LINKS, EVENT_ARC, PUBLIC_ORGANIZERS, VENUE_INFO } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';
import { CommunityLinks, VenueCheckIn, WhatComesNext } from './FestivalBlocks';

interface MoreViewProps {
  savedCount: number;
  onOpenPlan: () => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
  ) => void;
}

interface ArchiveEntry {
  title: string;
  note: string;
  view: ViewId;
  day?: EventDayId;
  subTab?: CodelabsSubTab;
}

const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    title: 'Dec 18 · Doomsday Buildathon schedule',
    note: 'Completed. Thank you to every finalist team and mentor.',
    view: 'schedule',
    day: 'dec18',
  },
  { title: 'Dec 18 · Doomsday Buildathon mentors', note: 'Mentor sessions in LT-04, LT-05 and LT-06', view: 'speakers', day: 'dec18' },
  { title: 'Dec 5 · Agents of Change: Buildathon schedule', note: 'Timetable and room guide', view: 'schedule', day: 'dec5' },
  { title: 'Dec 5 · Speakers, slides and repos', note: 'Session decks and starter repos', view: 'speakers', day: 'dec5' },
  { title: 'Codelabs and starter prompts', note: '51 codelabs, local starter prompts, facilitator decks', view: 'codelabs', subTab: 'start-here' },
  { title: 'Setup guide, brochures and cloud benefits', note: 'Handbooks, badges and Google Cloud benefits', view: 'guide' },
  { title: 'Cloud credits (Dec 7 to 15)', note: 'Closed. Kept for reference.', view: 'credits' },
];

const ROAD_TO_DEVFEST = EVENT_ARC.filter((m) => m.venue === 'Online');

export function MoreView({ savedCount, onOpenPlan, onNavigateView }: MoreViewProps) {
  return (
    <div className="fest-page">
      <div className="container">
        <h1 className="fest-h1">More</h1>
        <p className="fest-lead">Venue, community links, take-home links and past events.</p>

        {savedCount > 0 && (
          <button type="button" className="saved-plan-btn" onClick={onOpenPlan}>
            <Bookmark size={18} aria-hidden="true" />
            <span>My saved plan ({savedCount})</span>
            <ChevronRight size={18} aria-hidden="true" className="row-chevron" />
          </button>
        )}

        <VenueCheckIn headingId="more-venue-heading" />
        <CommunityLinks headingId="more-community-heading" />
        <WhatComesNext headingId="more-next-heading" />

        <section className="fest-section" aria-labelledby="more-takehome-heading">
          <h2 id="more-takehome-heading" className="fest-h2">
            Take home
          </h2>
          <ul className="link-list">
            <li>
              <a href={VENUE_INFO.dec19ScheduleBrochurePath} download="DevFest_Nepal_2026_Schedule_Brochure.png">
                <Download size={18} aria-hidden="true" />
                <span className="link-list-text">
                  <span className="link-list-title">Dec 19 schedule image</span>
                  <span className="link-list-note">PNG to save on your phone</span>
                </span>
              </a>
            </li>
            <li>
              <a href={VENUE_INFO.dec19SpeakersBrochurePath} download="DevFest_Nepal_2026_Speakers_Brochure.png">
                <Download size={18} aria-hidden="true" />
                <span className="link-list-text">
                  <span className="link-list-title">Dec 19 speakers image</span>
                  <span className="link-list-note">PNG to save on your phone</span>
                </span>
              </a>
            </li>
            {DEC19_BADGE_LINKS.map((b) => (
              <li key={b.url}>
                <a href={b.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={18} aria-hidden="true" />
                  <span className="link-list-text">
                    <span className="link-list-title">{b.label}</span>
                    <span className="link-list-note">{b.note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="fest-note">Badges need a personal @gmail.com account and a Google Developer Profile.</p>
        </section>

        <section className="fest-section" aria-labelledby="more-archive-heading">
          <h2 id="more-archive-heading" className="fest-h2">
            Past events &amp; resources
          </h2>
          <ul className="link-list">
            {ARCHIVE_ENTRIES.map((entry) => (
              <li key={entry.title}>
                <button
                  type="button"
                  onClick={() => onNavigateView(entry.view, entry.subTab, undefined, entry.day)}
                >
                  <span className="link-list-text">
                    <span className="link-list-title">{entry.title}</span>
                    <span className="link-list-note">{entry.note}</span>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" className="row-chevron" />
                </button>
              </li>
            ))}
            {ROAD_TO_DEVFEST.map((m) => {
              const link = m.links.find((l) => /recording/i.test(l.label)) ?? m.links[0];
              return (
                <li key={m.step}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    <span className="link-list-text">
                      <span className="link-list-title">
                        {m.date.replace(', 2026', '')} · {m.title.replace(' — ', ': ')}
                      </span>
                      <span className="link-list-note">{link.label}</span>
                    </span>
                    <ExternalLink size={18} aria-hidden="true" className="row-chevron" />
                  </a>
                </li>
              );
            })}
            {savedCount === 0 && (
              <li>
                <button type="button" onClick={onOpenPlan}>
                  <span className="link-list-text">
                    <span className="link-list-title">My saved plan</span>
                    <span className="link-list-note">Sessions and codelabs you saved on Dec 5 or Dec 18</span>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" className="row-chevron" />
                </button>
              </li>
            )}
          </ul>
        </section>

        <section className="fest-section" aria-labelledby="more-team-heading">
          <h2 id="more-team-heading" className="fest-h2">
            GDG Kathmandu organizers
          </h2>
          <ul className="organizer-list">
            {PUBLIC_ORGANIZERS.map((org) => (
              <li key={org.name}>
                <span className="organizer-name">{org.name}</span>
                <span className="organizer-role">{org.role}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
