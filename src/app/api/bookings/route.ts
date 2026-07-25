import { NextResponse } from "next/server";

import { parseIsoDate } from "@/lib/booking/availability";
import { isValidVoucher, quote, type Rate } from "@/lib/booking/pricing";
import { validateLead } from "@/lib/booking/validation";
import { findRoom } from "@/lib/data/rooms";
import {
  buildReference,
  getHold,
  isSlotBookable,
  releaseHold,
  saveBooking,
} from "@/lib/server/mock-store";

const PAYMENT_METHODS = new Set(["CARD", "PAYPAL", "GIROPAY"]);

/**
 * Confirms a booking.
 *
 * Pricing is recomputed here rather than trusted from the client, and the slot
 * is re-checked, so a stale tab cannot double-book or under-pay.
 *
 * `?fail=slot-taken` forces the 409 path — the prototype had this as a
 * component prop; as a query flag it can be exercised without touching code.
 */
export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);

  let body: {
    holdId?: string;
    room?: string;
    date?: string;
    time?: string;
    players?: number;
    rate?: Rate;
    voucher?: string | null;
    callsign?: string | null;
    lead?: { name?: string; email?: string; phone?: string };
    paymentMethod?: string;
    consent?: boolean;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const room = body.room ? findRoom(body.room) : undefined;
  if (!room || room.comingSoon) {
    return NextResponse.json({ error: "UNKNOWN_ROOM" }, { status: 400 });
  }
  if (!body.date || !parseIsoDate(body.date) || !body.time) {
    return NextResponse.json({ error: "INVALID_SLOT" }, { status: 400 });
  }

  const fields = validateLead(body.lead ?? {}, Boolean(body.consent));
  if (fields.length > 0) {
    return NextResponse.json({ error: "VALIDATION", fields }, { status: 422 });
  }

  const paymentMethod = body.paymentMethod ?? "CARD";
  if (!PAYMENT_METHODS.has(paymentMethod)) {
    return NextResponse.json({ error: "INVALID_PAYMENT_METHOD" }, { status: 422 });
  }

  if (searchParams.get("fail") === "slot-taken") {
    return NextResponse.json({ error: "SLOT_TAKEN" }, { status: 409 });
  }

  // A hold is optional, but if one was issued it must still be alive.
  if (body.holdId && !getHold(body.holdId)) {
    return NextResponse.json({ error: "HOLD_EXPIRED" }, { status: 410 });
  }
  if (!body.holdId && !isSlotBookable(room.code, body.date, body.time)) {
    return NextResponse.json({ error: "SLOT_TAKEN" }, { status: 409 });
  }

  const voucher = body.voucher && isValidVoucher(body.voucher) ? body.voucher.trim().toUpperCase() : null;
  const pricing = quote({
    room,
    players: Number(body.players) || room.minPlayers,
    rate: body.rate === "FLEX" ? "FLEX" : "STD",
    voucherApplied: Boolean(voucher),
  });

  const reference = buildReference(room.code, body.date);

  saveBooking({
    reference,
    room: room.code,
    date: body.date,
    time: body.time,
    players: pricing.players,
    rate: body.rate === "FLEX" ? "FLEX" : "STD",
    voucher,
    pricing,
    callsign: body.callsign?.trim() || null,
    lead: {
      name: body.lead!.name!.trim(),
      email: body.lead!.email!.trim(),
      phone: body.lead?.phone?.trim() || null,
    },
    paymentMethod,
    createdAt: new Date().toISOString(),
  });

  if (body.holdId) releaseHold(body.holdId);

  return NextResponse.json(
    { reference, room: room.code, date: body.date, time: body.time, pricing },
    { status: 201 },
  );
}
