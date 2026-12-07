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
import type { CodelabsSubTab, ViewId } from './data/nav';
import type { ScheduleSession, Speaker } from './data/types';

const PLAN_STORAGE_KEY = 'devfest-nepal-2026-plan';

const VALID_VIEWS: ViewId[] = ['overview', 'schedule', 'speakers', 'codelabs', 'credits', 'guide'];

function getInitialView(): ViewId {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramView = params.get('view') as ViewId | null;
    if (paramView && VALID_VIEWS.includes(paramView)) {
      return paramView;
    }
  } catch {
    // Ignore URL issues
  }
  return 'overview';
}

function getInitialSavedIds(): string[] {
  try {
    const raw = window.localStorage.getItem(PLAN_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function App() {
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);
  const [codelabsSubTab, setCodelabsSubTab] = useState<CodelabsSubTab>('start-here');
  const [codelabsZoneFilter, setCodelabsZoneFilter] = useState<CodelabZoneFilter>('all');
  const [savedIds, setSavedIds] = useState<string[]>(getInitialSavedIds);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [planDrawerOpen, setPlanDrawerOpen] = useState(false);
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [selectedSession, setSelectedSession] = useState<{
    session: ScheduleSession;
    slotTime: string;
  } | null>(null);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('role');
      url.searchParams.set('view', activeView);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history issues
    }
  }, [activeView]);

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

  const handleNavigateView = useCallback(
    (view: ViewId, subTab?: CodelabsSubTab, zoneFilter?: CodelabZoneFilter) => {
      if (subTab) {
        setCodelabsSubTab(subTab);
      }
      if (zoneFilter !== undefined) {
        setCodelabsZoneFilter(zoneFilter);
      }
      setActiveView(view);
      document.documentElement.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    []
  );

  const handleOpenCreditsVideo = useCallback(() => {
    setActiveView('guide');
    window.setTimeout(() => {
      const target = document.getElementById('cloud-credits-video');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const handleToggleSave = (id: string, title: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      setToastMessage(exists ? `Removed "${title}" from My Plan` : `Saved "${title}" to My Plan`);
      return next;
    });
  };

  const handleClearPlan = () => {
    setSavedIds([]);
    setToastMessage('Cleared My Buildathon Plan');
  };

  const handleCopy = async (text: string, key: string, label: string) => {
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
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader
        activeView={activeView}
        onSelectView={handleNavigateView}
        savedCount={savedIds.length}
        onOpenPlan={() => setPlanDrawerOpen(true)}
        onOpenCreditsTab={() => handleNavigateView('credits')}
        onOpenCreditsVideo={handleOpenCreditsVideo}
      />

      <main id="main-content">
        {activeView === 'overview' && (
          <OverviewView
            onNavigateView={handleNavigateView}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />
        )}

        {activeView === 'schedule' && (
          <ScheduleView
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenSession={(session, slotTime) =>
              setSelectedSession({ session, slotTime })
            }
            onNavigateView={handleNavigateView}
          />
        )}

        {activeView === 'speakers' && (
          <SpeakersView
            onSelectSpeaker={(speaker) => setSelectedSpeaker(speaker)}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
          />
        )}

        {activeView === 'codelabs' && (
          <CodelabsView
            subTab={codelabsSubTab}
            onChangeSubTab={setCodelabsSubTab}
            zoneFilter={codelabsZoneFilter}
            onChangeZoneFilter={setCodelabsZoneFilter}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />
        )}

        {activeView === 'credits' && (
          <CreditsView
            copiedKey={copiedKey}
            onCopy={handleCopy}
            onOpenCreditsVideo={handleOpenCreditsVideo}
          />
        )}

        {activeView === 'guide' && (
          <GuideView
            copiedKey={copiedKey}
            onCopy={handleCopy}
            onOpenCreditsTab={() => handleNavigateView('credits')}
          />
        )}
      </main>

      <SiteFooter />

      <PlanDrawer
        open={planDrawerOpen}
        onClose={() => setPlanDrawerOpen(false)}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        onClearPlan={handleClearPlan}
        onNavigateView={handleNavigateView}
        copiedKey={copiedKey}
        onCopy={handleCopy}
      />

      <SpeakerDrawer
        speaker={selectedSpeaker}
        onClose={() => setSelectedSpeaker(null)}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
      />

      <SessionDrawer
        sessionInfo={selectedSession}
        onClose={() => setSelectedSession(null)}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        onOpenSpeaker={(speaker) => setSelectedSpeaker(speaker)}
      />

      <div aria-live="polite" className="sr-only">
        {toastMessage ?? ''}
      </div>

      {toastMessage && (
        <div className="live-toast" role="status">
          {toastMessage}
        </div>
      )}
    </>
  );
}

export default App;
