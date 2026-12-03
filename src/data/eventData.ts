import type { EventMilestone, PublicOrganizer, RoleConfig, ScheduleSlot, Speaker } from './types';

export const VENUE_INFO = {
  name: 'Islington College',
  address: 'Kamal Margha, Kathmandu, Bagmati 44600',
  mapsUrl: 'https://maps.app.goo.gl/bBkUEZP6FciKaC7T8',
  eventDate: 'Sat, Dec 5, 2026',
  eventHours: '10:00 AM – 6:00 PM NPT (Registration opens 9:00 AM)',
  gdgChapterUrl: 'https://gdg.community.dev/gdg-kathmandu/',
  dec5EventUrl:
    'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-agents-of-change-buildathon/',
  dec18EventUrl:
    'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-doomsday-buildathon-devfest-nepal-2026/',
  dec19EventUrl:
    'https://gdg.community.dev/events/details/google-gdg-kathmandu-presents-devfest-nepal-2026/',
  dec19RegistrationUrl: 'https://forms.gle/E8pidJNnysTVJfBc8',
  participantHandbookPath: './guides/Dec5_Buildathon_Participant_Handbook.pdf',
  speakerFormatGuidePath: './guides/Dec5_Buildathon_Speaker_Event_Format_Guide.pdf',
  simarGuidePath: './guides/SimarPreet_Function_Calling_Participant_Guide.pdf',
};

export const ROLE_CONFIGS: RoleConfig[] = [
  {
    id: 'builder',
    label: 'Builder',
    shortDesc: 'No coding required — Plain-English prompts & AI Studio',
    heroTip:
      'Builder tip: Brit Cafe runs 10:30 AM – 4:45 PM with 1-on-1 prompt coaching — no coding or installs needed.',
    heroActionLabel: 'Start Building (No Code)',
    heroActionHref: '#starter-prompts',
    secondaryActionLabel: 'Explore Dec 5 Schedule',
    secondaryActionHref: '#schedule',
    recommendationBanner:
      'Your home base is Brit Cafe (Builder Zone, open 10:30 AM – 4:45 PM) alongside approachable builds in LT-06 & LT-05. Bring a personal @gmail.com account—no terminal or coding background required.',
    checklistFocus: [
      'Open Google AI Studio or Google Stitch in Chrome—zero local installs needed to ship your first prototype.',
      'Pick a local Kathmandu starter prompt or 15-min Start Here lab to build your first demo.',
      'Drop into Brit Cafe anytime from 10:30 AM – 4:45 PM for 1-on-1 mentors, prompt coaching, and Passport stamps.',
    ],
    highlightedRooms: ['Brit Cafe', 'Kumari Hall', 'LT-06'],
  },
  {
    id: 'developer',
    label: 'Developer',
    shortDesc: 'ADK, MCP, Ollama, Cloud Run & Flutter',
    heroTip:
      'Developer tip: Dive into LT-04 (Agentic AI), LT-05 (Cloud & Product), and LT-06 (Mobile/Web) — pin gemini-4-* or gemini-3.8-flash.',
    heroActionLabel: 'Explore 51 Codelabs',
    heroActionHref: '#codelabs',
    secondaryActionLabel: 'Dec 5 Tech Tracks',
    secondaryActionHref: '#schedule',
    recommendationBanner:
      'Jump between LT-04 (Agentic AI & Developer Tooling), LT-05 (Cloud & Product Engineering), and LT-06 (Web, Mobile & Applied AI). Pin gemini-4-* or gemini-3.8-flash and never deprecated 2.5 IDs.',
    checklistFocus: [
      'Check session prerequisites: Flutter + Android device for Akansha Jain (LT-06); Python 3.10+ & 8–16 GB RAM for Aatiz Ghimire (LT-04); free Gemini API key for Simar Preet Singh (LT-06).',
      'Set up Antigravity Skills in one prompt (g.dev/ai/agentskills) if using Antigravity IDE.',
      'Pin gemini-4-* or gemini-3.8-flash in all sample repos (never deprecated gemini-2.5-pro or gemini-2.5-flash).',
    ],
    highlightedRooms: ['LT-04', 'LT-05', 'LT-06', 'Brit Cafe'],
  },
  {
    id: 'speaker',
    label: 'Speaker / Mentor',
    shortDesc: 'Room specs, Passport stamps & facilitator decks',
    heroTip:
      'Speaker & Mentor tip: Block 1 runs 90 min (12:15–1:45 PM) and Block 2 runs 60 min (2:30–3:30 PM); Brit Cafe mentors stay open 10:30 AM – 4:45 PM.',
    heroActionLabel: 'View Speakers & Stamps',
    heroActionHref: '#speakers',
    secondaryActionHref: '#guide',
    secondaryActionLabel: 'Speaker & Format Guide',
    recommendationBanner:
      'Block 1 runs 90 minutes (12:15–1:45 PM) and Block 2 runs 60 minutes (2:30–3:30 PM) across LT-04, LT-05, and LT-06, with Brit Cafe mentors open continuously 10:30 AM – 4:45 PM. Open the Speaker & Format Guide (PDF) below for full room checklists.',
    checklistFocus: [
      'Review the 3 Official Facilitator Decks inside Codelabs → Recipes & Decks for self-paced LT-05 cloud labs.',
      'Ensure sample code and live prompts pin gemini-4-* or gemini-3.8-flash (avoid gemini-2.5-pro / gemini-2.5-flash post-Dec 1 migration).',
      'Verify Passport stamp outcomes for hands-on exercises and guide participants to Brit Cafe for extended debugging.',
    ],
    highlightedRooms: ['Kumari Hall', 'LT-04', 'LT-05', 'LT-06', 'Brit Cafe'],
  },
  {
    id: 'organizer',
    label: 'Organizer / Volunteer',
    shortDesc: '8:00 AM huddle, check-ins & MLH closeout',
    heroTip:
      'Organizer tip: Team huddle starts at 8:00 AM NPT across Kumari Hall, LT-04/05/06, and Brit Cafe; keep MLH OrganizerHQ as the strict record.',
    heroActionLabel: 'Open Organizer Checklist',
    heroActionHref: '#guide',
    secondaryActionLabel: 'Open Ops Timetable',
    secondaryActionHref: '#schedule',
    recommendationBanner:
      'Day starts at 8:00 AM NPT with the Team Huddle across Kumari Hall, LT-04/05/06, and Brit Cafe. Keep MLH OrganizerHQ as the strict system of record for same-day Dec 5 Hack Day check-ins and 8:00 PM submissions.',
    checklistFocus: [
      '8:00–9:00 AM Team Huddle: prep wristbands, ID holders, Builder Passports, and 5 physical Passport stamps across zones.',
      '9:00–10:00 AM Registration: verify attendee personal @gmail.com + Google Developer Profile readiness at check-in.',
      '6:00–8:00 PM Submissions: ensure same-day MLH Hack Days projects submit via MLH OrganizerHQ (never substitute Devpost or a Google Form for MLH records).',
    ],
    highlightedRooms: ['Kumari Hall', 'LT-04', 'LT-05', 'LT-06', 'Brit Cafe'],
  },
];

