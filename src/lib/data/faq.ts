import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * Explicit ordering for the FAQ. The dictionaries are plain objects, so relying
 * on key insertion order across three translated files would be fragile.
 *
 * `satisfies` checks the group keys against the dictionary; the item keys are
 * looked up dynamically in the component.
 */
export const faqOrder = [
  { key: "booking", items: ["howFarAhead", "reschedule", "payOnline"] },
  { key: "safety", items: ["locked", "scary", "minimumAge"] },
  { key: "pricing", items: ["cost", "discounts"] },
  { key: "accessibility", items: ["wheelchair", "languages"] },
] as const satisfies readonly {
  key: keyof Dictionary["faq"]["groups"];
  items: readonly string[];
}[];
