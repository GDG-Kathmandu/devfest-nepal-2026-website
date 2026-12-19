import type {
  EventMilestone,
  PublicOrganizer,
  ScheduleSlot,
  Speaker,
  SponsorTierGroup,
} from './types';

export const VENUE_INFO = {
  name: 'Islington College',
  address: 'Kamal Margha, Kathmandu, Bagmati 44600',
  mapsUrl: 'https://maps.app.goo.gl/bBkUEZP6FciKaC7T8',
  gdgChapterUrl: 'https://gdg.community.dev/gdg-kathmandu/',
  dec5EventUrl:
    'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-agents-of-change-buildathon/',
  dec18EventUrl:
    'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-doomsday-buildathon-devfest-nepal-2026/',
  dec18RegistrationUrl: 'https://forms.gle/sdHXwnbeoUh9a2vM9',
  dec19EventUrl:
    'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-devfest-nepal-2026/',
  dec19RegistrationUrl: 'https://forms.gle/E8pidJNnysTVJfBc8',
  gdgSubmissionFormUrl: 'https://forms.gle/WFrJ8Xg5AsxaCte56',
  mlhEventUrl: 'https://events.mlh.com/events/15954-agent-of-change-buildathon-nepal',
  participantHandbookPath: './guides/Dec5_Buildathon_Participant_Handbook.pdf',
  speakerFormatGuidePath: './guides/Dec5_Buildathon_Speaker_Event_Format_Guide.pdf',
  simarGuidePath: './guides/SimarPreet_Function_Calling_Participant_Guide.pdf',
  aatizSlidesPath: './guides/AatizGhimire_MultiAgent_ADK_Ollama_Deck.pdf',
  cloudCreditsVideoPath: './guides/Claim_Cloud_Credits_and_Link_Antigravity.mp4',
  cloudCreditsPosterPath: './guides/cloud-credits-walkthrough-poster.jpg',
  cloudCreditsPrimaryUrl: 'https://g.dev/credits/gdg-kathmandu-agents-of-change-2026',
  cloudCreditsGuideUrl: 'https://g.dev/ai/usecloudcredits',
  dec18ScheduleBrochurePath: './brochures/Doomsday_Buildathon_Schedule_Brochure.png',
  dec18SpeakersBrochurePath: './brochures/Doomsday_Buildathon_Speakers_Brochure.png',
  dec19ScheduleBrochurePath: './brochures/DevFest_Nepal_2026_Schedule_Brochure.png',
  dec19SpeakersBrochurePath: './brochures/DevFest_Nepal_2026_Speakers_Brochure.png',
};

export const DEC18_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'd18-slot-reg',
    time: '11:30 AM – 12:00 PM',
    title: 'Registration & Company Space (Niural AI)',
    subtitle:
      'Arrive at Islington College for attendee check-in, badge pickup, and visit the Niural AI company space at Kumari Hall.',
    room: 'Kumari Hall',
    kind: 'ops',
    britCafeActive: false,
  },
  {
    id: 'd18-slot-intro',
    time: '12:00 – 12:30 PM',
    title: 'Introduction & Buildathon Results',
    subtitle:
      'Agents of Change highlight reel, community stats across Builders and Developers, and showcase kickoff in Kumari Hall.',
    room: 'Kumari Hall',
    kind: 'keynote',
    britCafeActive: false,
  },
  {
    id: 'd18-slot-demos',
    time: '12:30 – 1:30 PM',
    title: 'Live Project Demo Space',
    subtitle:
      'Five shortlisted Buildathon finalist teams present live demos on stage (10 minutes each) in Kumari Hall.',
    room: 'Kumari Hall',
    kind: 'demo',
    britCafeActive: false,
  },
  {
    id: 'd18-slot-lunch',
    time: '1:30 – 2:30 PM',
    title: 'Lunch Break & Community Group Photo',
    subtitle:
      'Refuel and gather in Kumari Hall for the official Doomsday Buildathon community group photo before the afternoon mentor tracks.',
    room: 'Kumari Hall',
    kind: 'lunch',
    britCafeActive: false,
  },
  {
    id: 'd18-slot-block1',
    time: '2:30 – 3:30 PM',
    title: 'Parallel Mentor Sessions — Block 1 (45m + 15m Q&A)',
    subtitle:
      'Three concurrent hands-on sessions across LT-04, LT-05, and LT-06 on WebMCP, production Google ADK agents, and Lyzr Studio.',
    kind: 'parallel-block',
    britCafeActive: false,
    sessions: [
      {
        id: 'd18-b1-lt04',
        eventDay: 'dec18',
        room: 'LT-04',
        zoneName: 'Agentic Web & ADK',
        speaker: 'Sanket Bisne',
        affiliation: 'Sr. Enterprise AI & Cloud Engineer @ Motive | GDE in Cloud',
        title: 'The Agent-Ready Web: Building Browser-Native AI Agents with WebMCP & Google ADK',
        audienceTag: 'Developer',
        summary:
          'Expose structured web actions via WebMCP and connect browser-native workflows to Google ADK agents with clean tool contracts.',
      },
      {
        id: 'd18-b1-lt05',
        eventDay: 'dec18',
        room: 'LT-05',
        zoneName: 'Production AI & ADK',
        speaker: 'Geeta Kakrani',
        affiliation: 'Corporate AI Trainer & Technical Speaker | Google Developer Expert (AI/ML)',
        title: 'Building a Production-Ready AI Business Analyst with Google ADK',
        audienceTag: 'Developer',
        summary:
          'Design reliable analytical workflows with Google ADK — structured reasoning, tool orchestration, validation, and production readiness.',
      },
      {
        id: 'd18-b1-lt06',
        eventDay: 'dec18',
        room: 'LT-06',
        zoneName: 'Multi-Agent Systems',
        speaker: 'Tarun R. Jain',
        affiliation: 'AI & Product @ Lyzr AI | YouTube @AIwithTarun | GDE in AI',
        title: 'Build Multi-Agent System with Lyzr Studio using Gemini',
        audienceTag: 'Builder-friendly',
        summary:
          'Compose collaborating multi-agent workflows visually and programmatically in Lyzr Studio powered by current Gemini models.',
      },
    ],
  },
  {
    id: 'd18-slot-break',
    time: '3:30 – 3:45 PM',
    title: 'Short Break & Room Transition',
    subtitle:
      '15-minute break to switch rooms between Block 1 and Block 2 workshops.',
    kind: 'break',
    britCafeActive: false,
  },
  {
    id: 'd18-slot-block2',
    time: '3:45 – 4:45 PM',
    title: 'Parallel Mentor Sessions — Block 2 (45m + 15m Q&A)',
    subtitle:
      'Hands-on afternoon workshops across LT-04, LT-05, and LT-06 — check laptop & Gemma 4 E2B / Colab setup ahead of time.',
    kind: 'parallel-block',
    britCafeActive: false,
    sessions: [
      {
        id: 'd18-b2-lt04',
        eventDay: 'dec18',
        room: 'LT-04',
        zoneName: 'Local AI & Cost-Aware Agents',
        speaker: 'Dhiraj Khanal',
        affiliation: 'Head of Applied AI, Niural AI',
        title: 'Building AI Agents When Every Cent Counts',
        audienceTag: 'Developer',
        summary:
          'Run Google Gemma 4 E2B locally via Ollama (or use the included offline replay option) and learn engineering techniques that help smaller models match larger ones at low inference cost.',
      },
      {
        id: 'd18-b2-lt05',
        eventDay: 'dec18',
        room: 'LT-05',
        zoneName: 'Multi-Platform Flutter & AI',
        speaker: 'Damodar Lohani',
        affiliation: 'Platform Engineer @Appwrite | GDE in Flutter',
        title: 'Building Multi-Platform Apps at Warp Speed with Flutter & Google Antigravity',
        audienceTag: 'Developer',
        summary:
          'Accelerate cross-platform Flutter app architecture and iteration workflows using Google Antigravity and Appwrite.',
      },
      {
        id: 'd18-b2-lt06',
        eventDay: 'dec18',
        room: 'LT-06',
        zoneName: 'Custom Embeddings & NLP',
        speaker: 'Rupak Raj Ghimire',
        affiliation: 'PhD Scholar, Information & Language Processing Research Lab, KU',
        title: 'Beyond the LLM Hype: Why and How to Build Your Own Embedding Models',
        audienceTag: 'Developer',
        summary:
          'Understand when off-the-shelf embeddings fall short and train custom domain embeddings step by step in Google Colab.',
      },
    ],
  },
  {
    id: 'd18-slot-closing',
    time: '4:45 – 5:00 PM',
    title: 'Townhall, Games & Closing Pizza Party',
    subtitle:
      'Gather back in Kumari Hall for the community townhall, games, and the closing pizza party.',
    room: 'Kumari Hall',
    kind: 'wrap',
    britCafeActive: false,
  },
];

