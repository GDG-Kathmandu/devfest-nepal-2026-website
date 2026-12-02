import { useEffect, useState } from 'react';
import { CodelabsExplorerSection } from './components/CodelabsExplorerSection';
import { HeaderHero } from './components/HeaderHero';
import { PreFlightAndBadgesSection } from './components/PreFlightAndBadgesSection';
import { ScheduleSection } from './components/ScheduleSection';
import { SpeakersSection } from './components/SpeakersSection';
import { SubmissionsAndArcSection } from './components/SubmissionsAndArcSection';
import { VenueAndFooter } from './components/VenueAndFooter';
import type { RoleId } from './data/types';

const ROLE_STORAGE_KEY = 'devfest-nepal-2026-role';
const PLAN_STORAGE_KEY = 'devfest-nepal-2026-plan';

const VALID_ROLES: RoleId[] = ['builder', 'developer', 'speaker', 'organizer'];

function getInitialRole(): RoleId {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramRole = params.get('role') as RoleId | null;
    if (paramRole && VALID_ROLES.includes(paramRole)) {
      return paramRole;
    }
    const stored = window.localStorage.getItem(ROLE_STORAGE_KEY) as RoleId | null;
    if (stored && VALID_ROLES.includes(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return 'builder';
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
  const [activeRole, setActiveRole] = useState<RoleId>(getInitialRole);
  const [savedIds, setSavedIds] = useState<string[]>(getInitialSavedIds);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(ROLE_STORAGE_KEY, activeRole);
      const url = new URL(window.location.href);
      url.searchParams.set('role', activeRole);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history/storage errors
    }
  }, [activeRole]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleSave = (id: string, title: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      setToastMessage(exists ? `Removed "${title}" from My Plan` : `Saved "${title}" to My Plan`);
      return next;
    });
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

  const handleJumpToSaved = () => {
    setShowSavedOnly(true);
    const el = document.getElementById('codelabs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <HeaderHero
        activeRole={activeRole}
        onSelectRole={setActiveRole}
        savedCount={savedIds.length}
        onJumpToSaved={handleJumpToSaved}
      />

      <main id="main-content">
        <ScheduleSection
          activeRole={activeRole}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
        />

        <SpeakersSection />

        <PreFlightAndBadgesSection
          activeRole={activeRole}
          copiedKey={copiedKey}
          onCopy={handleCopy}
        />

        <CodelabsExplorerSection
          activeRole={activeRole}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          showSavedOnly={showSavedOnly}
          onSetShowSavedOnly={setShowSavedOnly}
          copiedKey={copiedKey}
          onCopy={handleCopy}
        />

        <SubmissionsAndArcSection />

        <VenueAndFooter />
      </main>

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
