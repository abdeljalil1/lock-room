import { NextResponse } from "next/server";

import { MONTH_COUNT, dayStatus, monthMeta } from "@/lib/booking/availability";

/**
 * The three-month booking window with a status for every day.
 *
 * Month *names* are deliberately not included — the client formats them with
 * `Intl.DateTimeFormat` for the active locale.
 */
export async function GET() {
  const months = Array.from({ length: MONTH_COUNT }, (_, offset) => {
    const meta = monthMeta(offset);
    return {
      ...meta,
      days: Array.from({ length: meta.length }, (_, i) => ({
        day: i + 1,
        status: dayStatus(offset, i + 1),
      })),
    };
  });

  return NextResponse.json({ months });
}
