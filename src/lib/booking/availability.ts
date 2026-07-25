/**
 * Mock availability.
 *
 * The prototype hard-coded a three-month window with modular arithmetic
 * deciding which days and slots are free. That arithmetic is preserved exactly
 * so the calendar looks identical, but the months are now real dates, so month
 * names can be localised instead of shipping "JULY 2026" as a translatable
 * string.
 *
 * These are pure functions with no I/O: the route handlers and any future
 * seeding script share them.
 */

/** The window the mock data describes. `now` is fixed so output is stable. */
export const BOOKING_WINDOW = [
  { year: 2026, month: 7 },
  { year: 2026, month: 8 },
  { year: 2026, month: 9 },
] as const;

export const MONTH_COUNT = BOOKING_WINDOW.length;

/** "Today" for the mock dataset — 19 July 2026. */
export const MOCK_TODAY = { year: 2026, month: 7, day: 19 } as const;

export const SLOT_TIMES = [
  "10:00",
  "11:30",
  "13:00",
  "14:30",
  "16:00",
  "17:30",
  "19:00",
  "20:30",
] as const;

export type DayStatus = "past" | "cutoff" | "booked" | "empty" | "few" | "avail";
export type SlotStatus = "booked" | "few" | "avail";

export interface MonthMeta {
  offset: number;
  year: number;
  month: number;
  /** `2026-07`, used as a stable key. */
  key: string;
  length: number;
  /** Monday-first index of the 1st, i.e. how many blank cells to render. */
  firstWeekday: number;
}

export function clampOffset(offset: number): number {
  return Math.min(Math.max(offset, 0), MONTH_COUNT - 1);
}

export function monthMeta(offset: number): MonthMeta {
  const index = clampOffset(offset);
  const { year, month } = BOOKING_WINDOW[index];

  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const sunFirst = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();

  return {
    offset: index,
    year,
    month,
    key: `${year}-${String(month).padStart(2, "0")}`,
    length,
    // Calendar renders Monday-first; getUTCDay() is Sunday-first.
    firstWeekday: (sunFirst + 6) % 7,
  };
}

/** ISO date for a day in the window, e.g. `2026-07-22`. */
export function isoDate(offset: number, day: number): string {
  const { key } = monthMeta(offset);
  return `${key}-${String(day).padStart(2, "0")}`;
}

/** Inverse of `isoDate`; returns null for dates outside the window. */
export function parseIsoDate(iso: string): { offset: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;

  const [, year, month, day] = match.map(Number) as [number, number, number, number];
  const offset = BOOKING_WINDOW.findIndex((m) => m.year === year && m.month === month);
  if (offset === -1) return null;

  const meta = monthMeta(offset);
  if (day < 1 || day > meta.length) return null;

  return { offset, day };
}

/**
 * Deterministic per-day availability. The modular expressions come from the
 * prototype verbatim — changing them changes which days appear bookable.
 */
export function dayStatus(offset: number, day: number): DayStatus | "none" {
  const meta = monthMeta(offset);
  if (day > meta.length) return "none";

  const isCurrentMonth =
    meta.year === MOCK_TODAY.year && meta.month === MOCK_TODAY.month;

  if (isCurrentMonth && day < MOCK_TODAY.day) return "past";
  if (isCurrentMonth && day === MOCK_TODAY.day) return "cutoff";
  if ((day * 7 + meta.offset * 3) % 11 === 4) return "booked";
  // One maintenance day, to exercise the empty state.
  if (isCurrentMonth && day === 24) return "empty";
  if ((day * 5 + meta.offset) % 7 === 2) return "few";
  return "avail";
}

/** Days that cannot be selected at all. */
export function isDayDisabled(status: DayStatus | "none"): boolean {
  return status === "past" || status === "cutoff" || status === "booked" || status === "none";
}

export interface Slot {
  time: string;
  status: SlotStatus;
}

/** Empty array means the room is down for maintenance that day. */
export function slotsFor(offset: number, day: number): Slot[] {
  const status = dayStatus(offset, day);
  if (status === "empty" || status === "none") return [];

  return SLOT_TIMES.map((time, index) => {
    const hash = (day * 7 + index * 3 + monthMeta(offset).offset) % 9;
    let slotStatus: SlotStatus =
      hash === 0 || hash === 4 ? "booked" : hash === 2 ? "few" : "avail";

    // A busy day only ever has late slots left.
    if (status === "few" && index < 5) slotStatus = "booked";

    return { time, status: slotStatus };
  });
}

/** Nearby days to offer when the chosen one has no slots. */
export function alternativeDays(offset: number): number[] {
  const meta = monthMeta(offset);
  const candidates: number[] = [];

  for (let day = 1; day <= meta.length && candidates.length < 2; day += 1) {
    const status = dayStatus(offset, day);
    if (status === "avail" && slotsFor(offset, day).some((s) => s.status !== "booked")) {
      candidates.push(day);
    }
  }
  return candidates;
}

/** Every day in a month, including leading blanks for grid alignment. */
export function monthDays(offset: number) {
  const meta = monthMeta(offset);
  const blanks = Array.from({ length: meta.firstWeekday }, () => null);
  const days = Array.from({ length: meta.length }, (_, i) => {
    const day = i + 1;
    return { day, status: dayStatus(offset, day) as DayStatus };
  });
  return { meta, cells: [...blanks, ...days] };
}
