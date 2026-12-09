import { useCallback, useEffect, useState } from 'react';
import { CodelabsView, type CodelabZoneFilter } from './components/CodelabsView';
import { CreditsView } from './components/CreditsView';
import { PlanDrawer, SessionDrawer, SpeakerDrawer } from './components/Drawers';
import { GuideView } from './components/GuideView';
import { OverviewView } from './components/OverviewView';
import { ScheduleView } from './components/ScheduleView';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SpeakersView } from './components/SpeakersView';
import { CONFIRMED_SPEAKERS } from './data/eventData';
import type { CodelabsSubTab, ViewId } from './data/nav';
import type { ScheduleSession, Speaker } from './data/types';

const PLAN_STORAGE_KEY = 'devfest-nepal-2026-plan';

const VALID_VIEWS: ViewId[] = ['overview', 'schedule', 'speakers', 'codelabs', 'credits', 'guide'];
const VALID_SUB_TABS: CodelabsSubTab[] = ['start-here', 'all', 'prompts', 'recipes-decks'];
const VALID_ZONES: CodelabZoneFilter[] = ['all', 'LT-04', 'LT-05', 'SR-07'];

const VIEW_TITLES: Record<ViewId, string> = {
  overview: 'DevFest Nepal 2026 · Agents of Change: Buildathon | GDG Kathmandu',
  schedule: 'Dec 5 Schedule Archive · DevFest Nepal 2026 | GDG Kathmandu',
  speakers: 'Speakers, Slides & Repos · DevFest Nepal 2026 | GDG Kathmandu',
  codelabs: 'Codelabs, Prompts & Decks · DevFest Nepal 2026 | GDG Kathmandu',
  credits: 'Daily $5 Google Cloud Credits (Dec 7–15) · DevFest Nepal 2026',
  guide: 'Setup Guide, Credits Video & Badges · DevFest Nepal 2026',
};

const CODELAB_SUBTAB_TITLES: Record<CodelabsSubTab, string> = {
  'start-here': 'Start Here Codelabs · DevFest Nepal 2026 | GDG Kathmandu',
  all: 'All 51 Codelabs · DevFest Nepal 2026 | GDG Kathmandu',
  prompts: 'Starter Prompts · DevFest Nepal 2026 | GDG Kathmandu',
  'recipes-decks': 'Recipes & Facilitator Decks · DevFest Nepal 2026 | GDG Kathmandu',
};

interface UrlNavState {
  view: ViewId;
  subTab: CodelabsSubTab;
  zone: CodelabZoneFilter;
  speaker: Speaker | null;
}

function readUrlNavState(): UrlNavState {
  try {
    const params = new URLSearchParams(window.location.search);
    const rawView = params.get('view') as ViewId | null;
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

    const subTab: CodelabsSubTab =
      rawTab && VALID_SUB_TABS.includes(rawTab) ? rawTab : 'start-here';

    const zone: CodelabZoneFilter =
      rawZone && VALID_ZONES.includes(rawZone) ? rawZone : 'all';

    const speaker = rawSpeaker
      ? CONFIRMED_SPEAKERS.find((s) => s.id === rawSpeaker) ?? null
      : null;

    return { view, subTab, zone, speaker };
  } catch {
    return { view: 'overview', subTab: 'start-here', zone: 'all', speaker: null };
  }
}

function migrateLegacyPlanId(id: string): string {
  if (id === 'b1-lt06') return 'b1-sr07';
  if (id === 'b2-lt06') return 'b2-sr07';
  if (id.startsWith('lt06-')) return `sr07-${id.slice(5)}`;
  return id;
}

function getInitialSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const migrated = parsed
      .filter((x): x is string => typeof x === 'string')
      .map(migrateLegacyPlanId);
    return Array.from(new Set(migrated));
  } catch {
    return [];
  }
}