/**
 * Community links from the Dec 19 stage slideshow ("Where to Find Us").
 * Discord and GDG Community URLs are exact; Instagram, LinkedIn, Facebook and X
 * URLs are built from the handles printed on the slide.
 */
export const COMMUNITY_LINKS: { id: string; label: string; handle: string; url: string }[] = [
  { id: 'gdg', label: 'GDG Community', handle: 'gdg.community.dev/gdg-kathmandu', url: VENUE_INFO.gdgChapterUrl },
  { id: 'discord', label: 'Discord', handle: 'discord.gg/QgmVbeUSJE', url: 'https://discord.gg/QgmVbeUSJE' },
  { id: 'instagram', label: 'Instagram', handle: '@gdg.kathmandu', url: 'https://www.instagram.com/gdg.kathmandu/' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'company/gdg-kathmandu', url: 'https://www.linkedin.com/company/gdg-kathmandu/' },
  { id: 'facebook', label: 'Facebook', handle: 'fb.com/gdg.kathmandu', url: 'https://www.facebook.com/gdg.kathmandu' },
  { id: 'x', label: 'X (Twitter)', handle: '@gdgkathmandu', url: 'https://x.com/gdgkathmandu' },
];

/** Badge and handbook links from the slideshow "Scan, Claim Badges" slide. */
export const DEC19_BADGE_LINKS: { label: string; note: string; url: string }[] = [
  { label: 'DevFest 2026 Attendee Badge', note: 'goo.gle/devfest26-attendee', url: 'https://goo.gle/devfest26-attendee' },
  { label: 'Builder Member Badge (#AIBuilders)', note: 'goo.gle/builders', url: 'https://goo.gle/builders' },
  { label: 'Vibe Coding Handbook', note: 'g.dev/ai/vibecode-np', url: 'https://g.dev/ai/vibecode-np' },
];

export const DEC19_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'd19-slot-reg',
    time: '10:00 – 10:45 AM',
    start: '10:00',
    end: '10:45',
    title: 'Registration & Check-In',
    subtitle:
      'Doors open at Kumari Hall, Islington College. Complete attendee check-in and grab seats before the opening keynote.',
    room: 'Kumari Hall',
    kind: 'ops',
    britCafeActive: false,
  },
  {
    id: 'd19-slot-keynote',
    time: '10:45 – 11:00 AM',
    start: '10:45',
    end: '11:00',
    title: 'Keynote & GDG Kathmandu Introduction',
    subtitle:
      'Welcome address, GDG Kathmandu 2026 recap, and kickoff for Main Conference Day.',
    room: 'Kumari Hall',
    kind: 'keynote',
    britCafeActive: false,
  },
  {
    id: 'd19-slot-niural',
    time: '11:00 – 11:30 AM',
    start: '11:00',
    end: '11:30',
    title: 'Niural AI — Roshan Lama',
    subtitle: 'Featured Partner Session (30 mins) on stage in Kumari Hall.',
    room: 'Kumari Hall',
    kind: 'partner',
    britCafeActive: false,
  },
  {
    id: 'd19-slot-damian',
    time: '11:30 AM – 12:00 PM',
    start: '11:30',
    end: '12:00',
    title: 'Main Stage Talk #1',
    subtitle: 'Kumari Hall · Main Conference Track',
    room: 'Kumari Hall',
    kind: 'talk',
    britCafeActive: false,
    sessions: [
      {
        id: 'd19-damian',
        eventDay: 'dec19',
        room: 'Kumari Hall',
        zoneName: 'Main Stage · Web & AI',
        speaker: 'Damián Siré',
        affiliation: 'Senior Frontend Engineer | GDE in Angular | Angular · TypeScript · AI agents',
        title: 'Building an AI-Powered Game Engine for the Web',
        audienceTag: 'All Participants',
        summary:
          'Architect browser-based interactive game loops and dynamic AI-driven mechanics for modern web applications.',
      },
    ],
  },
  {
    id: 'd19-slot-arindam',
    time: '12:00 – 12:30 PM',
    start: '12:00',
    end: '12:30',
    title: 'Main Stage Talk #2',
    subtitle: 'Kumari Hall · Main Conference Track',
    room: 'Kumari Hall',
    kind: 'talk',
    britCafeActive: false,
    sessions: [
      {
        id: 'd19-arindam',
        eventDay: 'dec19',
        room: 'Kumari Hall',
        zoneName: 'Main Stage · Agentic AI',
        speaker: 'Arindam Majumder',
        affiliation: 'Co-Founder @ Studio1 | Scaling Developer-Focused Growth',
        title: 'Fix the Harness, Not the Model: Self-Improving Agents with Harness²',
        audienceTag: 'All Participants',
        summary:
          'Why evaluation harnesses, feedback loops, and structured execution matter more than swapping base models when scaling reliable agents.',
      },
    ],
  },
  {
    id: 'd19-slot-jitendra',
    time: '12:30 – 1:00 PM',
    start: '12:30',
    end: '13:00',
    title: 'Main Stage Talk #3',
    subtitle: 'Kumari Hall · Main Conference Track',
    room: 'Kumari Hall',
    kind: 'talk',
    britCafeActive: false,
    sessions: [
      {
        id: 'd19-jitendra',
        eventDay: 'dec19',
        room: 'Kumari Hall',
        zoneName: 'Main Stage · Agentic SDLC',
        speaker: 'Jitendra Gupta',
        affiliation: 'AI Platform Engineering | Agentic AI | Enterprise AI Transformation | GDE | FinOps Evangelist',
        title: 'Engineering the Agentic SDLC: Specs, Skills & MCP with Antigravity CLI',
        audienceTag: 'All Participants',
        summary:
          'Bridge specifications, reusable SKILL modules, and Model Context Protocol (MCP) connectors in software delivery with Antigravity CLI.',
      },
    ],
  },
  {
    id: 'd19-slot-lunch',
    time: '1:00 – 2:30 PM',
    start: '13:00',
    end: '14:30',
    title: 'Community Group Photo & Lunch Break',
    subtitle:
      'Official DevFest Nepal 2026 Photo Session at 1:00 PM sharp, followed by Lunch Break & hall networking until 2:30 PM.',
    room: 'Kumari Hall',
    kind: 'lunch',
    britCafeActive: false,
  },
  {
    id: 'd19-slot-abhishek',
    time: '2:30 – 3:00 PM',
    start: '14:30',
    end: '15:00',
    title: 'Main Stage Talk #4',
    subtitle: 'Kumari Hall · Main Conference Track',
    room: 'Kumari Hall',
    kind: 'talk',
    britCafeActive: false,
    sessions: [
      {
        id: 'd19-abhishek',
        eventDay: 'dec19',
        room: 'Kumari Hall',
        zoneName: 'Main Stage · Google Cloud',
        speaker: 'Abhishek Sharma',
        affiliation: 'Engineering@Searce Inc | GDE - Cloud',
        title:
          'Accelerating Enterprise Development: Building an Intelligent Self-Service Platform on Google Cloud with Google AI & Cloud Native',
        audienceTag: 'All Participants',
        summary:
          'Combine Cloud Native architecture with Google AI to deliver internal self-service developer platforms with strong governance.',
      },
    ],
  },
  {
    id: 'd19-slot-senthil',
    time: '3:00 – 3:30 PM',
    start: '15:00',
    end: '15:30',
    title: 'Main Stage Talk #5',
    subtitle: 'Kumari Hall · Main Conference Track',
    room: 'Kumari Hall',
    kind: 'talk',
    britCafeActive: false,
    sessions: [
      {
        id: 'd19-senthil',
        eventDay: 'dec19',
        room: 'Kumari Hall',
        zoneName: 'Main Stage · Applied Google AI',
        speaker: 'Senthil Kumar',
        affiliation: 'Kairos Fellow | Entrepreneur | Speaker | Technology Explorer | Mentor',
        title: 'From "Waaah" to "Why": How I Built a Baby Cry Translator with Google AI',
        audienceTag: 'All Participants',
        summary:
          'Story, multimodal audio dataset learnings, and practical engineering behind translating infant cries into actionable signals using Google AI.',
      },
    ],
  },
  {
    id: 'd19-slot-kshitiz',
    time: '3:30 – 4:00 PM',
    start: '15:30',
    end: '16:00',
    title: 'Main Stage Talk #6',
    subtitle: 'Kumari Hall · Main Conference Track',
    room: 'Kumari Hall',
    kind: 'talk',
    britCafeActive: false,
    sessions: [
      {
        id: 'd19-kshitiz',
        eventDay: 'dec19',
        room: 'Kumari Hall',
        zoneName: 'Main Stage · Sub-Agent Swarms',
        speaker: 'Kshitiz Rimal',
        affiliation: 'AI Strategist & Policy Advisor. GDE in AI/ML. Founder @ Next AI',
        title: 'Living Code, Living Knowledge: Sub-Agent Swarms with Antigravity SDK & Gemini',
        audienceTag: 'All Participants',
        summary:
          'Coordinate persistent knowledge bases and specialized sub-agent swarms using Antigravity SDK and Gemini models.',
      },
    ],
  },
  {
    id: 'd19-slot-closing',
    time: '4:00 – 4:30 PM',
    start: '16:00',
    end: '16:30',
    title: 'Closing Remarks & a Surprise',
    subtitle:
      'Closing remarks, a special community surprise, and introduction to 30 Days of Building (Jan 2027).',
    room: 'Kumari Hall',
    kind: 'wrap',
    britCafeActive: false,
  },
];

