export type CreditPeriod = 'AM' | 'PM';
export type CreditSlotStatus = 'live' | 'upcoming' | 'ended';

export interface CreditSlot {
  id: string;
  number: number;
  dateKey: string;
  dateLabel: string;
  period: CreditPeriod;
  windowLabel: string;
  shortWindowLabel: string;
  url: string;
  slug: string;
  startEpochMs: number;
  endEpochMs: number;
}

export interface CreditDay {
  dateKey: string;
  dayName: string;
  dateShort: string;
  am: CreditSlot;
  pm: CreditSlot;
}

const CREDIT_URL_BASE = 'https://g.dev/credits/gdg-kathmandu-agents-of-change-2026-';
const NPT_OFFSET_MS = (5 * 60 + 45) * 60 * 1000;

interface RawDaySpec {
  dateKey: string;
  dayName: string;
  dateShort: string;
  nextDateKey: string;
  amNum: number;
  pmNum: number;
}

const RAW_DAYS: RawDaySpec[] = [
  { dateKey: '2026-12-07', dayName: 'Mon', dateShort: 'Dec 7', nextDateKey: '2026-12-08', amNum: 3, pmNum: 4 },
  { dateKey: '2026-12-08', dayName: 'Tue', dateShort: 'Dec 8', nextDateKey: '2026-12-09', amNum: 5, pmNum: 6 },
  { dateKey: '2026-12-09', dayName: 'Wed', dateShort: 'Dec 9', nextDateKey: '2026-12-10', amNum: 7, pmNum: 8 },
  { dateKey: '2026-12-10', dayName: 'Thu', dateShort: 'Dec 10', nextDateKey: '2026-12-11', amNum: 9, pmNum: 10 },
  { dateKey: '2026-12-11', dayName: 'Fri', dateShort: 'Dec 11', nextDateKey: '2026-12-12', amNum: 11, pmNum: 12 },
  { dateKey: '2026-12-12', dayName: 'Sat', dateShort: 'Dec 12', nextDateKey: '2026-12-13', amNum: 13, pmNum: 14 },
  { dateKey: '2026-12-13', dayName: 'Sun', dateShort: 'Dec 13', nextDateKey: '2026-12-14', amNum: 15, pmNum: 16 },
  { dateKey: '2026-12-14', dayName: 'Mon', dateShort: 'Dec 14', nextDateKey: '2026-12-15', amNum: 17, pmNum: 18 },
  { dateKey: '2026-12-15', dayName: 'Tue', dateShort: 'Dec 15', nextDateKey: '2026-12-16', amNum: 19, pmNum: 20 },
];

function makeSlot(
  day: RawDaySpec,
  period: CreditPeriod,
  num: number,
  startIso: string,
  endIso: string
): CreditSlot {
  const slug = `gdg-kathmandu-agents-of-change-2026-${num}`;
  const isAm = period === 'AM';
  return {
    id: `credit-${num}`,
    number: num,
    dateKey: day.dateKey,
    dateLabel: `${day.dayName}, ${day.dateShort}`,
    period,
    windowLabel: isAm ? '12:00 AM – 12:00 PM NPT' : '12:00 PM – 12:00 AM NPT',
    shortWindowLabel: isAm ? '12 AM – 12 PM' : '12 PM – 12 AM',
    url: `${CREDIT_URL_BASE}${num}`,
    slug,
    startEpochMs: Date.parse(startIso),
    endEpochMs: Date.parse(endIso),
  };
}

export const DAILY_CREDIT_DAYS: CreditDay[] = RAW_DAYS.map((day) => ({
  dateKey: day.dateKey,
  dayName: day.dayName,
  dateShort: day.dateShort,
  am: makeSlot(
    day,
    'AM',
    day.amNum,
    `${day.dateKey}T00:00:00+05:45`,
    `${day.dateKey}T12:00:00+05:45`
  ),
  pm: makeSlot(
    day,
    'PM',
    day.pmNum,
    `${day.dateKey}T12:00:00+05:45`,
    `${day.nextDateKey}T00:00:00+05:45`
  ),
}));

export const ALL_CREDIT_SLOTS: CreditSlot[] = DAILY_CREDIT_DAYS.flatMap((day) => [day.am, day.pm]);

export function getSlotStatus(slot: CreditSlot, nowMs: number): CreditSlotStatus {
  if (nowMs >= slot.startEpochMs && nowMs < slot.endEpochMs) return 'live';
  if (nowMs < slot.startEpochMs) return 'upcoming';
  return 'ended';
}

export function getActiveCreditSlot(nowMs: number): CreditSlot | null {
  return ALL_CREDIT_SLOTS.find((slot) => getSlotStatus(slot, nowMs) === 'live') ?? null;
}

export function getNextCreditSlot(nowMs: number): CreditSlot | null {
  return ALL_CREDIT_SLOTS.find((slot) => slot.startEpochMs > nowMs) ?? null;
}

export function getNptDateKey(nowMs: number): string {
  const npt = new Date(nowMs + NPT_OFFSET_MS);
  const y = npt.getUTCFullYear();
  const m = String(npt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(npt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEC15_SUBMISSION_DEADLINE_MS = Date.parse('2026-12-16T00:00:00+05:45');

export function formatRemainingDuration(diffMs: number): string {
  if (diffMs <= 0) return '0m';
  const totalMinutes = Math.floor(diffMs / 60_000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) {
    return hours > 0 ? `${days}d ${hours}h` : `${days}d`;
  }
  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
  }
  return `${Math.max(1, minutes)}m`;
}

export function formatNptTimeNow(nowMs: number): string {
  const npt = new Date(nowMs + NPT_OFFSET_MS);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mon = months[npt.getUTCMonth()];
  const day = npt.getUTCDate();
  const hour24 = npt.getUTCHours();
  const min = String(npt.getUTCMinutes()).padStart(2, '0');
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${mon} ${day}, ${hour12}:${min} ${suffix} NPT`;
}
