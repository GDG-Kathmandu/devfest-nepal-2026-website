import { DEC19_SCHEDULE } from '../data/eventData';
import type { ScheduleSlot } from '../data/types';

/** Nepal Time is UTC+5:45 year round (no DST). */
const NPT_OFFSET_MIN = 5 * 60 + 45;
const EVENT_DATE = '2026-12-19';

export type NowNextPhase = 'before' | 'live' | 'between' | 'ended';

export interface NowNext {
  phase: NowNextPhase;
  /** Slot in progress (phase "live"). */
  current: ScheduleSlot | null;
  /** Next slot that has not started yet. */
  next: ScheduleSlot | null;
  /** Human label for the NPT clock, e.g. "Sat, Dec 19, 10:12 AM NPT". */
  nptLabel: string;
}

function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/** Shift an instant into NPT and read it with UTC getters. */
function nptParts(nowMs: number) {
  const d = new Date(nowMs + NPT_OFFSET_MIN * 60_000);
  const y = d.getUTCFullYear();
  const mo = String(d.getUTCMonth() + 1).padStart(2, '0');
  const da = String(d.getUTCDate()).padStart(2, '0');
  return {
    date: `${y}-${mo}-${da}`,
    minutes: d.getUTCHours() * 60 + d.getUTCMinutes(),
    d,
  };
}

function formatClock(min: number): string {
  const h24 = Math.floor(min / 60);
  const m = min % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatSlotStart(slot: ScheduleSlot): string {
  return slot.start ? formatClock(toMin(slot.start)) : slot.time;
}

export function getNowNext(nowMs: number, schedule: ScheduleSlot[] = DEC19_SCHEDULE): NowNext {
  const { date, minutes, d } = nptParts(nowMs);
  const slots = schedule.filter((s) => s.start && s.end);
  const label = `${d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })}, ${formatClock(minutes)} NPT`;

  if (date < EVENT_DATE) {
    return { phase: 'before', current: null, next: slots[0] ?? null, nptLabel: label };
  }
  if (date > EVENT_DATE) {
    return { phase: 'ended', current: null, next: null, nptLabel: label };
  }
  const current = slots.find((s) => minutes >= toMin(s.start!) && minutes < toMin(s.end!)) ?? null;
  const next = slots.find((s) => toMin(s.start!) > minutes) ?? null;
  if (current) return { phase: 'live', current, next, nptLabel: label };
  if (next) {
    return { phase: slots[0] && next === slots[0] ? 'before' : 'between', current: null, next, nptLabel: label };
  }
  return { phase: 'ended', current: null, next: null, nptLabel: label };
}

/**
 * Current time in ms. For testing, append ?now=2026-12-18T10:00:00+05:45 (any ISO string
 * with an offset) to the URL to pin the clock.
 */
export function getClockMs(): number {
  if (typeof window !== 'undefined') {
    const raw = new URLSearchParams(window.location.search).get('now');
    if (raw) {
      const t = Date.parse(raw);
      if (!Number.isNaN(t)) return t;
    }
  }
  return Date.now();
}
