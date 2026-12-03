import { useEffect, useRef } from 'react';
import { Bookmark, Check, Copy, ExternalLink, Trash2, X } from 'lucide-react';
import { CODELABS, VIBE_CODE_PICK } from '../data/codelabs';
import { CONFIRMED_SPEAKERS, DEC5_SCHEDULE } from '../data/eventData';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { ScheduleSession, Speaker } from '../data/types';
import type { CodelabZoneFilter } from './CodelabsView';

interface PlanDrawerProps {
  open: boolean;
  onClose: () => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  onClearPlan: () => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter
  ) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
}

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
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      triggerRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const allSessions = DEC5_SCHEDULE.flatMap((slot) =>
    (slot.sessions ?? []).map((session) => ({ ...session, slotTime: slot.time }))
  );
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
      'DevFest Nepal 2026 — My Dec 5 Buildathon Plan (Islington College, Kathmandu)',
      'All times in NPT (UTC+05:45)',
      '',
    ];
    if (savedSessions.length > 0) {
      lines.push('SAVED SESSIONS:');
      for (const s of savedSessions) {
        lines.push(`- [${s.room} · ${s.slotTime}] ${s.title} (${s.speaker ?? 'GDG Kathmandu'})`);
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
    lines.push('Brit Cafe Builder Zone: Always open 10:30 AM – 4:45 PM NPT');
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
              Saved locally in this browser across Schedule and Codelabs.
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
                Nothing saved yet. Tap <strong>Save</strong> on any parallel session, speaker, or codelab to build your Dec 5 itinerary.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn-primary-amber"
                  onClick={() => {
                    onClose();
                    onNavigateView('codelabs', 'start-here');
                  }}
                >
                  Browse Start Here
                </button>
                <button
                  type="button"
                  className="btn-ghost-light"
                  onClick={() => {
                    onClose();
                    onNavigateView('schedule');
                  }}
                >
                  View Timetable
                </button>
              </div>
            </div>
          ) : (
            <>
              {savedSessions.length > 0 && (
                <div className="drawer-section">
                  <p className="drawer-label">Saved Sessions ({savedSessions.length})</p>
                  {savedSessions.map((session) => (
                    <div key={session.id} className="drawer-saved-row">
                      <div>
                        <p className="mono" style={{ fontSize: '0.8125rem', color: 'var(--builder-dark)' }}>
                          {session.room} · {session.slotTime}
                        </p>
                        <p style={{ fontWeight: 700, marginTop: '0.2rem' }}>{session.title}</p>
                        <p className="drawer-copy" style={{ fontSize: '0.875rem' }}>
                          {session.speaker}
                        </p>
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
                  ))}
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
                    onCopy(buildPlainTextItinerary(), itineraryCopyKey, 'Dec 5 Itinerary')
                  }
                >
                  {isItineraryCopied ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>Copied Itinerary</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy Itinerary</span>
                    </>
                  )}
                </button>
                <button type="button" className="btn-ghost-light" onClick={onClearPlan}>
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
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!speaker) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      triggerRef.current?.focus();
    };
  }, [speaker, onClose]);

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

          {speaker.audienceFit === 'Developer-focused' && (
            <div className="drawer-section">
              <p className="drawer-label">Optional Developer Stamp Path</p>
              <p className="drawer-copy">
                Builders earn Passport stamps in Brit Cafe without coding — this session is an optional deep dive if you want to explore code-level tooling.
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
          </div>

          <div className="drawer-section">
            <p className="drawer-label">Builder Passport Stamp Criteria</p>
            <ul className="drawer-list">
              {speaker.stampCriteria.map((criterion) => (
                <li key={criterion}>{criterion}</li>
              ))}
            </ul>
          </div>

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
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sessionInfo) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      triggerRef.current?.focus();
    };
  }, [sessionInfo, onClose]);

  if (!sessionInfo) return null;

  const { session, slotTime } = sessionInfo;
  const isSaved = savedIds.includes(session.id);
  const matchedSpeaker = CONFIRMED_SPEAKERS.find(
    (s) => s.name === session.speaker && s.room === session.room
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
              <p className="drawer-label">Prerequisites &amp; Passport Stamp</p>
              <p className="drawer-copy">{matchedSpeaker.prerequisites}</p>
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
              onClick={() => onToggleSave(session.id, session.title)}
            >
              {isSaved ? 'Saved in My Plan' : 'Save to My Plan'}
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
                Full Speaker &amp; Stamp Details
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
