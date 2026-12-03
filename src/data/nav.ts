export type ViewId = 'overview' | 'schedule' | 'speakers' | 'codelabs' | 'guide';

export type CodelabsSubTab = 'start-here' | 'all' | 'prompts' | 'recipes-decks';

export const NAV_VIEWS: { id: ViewId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'codelabs', label: 'Codelabs' },
  { id: 'guide', label: 'Guide & Badges' },
];