export const DEC5_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'slot-huddle',
    time: '8:00 – 9:00 AM',
    title: 'Team Huddle & Venue Prep',
    subtitle:
      'Pre-opening volunteer prep across Kumari Hall, LT-04, LT-05, SR-07, and Brit Cafe. General participants arrive at 9:00 AM.',
    kind: 'ops',
    britCafeActive: false,
  },
  {
    id: 'slot-registration',
    time: '9:00 – 10:00 AM',
    title: 'Participant Check-In & Registration',
    subtitle:
      'Arrive at Islington College for badge check-in, wristbands, Builder Passports, and personal @gmail.com verification before heading to Kumari Hall.',
    kind: 'ops',
    britCafeActive: false,
  },
  {
    id: 'slot-kickoff',
    time: '10:00 – 10:30 AM',
    title: 'Buildathon Introduction & Format Explanation',
    subtitle: 'Opening orientation, Builder Passport overview, and zone walkthrough',
    kind: 'keynote',
    britCafeActive: false,
  },
  {
    id: 'slot-ideation',
    time: '10:30 AM – 12:00 PM',
    title: 'Ideation & Building Sprint Begins',
    subtitle: 'Pick a local prompt, a 15-min Start Here codelab, or your own project idea',
    kind: 'open-build',
    britCafeActive: true,
  },
  {
    id: 'slot-breakout',
    time: '12:00 – 12:15 PM',
    title: 'Breakout to Build Zones',
    subtitle: 'Move into LT-04, LT-05, SR-07, or stay in Brit Cafe Builder Zone',
    kind: 'breakout',
    britCafeActive: true,
  },
  {
    id: 'slot-block1',
    time: '12:15 – 1:45 PM',
    title: 'Parallel Session Block 1 (90 min)',
    subtitle: 'Three technical sessions run concurrently while Brit Cafe stays open for hands-on help',
    kind: 'parallel-block',
    britCafeActive: true,
    sessions: [
      {
        id: 'b1-lt04',
        eventDay: 'dec5',
        room: 'LT-04',
        zoneName: 'Agentic AI & Developer Tooling',
        speaker: 'Siman Giri',
        title: 'From Next Token to Real Action: What Agents Are and How They Work',
        audienceTag: 'Builder-friendly',
        summary:
          'Demystifies single-agent loops—brain, tools & MCP, memory, guardrails, and observability—with a live agent behavior demo.',
      },
      {
        id: 'b1-lt05',
        eventDay: 'dec5',
        room: 'LT-05',
        zoneName: 'AI on Cloud & Product Engineering',
        speaker: 'Vo Tu Duc',
        title: 'Deploying Your First Production RAG Agent with Google ADK & Cloud Run',
        audienceTag: 'Developer',
        summary:
          'Build and deploy the AI Barista RAG agent across Streamlit, Google ADK, Vertex AI Gemini, and Cloud Run with production IAM.',
      },
      {
        id: 'b1-sr07',
        eventDay: 'dec5',
        room: 'SR-07',
        zoneName: 'Web, Mobile & Applied AI',
        speaker: 'Akansha Jain',
        title: 'Build an AI Agent That Lives on Your Phone',
        audienceTag: 'Developer',
        summary:
          'Guided Flutter codelab (~30 min core path) using on-device Gemma in airplane mode to scan receipts and track expenses.',
      },
    ],
  },
  {
    id: 'slot-lunch',
    time: '1:45 – 2:30 PM',
    title: 'Lunch Break & 2:00 PM Group Photo',
    subtitle: 'Refuel and gather at 2:00 PM sharp for the official Buildathon group photo',
    kind: 'lunch',
    britCafeActive: true,
  },
  {
    id: 'slot-block2',
    time: '2:30 – 3:30 PM',
    title: 'Parallel Session Block 2 (60 min)',
    subtitle: 'Three afternoon build tracks while Brit Cafe continues uninterrupted',
    kind: 'parallel-block',
    britCafeActive: true,
    sessions: [
      {
        id: 'b2-lt04',
        eventDay: 'dec5',
        room: 'LT-04',
        zoneName: 'Agentic AI & Developer Tooling',
        speaker: 'Aatiz Ghimire',
        title: 'Multi-Agent Systems with Google ADK & Ollama: Theory and Practice',
        audienceTag: 'Developer',
        summary:
          'Understand what turns an LLM into an agent (Model + Tools + Loop), compare Ollama, vLLM, and hosted APIs, and build cooperating Google ADK agents with Gemma, Llama 3, or Qwen 3.',
      },
      {
        id: 'b2-lt05',
        eventDay: 'dec5',
        room: 'LT-05',
        zoneName: 'AI on Cloud & Product Engineering',
        speaker: 'Rashika Karki',
        title: "The art of building software that didn't exist yesterday using Gemini",
        audienceTag: 'Builder-friendly',
        summary:
          'Architect agentic workflows with reusable instruction folders (SKILL.md), tool execution, and multi-agent verification to ship faster.',
      },
      {
        id: 'b2-sr07',
        eventDay: 'dec5',
        room: 'SR-07',
        zoneName: 'Web, Mobile & Applied AI',
        speaker: 'Simar Preet Singh',
        title: "Function Calling with Gemini: Let Your App's Features Become Tools",
        audienceTag: 'Builder-friendly',
        summary:
          'Put an AI agent inside Hisaab (हिसाब) on your own phone—no coding required in Track A (phone only), optional TypeScript track on laptop (Track B), or offline phone mode (Track C).',
      },
    ],
  },
  {
    id: 'slot-networking',
    time: '3:30 – 4:45 PM',
    title: 'Builder Zone Sprint, Passport Stamps & Networking',
    subtitle: 'Polish demos, integrate features, collect Builder Passport stamps, and connect with mentors',
    kind: 'open-build',
    britCafeActive: true,
  },
  {
    id: 'slot-wrap-build',
    time: '4:45 – 5:00 PM',
    title: 'Wrap Up Building Time',
    subtitle: 'Save repos, capture screenshots/live URLs, and close out active work in Brit Cafe',
    kind: 'wrap',
    britCafeActive: false,
  },
  {
    id: 'slot-wrapup',
    time: '5:00 – 6:00 PM',
    title: 'Closing Wrap-Up & Teardown',
    subtitle: 'Final announcements, submission support, and official badge check-in reminders',
    kind: 'wrap',
    britCafeActive: false,
  },
  {
    id: 'slot-submissions',
    time: '6:00 – 8:00 PM',
    title: 'Post-Event Submissions & 10-Day Continuation',
    subtitle:
      'MLH Hack Day submission closes at 8:00 PM NPT sharp (MLH OrganizerHQ); GDG 10-day window opens ($5/day Cloud credits Dec 7–15)',
    kind: 'submissions',
    britCafeActive: false,
  },
];

