import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import type { CodelabZoneFilter } from './components/CodelabsView';
import { SessionDrawer, SpeakerDrawer } from './components/Drawers';
import { ArchiveBanner } from './components/FestivalBlocks';
import { MoreView } from './components/MoreView';
import { OverviewView } from './components/OverviewView';
import { ScheduleView } from './components/ScheduleView';
import { SiteFooter } from './components/SiteFooter';
import { BottomNav, SiteHeader } from './components/SiteHeader';
import { SpeakersView } from './components/SpeakersView';
import { ALL_SPEAKERS } from './data/eventData';
import {
  isArchivePage,
  navSectionFor,
  type CodelabsSubTab,
  type NavSectionId,
  type ViewId,
} from './data/nav';
import type { EventDayId, ScheduleSession, Speaker } from './data/types';

// Past events & resources: loaded on demand so today's pages stay light.
const CodelabsView = lazy(() =>
  import('./components/CodelabsView').then((m) => ({ default: m.CodelabsView }))
);
const CreditsView = lazy(() =>
  import('./components/CreditsView').then((m) => ({ default: m.CreditsView }))
);
const GuideView = lazy(() =>
  import('./components/GuideView').then((m) => ({ default: m.GuideView }))
);
const PlanDrawer = lazy(() =>
  import('./components/PlanDrawer').then((m) => ({ default: m.PlanDrawer }))
);

function ArchiveLoading() {
  return (
    <div className="archive-loading" role="status">
      Loading…
    </div>
  );
}

const PLAN_STORAGE_KEY = 'devfest-nepal-2026-plan';

const VALID_VIEWS: ViewId[] = ['overview', 'schedule', 'speakers', 'more', 'codelabs', 'credits', 'guide'];
const VALID_DAYS: EventDayId[] = ['dec18', 'dec19', 'dec5'];
const VALID_SUB_TABS: CodelabsSubTab[] = ['start-here', 'all', 'prompts', 'recipes-decks'];
const VALID_ZONES: CodelabZoneFilter[] = ['all', 'LT-04', 'LT-05', 'SR-07'];

const VIEW_TITLES: Record<ViewId, string> = {
  overview: 'Today: DevFest Nepal 2026 Conference Day (Dec 19) | GDG Kathmandu',
  schedule: 'Dec 19 Schedule · DevFest Nepal 2026 | GDG Kathmandu',
  speakers: 'Dec 19 Speakers · DevFest Nepal 2026 | GDG Kathmandu',
  more: 'Venue, Community & Past Events · DevFest Nepal 2026 | GDG Kathmandu',
  codelabs: 'Codelabs, Prompts & Decks (Past Events) · DevFest Nepal 2026',
  credits: 'Cloud Credits Archive (Dec 7–15) · DevFest Nepal 2026',
  guide: 'Guide, Brochures & Badges (Past Events) · DevFest Nepal 2026',
};

const ARCHIVE_TITLES: Record<string, string> = {
  'schedule-dec18': 'Dec 18 Doomsday Buildathon schedule',
  'schedule-dec5': 'Dec 5 Buildathon schedule',
  'speakers-dec18': 'Dec 18 Doomsday Buildathon mentors',
  'speakers-dec5': 'Dec 5 Buildathon speakers',
  codelabs: 'Codelabs and starter prompts',
  guide: 'Setup guide and cloud benefits',
  credits: 'Cloud credits (Dec 7 to 15)',
};

const CODELAB_SUBTAB_TITLES: Record<CodelabsSubTab, string> = {
  'start-here': 'Start Here Codelabs · DevFest Nepal 2026 | GDG Kathmandu',
  all: 'All 51 Codelabs · DevFest Nepal 2026 | GDG Kathmandu',
  prompts: 'Starter Prompts · DevFest Nepal 2026 | GDG Kathmandu',
  'recipes-decks': 'Recipes & Facilitator Decks · DevFest Nepal 2026 | GDG Kathmandu',
};

interface UrlNavState {
  view: ViewId;
  day: EventDayId;
  subTab: CodelabsSubTab;
  zone: CodelabZoneFilter;
  speaker: Speaker | null;
}