function buildUrl(
  view: ViewId,
  subTab: CodelabsSubTab,
  zone: CodelabZoneFilter,
  speakerId: string | null,
  hash = ''
): string {
  const url = new URL(window.location.href);
  url.searchParams.delete('role');
  url.searchParams.set('view', view);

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
      activeView === 'codelabs' ? CODELAB_SUBTAB_TITLES[codelabsSubTab] : VIEW_TITLES[activeView];
  }, [activeView, codelabsSubTab]);

  useEffect(() => {
    try {
      const normalizedUrl = buildUrl(
        initialNav.view,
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
      subTab: CodelabsSubTab,
      zone: CodelabZoneFilter,
      speakerId: string | null,
      hash = ''
    ) => {
      try {
        const nextUrl = buildUrl(view, subTab, zone, speakerId, hash);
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
    (view: ViewId, subTab?: CodelabsSubTab, zoneFilter?: CodelabZoneFilter) => {
      const nextSubTab = subTab ?? codelabsSubTab;
      const nextZone = zoneFilter !== undefined ? zoneFilter : codelabsZoneFilter;
      if (subTab) {
        setCodelabsSubTab(subTab);
      }
      if (zoneFilter !== undefined) {
        setCodelabsZoneFilter(zoneFilter);
      }
      setActiveView(view);
      pushHistory(view, nextSubTab, nextZone, selectedSpeaker?.id ?? null);
      document.documentElement.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [codelabsSubTab, codelabsZoneFilter, selectedSpeaker, pushHistory]
  );

  const handleChangeSubTab = useCallback(
    (tab: CodelabsSubTab) => {
      setCodelabsSubTab(tab);
      pushHistory('codelabs', tab, codelabsZoneFilter, selectedSpeaker?.id ?? null);
    },
    [codelabsZoneFilter, selectedSpeaker, pushHistory]
  );

  const handleChangeZoneFilter = useCallback(
    (zone: CodelabZoneFilter) => {
      setCodelabsZoneFilter(zone);
      pushHistory('codelabs', codelabsSubTab, zone, selectedSpeaker?.id ?? null);
    },
    [codelabsSubTab, selectedSpeaker, pushHistory]
  );

  const handleOpenCreditsVideo = useCallback(() => {
    setActiveView('guide');
    pushHistory('guide', codelabsSubTab, codelabsZoneFilter, selectedSpeaker?.id ?? null, '#cloud-credits-video');
    window.setTimeout(() => {
      const target = document.getElementById('cloud-credits-video');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    }, 60);
  }, [codelabsSubTab, codelabsZoneFilter, selectedSpeaker, pushHistory]);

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
      pushHistory(activeView, codelabsSubTab, codelabsZoneFilter, speaker.id);
    },
    [activeView, codelabsSubTab, codelabsZoneFilter, pushHistory]
  );

  const handleCloseSpeaker = useCallback(() => {
    setSelectedSpeaker(null);
    pushHistory(activeView, codelabsSubTab, codelabsZoneFilter, null);
  }, [activeView, codelabsSubTab, codelabsZoneFilter, pushHistory]);

  const handleOpenSession = useCallback((session: ScheduleSession, slotTime: string) => {
    setSelectedSession({ session, slotTime });
  }, []);

  const handleCloseSession = useCallback(() => setSelectedSession(null), []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader
        activeView={activeView}
        onSelectView={handleNavigateView}
        savedCount={savedIds.length}
        onOpenPlan={handleOpenPlan}
        onOpenCreditsTab={handleOpenCreditsTab}
        onOpenCreditsVideo={handleOpenCreditsVideo}
        nowMs={nowMs}
      />

      <main id="main-content" tabIndex={-1}>
        {activeView === 'overview' && (
          <OverviewView
            onNavigateView={handleNavigateView}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            copiedKey={copiedKey}
            onCopy={handleCopy}
            nowMs={nowMs}
          />
        )}

        {activeView === 'schedule' && (
          <ScheduleView
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenSession={handleOpenSession}
            onNavigateView={handleNavigateView}
          />
        )}

        {activeView === 'speakers' && (
          <SpeakersView
            onSelectSpeaker={handleSelectSpeaker}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onNavigateView={handleNavigateView}
          />
        )}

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
      </main>

      <SiteFooter onNavigateView={handleNavigateView} />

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
