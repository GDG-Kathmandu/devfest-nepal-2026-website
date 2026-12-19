import type { EventDayId } from './types';

export type ViewId = 'overview' | 'schedule' | 'speakers' | 'more' | 'codelabs' | 'credits' | 'guide';

/** Top-level destinations shown in the nav: Today, Schedule, Speakers, Credits, More. */
export type NavSectionId = 'overview' | 'schedule' | 'speakers' | 'credits' | 'more';

export type CodelabsSubTab = 'start-here' | 'all' | 'prompts' | 'recipes-decks';

export const NAV_VIEWS: { id: NavSectionId; label: string }[] = [
  { id: 'overview', label: 'Today' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'credits', label: 'Credits' },
  { id: 'more', label: 'More' },
];

/**
 * Which nav item is highlighted. Archive pages (codelabs, guide, and
 * the Dec 18 / Dec 5 schedule and speakers) live under More.
 */
export function navSectionFor(view: ViewId, day: EventDayId): NavSectionId {
  if (view === 'overview') return 'overview';
  if (view === 'credits') return 'credits';
  if ((view === 'schedule' || view === 'speakers') && day === 'dec19') return view;
  return 'more';
}

/** True for pages that belong to "Past events & resources". */
export function isArchivePage(view: ViewId, day: EventDayId): boolean {
  if (view === 'codelabs' || view === 'guide') return true;
  return (view === 'schedule' || view === 'speakers') && day !== 'dec19';
}