export const DEC5_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'slot-huddle',
    time: '8:00 – 9:00 AM',
    title: 'Team Huddle & Venue Prep',
    subtitle:
      'Pre-opening volunteer prep across Kumari Hall, LT-04, LT-05, LT-06, and Brit Cafe. General participants arrive at 9:00 AM.',
    kind: 'ops',
    highlightForRoles: ['organizer'],
    britCafeActive: false,
  },
  {
    id: 'slot-registration',
    time: '9:00 – 10:00 AM',
    title: 'Participant Check-In & Registration',
    subtitle:
      'Arrive at Islington College for badge check-in, wristbands, Builder Passports, and personal @gmail.com verification before heading to Kumari Hall.',
    kind: 'ops',
    highlightForRoles: ['organizer', 'builder', 'developer'],
    britCafeActive: false,
  },
  {
    id: 'slot-kickoff',
    time: '10:00 – 10:30 AM',
    title: 'Buildathon Introduction & Format Explanation',
    subtitle: 'Opening orientation, Builder Passport overview, and zone walkthrough',
    kind: 'keynote',
    highlightForRoles: ['builder', 'developer', 'speaker', 'organizer'],
    britCafeActive: false,
  },
  {
    id: 'slot-ideation',
    time: '10:30 AM – 12:00 PM',
    title: 'Ideation & Building Sprint Begins',
    subtitle: 'Pick a local prompt, a 15-min Start Here codelab, or your own project idea',
    kind: 'open-build',
    highlightForRoles: ['builder', 'developer'],
    britCafeActive: true,
  },
  {
    id: 'slot-breakout',
    time: '12:00 – 12:15 PM',
    title: 'Breakout to Build Zones',
    subtitle: 'Move into LT-04, LT-05, LT-06, or stay in Brit Cafe Builder Zone',
    kind: 'breakout',
    britCafeActive: true,
  },
  {
    id: 'slot-block1',
    time: '12:15 – 1:45 PM',
    title: 'Parallel Session Block 1 (90 min)',
    subtitle: 'Three technical sessions run concurrently while Brit Cafe stays open for hands-on help',
    kind: 'parallel-block',
    highlightForRoles: ['developer', 'speaker', 'builder'],
    britCafeActive: true,
    sessions: [
      {
        id: 'b1-lt04',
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
        room: 'LT-05',
        zoneName: 'AI on Cloud & Product Engineering',
        speaker: 'Vo Tu Duc',
        title: 'Deploying Your First Production RAG Agent with Google ADK & Cloud Run',
        audienceTag: 'Developer',
        summary:
          'Build and deploy the AI Barista RAG agent across Streamlit, Google ADK, Vertex AI Gemini, and Cloud Run with production IAM.',
      },
      {
        id: 'b1-lt06',
        room: 'LT-06',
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
    highlightForRoles: ['developer', 'speaker', 'builder'],
    britCafeActive: true,
    sessions: [
      {
        id: 'b2-lt04',
        room: 'LT-04',
        zoneName: 'Agentic AI & Developer Tooling',
        speaker: 'Aatiz Ghimire',
        title: 'Local Multi-Agent Systems with Google ADK & Ollama',
        audienceTag: 'Developer',
        summary:
          'Run multi-agent ADK workflows offline on your CPU using LiteLLM + Ollama (Qwen 2.5, Llama 3.1)—zero cloud credits needed.',
      },
      {
        id: 'b2-lt05',
        room: 'LT-05',
        zoneName: 'AI on Cloud & Product Engineering',
        speaker: 'Rashika Karki',
        title: "The art of building software that didn't exist yesterday using Gemini",
        audienceTag: 'Builder-friendly',
        summary:
          'Architect agentic workflows with reusable instruction folders (SKILL.md), tool execution, and multi-agent verification to ship faster.',
      },
      {
        id: 'b2-lt06',
        room: 'LT-06',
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
    highlightForRoles: ['builder', 'developer'],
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
    highlightForRoles: ['organizer', 'speaker'],
    britCafeActive: false,
  },
  {
    id: 'slot-submissions',
    time: '6:00 – 8:00 PM',
    title: 'Post-Event Submissions & 10-Day Continuation',
    subtitle:
      'Same-day MLH Hack Days deadline at 8:00 PM NPT (via MLH OrganizerHQ); GDG Kathmandu 10-day window opens (Dec 5–15)',
    kind: 'submissions',
    highlightForRoles: ['builder', 'developer', 'organizer'],
    britCafeActive: false,
  },
];

export const CONFIRMED_SPEAKERS: Speaker[] = [
  {
    id: 'siman-giri',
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
    sessionId: 'b1-lt06',
    name: 'Akansha Jain',
    linkedinUrl: 'https://www.linkedin.com/in/akansha-jain-2001/',
    block: 'Block 1 (12:15–1:45 PM NPT)',
    room: 'LT-06',
    zoneName: 'Web, Mobile & Applied AI',
    topic: 'Build an AI Agent That Lives on Your Phone',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Make a mobile expense tracker that runs completely offline on your phone—even in airplane mode—reading receipt photos and answering spending questions.',
    developerTakeaway:
      'Self-paced ~30 min core Flutter codelab combining on-device Gemma with plain Dart tool functions (save expense, look up spending, check budget).',
    prerequisites: 'Laptop with Flutter installed + an Android phone. No prior AI/ML experience required.',
    stampCriteria: [
      'Scan a real receipt photo in airplane mode, extract amount & shop, categorize it, and query weekly food spending via tool calls.',
    ],
  },
  {
    id: 'aatiz-ghimire',
    sessionId: 'b2-lt04',
    name: 'Aatiz Ghimire',
    linkedinUrl: 'https://www.linkedin.com/in/aatizghimire/',
    block: 'Block 2 (2:30–3:30 PM NPT)',
    room: 'LT-04',
    zoneName: 'Agentic AI & Developer Tooling',
    topic: 'Local Multi-Agent Systems with Google ADK & Ollama',
    audienceFit: 'Developer-focused',
    plainEnglishSummary:
      'Run multiple collaborating AI agents directly on your laptop CPU using open-weight models—no paid API keys, GPU, or cloud billing required.',
    developerTakeaway:
      'Detaches Google ADK from cloud endpoints using LiteLLM + Ollama (Qwen 2.5, Llama 3.1) with CPU optimization (single-model sharing, KV-cache sizing, quantization), ready to scale to GPUs.',
    prerequisites: 'Laptop with 16 GB RAM (8 GB minimum) and Python 3.10+. No GPU or cloud credits required.',
    stampCriteria: [
      'Execute a local multi-agent Google ADK workflow backed by Ollama on CPU without external cloud calls.',
    ],
  },
  {
    id: 'rashika-karki',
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
    stampCriteria: [
      'Design and verify a reusable SKILL.md instruction folder that guides Gemini from plan to shipped feature.',
    ],
  },
  {
    id: 'simar-preet-singh',
    sessionId: 'b2-lt06',
    name: 'Simar Preet Singh',
    affiliation: 'Be Programming Nerd · GDG Jalandhar',
    linkedinUrl: 'https://www.linkedin.com/in/programmersingh',
    block: 'Block 2 (2:30–3:30 PM NPT)',
    room: 'LT-06',
    zoneName: 'Web, Mobile & Applied AI',
    topic: "Function Calling with Gemini: Let Your App's Features Become Tools",
    audienceFit: 'Builder-friendly + Developer',
    plainEnglishSummary:
      'Put a working AI agent inside Hisaab (हिसाब) right on your phone—add, find, and remove expenses in plain words. Track A needs only your phone (no coding: customize personality, toggle abilities, and rewrite instructions).',
    developerTakeaway:
      'Self-paced 3-track session (Beginners–Intermediates): Track B teaches a new TypeScript skill with starter.zip (Node.js 20+ & Git); Track C runs ~500 MB offline models on-device; strict browser-only BYOK key storage (Forget key in Settings).',
    prerequisites:
      '5-min prep on home Wi-Fi: free Gemini API key (18+ at aistudio.google.com/apikey; under-18/no-account attendees pair up) + charged phone tested on hisaab.programmersingh.dev/app. Laptop (Node.js 20+ & Git) optional for Track B.',
    resourcesHeading: 'Participant guide, live Hisaab app, codelab, and starter code',
    resources: [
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

export const OFFICIAL_BADGES = [
  {
    id: 'badge-aibuilders',
    title: 'Builder Member Badge (#AIBuilders)',
    description: 'Requires a personal @gmail.com Google Developer Profile (Workspace accounts are blocked unless admin-enabled).',
    cta: 'Claim #AIBuilders Badge',
    url: 'https://goo.gle/builders',
    tone: 'builder' as const,
  },
  {
    id: 'badge-devfest26',
    title: '2026 DevFest Attendee Badge',
    description: 'Official DevFest Nepal 2026 check-in badge awarded on your Google Developer Profile.',
    cta: 'Claim DevFest 2026 Badge',
    url: 'https://goo.gle/devfest26-attendee',
    tone: 'developer' as const,
  },
  {
    id: 'handbook-vibecode',
    title: 'Build with AI / Vibe Coding Handbook',
    description: 'Official Think → Build → Publish playbook, Prompt Anatomy guide, and starter links.',
    cta: 'Open Vibe Coding Handbook',
    url: 'https://g.dev/ai/vibecode-np',
    tone: 'neutral' as const,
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
      'Sajeetharan Sinnathurai (Principal PM, Microsoft) — Beyond AI-Assisted Coding: Understanding and Building AI Agents.',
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
      'Tarun Jain (Founding Engineer, Kaivid Labs) — What an Ontology Does for Agent Memory (Cognee memory graphs).',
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
    time: '10:00 AM–6:00 PM NPT (8:00 PM MLH cutoff)',
    title: 'Agents of Change: Buildathon',
    venue: 'Islington College, Kathmandu',
    scale: '300 participants · 4 parallel tracks',
    scope:
      'Non-competitive, self-paced buildathon across LT-04, LT-05, LT-06 & always-open Brit Cafe Builder Zone with Builder Passports.',
    isCurrentFocus: true,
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
    time: '11:30 AM–5:00 PM NPT',
    title: 'Doomsday Buildathon: DevFest Nepal 2026',
    venue: 'Islington College, Kathmandu',
    scale: '151 participants · 3 tracks · 5 live demos',
    scope:
      'Community showcase featuring 5 selected live demos from Agents of Change, highlight reel, technical sessions (Sanket Bisne, Geeta Kakrani, Tarun R. Jain), and pizza party.',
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
    time: '9:00 AM–5:00 PM NPT',
    title: 'DevFest Nepal 2026 — Main Festival',
    venue: 'Islington College, Kamal Margha, Kathmandu',
    scale: '350 participants · 1 main track',
    scope:
      'Main conference bringing Builders & Developers together for keynotes, talks, lightning sessions, panel discussion, and Community Dinner / AfterParty. Separate registration required.',
    links: [
      {
        label: 'Conference Page',
        url: VENUE_INFO.dec19EventUrl,
      },
      {
        label: 'Dec 19 Registration Form',
        url: VENUE_INFO.dec19RegistrationUrl,
      },
    ],
  },
  {
    step: 6,
    date: 'Jan 2027',
    title: '30 Days of Building / Learning',
    venue: 'Islington College / Online Discord',
    scale: 'Community Series',
    scope: 'Weekly project building push with Google Skills, biweekly Discord sessions, and Builder Stories.',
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
