import { useEffect, useState } from 'react';
import type { ScheduleSlot } from '../data/types';
import { formatSlotStart, getClockMs, getNowNext } from '../lib/nowNext';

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

/** Live "Now / Next" strip for Dec 19, driven by Asia/Kathmandu (UTC+5:45) time. */
export function NowNextPanel({ onDark = false }: { onDark?: boolean }) {
  const nowMs = useClockMs();

  const { phase, current, next, nptLabel } = getNowNext(nowMs);

  let nowText: string;
  let nextText: string | null = null;
  if (phase === 'before') {
    nowText = next
      ? next.start && nptLabel.includes('Dec 19')
        ? `Starts at ${formatSlotStart(next)} NPT`
        : `Starts Sat, Dec 19 at ${formatSlotStart(next)} NPT`
      : 'Starts Sat, Dec 19';
    nextText = next ? slotLabel(next) : null;
  } else if (phase === 'live' && current) {
    nowText = slotLabel(current);
    nextText = next ? `${slotLabel(next)} at ${formatSlotStart(next)}` : 'Event wraps up after this';
  } else if (phase === 'between' && next) {
    nowText = 'Break between sessions';
    nextText = `${slotLabel(next)} at ${formatSlotStart(next)}`;
  } else {
    nowText = 'Event ended';
    nextText = 'Thank you for joining. 30 Days of Building follows in Jan 2027.';
  }

  const labelA = phase === 'before' ? 'Starts' : phase === 'ended' ? 'Status' : 'Now';
  const labelB = phase === 'before' ? 'First up' : phase === 'ended' ? 'Next' : 'Next';

  return (
    <div
      className={`now-next ${onDark ? 'is-dark' : ''}`}
      role="status"
      aria-live="polite"
      data-phase={phase}
    >
      <div className="now-next-cell">
        <span className="now-next-label">{labelA}</span>
        <span className="now-next-value">
          {phase === 'before' ? nowText.replace(/^Starts /, '') : nowText}
        </span>
      </div>
      {nextText && (
        <div className="now-next-cell">
          <span className="now-next-label">{labelB}</span>
          <span className="now-next-value">{nextText}</span>
        </div>
      )}
      <span className="now-next-clock tabular">{nptLabel}</span>
    </div>
  );
}
