export type BuildZoneId = 'LT-04' | 'LT-05' | 'LT-06' | 'SR-07' | 'Brit Cafe' | 'Kumari Hall';

export type EventDayId = 'dec18' | 'dec19' | 'dec5';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type DurationBucket = 'quick' | 'medium' | 'deep' | 'unlisted';

export interface ScheduleSession {
  id: string;
  eventDay?: EventDayId;
  room: BuildZoneId;
  zoneName: string;
  speaker?: string;
  affiliation?: string;
  title: string;
  audienceTag: 'Builder-friendly' | 'Developer' | 'All Participants';
  summary: string;
}

export interface ScheduleSlot {
  id: string;
  time: string;
  /** 24h NPT HH:MM; when set the slot drives the live Now / Next display. */
  start?: string;
  end?: string;
  title: string;
  subtitle: string;
  room?: BuildZoneId;
  kind:
    | 'ops'
    | 'keynote'
    | 'open-build'
    | 'breakout'
    | 'parallel-block'
    | 'lunch'
    | 'wrap'
    | 'submissions'
    | 'partner'
    | 'demo'
    | 'talk'
    | 'break';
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
  eventDay: EventDayId;
  sessionId: string;
  name: string;
  affiliation?: string;
  linkedinUrl: string;
  block: string;
  slotTime?: string;
  room: 'LT-04' | 'LT-05' | 'LT-06' | 'SR-07' | 'Kumari Hall';
  zoneName: string;
  topic: string;
  plainEnglishSummary: string;
  developerTakeaway: string;
  prerequisites: string;
  setupChecklist?: string[];
  stampCriteria?: string[];
  resourcesHeading?: string;
  resources?: SpeakerResource[];
  audienceFit: 'Builder-friendly + Developer' | 'Developer-focused';
}

export interface Codelab {
  id: string;
  title: string;
  description: string;
  url: string;
  zone: 'LT-04' | 'LT-05' | 'SR-07';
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
  zone: 'LT-04' | 'LT-05' | 'SR-07';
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

export interface SponsorPartner {
  name: string;
  subtitle?: string;
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoTall?: boolean;
  url?: string;
  showGeminiMark?: boolean;
}

export interface SponsorTierGroup {
  id: string;
  tierLabel: string;
  scopeNote?: string;
  accent: 'amber' | 'blue' | 'red' | 'green';
  partners: SponsorPartner[];
}