function readUrlNavState(): UrlNavState {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawView = params.get('view') as ViewId | null;
    const rawDay = params.get('day') as EventDayId | null;
    const rawTab = params.get('tab') as CodelabsSubTab | null;
    const rawZone = params.get('zone') as CodelabZoneFilter | null;
    const rawSpeaker = params.get('speaker');

    const hash = window.location.hash;
    const view: ViewId =
      rawView && VALID_VIEWS.includes(rawView)
        ? rawView
        : hash === '#cloud-credits-video'
          ? 'guide'
          : 'overview';

    const day: EventDayId = rawDay && VALID_DAYS.includes(rawDay) ? rawDay : 'dec19';

    const subTab: CodelabsSubTab =
      rawTab && VALID_SUB_TABS.includes(rawTab) ? rawTab : 'start-here';

    const zone: CodelabZoneFilter =
      rawZone && VALID_ZONES.includes(rawZone) ? rawZone : 'all';

    const speaker = rawSpeaker
      ? ALL_SPEAKERS.find((s) => s.id === rawSpeaker) ?? null
      : null;

    return { view, day, subTab, zone, speaker };
  } catch {
    return { view: 'overview', day: 'dec19', subTab: 'start-here', zone: 'all', speaker: null };
  }
}

function migrateLegacyPlanId(id: string): string {
  if (id === 'b1-lt06') return 'b1-sr07';
  if (id === 'b2-lt06') return 'b2-sr07';
  if (id.startsWith('lt06-')) return `sr07-${id.slice(5)}`;
  return id;
}

/** Sessions taken off the programme; drop them from plans saved before the change. */
const REMOVED_PLAN_IDS = new Set(['d19-senthil']);

function getInitialSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const migrated = parsed
      .filter((x): x is string => typeof x === 'string')
      .map(migrateLegacyPlanId)
      .filter((id) => !REMOVED_PLAN_IDS.has(id));
    return Array.from(new Set(migrated));
  } catch {
    return [];
  }
}

function buildUrl(
  view: ViewId,
  day: EventDayId,
  subTab: CodelabsSubTab,
  zone: CodelabZoneFilter,
  speakerId: string | null,
  hash = ''
): string {
  const url = new URL(window.location.href);
  url.searchParams.delete('role');
  url.searchParams.set('view', view);

  if (view === 'schedule' || view === 'speakers') {
    url.searchParams.set('day', day);
  } else {
    url.searchParams.delete('day');
  }

  if (view === 'codelabs') {
    url.searchParams.set('tab', subTab);
    if (zone !== 'all') {
      url.searchParams.set('zone', zone);
    } else {
      url.searchParams.delete('zone');
    }
  } else {
    url.searchParams.delete('tab');
    url.searchParams.delete('zone');
  }

  if (speakerId) {
    url.searchParams.set('speaker', speakerId);
  } else {
    url.searchParams.delete('speaker');
  }

  url.hash = hash;
  return url.toString();
}