export const DEC18_SPEAKERS: Speaker[] = [
  {
    id: 'sanket-bisne',
    eventDay: 'dec18',
    sessionId: 'd18-b1-lt04',
    name: 'Sanket Bisne',
    affiliation: 'Sr. Enterprise AI & Cloud Engineer @ Motive | GDE in Cloud',
    linkedinUrl: 'https://www.linkedin.com/in/sanketbisne/',
    block: 'Session Block 1 (2:30–3:30 PM NPT)',
    slotTime: '2:30 – 3:30 PM NPT',
    room: 'LT-04',
    zoneName: 'Agentic Web & ADK',
    topic: 'The Agent-Ready Web: Building Browser-Native AI Agents with WebMCP & Google ADK',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Turn modern web apps into clean, agent-ready surfaces using WebMCP and Google ADK so browser agents interact with real structured tools rather than fragile DOM scraping.',
    developerTakeaway:
      'Walks through browser-native tool declarations with WebMCP, wiring tool schemas into Google ADK agents, and handling state and permission boundaries in web workflows.',
    prerequisites: 'Bring a laptop with Chrome and basic web/JavaScript or Python familiarity.',
  },
  {
    id: 'geeta-kakrani',
    eventDay: 'dec18',
    sessionId: 'd18-b1-lt05',
    name: 'Geeta Kakrani',
    affiliation: 'Corporate AI Trainer & Technical Speaker | Google Developer Expert (AI/ML)',
    linkedinUrl: 'https://www.linkedin.com/in/geetakakrani/',
    block: 'Session Block 1 (2:30–3:30 PM NPT)',
    slotTime: '2:30 – 3:30 PM NPT',
    room: 'LT-05',
    zoneName: 'Production AI & ADK',
    topic: 'Building a Production-Ready AI Business Analyst with Google ADK',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Design an AI Business Analyst agent with Google ADK that moves beyond toy notebooks into reliable, structured analytical workflows.',
    developerTakeaway:
      'Covers multi-step tool orchestration, data querying contracts, guardrails against hallucinated metrics, and production deployment patterns with Google ADK.',
    prerequisites: 'Basic Python familiarity and a laptop to follow along with Google ADK workflows.',
  },
  {
    id: 'tarun-r-jain',
    eventDay: 'dec18',
    sessionId: 'd18-b1-lt06',
    name: 'Tarun R. Jain',
    affiliation: 'AI & Product @ Lyzr AI | YouTube @AIwithTarun | GDE in AI',
    linkedinUrl: 'https://www.linkedin.com/in/jaintarun75/',
    block: 'Session Block 1 (2:30–3:30 PM NPT)',
    slotTime: '2:30 – 3:30 PM NPT',
    room: 'LT-06',
    zoneName: 'Multi-Agent Systems',
    topic: 'Build Multi-Agent System with Lyzr Studio using Gemini',
    audienceFit: 'Builder-friendly + Developer',
    plainEnglishSummary:
      'Assemble cooperating AI agents — research, synthesis, and execution — in Lyzr Studio backed by current Gemini models.',
    developerTakeaway:
      'Demonstrates agent role decomposition, memory sharing, tool handoffs, and pinning current Gemini 4 / Gemini 3.8 Flash model IDs in Lyzr Studio.',
    prerequisites: 'Laptop with a modern web browser; accessible to both Builders and Developers.',
  },
  {
    id: 'dhiraj-khanal',
    eventDay: 'dec18',
    sessionId: 'd18-b2-lt04',
    name: 'Dhiraj Khanal',
    affiliation: 'Head of Applied AI, Niural AI',
    linkedinUrl: 'https://www.linkedin.com/in/dhiraj-khanal/',
    block: 'Session Block 2 (3:45–4:45 PM NPT)',
    slotTime: '3:45 – 4:45 PM NPT',
    room: 'LT-04',
    zoneName: 'Local AI & Cost-Aware Agents',
    topic: 'Building AI Agents When Every Cent Counts',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      "Explore how to build reliable AI agents while keeping inference costs low — working with Google's Gemma running locally on your laptop and seeing how engineering improvements around a model help a smaller model match a larger one on the same tasks.",
    developerTakeaway:
      'Hands-on workshop with source code and materials publicly available on GitHub. Features local Gemma 4 E2B execution via Ollama plus an offline replay option for lower-spec laptops — zero paid accounts or API keys required.',
    prerequisites:
      '8 GB RAM+, ~6 GB free disk space, Python 3.9+, Ollama, a web browser, and Gemma 4 E2B (4.6 GB download). Offline replay option included for less powerful laptops — no paid accounts or API keys required.',
    setupChecklist: [
      '8 GB RAM or more',
      'Approximately 6 GB of free disk space',
      'Python 3.9+, Ollama, and a web browser',
      'Gemma 4 E2B (4.6 GB model download)',
      'Offline replay option included for lower-spec laptops — no paid accounts or API keys required',
    ],
  },
  {
    id: 'damodar-lohani',
    eventDay: 'dec18',
    sessionId: 'd18-b2-lt05',
    name: 'Damodar Lohani',
    affiliation: 'Platform Engineer @Appwrite | GDE in Flutter',
    linkedinUrl: 'https://www.linkedin.com/in/lohanidamodar/',
    block: 'Session Block 2 (3:45–4:45 PM NPT)',
    slotTime: '3:45 – 4:45 PM NPT',
    room: 'LT-05',
    zoneName: 'Multi-Platform Flutter & AI',
    topic: 'Building Multi-Platform Apps at Warp Speed with Flutter & Google Antigravity',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Ship cross-platform Flutter apps faster by pairing agentic workflows in Google Antigravity with backend services.',
    developerTakeaway:
      'Covers rapid UI/state scaffolding, multi-target Flutter structure, and integrating backend auth/data workflows with Google Antigravity.',
    prerequisites: 'Laptop with Flutter SDK installed (or ready to follow live architecture walkthrough).',
  },
  {
    id: 'rupak-raj-ghimire',
    eventDay: 'dec18',
    sessionId: 'd18-b2-lt06',
    name: 'Rupak Raj Ghimire',
    affiliation: 'PhD Scholar, Information & Language Processing Research Lab, KU',
    linkedinUrl: 'https://www.linkedin.com/in/rughimire/',
    block: 'Session Block 2 (3:45–4:45 PM NPT)',
    slotTime: '3:45 – 4:45 PM NPT',
    room: 'LT-06',
    zoneName: 'Custom Embeddings & NLP',
    topic: 'Beyond the LLM Hype: Why and How to Build Your Own Embedding Models',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Understand when generic embeddings miss local or domain nuances and walk through training your own specialized embedding model.',
    developerTakeaway:
      'Hands-on Colab notebook covering contrastive training pairs, domain retrieval benchmarks, and lightweight fine-tuning vs. off-the-shelf vectors.',
    prerequisites:
      'Basic Python and Pandas familiarity, plus a laptop and Google account for Google Colab.',
    setupChecklist: [
      'Basic Python & Pandas familiarity',
      'Laptop with a web browser',
      'Google account ready for Google Colab',
    ],
  },
];

