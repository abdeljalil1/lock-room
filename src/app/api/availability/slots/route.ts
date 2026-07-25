import { NextResponse } from "next/server";

import { alternativeDays, isoDate, parseIsoDate, slotsFor } from "@/lib/booking/availability";
import { findRoom } from "@/lib/data/rooms";
import { unavailableTimes } from "@/lib/server/mock-store";

/**
 * Timeslots for one room on one day.
 *
 * An empty `slots` array means the room is down for maintenance; `alternatives`
 * then offers nearby days so the UI can suggest them.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const roomCode = searchParams.get("room");
  const date = searchParams.get("date");

  const room = roomCode ? findRoom(roomCode) : undefined;
  if (!room) {
    return NextResponse.json({ error: "UNKNOWN_ROOM" }, { status: 400 });
  }

  const parsed = date ? parseIsoDate(date) : null;
  if (!parsed || !date) {
    return NextResponse.json({ error: "INVALID_DATE" }, { status: 400 });
  }

  // The schedule is deterministic; live holds and confirmed bookings are laid
  // over the top so a slot someone else is mid-checkout on shows as taken.
  const taken = unavailableTimes(room.code, date);
  const slots = slotsFor(parsed.offset, parsed.day).map((slot) =>
    taken.has(slot.time) ? { ...slot, status: "booked" as const } : slot,
  );

  return NextResponse.json({
    date,
    slots,
    alternatives:
      slots.length === 0
        ? alternativeDays(parsed.offset).map((day) => ({
            day,
            date: isoDate(parsed.offset, day),
          }))
        : [],
  });
}
