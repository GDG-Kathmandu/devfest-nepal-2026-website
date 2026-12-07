export type ViewId = 'overview' | 'schedule' | 'speakers' | 'codelabs' | 'credits' | 'guide';

export type CodelabsSubTab = 'start-here' | 'all' | 'prompts' | 'recipes-decks';

export const NAV_VIEWS: { id: ViewId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'codelabs', label: 'Codelabs' },
  { id: 'credits', label: 'Credits' },
  { id: 'guide', label: 'Guide & Badges' },
];
