import { useEffect, useRef, type RefObject } from 'react';
import { Bookmark, Check, Copy, ExternalLink, Trash2, X } from 'lucide-react';
import { CODELABS, VIBE_CODE_PICK } from '../data/codelabs';
import {
  ALL_SPEAKERS,
  DEC5_SCHEDULE,
  DEC18_SCHEDULE,
  DEC19_SCHEDULE,
  VENUE_INFO,
} from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId, ScheduleSession, Speaker } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getBackgroundRegions(): HTMLElement[] {
  const selectors = ['.site-header', '.cloud-credit-banner', '#main-content', 'footer'];
  return selectors
    .map((sel) => document.querySelector<HTMLElement>(sel))
    .filter((el): el is HTMLElement => Boolean(el));
}

function useModalDrawer(
  isOpen: boolean,
  onClose: () => void,
  panelRef: RefObject<HTMLDivElement | null>,
  closeBtnRef: RefObject<HTMLButtonElement | null>
) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const triggerEl = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const bgRegions = getBackgroundRegions();
    for (const region of bgRegions) {
      region.inert = true;
    }

    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      for (const region of bgRegions) {
        region.inert = false;
      }
      window.requestAnimationFrame(() => {
        if (!document.querySelector('[role="dialog"]')) {
          triggerEl?.focus();
        }
      });
    };
  }, [isOpen, panelRef, closeBtnRef]);
}

interface PlanDrawerProps {
  open: boolean;
  onClose: () => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  onClearPlan: () => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
  ) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
}

const DAY_BADGE_MAP: Record<EventDayId, string> = {
  dec18: 'Dec 18',
  dec19: 'Dec 19',
  dec5: 'Dec 5 Archive',
};

