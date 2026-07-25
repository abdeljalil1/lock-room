import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * Gift voucher tiers. Name and description are translated
 * (`dict.vouchers.tiers[key]`); codes, badges and prices are structural.
 */
export interface VoucherTier {
  key: keyof Dictionary["vouchers"]["tiers"];
  code: string;
  /** Short glyph in the circular badge — "×2", "×4", "€". */
  badge: string;
  /** Fixed price in euros, or `null` for the open-budget tier. */
  price: number | null;
}

export const voucherTiers: VoucherTier[] = [
  { key: "duo", code: "GV-TIER-01", badge: "×2", price: 84 },
  { key: "squad", code: "GV-TIER-02", badge: "×4", price: 136 },
  { key: "open", code: "GV-TIER-03", badge: "€", price: null },
];

/** Selectable values for the open-budget tier. */
export const voucherAmounts = [50, 75, 100, 150, 200] as const;
export const defaultVoucherAmount = 75;

export const voucherMessageLimit = 140;

export type DeliveryMethod = "email" | "pdf";
export const deliveryMethods: DeliveryMethod[] = ["email", "pdf"];
