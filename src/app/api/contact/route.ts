import { NextResponse } from "next/server";

/**
 * Mock contact endpoint. Validates the payload and acknowledges it — nothing is
 * stored or emailed yet. Replace the body of the handler with a real transport
 * (ticketing system, transactional email) without touching the form.
 */

const EMAIL = /.+@.+\..+/;
const OFFICES = new Set(["ANY", "ALTSTADT", "HAFEN"]);

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  office: string;
  message: string;
  consent: boolean;
}

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const errors: string[] = [];
  if (!body.name?.trim()) errors.push("name");
  if (!body.email || !EMAIL.test(body.email)) errors.push("email");
  if (!body.message?.trim()) errors.push("message");
  if (!body.consent) errors.push("consent");
  if (body.office && !OFFICES.has(body.office)) errors.push("office");

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  return NextResponse.json({ ok: true });
}
