// Opening-hours badges for clinic tiles, read from the hours a clinic lists
// publicly (Google Places "periods": day 0 = Sunday, times in local Dubai time).
// Only facts the data supports: open/closed right now, a late close, Friday opening.

interface Point { day: number; hour: number; minute?: number }
interface Period { open?: Point; close?: Point }

export interface HoursBadges {
  /** null when the listing has no usable hours */
  openNow: boolean | null;
  /** "10 PM" style closing time for the period that is open now */
  closesAt?: string;
  /** Open 24 hours every day */
  allDay: boolean;
  /** Closes at 9 PM or later on at least one day */
  late: boolean;
  /** Open on Fridays */
  friday: boolean;
}

const WEEK = 7 * 24 * 60;
const toMin = (p: Point) => p.day * 1440 + p.hour * 60 + (p.minute || 0);

function fmt(p: Point) {
  const h = p.hour % 24;
  const m = p.minute || 0;
  const suffix = h < 12 ? 'AM' : 'PM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  if (h === 0 && m === 0) return 'midnight';
  return m ? `${h12}:${String(m).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

function periodsOf(raw: unknown): Period[] {
  if (!raw || typeof raw !== 'object') return [];
  const periods = (raw as { periods?: unknown }).periods;
  if (!Array.isArray(periods)) return [];
  return periods.filter((p): p is Period => !!p && typeof p === 'object' && !!(p as Period).open && typeof (p as Period).open!.day === 'number');
}

/** Dubai is UTC+4 all year (no daylight saving). */
function dubaiNowMinutes(now: Date) {
  const d = new Date(now.getTime() + 4 * 3600 * 1000);
  return d.getUTCDay() * 1440 + d.getUTCHours() * 60 + d.getUTCMinutes();
}

export function hoursBadges(raw: unknown, now: Date = new Date()): HoursBadges {
  const periods = periodsOf(raw);
  if (periods.length === 0) return { openNow: null, allDay: false, late: false, friday: false };

  // A single period with no close means open around the clock
  if (periods.length === 1 && !periods[0].close) return { openNow: true, allDay: true, late: true, friday: true };

  const t = dubaiNowMinutes(now);
  let openNow = false;
  let closesAt: string | undefined;
  let late = false;
  let friday = false;

  for (const p of periods) {
    if (!p.open || !p.close) continue;
    const start = toMin(p.open);
    let end = toMin(p.close);
    if (end <= start) end += WEEK;
    if (p.open.day === 5) friday = true;
    // Closing at 9 PM or later, or after midnight
    if (p.close.day !== p.open.day || p.close.hour >= 21) late = true;
    for (const x of [t, t + WEEK]) {
      if (x >= start && x < end) {
        openNow = true;
        closesAt = fmt(p.close);
      }
    }
  }
  return { openNow, closesAt, allDay: false, late, friday };
}
