import { parseIsoDate, slotsFor } from "@/lib/booking/availability";
import type { Quote, Rate } from "@/lib/booking/pricing";
import type { RoomCode } from "@/lib/data/rooms";

/**
 * In-memory stand-in for the booking database. Import only from route
 * handlers — it must never be pulled into a client bundle.
 *
 * Deliberately simple: module-level Maps. State resets whenever the server
 * restarts and does not survive multiple processes, which is fine for a mock
 * but means this is NOT a step towards production persistence — replace the
 * whole module with real storage rather than growing it.
 */

export const HOLD_TTL_SECONDS = 15 * 60;

export interface Hold {
  id: string;
  room: RoomCode;
  date: string;
  time: string;
  expiresAt: number;
}

export interface Booking {
  reference: string;
  room: RoomCode;
  date: string;
  time: string;
  players: number;
  rate: Rate;
  voucher: string | null;
  pricing: Quote;
  callsign: string | null;
  lead: { name: string; email: string; phone: string | null };
  paymentMethod: string;
  createdAt: string;
}

const holds = new Map<string, Hold>();
const bookings = new Map<string, Booking>();
/** `${room}|${date}|${time}` for slots taken by a confirmed booking. */
const takenSlots = new Set<string>();

const slotKey = (room: string, date: string, time: string) => `${room}|${date}|${time}`;

function sweepExpiredHolds(now: number) {
  for (const [id, hold] of holds) {
    if (hold.expiresAt <= now) holds.delete(id);
  }
}

/**
 * Times on a given day that are unavailable because someone else has a live
 * hold or a confirmed booking. The schedule itself is separate — see
 * `slotsFor` — so availability responses overlay these on top of it.
 */
export function unavailableTimes(room: RoomCode, date: string): Set<string> {
  const now = Date.now();
  sweepExpiredHolds(now);

  const times = new Set<string>();
  for (const hold of holds.values()) {
    if (hold.room === room && hold.date === date) times.add(hold.time);
  }
  for (const booking of bookings.values()) {
    if (booking.room === room && booking.date === date) times.add(booking.time);
  }
  return times;
}

/** True when the slot exists in the mock schedule and nobody else has it. */
export function isSlotBookable(room: RoomCode, date: string, time: string): boolean {
  const parsed = parseIsoDate(date);
  if (!parsed) return false;

  const slot = slotsFor(parsed.offset, parsed.day).find((entry) => entry.time === time);
  if (!slot || slot.status === "booked") return false;

  return !takenSlots.has(slotKey(room, date, time));
}

export function createHold(room: RoomCode, date: string, time: string): Hold | null {
  const now = Date.now();
  sweepExpiredHolds(now);

  if (!isSlotBookable(room, date, time)) return null;

  const conflicting = [...holds.values()].some(
    (hold) => hold.room === room && hold.date === date && hold.time === time,
  );
  if (conflicting) return null;

  const hold: Hold = {
    id: `hold_${now.toString(36)}_${holds.size}`,
    room,
    date,
    time,
    expiresAt: now + HOLD_TTL_SECONDS * 1000,
  };
  holds.set(hold.id, hold);
  return hold;
}

export function releaseHold(id: string): void {
  holds.delete(id);
}

export function getHold(id: string): Hold | undefined {
  sweepExpiredHolds(Date.now());
  return holds.get(id);
}

/**
 * `CD-YYMM-RRDD` — year, month, room number, day of month.
 *
 * The prototype hard-coded `CD-2607-`, so an August booking still claimed
 * July; the month now comes from the booked date.
 */
export function buildReference(room: RoomCode, date: string): string {
  const [year, month, day] = date.split("-");
  return `CD-${year.slice(2)}${month}-${room.slice(3)}${day}`;
}

export function saveBooking(booking: Booking): void {
  bookings.set(booking.reference, booking);
  takenSlots.add(slotKey(booking.room, booking.date, booking.time));
}

export function getBooking(reference: string): Booking | undefined {
  return bookings.get(reference.toUpperCase());
}