export const DEC19_SPEAKERS: Speaker[] = [
  {
    id: 'damian-sire',
    eventDay: 'dec19',
    sessionId: 'd19-damian',
    name: 'Damián Siré',
    affiliation: 'Senior Frontend Engineer | GDE in Angular | Angular · TypeScript · AI agents',
    linkedinUrl: 'https://www.linkedin.com/in/damiansire',
    block: '11:30 AM – 12:00 PM NPT',
    slotTime: '11:30 AM – 12:00 PM NPT',
    room: 'Kumari Hall',
    zoneName: 'Main Stage · Web & AI',
    topic: 'Building an AI-Powered Game Engine for the Web',
    audienceFit: 'Builder-friendly + Developer',
    plainEnglishSummary:
      'See how modern web APIs, TypeScript, and AI agents come together to power interactive game worlds and adaptive mechanics directly in the browser.',
    developerTakeaway:
      'Explores real-time browser rendering loops, structured agent state updates without frame drops, and TypeScript architecture for AI-driven web experiences.',
    prerequisites: 'Main Conference Stage (Kumari Hall) — no prior setup required.',
  },
  {
    id: 'arindam-majumder',
    eventDay: 'dec19',
    sessionId: 'd19-arindam',
    name: 'Arindam Majumder',
    affiliation: 'Co-Founder @ Studio1 | Scaling Developer-Focused Growth',
    linkedinUrl: 'https://www.linkedin.com/in/arindam2004/',
    block: '12:00 – 12:30 PM NPT',
    slotTime: '12:00 – 12:30 PM NPT',
    room: 'Kumari Hall',
    zoneName: 'Main Stage · Agentic AI',
    topic: 'Fix the Harness, Not the Model: Self-Improving Agents with Harness²',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Learn why upgrading the evaluation harness and retry feedback loop around your AI agent often beats switching to a bigger model.',
    developerTakeaway:
      'Breaks down Harness² patterns: automated failure capture, deterministic verifier loops, and self-improving prompt/tool harnesses for production AI.',
    prerequisites: 'Main Conference Stage (Kumari Hall) — no prior setup required.',
  },
  {
    id: 'jitendra-gupta',
    eventDay: 'dec19',
    sessionId: 'd19-jitendra',
    name: 'Jitendra Gupta',
    affiliation: 'AI Platform Engineering | Agentic AI | Enterprise AI Transformation | GDE | FinOps Evangelist',
    linkedinUrl: 'https://www.linkedin.com/in/jitu028/',
    block: '12:30 – 1:00 PM NPT',
    slotTime: '12:30 – 1:00 PM NPT',
    room: 'Kumari Hall',
    zoneName: 'Main Stage · Agentic SDLC',
    topic: 'Engineering the Agentic SDLC: Specs, Skills & MCP with Antigravity CLI',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Discover how teams structure specs, reusable instruction skills, and MCP tool integrations so coding agents ship reliable software end to end.',
    developerTakeaway:
      'Demonstrates specification-driven engineering, portable SKILL playbooks, and Model Context Protocol workflows powered by Antigravity CLI.',
    prerequisites: 'Main Conference Stage (Kumari Hall) — no prior setup required.',
  },
  {
    id: 'abhishek-sharma',
    eventDay: 'dec19',
    sessionId: 'd19-abhishek',
    name: 'Abhishek Sharma',
    affiliation: 'Engineering@Searce Inc | GDE - Cloud',
    linkedinUrl: 'https://www.linkedin.com/in/acloudpotato/',
    block: '2:30 – 3:00 PM NPT',
    slotTime: '2:30 – 3:00 PM NPT',
    room: 'Kumari Hall',
    zoneName: 'Main Stage · Google Cloud',
    topic:
      'Accelerating Enterprise Development: Building an Intelligent Self-Service Platform on Google Cloud with Google AI & Cloud Native',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Explore how internal developer platforms on Google Cloud pair Cloud Native tooling with Google AI so engineering teams ship safely at scale.',
    developerTakeaway:
      'Walks through golden-path provisioning, automated guardrails, IAM boundaries, and conversational self-service workflows on Google Cloud.',
    prerequisites: 'Main Conference Stage (Kumari Hall) — no prior setup required.',
  },
  {
    id: 'senthil-kumar',
    eventDay: 'dec19',
    sessionId: 'd19-senthil',
    name: 'Senthil Kumar',
    affiliation: 'Kairos Fellow | Entrepreneur | Speaker | Technology Explorer | Mentor',
    linkedinUrl: 'https://in.linkedin.com/in/senthilkumar-murugesan',
    block: '3:00 – 3:30 PM NPT',
    slotTime: '3:00 – 3:30 PM NPT',
    room: 'Kumari Hall',
    zoneName: 'Main Stage · Applied Google AI',
    topic: 'From "Waaah" to "Why": How I Built a Baby Cry Translator with Google AI',
    audienceFit: 'Builder-friendly + Developer',
    plainEnglishSummary:
      'An inspiring build story showing how real-world audio signals, empathy, and Google AI come together to solve a human problem for parents.',
    developerTakeaway:
      'Covers multimodal audio feature extraction, labeling real-world datasets, confidence thresholds, and shipping practical consumer AI interfaces.',
    prerequisites: 'Main Conference Stage (Kumari Hall) — welcoming to both Builders & Developers.',
  },
  {
    id: 'kshitiz-rimal',
    eventDay: 'dec19',
    sessionId: 'd19-kshitiz',
    name: 'Kshitiz Rimal',
    affiliation: 'AI Strategist & Policy Advisor. GDE in AI/ML. Founder @ Next AI',
    linkedinUrl: 'https://www.linkedin.com/in/kshitiz-rimal/',
    block: '3:30 – 4:00 PM NPT',
    slotTime: '3:30 – 4:00 PM NPT',
    room: 'Kumari Hall',
    zoneName: 'Main Stage · Sub-Agent Swarms',
    topic: 'Living Code, Living Knowledge: Sub-Agent Swarms with Antigravity SDK & Gemini',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Explore how specialized AI sub-agents work together as a swarm to keep both codebases and technical documentation continuously aligned.',
    developerTakeaway:
      'Architectural deep dive into orchestrating parallel sub-agent swarms, shared context memory, and verification loops with Antigravity SDK & Gemini.',
    prerequisites: 'Main Conference Stage (Kumari Hall) — no prior setup required.',
  },
];