export function App() {
  const [initialNav] = useState<UrlNavState>(readUrlNavState);
  const [activeView, setActiveView] = useState<ViewId>(initialNav.view);
  const [activeDay, setActiveDay] = useState<EventDayId>(initialNav.day);
  const [codelabsSubTab, setCodelabsSubTab] = useState<CodelabsSubTab>(initialNav.subTab);
  const [codelabsZoneFilter, setCodelabsZoneFilter] = useState<CodelabZoneFilter>(initialNav.zone);
  const [savedIds, setSavedIds] = useState<string[]>(getInitialSavedIds);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const [planDrawerOpen, setPlanDrawerOpen] = useState(false);
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(initialNav.speaker);
  const [selectedSession, setSelectedSession] = useState<{
    session: ScheduleSession;
    slotTime: string;
  } | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.title =
      activeView === 'codelabs'
        ? CODELAB_SUBTAB_TITLES[codelabsSubTab]
        : (activeView === 'schedule' || activeView === 'speakers') && activeDay !== 'dec19'
          ? `${ARCHIVE_TITLES[`${activeView}-${activeDay}`]} (Past Events) · DevFest Nepal 2026`
          : VIEW_TITLES[activeView];
  }, [activeView, activeDay, codelabsSubTab]);

  useEffect(() => {
    try {
      const normalizedUrl = buildUrl(
        initialNav.view,
        initialNav.day,
        initialNav.subTab,
        initialNav.zone,
        initialNav.speaker?.id ?? null,
        window.location.hash
      );
      window.history.replaceState(null, '', normalizedUrl);
      if (window.location.hash === '#cloud-credits-video') {
        window.setTimeout(() => {
          const target = document.getElementById('cloud-credits-video');
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            target.focus({ preventScroll: true });
          }
        }, 80);
      }
    } catch {
      // Ignore history issues
    }
  }, [initialNav]);

  useEffect(() => {
    const handlePopState = () => {
      const next = readUrlNavState();
      setActiveView(next.view);
      setActiveDay(next.day);
      setCodelabsSubTab(next.subTab);
      setCodelabsZoneFilter(next.zone);
      setSelectedSpeaker(next.speaker);
      setSelectedSession(null);
      setPlanDrawerOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage issues
    }
  }, [savedIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const pushHistory = useCallback(
    (
      view: ViewId,
      day: EventDayId,
      subTab: CodelabsSubTab,
      zone: CodelabZoneFilter,
      speakerId: string | null,
      hash = ''
    ) => {
      try {
        const nextUrl = buildUrl(view, day, subTab, zone, speakerId, hash);
        if (nextUrl !== window.location.href) {
          window.history.pushState(null, '', nextUrl);
        }
      } catch {
        // Ignore history issues
      }
    },
    []
  );

  const handleNavigateView = useCallback(
    (
      view: ViewId,
      subTab?: CodelabsSubTab,
      zoneFilter?: CodelabZoneFilter,
      day?: EventDayId
    ) => {
      const nextSubTab = subTab ?? codelabsSubTab;
      const nextZone = zoneFilter !== undefined ? zoneFilter : codelabsZoneFilter;
      const nextDay = day ?? activeDay;
      if (subTab) {
        setCodelabsSubTab(subTab);
      }
      if (zoneFilter !== undefined) {
        setCodelabsZoneFilter(zoneFilter);
      }
      if (day) {
        setActiveDay(day);
      }
      setActiveView(view);
      pushHistory(view, nextDay, nextSubTab, nextZone, selectedSpeaker?.id ?? null);
      document.documentElement.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [activeDay, codelabsSubTab, codelabsZoneFilter, selectedSpeaker, pushHistory]
  );

  const handleSelectSection = useCallback(
    (section: NavSectionId) => {
      handleNavigateView(
        section,
        undefined,
        undefined,
        section === 'schedule' || section === 'speakers' ? 'dec19' : undefined
      );
    },
    [handleNavigateView]
  );

  const handleOpenSchedule = useCallback(() => {
    if (activeView === 'schedule' && activeDay === 'dec19') {
      const live = document.querySelector<HTMLElement>('.slot-row.is-live');
      if (live) {
        live.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    handleNavigateView('schedule', undefined, undefined, 'dec19');
  }, [activeView, activeDay, handleNavigateView]);

  const handleBackToMore = useCallback(() => handleNavigateView('more'), [handleNavigateView]);

  const handleChangeSubTab = useCallback(
    (tab: CodelabsSubTab) => {
      setCodelabsSubTab(tab);
      pushHistory('codelabs', activeDay, tab, codelabsZoneFilter, selectedSpeaker?.id ?? null);
    },
    [activeDay, codelabsZoneFilter, selectedSpeaker, pushHistory]
  );

  const handleChangeZoneFilter = useCallback(
    (zone: CodelabZoneFilter) => {
      setCodelabsZoneFilter(zone);
      pushHistory('codelabs', activeDay, codelabsSubTab, zone, selectedSpeaker?.id ?? null);
    },
    [activeDay, codelabsSubTab, selectedSpeaker, pushHistory]
  );

  const handleOpenCreditsVideo = useCallback(() => {
    setActiveView('guide');
    pushHistory(
      'guide',
      activeDay,
      codelabsSubTab,
      codelabsZoneFilter,
      selectedSpeaker?.id ?? null,
      '#cloud-credits-video'
    );
    window.setTimeout(() => {
      const target = document.getElementById('cloud-credits-video');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    }, 60);
  }, [activeDay, codelabsSubTab, codelabsZoneFilter, selectedSpeaker, pushHistory]);

  const handleToggleSave = useCallback(
    (id: string, title: string) => {
      const exists = savedIds.includes(id);
      setSavedIds((prev) => (exists ? prev.filter((item) => item !== id) : [...prev, id]));
      setToastMessage(exists ? `Removed "${title}" from My Plan` : `Saved "${title}" to My Plan`);
    },
    [savedIds]
  );

  const handleClearPlan = useCallback(() => {
    setSavedIds([]);
    setToastMessage('Cleared My Buildathon Plan');
  }, []);

  const handleCopy = useCallback(async (text: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    setToastMessage(`Copied ${label}`);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  }, []);

  const handleOpenPlan = useCallback(() => setPlanDrawerOpen(true), []);
  const handleClosePlan = useCallback(() => setPlanDrawerOpen(false), []);
  const handleOpenCreditsTab = useCallback(() => handleNavigateView('credits'), [handleNavigateView]);

  const handleSelectSpeaker = useCallback(
    (speaker: Speaker) => {
      setSelectedSpeaker(speaker);
      pushHistory(activeView, activeDay, codelabsSubTab, codelabsZoneFilter, speaker.id);
    },
    [activeView, activeDay, codelabsSubTab, codelabsZoneFilter, pushHistory]
  );

  const handleCloseSpeaker = useCallback(() => {
    setSelectedSpeaker(null);
    pushHistory(activeView, activeDay, codelabsSubTab, codelabsZoneFilter, null);
  }, [activeView, activeDay, codelabsSubTab, codelabsZoneFilter, pushHistory]);

  const handleOpenSession = useCallback((session: ScheduleSession, slotTime: string) => {
    setSelectedSession({ session, slotTime });
  }, []);

  const handleCloseSession = useCallback(() => setSelectedSession(null), []);

  const activeSection = navSectionFor(activeView, activeDay);
  const onArchivePage = isArchivePage(activeView, activeDay);
  const archiveTitle =
    ARCHIVE_TITLES[
      activeView === 'schedule' || activeView === 'speakers' ? `${activeView}-${activeDay}` : activeView
    ];

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        showNowNext={!onArchivePage}
        onOpenSchedule={handleOpenSchedule}
      />

      <main id="main-content" tabIndex={-1} className={onArchivePage ? 'is-archive' : undefined}>
        {onArchivePage && archiveTitle && (
          <ArchiveBanner title={archiveTitle} onBack={handleBackToMore} />
        )}

        {activeView === 'overview' && <OverviewView onNavigateView={handleNavigateView} />}

        {activeView === 'schedule' && (
          <ScheduleView
            activeDay={activeDay}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenSession={handleOpenSession}
            onNavigateView={handleNavigateView}
          />
        )}

        {activeView === 'speakers' && (
          <SpeakersView
            activeDay={activeDay}
            onSelectSpeaker={handleSelectSpeaker}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onNavigateView={handleNavigateView}
          />
        )}

        {activeView === 'more' && (
          <MoreView
            savedCount={savedIds.length}
            onOpenPlan={handleOpenPlan}
            onNavigateView={handleNavigateView}
          />
        )}

        <Suspense fallback={<ArchiveLoading />}>
          {activeView === 'codelabs' && (
            <CodelabsView
              subTab={codelabsSubTab}
              onChangeSubTab={handleChangeSubTab}
              zoneFilter={codelabsZoneFilter}
              onChangeZoneFilter={handleChangeZoneFilter}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              copiedKey={copiedKey}
              onCopy={handleCopy}
              onNavigateView={handleNavigateView}
            />
          )}

          {activeView === 'credits' && (
            <CreditsView
              copiedKey={copiedKey}
              onCopy={handleCopy}
              onOpenCreditsVideo={handleOpenCreditsVideo}
              nowMs={nowMs}
            />
          )}

          {activeView === 'guide' && (
            <GuideView
              copiedKey={copiedKey}
              onCopy={handleCopy}
              onOpenCreditsTab={handleOpenCreditsTab}
              nowMs={nowMs}
            />
          )}
        </Suspense>
      </main>

      <SiteFooter />

      <BottomNav activeSection={activeSection} onSelectSection={handleSelectSection} />

      {planDrawerOpen && (
        <Suspense fallback={null}>
          <PlanDrawer
            open={planDrawerOpen}
            onClose={handleClosePlan}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onClearPlan={handleClearPlan}
            onNavigateView={handleNavigateView}
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />
        </Suspense>
      )}

      <SpeakerDrawer
        speaker={selectedSpeaker}
        onClose={handleCloseSpeaker}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
      />

      <SessionDrawer
        sessionInfo={selectedSession}
        onClose={handleCloseSession}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        onOpenSpeaker={handleSelectSpeaker}
      />

      <div
        role="status"
        aria-live="polite"
        className={toastMessage ? 'live-toast' : 'sr-only'}
      >
        {toastMessage ?? ''}
      </div>
    </>
  );
}

export default App;