export function PlanDrawer({
  open,
  onClose,
  savedIds,
  onToggleSave,
  onClearPlan,
  onNavigateView,
  copiedKey,
  onCopy,
}: PlanDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useModalDrawer(open, onClose, panelRef, closeBtnRef);

  if (!open) return null;

  const allSessions = [
    ...DEC18_SCHEDULE.flatMap((slot) =>
      (slot.sessions ?? []).map((session) => ({
        ...session,
        eventDay: (session.eventDay ?? 'dec18') as EventDayId,
        slotTime: slot.time,
      }))
    ),
    ...DEC19_SCHEDULE.flatMap((slot) =>
      (slot.sessions ?? []).map((session) => ({
        ...session,
        eventDay: (session.eventDay ?? 'dec19') as EventDayId,
        slotTime: slot.time,
      }))
    ),
    ...DEC5_SCHEDULE.flatMap((slot) =>
      (slot.sessions ?? []).map((session) => ({
        ...session,
        eventDay: (session.eventDay ?? 'dec5') as EventDayId,
        slotTime: slot.time,
      }))
    ),
  ];
  const savedSessions = allSessions.filter((s) => savedIds.includes(s.id));

  const allLabs = [
    {
      id: VIBE_CODE_PICK.id,
      title: VIBE_CODE_PICK.title,
      zone: VIBE_CODE_PICK.zone,
      durationDisplay: VIBE_CODE_PICK.durationDisplay,
      url: VIBE_CODE_PICK.url,
    },
    ...CODELABS,
  ];
  const savedLabs = allLabs.filter((lab) => savedIds.includes(lab.id));

  const buildPlainTextItinerary = () => {
    const lines: string[] = [
      'DevFest Nepal 2026 — My Personal Plan (Islington College, Kathmandu)',
      'All times in NPT (UTC+05:45)',
      '',
    ];
    if (savedSessions.length > 0) {
      lines.push('SAVED SESSIONS:');
      for (const s of savedSessions) {
        lines.push(
          `- [${DAY_BADGE_MAP[s.eventDay]} · ${s.room} · ${s.slotTime}] ${s.title} (${s.speaker ?? 'GDG Kathmandu'})`
        );
      }
      lines.push('');
    }
    if (savedLabs.length > 0) {
      lines.push('SAVED CODELABS:');
      for (const lab of savedLabs) {
        lines.push(`- [${lab.zone} · ${lab.durationDisplay}] ${lab.title}\n  ${lab.url}`);
      }
      lines.push('');
    }
    lines.push(`Dec 18 Registration: ${VENUE_INFO.dec18RegistrationUrl}`);
    lines.push(`Dec 19 Registration: ${VENUE_INFO.dec19RegistrationUrl}`);
    return lines.join('\n');
  };

  const itineraryCopyKey = 'plan-itinerary';
  const isItineraryCopied = copiedKey === itineraryCopyKey;

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="plan-drawer-title"
      >
        <div className="drawer-header">
          <div>
            <h2 id="plan-drawer-title" className="drawer-title">
              My Buildathon Plan ({savedIds.length})
            </h2>
            <p className="drawer-copy" style={{ marginTop: '0.25rem' }}>
              Saved locally in this browser across Schedule, Speakers, and Codelabs.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="drawer-close-btn"
            aria-label="Close My Plan drawer"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {savedIds.length === 0 ? (
            <div className="drawer-section">
              <p className="drawer-copy" style={{ marginBottom: '1.25rem' }}>
                Nothing saved yet. Tap <strong>Save</strong> on any Fri, Dec 18 workshop, Sat, Dec 19 main-stage talk, or self-paced codelab to build your Doomsday Buildathon &amp; DevFest itinerary.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn-primary-amber"
                  onClick={() => {
                    onClose();
                    onNavigateView('schedule', undefined, undefined, 'dec18');
                  }}
                >
                  Explore Dec 18 Schedule
                </button>
                <button
                  type="button"
                  className="btn-ghost-light"
                  onClick={() => {
                    onClose();
                    onNavigateView('speakers', undefined, undefined, 'dec18');
                  }}
                >
                  6 Mentors &amp; Setup
                </button>
                <a
                  href={VENUE_INFO.dec18RegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <span>Register (Dec 18)</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <>
              {savedSessions.length > 0 && (
                <div className="drawer-section">
                  <p className="drawer-label">Saved Sessions ({savedSessions.length})</p>
                  {savedSessions.map((session) => {
                    const matchedSpeaker = ALL_SPEAKERS.find(
                      (s) =>
                        s.sessionId === session.id ||
                        (s.name === session.speaker && s.room === session.room)
                    );
                    return (
                      <div key={session.id} className="drawer-saved-row">
                        <div>
                          <p className="mono" style={{ fontSize: '0.8125rem', color: 'var(--builder-dark)' }}>
                            {DAY_BADGE_MAP[session.eventDay]} · {session.room} · {session.slotTime}
                          </p>
                          <p style={{ fontWeight: 700, marginTop: '0.2rem' }}>{session.title}</p>
                          <p className="drawer-copy" style={{ fontSize: '0.875rem' }}>
                            {session.speaker}
                          </p>
                          {matchedSpeaker?.resources && matchedSpeaker.resources.length > 0 && (
                            <div className="drawer-resource-links">
                              {matchedSpeaker.resources.map((res) => (
                                <a
                                  key={res.url}
                                  href={res.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-link-dark"
                                >
                                  <span>{res.label}</span>
                                  <ExternalLink size={13} aria-hidden="true" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          className="drawer-close-btn"
                          aria-label={`Remove ${session.title}`}
                          onClick={() => onToggleSave(session.id, session.title)}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {savedLabs.length > 0 && (
                <div className="drawer-section">
                  <p className="drawer-label">Saved Codelabs ({savedLabs.length})</p>
                  {savedLabs.map((lab) => (
                    <div key={lab.id} className="drawer-saved-row">
                      <div>
                        <p className="mono" style={{ fontSize: '0.8125rem', color: 'var(--developer-dark)' }}>
                          {lab.zone} · {lab.durationDisplay}
                        </p>
                        <p style={{ fontWeight: 700, marginTop: '0.2rem' }}>{lab.title}</p>
                        <a
                          href={lab.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link-dark"
                        >
                          <span>Open Codelab</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      </div>
                      <button
                        type="button"
                        className="drawer-close-btn"
                        aria-label={`Remove ${lab.title}`}
                        onClick={() => onToggleSave(lab.id, lab.title)}
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div
                className="drawer-section"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
              >
                <button
                  type="button"
                  className="btn-primary-amber"
                  onClick={() =>
                    onCopy(buildPlainTextItinerary(), itineraryCopyKey, 'Buildathon Shortlist')
                  }
                >
                  {isItineraryCopied ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>Copied Shortlist</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy Shortlist</span>
                    </>
                  )}
                </button>
                <a
                  href={VENUE_INFO.dec18RegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <span>Register (Dec 18)</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={VENUE_INFO.dec19RegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <span>Register (Dec 19)</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <button type="button" className="btn-subtle-dark" onClick={onClearPlan}>
                  Clear saved plan
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface SpeakerDrawerProps {
  speaker: Speaker | null;
  onClose: () => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
}

export function SpeakerDrawer({
  speaker,
  onClose,
  savedIds,
  onToggleSave,
}: SpeakerDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useModalDrawer(Boolean(speaker), onClose, panelRef, closeBtnRef);

  if (!speaker) return null;

  const isSaved = savedIds.includes(speaker.sessionId);

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="speaker-drawer-title"
      >
        <div className="drawer-header">
          <div>
            <p className="mono" style={{ fontSize: '0.8125rem', color: 'var(--builder-dark)' }}>
              {speaker.room} · {speaker.block}
            </p>
            <h2 id="speaker-drawer-title" className="drawer-title" style={{ marginTop: '0.25rem' }}>
              {speaker.name}
            </h2>
            {speaker.affiliation && (
              <p className="drawer-copy" style={{ fontSize: '0.875rem', marginTop: '0.2rem' }}>
                {speaker.affiliation}
              </p>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="drawer-close-btn"
            aria-label="Close speaker details"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-section">
            <p className="drawer-label">Session Topic</p>
            <h3 style={{ fontSize: '1.1875rem', fontWeight: 700, lineHeight: 1.3 }}>
              {speaker.topic}
            </h3>
            <p className="drawer-copy" style={{ marginTop: '0.5rem' }}>
              {speaker.plainEnglishSummary}
            </p>
          </div>

          {speaker.eventDay === 'dec5' && speaker.audienceFit === 'Developer-focused' && (
            <div className="drawer-section">
              <p className="drawer-label">Optional Developer Stamp Path</p>
              <p className="drawer-copy">
                Builders earned Passport stamps in Brit Cafe without coding — this Dec 5 archive session is an optional deep dive into code-level tooling.
              </p>
            </div>
          )}

          <div className="drawer-section">
            <p className="drawer-label">Technical Depth &amp; Architecture</p>
            <p className="drawer-copy">{speaker.developerTakeaway}</p>
          </div>

          <div className="drawer-section">
            <p className="drawer-label">Prerequisites &amp; Prep</p>
            <p className="drawer-copy">{speaker.prerequisites}</p>
            {speaker.setupChecklist && speaker.setupChecklist.length > 0 && (
              <ul className="drawer-list" style={{ marginTop: '0.65rem' }}>
                {speaker.setupChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>

          {speaker.eventDay === 'dec5' &&
            speaker.stampCriteria &&
            speaker.stampCriteria.length > 0 && (
              <div className="drawer-section">
                <p className="drawer-label">Builder Passport Stamp Criteria</p>
                <ul className="drawer-list">
                  {speaker.stampCriteria.map((criterion) => (
                    <li key={criterion}>{criterion}</li>
                  ))}
                </ul>
              </div>
            )}

          {speaker.resources && speaker.resources.length > 0 && (
            <div className="drawer-section">
              <p className="drawer-label">
                {speaker.resourcesHeading ?? 'Session Links & Materials'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                {speaker.resources.map((res) => (
                  <a
                    key={res.url}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-dark"
                  >
                    <span>{res.label}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div
            className="drawer-section"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
          >
            <button
              type="button"
              className="btn-primary-amber"
              aria-pressed={isSaved}
              onClick={() => onToggleSave(speaker.sessionId, speaker.topic)}
            >
              {isSaved ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Saved in My Plan</span>
                </>
              ) : (
                <>
                  <Bookmark size={16} aria-hidden="true" />
                  <span>Save Session</span>
                </>
              )}
            </button>
            <a
              href={speaker.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <span>Connect on LinkedIn</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SessionDrawerProps {
  sessionInfo: { session: ScheduleSession; slotTime: string } | null;
  onClose: () => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  onOpenSpeaker: (speaker: Speaker) => void;
}

export function SessionDrawer({
  sessionInfo,
  onClose,
  savedIds,
  onToggleSave,
  onOpenSpeaker,
}: SessionDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useModalDrawer(Boolean(sessionInfo), onClose, panelRef, closeBtnRef);

  if (!sessionInfo) return null;

  const { session, slotTime } = sessionInfo;
  const isSaved = savedIds.includes(session.id);
  const matchedSpeaker = ALL_SPEAKERS.find(
    (s) =>
      s.sessionId === session.id ||
      (s.name === session.speaker && s.room === session.room)
  );

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-drawer-title"
      >
        <div className="drawer-header">
          <div>
            <p className="mono" style={{ fontSize: '0.8125rem', color: 'var(--builder-dark)' }}>
              {session.room} · {slotTime}
            </p>
            <h2 id="session-drawer-title" className="drawer-title" style={{ marginTop: '0.25rem' }}>
              {session.title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="drawer-close-btn"
            aria-label="Close session details"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-section">
            <p className="drawer-label">Build Zone &amp; Speaker</p>
            <p className="drawer-copy">
              <strong>{session.speaker}</strong> · {session.zoneName} ({session.audienceTag})
            </p>
          </div>

          <div className="drawer-section">
            <p className="drawer-label">Session Overview</p>
            <p className="drawer-copy">{session.summary}</p>
          </div>

          {matchedSpeaker && (
            <div className="drawer-section">
              <p className="drawer-label">
                {matchedSpeaker.eventDay === 'dec5'
                  ? 'Prerequisites & Passport Stamp'
                  : 'Prerequisites & Prep'}
              </p>
              <p className="drawer-copy">{matchedSpeaker.prerequisites}</p>
              {matchedSpeaker.setupChecklist && matchedSpeaker.setupChecklist.length > 0 && (
                <ul className="drawer-list" style={{ marginTop: '0.65rem' }}>
                  {matchedSpeaker.setupChecklist.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {matchedSpeaker?.resources && matchedSpeaker.resources.length > 0 && (
            <div className="drawer-section">
              <p className="drawer-label">
                {matchedSpeaker.resourcesHeading ?? 'Session Links & Materials'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                {matchedSpeaker.resources.map((res) => (
                  <a
                    key={res.url}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link-dark"
                  >
                    <span>{res.label}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="drawer-section" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button
              type="button"
              className="btn-primary-amber"
              aria-pressed={isSaved}
              onClick={() => onToggleSave(session.id, session.title)}
            >
              {isSaved ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Saved in My Plan</span>
                </>
              ) : (
                <>
                  <Bookmark size={16} aria-hidden="true" />
                  <span>Save to My Plan</span>
                </>
              )}
            </button>

            {matchedSpeaker && (
              <button
                type="button"
                className="btn-ghost-light"
                onClick={() => {
                  onClose();
                  onOpenSpeaker(matchedSpeaker);
                }}
              >
                Full Speaker Details
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
