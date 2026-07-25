import { NextResponse } from "next/server";

import { VOUCHER_CODE, VOUCHER_PERCENT, isValidVoucher } from "@/lib/booking/pricing";

/**
 * Voucher lookup. One code exists in the mock dataset; the saving is computed
 * server-side so the client cannot invent a discount.
 */
export async function POST(request: Request) {
  let body: { code?: string; subtotal?: number };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ valid: false, reason: "INVALID_JSON" }, { status: 400 });
  }

  const code = (body.code ?? "").trim().toUpperCase();
  if (!isValidVoucher(code)) {
    return NextResponse.json({ valid: false, reason: "UNKNOWN_CODE" });
  }

  const subtotal = Number(body.subtotal);
  const saving = Number.isFinite(subtotal)
    ? Math.round((subtotal * VOUCHER_PERCENT) / 100)
    : 0;

  return NextResponse.json({
    valid: true,
    code: VOUCHER_CODE,
    percentOff: VOUCHER_PERCENT,
    saving,
  });
}
