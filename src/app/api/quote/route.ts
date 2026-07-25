import { NextResponse } from "next/server";

import { budgetBands, groupSizeLimits } from "@/lib/data/events";

/**
 * Mock group-quote endpoint. Validates and acknowledges; nothing is stored or
 * routed to the operations team yet.
 */

const EMAIL = /.+@.+\..+/;
const BANDS = new Set<string>(budgetBands);

export interface QuotePayload {
  topic: string;
  date?: string;
  size: number;
  budget?: string;
  email: string;
  notes?: string;
}

export async function POST(request: Request) {
  let body: Partial<QuotePayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const errors: string[] = [];
  if (!body.email || !EMAIL.test(body.email)) errors.push("email");

  const size = Number(body.size);
  if (!Number.isFinite(size) || size < groupSizeLimits.min || size > groupSizeLimits.max) {
    errors.push("size");
  }
  if (body.budget && !BANDS.has(body.budget)) errors.push("budget");

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  return NextResponse.json({ ok: true });
}
