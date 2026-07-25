import { NextResponse } from "next/server";

import { HOLD_TTL_SECONDS, createHold, releaseHold } from "@/lib/server/mock-store";
import { findRoom } from "@/lib/data/rooms";

/**
 * Reserves a slot for 15 minutes while the user completes the flow.
 *
 * The client shows a countdown derived from `expiresAt` rather than counting
 * down locally, so a backgrounded tab cannot drift out of sync with the hold.
 */
export async function POST(request: Request) {
  let body: { room?: string; date?: string; time?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const room = body.room ? findRoom(body.room) : undefined;
  if (!room || !body.date || !body.time) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const hold = createHold(room.code, body.date, body.time);
  if (!hold) {
    return NextResponse.json({ error: "SLOT_TAKEN" }, { status: 409 });
  }

  return NextResponse.json(
    {
      holdId: hold.id,
      expiresAt: new Date(hold.expiresAt).toISOString(),
      ttlSeconds: HOLD_TTL_SECONDS,
    },
    { status: 201 },
  );
}

/** Called when the user backs out of the flow, so the slot reopens promptly. */
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const holdId = searchParams.get("holdId");
  if (holdId) releaseHold(holdId);
  return new NextResponse(null, { status: 204 });
}