export const CONFIRMED_SPEAKERS: Speaker[] = [
  {
    id: 'siman-giri',
    eventDay: 'dec5',
    sessionId: 'b1-lt04',
    name: 'Siman Giri',
    linkedinUrl: 'https://www.linkedin.com/in/siman-giri-24b9739a/',
    block: 'Block 1 (12:15–1:45 PM NPT)',
    room: 'LT-04',
    zoneName: 'Agentic AI & Developer Tooling',
    topic: 'From Next Token to Real Action: What Agents Are and How They Work',
    audienceFit: 'Builder-friendly + Developer',
    plainEnglishSummary:
      'A clear, framework-free mental map of how a regular text-predicting AI becomes an agent that plans, uses tools safely, remembers context, and finishes real tasks.',
    developerTakeaway:
      'Covers brain, loop, tools & MCP, short- vs. long-term context management, guardrails, observability, and a live single-agent loop demonstration showing failure modes and state verification.',
    prerequisites: 'No specialized frameworks required — great starting session for both Builders and Developers.',
    stampCriteria: [
      'Understand the core single-agent loop (plan → tool call → verify state) and observe where naive agent assumptions break down.',
    ],
  },
  {
    id: 'vo-tu-duc',
    eventDay: 'dec5',
    sessionId: 'b1-lt05',
    name: 'Vo Tu Duc',
    affiliation: 'GDE — Intrepid, VinUni, Zoi, edga.io, contentdrive.app, AC2F',
    linkedinUrl: 'https://www.linkedin.com/in/votuduc',
    block: 'Block 1 (12:15–1:45 PM NPT)',
    room: 'LT-05',
    zoneName: 'AI on Cloud & Product Engineering',
    topic: 'Deploying Your First Production RAG Agent with Google ADK & Cloud Run',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Build an "AI Barista" shop assistant that only recommends drinks actually on the menu—refusing made-up orders—and deploy it live to the web on Cloud Run.',
    developerTakeaway:
      'Walks through 4 pillars (Streamlit UI → Google ADK LlmAgent + RAG/menu.json → Vertex AI Gemini → Cloud Run) with native Python get_menu() contracts, negative guardrails, session state sync, multi-tenant filtering, and 3 production Cloud Run IAM fixes.',
    prerequisites:
      'Google Cloud account (Starter Tier or credits) + basic Python. Pin gemini-4-* or gemini-3.8-flash for new Dec 2026 builds.',
    stampCriteria: [
      'Stamp 1 (AI & Agentic): Build grounded tool contract with get_menu() and strict negative guardrails in Google ADK.',
      'Stamp 2 (Web & UX): Link Streamlit to InMemoryRunner and sync st.session_state.messages across turns.',
      'Stamp 3 (Cloud & Serverless): Deploy to Cloud Run with least-privilege IAM and verify live on mobile.',
    ],
    resourcesHeading: 'Session slides, lab docs, and live Cloud Run demo',
    resources: [
      {
        label: 'Google Slides (19 Slides)',
        url: 'https://docs.google.com/presentation/d/1gGy8KBRWZNx_jxE2rsWi6WWuzfkAtDezpo2AG3ICYkg/edit?slide=id.h150d23d3d01f117c_0_335#slide=id.h150d23d3d01f117c_0_335',
        kind: 'slides',
      },
      {
        label: 'Companion Setup Doc',
        url: 'https://docs.google.com/document/d/1z2F5PRJIVb4PN-h-EHM7C5v8E-hm62reSHN-3vwIEUE/edit?tab=t.vc1b7najpcum',
        kind: 'doc',
      },
      {
        label: 'Paired Codelab',
        url: 'https://codelabs.developers.google.com/codelabs/cloud-run/build-streamlit-rag-agent-google-adk-cloud-run#0',
        kind: 'codelab',
      },
      {
        label: 'Live AI Barista Demo',
        url: 'https://coffee-barista-380921864905.us-central1.run.app/',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'akansha-jain',
    eventDay: 'dec5',
    sessionId: 'b1-sr07',
    name: 'Akansha Jain',
    linkedinUrl: 'https://www.linkedin.com/in/akansha-jain-2001/',
    block: 'Block 1 (12:15–1:45 PM NPT)',
    room: 'SR-07',
    zoneName: 'Web, Mobile & Applied AI',
    topic: 'Build an AI Agent That Lives on Your Phone',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Make a mobile expense tracker that runs completely offline on your phone—even in airplane mode—reading receipt photos and answering spending questions.',
    developerTakeaway:
      'Self-paced ~30 min core Flutter codelab combining on-device Gemma with plain Dart tool functions (save expense, look up spending, check budget).',
    prerequisites: 'Laptop with Flutter installed + an Android phone. No prior AI/ML experience required.',
    resourcesHeading: 'Pre-session setup and workshop codelab',
    resources: [
      {
        label: 'Setup Guide (Complete Before the Session)',
        url: 'https://akanshajain.dev/codelabs/ai-agent-on-your-phone/setup/',
        kind: 'doc',
      },
      {
        label: 'Build an AI Agent That Lives on Your Phone (Codelab)',
        url: 'https://akanshajain.dev/codelabs/ai-agent-on-your-phone/',
        kind: 'codelab',
      },
    ],
    stampCriteria: [
      'Scan a real receipt photo in airplane mode, extract amount & shop, categorize it, and query weekly food spending via tool calls.',
    ],
  },
  {
    id: 'aatiz-ghimire',
    eventDay: 'dec5',
    sessionId: 'b2-lt04',
    name: 'Aatiz Ghimire',
    affiliation: 'Faculty, Presidential Graduate School · Westcliff University',
    linkedinUrl: 'https://www.linkedin.com/in/aatizghimire/',
    block: 'Block 2 (2:30–3:30 PM NPT)',
    room: 'LT-04',
    zoneName: 'Agentic AI & Developer Tooling',
    topic: 'Multi-Agent Systems with Google ADK & Ollama: Theory and Practice',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Understand what turns an LLM into a real agent (Model + Tools + Loop), how multiple agents cooperate over MCP and A2A, and build single & multi-agent workflows with Google ADK using Ollama or Google Colab—grounded in real Nepal citizen-service scenarios.',
    developerTakeaway:
      'Covers agent foundations (ReAct, ADK Session/State & Memory Service, MCP vs A2A), comparing Ollama, vLLM, and hosted APIs across Gemma, Llama 3, and Qwen 3, plus production judgment on Code vs LLM ("if it must always be right, put it in code").',
    prerequisites:
      'Laptop with Python 3.10+ (16 GB RAM recommended, 8 GB min for local Ollama) — or follow along via Google Colab / hosted API. No local GPU required.',
    resourcesHeading: 'Session slides (29 slides) and GitHub code repository',
    resources: [
      {
        label: 'Session Slides (PDF · 29 Slides)',
        url: VENUE_INFO.aatizSlidesPath,
        kind: 'slides',
      },
      {
        label: 'Slides & Code Repo (GitHub)',
        url: 'https://github.com/aatizghimire/gdg-kathmandu-bulidathon-2026',
        kind: 'codelab',
      },
    ],
    stampCriteria: [
      'Build and run a single or multi-agent Google ADK workflow (locally via Ollama or via Colab/API) demonstrating tool calling and agent delegation.',
    ],
  },
  {
    id: 'rashika-karki',
    eventDay: 'dec5',
    sessionId: 'b2-lt05',
    name: 'Rashika Karki',
    linkedinUrl: 'https://www.linkedin.com/in/rashikakarki/',
    block: 'Block 2 (2:30–3:30 PM NPT)',
    room: 'LT-05',
    zoneName: 'AI on Cloud & Product Engineering',
    topic: "The art of building software that didn't exist yesterday using Gemini",
    audienceFit: 'Builder-friendly + Developer',
    plainEnglishSummary:
      'Turn brand-new ideas into working software by giving Gemini clear reusable instruction folders (SKILL.md) and letting coordinated agents plan, build, and verify.',
    developerTakeaway:
      'Architects agentic software workflows using Gemini with reusable instruction folders (SKILL.md), structured tool execution, and multi-agent coordination.',
    prerequisites: 'Gemini access via Google AI Studio or Antigravity; welcoming to Builders curious about agent workflows.',
    resources: [
      {
        label: 'Session Slides (Canva)',
        url: 'https://canva.link/w5sajy7zl4zaoin',
        kind: 'slides',
      },
    ],
    stampCriteria: [
      'Design and verify a reusable SKILL.md instruction folder that guides Gemini from plan to shipped feature.',
    ],
  },
  {
    id: 'simar-preet-singh',
    eventDay: 'dec5',
    sessionId: 'b2-sr07',
    name: 'Simar Preet Singh',
    affiliation: 'Be Programming Nerd · GDG Jalandhar',
    linkedinUrl: 'https://www.linkedin.com/in/programmersingh',
    block: 'Block 2 (2:30–3:30 PM NPT)',
    room: 'SR-07',
    zoneName: 'Web, Mobile & Applied AI',
    topic: "Function Calling with Gemini: Let Your App's Features Become Tools",
    audienceFit: 'Builder-friendly + Developer',
    plainEnglishSummary:
      'Put a working AI agent inside Hisaab (हिसाब) right on your phone—add, find, and remove expenses in plain words. Track A needs only your phone (no coding: customize personality, toggle abilities, and rewrite instructions).',
    developerTakeaway:
      'Self-paced 3-track session (Beginners–Intermediates): Track B teaches a new TypeScript skill with starter.zip (Node.js 20+ & Git); Track C runs ~500 MB offline models on-device; strict browser-only BYOK key storage (Forget key in Settings).',
    prerequisites:
      '5-min prep on home Wi-Fi: free Gemini API key (18+ at aistudio.google.com/apikey; under-18/no-account attendees pair up) + charged phone tested on hisaab.programmersingh.dev/app. Laptop (Node.js 20+ & Git) optional for Track B.',
    resourcesHeading: 'Session slides, participant guide, live Hisaab app, codelab, and starter code',
    resources: [
      {
        label: 'Session Slides (PDF)',
        url: './slides/function-calling-with-gemini.pdf',
        kind: 'slides',
      },
      {
        label: 'Participant Guide (PDF)',
        url: VENUE_INFO.simarGuidePath,
        kind: 'doc',
      },
      {
        label: 'Hisaab Live App',
        url: 'https://hisaab.programmersingh.dev/app/',
        kind: 'demo',
      },
      {
        label: 'Step-by-Step Codelab',
        url: 'https://codelabs.programmersingh.dev/gemini-function-calling/',
        kind: 'codelab',
      },
      {
        label: 'Starter Code (.zip)',
        url: 'https://codelabs.programmersingh.dev/data/gemini-function-calling/starter.zip',
        kind: 'download',
      },
    ],
    stampCriteria: [
      'Finish your chosen track—Track A (No-Code Phone), Track B (TypeScript Skill), or Track C (Offline Phone)—and demonstrate it to the facilitator.',
    ],
  },
];

export const ALL_SPEAKERS: Speaker[] = [
  ...DEC18_SPEAKERS,
  ...DEC19_SPEAKERS,
  ...CONFIRMED_SPEAKERS,
];

export const MODEL_MIGRATION_DATA = {
  effectiveDate: 'Effective Dec 1, 2026',
  warning:
    'Do NOT pin gemini-2.5-pro or gemini-2.5-flash — they now auto-route to gemini-3.8-flash and gemini-3.5-flash-lite at new pricing. Pin one of the current IDs below in all starter apps and demos.',
  deprecatedIds: ['gemini-2.5-pro', 'gemini-2.5-flash'],
  currentModels: [
    { id: 'gemini-4-hydrogen', note: '$1.50 / $7.50 per 1M tokens · Fast everyday builds' },
    { id: 'gemini-4-neon', note: '$3.00 / $15.00 per 1M tokens · Flagship reasoning & coding' },
    { id: 'gemini-4-carbon', note: '$2.00 / $10.00 per 1M tokens · Balanced production workloads' },
    { id: 'gemini-4-argon', note: 'Current Gemini 4 specialized tier' },
    { id: 'gemini-3.8-flash', note: 'High-speed low-latency flash tier' },
  ],
};

export const CHALLENGE_OVERVIEW = {
  tagline: 'Solutions built by the builders, for the community.',
  challengeStatement:
    'Build an AI-powered tool or application solving a specific day-to-day or community pain point—created with the Gemini API, Google AI Studio, and/or Antigravity alongside Google technologies such as Gemini, Gemma, Firebase, ADK, Maps, and Workspace.',
  restrictions: [
    'Only 1 submission per team is allowed (have your designated team representative submit as the primary contact for Demo Space shortlisting).',
    'Your solution must be built with Google AI Studio and/or Antigravity.',
    'Integrating the Gemini API is mandatory for MLH Hack Day submissions and winner contenders.',
    'Participants receive $5/day in Google Cloud credits from Dec 7–15 (two 12-hour claim windows per day in NPT).',
  ],
};

export const EVALUATION_RUBRICS = [
  {
    id: 'rubric-problem',
    title: 'Problem',
    weight: '30%',
    tone: 'builder' as const,
    points: [
      'Problem–Solution Fit: addresses a valid everyday or community issue effectively.',
      'Impact: potential to grow into a real business or social project with a stable user group.',
      'Scalability: clear, promising vision for scaling the solution.',
    ],
  },
  {
    id: 'rubric-solution',
    title: 'Solution',
    weight: '40%',
    tone: 'developer' as const,
    points: [
      'Functionality: working, practical prototype that performs reliably as intended.',
      'User Experience (UX): intuitive, clean interface with smooth flow and considerations for disabilities.',
    ],
  },
  {
    id: 'rubric-uniqueness',
    title: 'Uniqueness',
    weight: '30%',
    tone: 'neutral' as const,
    points: [
      'Originality: out-of-the-box ideas rather than generic templates.',
      '"Wow" Factor: creative, thoughtful use of AI tools and Google technologies.',
    ],
  },
];

export const HANDBOOK_USE_CASES = [
  {
    title: 'Chat Bot',
    description: 'AI agent that answers day-to-day FAQs in your local language.',
  },
  {
    title: 'News Bot',
    description: 'Surveys local events nearby, sends daily updates, and highlights community trends.',
  },
  {
    title: 'Smart Content Translator',
    description: 'Summarizes and translates global blogs for local students.',
  },
  {
    title: 'Vibe-Check Feedback Tool',
    description: 'Analyzes sentiment from post-event surveys and suggests product improvements.',
  },
  {
    title: 'Automated Social Media Kit',
    description: 'Generates local-language captions and event posters from a simple prompt.',
  },
];

export const SUBMISSION_MILESTONES = [
  { date: 'Dec 5 · Completed', activity: 'In-person Buildathon wrapped at Islington College (Kumari Hall, LT-04/05/SR-07 & Brit Cafe).' },
  { date: 'Dec 5 · Closed', activity: 'MLH Hack Day same-day submission window closed via MLH OrganizerHQ.' },
  { date: 'Dec 15 · Closed', activity: 'GDG Kathmandu 10-day project submission window & daily $5 Cloud credit links (Dec 7–15) concluded.' },
  { date: 'Dec 17 · Completed', activity: 'Five Doomsday Buildathon Demo Space finalists shortlisted and notified.' },
  { date: 'Dec 18 · Completed', activity: 'Doomsday Buildathon wrapped at Islington College. Thank you to the finalist teams and mentors.' },
  { date: 'Dec 19 · Today', activity: 'DevFest Nepal 2026 Main Festival at Islington College (10:00 AM – 4:30 PM NPT).' },
  { date: 'Jan 2027 · Next', activity: '30 Days of Building, introduced at the Dec 19 closing session.' },
];

export const OFFICIAL_BADGES = [
  {
    id: 'badge-aibuilders',
    title: 'Builder Member Badge (#AIBuilders)',
    description: 'Requires a personal @gmail.com Google Developer Profile (Workspace accounts are blocked unless admin-enabled).',
    cta: 'Claim #AIBuilders Badge',
    url: 'https://goo.gle/builders',
  },
  {
    id: 'badge-devfest26',
    title: '2026 DevFest Attendee Badge',
    description: 'Official DevFest Nepal 2026 check-in badge awarded on your Google Developer Profile.',
    cta: 'Claim DevFest 2026 Badge',
    url: 'https://goo.gle/devfest26-attendee',
  },
  {
    id: 'handbook-vibecode',
    title: 'Build with AI / Vibe Coding Handbook',
    description: 'Official Think → Build → Publish playbook, Prompt Anatomy guide, and starter links.',
    cta: 'Open Vibe Coding Handbook',
    url: 'https://g.dev/ai/vibecode-np',
  },
];

export const EVENT_ARC: EventMilestone[] = [
  {
    step: 1,
    date: 'Sat, Nov 21, 2026',
    time: '7:30–9:30 PM NPT',
    title: 'Road to DevFest — Online Workshop #1',
    venue: 'Online',
    scale: 'Technical Workshop',
    scope:
      'Sajeetharan Sinnathurai — Beyond AI-Assisted Coding: Understanding and Building AI Agents.',
    links: [
      {
        label: 'Event Listing',
        url: 'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-road-to-devfest-nepal-2026-online-workshop-series-1/',
      },
      {
        label: 'Recording Folder',
        url: 'https://drive.google.com/drive/folders/1lIaCeOCoBlga_23r6pfGDunnHt766NQX?usp=drive_link',
      },
    ],
  },
  {
    step: 2,
    date: 'Sat, Nov 28, 2026',
    time: '7:30–9:30 PM NPT',
    title: 'Road to DevFest — Online Workshop #2',
    venue: 'Online',
    scale: 'Technical Workshop',
    scope:
      'Tarun Jain — What an Ontology Does for Agent Memory (Cognee memory graphs).',
    links: [
      {
        label: 'Event Listing',
        url: 'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-road-to-devfest-nepal-2026-online-workshop-series-2/',
      },
      {
        label: 'Recording Video',
        url: 'https://drive.google.com/file/d/1pQxxeQ_AJN5QBZKZqNvDQ4NfZENJ2gBz/view?usp=drive_link',
      },
      {
        label: 'Demo Repo',
        url: 'https://github.com/lucifertrj/ontology-ai-memory',
      },
    ],
  },
  {
    step: 3,
    date: 'Sat, Dec 5, 2026',
    time: 'Completed · In-person day wrapped',
    title: 'Agents of Change: Buildathon',
    venue: 'Islington College, Kathmandu',
    scale: '300 participants · 4 parallel tracks',
    scope:
      'In-person build day across LT-04, LT-05, SR-07 & Brit Cafe, plus 10-day online sprint.',
    isCurrentFocus: false,
    links: [
      {
        label: 'Official Event Page',
        url: VENUE_INFO.dec5EventUrl,
      },
    ],
  },
  {
    step: 4,
    date: 'Fri, Dec 18, 2026',
    time: 'Completed',
    title: 'Doomsday Buildathon: DevFest Nepal 2026',
    venue: 'Islington College, Kathmandu',
    scale: '151 participants · Kumari Hall + LT-04, LT-05, LT-06',
    scope:
      'Finalist demos, mentor workshops, and a closing pizza party. Thank you to every finalist team and mentor.',
    isCurrentFocus: false,
    links: [
      {
        label: 'Official Event Page',
        url: VENUE_INFO.dec18EventUrl,
      },
    ],
  },
  {
    step: 5,
    date: 'Sat, Dec 19, 2026',
    time: 'Today · 10:00 AM–4:30 PM NPT',
    title: 'DevFest Nepal 2026 — Main Festival',
    venue: 'Kumari Hall, Islington College, Kathmandu',
    scale: '350 participants · 1 main track',
    scope:
      'Keynote, featured partner session, six talks, and closing for Builders and Developers. Registration is separate from Dec 18.',
    isCurrentFocus: true,
    links: [
      {
        label: 'Dec 19 Registration Form',
        url: VENUE_INFO.dec19RegistrationUrl,
      },
      {
        label: 'Conference Page',
        url: VENUE_INFO.dec19EventUrl,
      },
    ],
  },
  {
    step: 6,
    date: 'Jan 2027',
    title: '30 Days of Building / Learning',
    venue: 'Islington College / Online Discord',
    scale: 'Community Series',
    scope: 'Up next: weekly project sprints with Google Skills, biweekly Discord sessions, and Builder Stories. Introduced at the Dec 19 closing session; dates to be announced.',
    links: [
      {
        label: 'GDG Kathmandu Chapter',
        url: VENUE_INFO.gdgChapterUrl,
      },
    ],
  },
];

export const PUBLIC_ORGANIZERS: PublicOrganizer[] = [
  { name: 'Badal Raut', role: 'Community Lead' },
  { name: 'Manjul Tamrakar', role: 'Technical Lead' },
  { name: 'Gaurav Giri', role: 'Ed-Tech Lead' },
  { name: 'Ashutosh Vaidya', role: 'Digital Marketing Head' },
  { name: 'Alisha Chaudhary', role: 'Social Media Member' },
  { name: 'Anish Thakur', role: 'Tech Member' },
  { name: 'Raj Kumar Nepal', role: 'Tech Member' },
  { name: 'Shashi Baralwan', role: 'Editor' },
  { name: 'Alex Maharjan', role: 'Video Editor' },
];

export const SPONSORS_AND_PARTNERS: SponsorTierGroup[] = [
  {
    id: 'powered-by',
    tierLabel: 'Powered By',
    accent: 'amber',
    partners: [
      {
        name: 'Niural AI',
        logoSrc: './assets/partners/niural-ai.png',
        logoWidth: 519,
        logoHeight: 173,
      },
      {
        name: 'Red Bull',
        logoSrc: './assets/partners/red-bull.png',
        logoWidth: 525,
        logoHeight: 140,
      },
    ],
  },
  {
    id: 'in-association-with',
    tierLabel: 'In Association with',
    accent: 'blue',
    partners: [
      {
        name: 'UBA Solutions — A Monotype Partner Company',
        logoSrc: './assets/partners/uba-solutions.png',
        logoWidth: 425,
        logoHeight: 130,
      },
    ],
  },
  {
    id: 'hack-days-partner',
    tierLabel: 'Hack Days Partner',
    scopeNote: 'Agents of Change: Buildathon',
    accent: 'red',
    partners: [
      {
        name: 'Major League Hacking (MLH)',
        logoSrc: './assets/partners/mlh.png',
        logoWidth: 228,
        logoHeight: 122,
        url: VENUE_INFO.mlhEventUrl,
      },
    ],
  },
  {
    id: 'supported-by',
    tierLabel: 'Supported By',
    scopeNote: 'Agents of Change: Buildathon',
    accent: 'green',
    partners: [
      {
        name: 'Google Gemini',
        logoSrc: './assets/partners/google-gemini.png',
        logoWidth: 312,
        logoHeight: 105,
        url: 'https://aistudio.google.com/',
      },
    ],
  },
  {
    id: 'venue-partner',
    tierLabel: 'Venue Partners',
    accent: 'blue',
    partners: [
      {
        name: 'Islington College',
        logoSrc: './assets/partners/islington-college.png',
        logoWidth: 507,
        logoHeight: 480,
        logoTall: true,
        url: VENUE_INFO.mapsUrl,
      },
      {
        name: 'ING',
        logoSrc: './assets/partners/ing.png',
        logoWidth: 384,
        logoHeight: 236,
      },
    ],
  },
  {
    id: 'creative-partner',
    tierLabel: 'Creative Partner',
    accent: 'red',
    partners: [{ name: 'Veel' }],
  },
  {
    id: 'stationery-partner',
    tierLabel: 'Stationery Partner',
    accent: 'green',
    partners: [{ name: 'Om Stationery Center' }],
  },
];

export interface EventBenefitGroup {
  id: 'dec18-benefits' | 'dec19-benefits';
  eventTitle: string;
  dateLabel: string;
  links: {
    id: string;
    label: string;
    slug: string;
    url: string;
  }[];
}

export const EVENT_BENEFIT_LINKS: EventBenefitGroup[] = [
  {
    id: 'dec18-benefits',
    eventTitle: 'Doomsday Buildathon',
    dateLabel: 'Fri, Dec 18',
    links: [
      {
        id: 'benefit-dec18-1',
        label: 'Claim Link 1',
        slug: 'gdg-kathmandu-doomsday-buildathon-2026',
        url: 'https://me.developers.google.com/benefits/claim/gdg-kathmandu-doomsday-buildathon-2026',
      },
      {
        id: 'benefit-dec18-2',
        label: 'Claim Link 2',
        slug: 'gdg-kathmandu-doomsday-buildathon-2',
        url: 'https://me.developers.google.com/benefits/claim/gdg-kathmandu-doomsday-buildathon-2',
      },
    ],
  },
  {
    id: 'dec19-benefits',
    eventTitle: 'DevFest Nepal 2026',
    dateLabel: 'Sat, Dec 19',
    links: [
      {
        id: 'benefit-dec19-1',
        label: 'Claim Link 1',
        slug: 'gdg-kathmandu-devfest-nepal-2026',
        url: 'https://me.developers.google.com/benefits/claim/gdg-kathmandu-devfest-nepal-2026',
      },
      {
        id: 'benefit-dec19-2',
        label: 'Claim Link 2',
        slug: 'gdg-kathmandu-devfest-nepal-2026-2',
        url: 'https://me.developers.google.com/benefits/claim/gdg-kathmandu-devfest-nepal-2026-2',
      },
    ],
  },
];
