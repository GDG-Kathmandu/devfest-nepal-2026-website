import { useEffect, useState } from 'react';
import type { ScheduleSlot } from '../data/types';
import { formatSlotStart, getClockMs, getNowNext, type NowNextPhase } from '../lib/nowNext';

function slotLabel(slot: ScheduleSlot): string {
  const talk = slot.sessions?.[0];
  return talk?.speaker ? `${talk.speaker}: ${talk.title}` : slot.title;
}

export function useClockMs(): number {
  const [nowMs, setNowMs] = useState(getClockMs);
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(getClockMs()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return nowMs;
}

export interface NowNextText {
  phase: NowNextPhase;
  nowLabel: string;
  nowText: string;
  nextLabel: string;
  nextText: string;
  /** NPT clock, e.g. "12:10 PM NPT". */
  clock: string;
  /** Id of the slot in progress, if any. */
  currentId?: string;
}

/** Plain-English Now / Next lines for Dec 19, in Nepal Time (UTC+5:45). */
export function describeNowNext(nowMs: number): NowNextText {
  const { phase, current, next, nptLabel } = getNowNext(nowMs);
  const clock = nptLabel.split(', ').slice(-1)[0] ?? nptLabel;
  const isEventDay = nptLabel.includes('Dec 19');

  if (phase === 'before') {
    return {
      phase,
      nowLabel: 'Starts',
      nowText: next
        ? isEventDay
          ? `Today at ${formatSlotStart(next)} NPT, Kumari Hall`
          : `Sat, Dec 19 at ${formatSlotStart(next)} NPT, Kumari Hall`
        : 'Sat, Dec 19',
      nextLabel: 'First',
      nextText: next ? slotLabel(next) : 'Registration & Check-In',
      clock: isEventDay ? clock : nptLabel,
    };
  }
  if (phase === 'live' && current) {
    return {
      phase,
      nowLabel: 'Now',
      nowText: slotLabel(current),
      nextLabel: 'Next',
      nextText: next ? `${formatSlotStart(next)} · ${slotLabel(next)}` : 'Event ends at 4:00 PM',
      clock,
      currentId: current.id,
    };
  }
  if (phase === 'between' && next) {
    return {
      phase,
      nowLabel: 'Now',
      nowText: 'Short break',
      nextLabel: 'Next',
      nextText: `${formatSlotStart(next)} · ${slotLabel(next)}`,
      clock,
    };
  }
  return {
    phase: 'ended',
    nowLabel: 'Done',
    nowText: 'DevFest Nepal 2026 has ended. Thank you for joining.',
    nextLabel: 'Next',
    nextText: 'Stay in touch with GDG Kathmandu on Discord and #DevFestNepal',
    clock: isEventDay ? clock : nptLabel,
  };
}

interface NowNextStripProps {
  /** Opens the schedule (or scrolls to the live slot when already there). */
  onOpenSchedule: () => void;
}

/**
 * Compact two-line Now / Next strip that sits inside the sticky header on the
 * four top-level pages. Fixed height so the 30-second refresh never shifts layout.
 */
export function NowNextStrip({ onOpenSchedule }: NowNextStripProps) {
  const nowMs = useClockMs();
  const t = describeNowNext(nowMs);

  return (
    <div className="now-strip" data-phase={t.phase}>
      <div className="container">
        <a
          className="now-strip-link"
          href="?view=schedule&day=dec19"
          onClick={(e) => {
            e.preventDefault();
            onOpenSchedule();
          }}
        >
          <span className="now-strip-row">
            <span className="now-strip-label">{t.nowLabel}</span>
            <span className="now-strip-text">{t.nowText}</span>
            <span className="now-strip-clock tabular">{t.clock}</span>
          </span>
          <span className="now-strip-row is-next">
            <span className="now-strip-label">{t.nextLabel}</span>
            <span className="now-strip-text">{t.nextText}</span>
          </span>
          <span className="sr-only">Open the full schedule</span>
        </a>
      </div>
    </div>
  );
}
