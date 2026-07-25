/**
 * Shared by the step-4 form and the booking route handler, so client-side
 * validation and server-side rejection always agree.
 *
 * Deliberately loose: an address is only rejected if it is obviously not one.
 * Real deliverability is confirmed by the confirmation email, not by a regex.
 */
export const EMAIL_PATTERN = /.+@.+\..+/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export interface LeadAgent {
  name: string;
  email: string;
  phone?: string;
}

export type LeadField = "name" | "email" | "consent";

/** Returns the fields that are missing or malformed. */
export function validateLead(lead: Partial<LeadAgent>, consent: boolean): LeadField[] {
  const problems: LeadField[] = [];
  if (!lead.name?.trim()) problems.push("name");
  if (!lead.email || !isValidEmail(lead.email)) problems.push("email");
  if (!consent) problems.push("consent");
  return problems;
}
