import { useRef } from 'react';
import { Check, Copy, ExternalLink, Trash2, X } from 'lucide-react';
import { CODELABS, VIBE_CODE_PICK } from '../data/codelabs';
import {
  ALL_SPEAKERS,
  DEC5_SCHEDULE,
  DEC18_SCHEDULE,
  DEC19_SCHEDULE,
  VENUE_INFO,
} from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';
import { useModalDrawer } from './Drawers';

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
                Nothing saved yet. Tap <strong>Save</strong> on any Sat, Dec 19 Conference Day talk or self-paced codelab to build your DevFest itinerary.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn-primary-amber"
                  onClick={() => {
                    onClose();
                    onNavigateView('schedule', undefined, undefined, 'dec19');
                  }}
                >
                  Explore Dec 19 Schedule
                </button>
                <button
                  type="button"
                  className="btn-ghost-light"
                  onClick={() => {
                    onClose();
                    onNavigateView('speakers', undefined, undefined, 'dec19');
                  }}
                >
                  6 Speakers
                </button>
                <a
                  href={VENUE_INFO.dec19RegistrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <span>Register (Dec 19)</span>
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

