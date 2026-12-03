export type RoleId = 'builder' | 'developer' | 'speaker' | 'organizer';

export type BuildZoneId = 'LT-04' | 'LT-05' | 'LT-06' | 'Brit Cafe' | 'Kumari Hall';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type DurationBucket = 'quick' | 'medium' | 'deep' | 'unlisted';

export interface RoleConfig {
  id: RoleId;
  label: string;
  shortDesc: string;
  heroTip: string;
  heroActionLabel: string;
  heroActionHref: string;
  secondaryActionLabel: string;
  secondaryActionHref: string;
  recommendationBanner: string;
  checklistFocus: string[];
  highlightedRooms: BuildZoneId[];
}

export interface ScheduleSession {
  id: string;
  room: BuildZoneId;
  zoneName: string;
  speaker?: string;
  title: string;
  audienceTag: 'Builder-friendly' | 'Developer' | 'All Participants';
  summary: string;
}

export interface ScheduleSlot {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  kind: 'ops' | 'keynote' | 'open-build' | 'breakout' | 'parallel-block' | 'lunch' | 'wrap' | 'submissions';
  highlightForRoles?: RoleId[];
  sessions?: ScheduleSession[];
  britCafeActive: boolean;
}

export interface SpeakerResource {
  label: string;
  url: string;
  kind: 'slides' | 'doc' | 'codelab' | 'demo' | 'console' | 'download';
}

export interface Speaker {
  id: string;
  sessionId: string;
  name: string;
  affiliation?: string;
  linkedinUrl: string;
  block: 'Block 1 (12:15–1:45 PM NPT)' | 'Block 2 (2:30–3:30 PM NPT)';
  room: 'LT-04' | 'LT-05' | 'LT-06';
  zoneName: string;
  topic: string;
  plainEnglishSummary: string;
  developerTakeaway: string;
  prerequisites: string;
  stampCriteria: string[];
  resourcesHeading?: string;
  resources?: SpeakerResource[];
  audienceFit: 'Builder-friendly + Developer' | 'Developer-focused';
}

export interface Codelab {
  id: string;
  title: string;
  description: string;
  url: string;
  zone: 'LT-04' | 'LT-05' | 'LT-06';
  zoneLabel: string;
  category: string;
  difficulty: Difficulty;
  durationDisplay: string;
  durationMinutes: number | null;
  durationBucket: DurationBucket;
  credits: boolean;
  builderFriendly: boolean;
  quickStartPick?: boolean;
}

export interface FacilitatorDeck {
  id: string;
  title: string;
  pairedLab: string;
  zone: 'LT-04' | 'LT-05' | 'LT-06';
  difficulty: Difficulty;
  durationDisplay: string;
  url: string;
}

export interface StarterPrompt {
  id: string;
  title: string;
  recommended?: boolean;
  targetFirstDemo: string;
  copyPrompt: string;
}

export interface BuilderRecipe {
  number: number;
  title: string;
  level: string;
  note?: string;
}

export interface GlossaryTerm {
  term: string;
  expansion: string;
  plainEnglish: string;
}

export interface EventMilestone {
  step: number;
  date: string;
  time?: string;
  title: string;
  venue: string;
  scale: string;
  scope: string;
  links: { label: string; url: string }[];
  isCurrentFocus?: boolean;
}

export interface PublicOrganizer {
  name: string;
  role: string;
}
