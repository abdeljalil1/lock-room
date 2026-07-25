import type { Dictionary } from "@/lib/i18n/dictionaries";

export interface FaqItem {
  /** Stable React key, independent of the translated text. */
  key: string;
  q: string;
  a: string;
}

export interface FaqGroup {
  key: string;
  label: string;
  items: FaqItem[];
}

/**
 * The FAQ in display order.
 *
 * Written as plain property access rather than a list of string keys: renaming
 * an entry in `en.ts` without updating here is then a compile error. Indexing
 * by string would have type-checked and rendered a blank accordion row (and
 * shipped a nameless Question into the JSON-LD).
 */
export function buildFaq(dict: Dictionary): FaqGroup[] {
  const g = dict.faq.groups;

  return [
    {
      key: "booking",
      label: g.booking.label,
      items: [
        { key: "howFarAhead", ...g.booking.items.howFarAhead },
        { key: "reschedule", ...g.booking.items.reschedule },
        { key: "payOnline", ...g.booking.items.payOnline },
      ],
    },
    {
      key: "safety",
      label: g.safety.label,
      items: [
        { key: "locked", ...g.safety.items.locked },
        { key: "scary", ...g.safety.items.scary },
        { key: "minimumAge", ...g.safety.items.minimumAge },
      ],
    },
    {
      key: "pricing",
      label: g.pricing.label,
      items: [
        { key: "cost", ...g.pricing.items.cost },
        { key: "discounts", ...g.pricing.items.discounts },
      ],
    },
    {
      key: "accessibility",
      label: g.accessibility.label,
      items: [
        { key: "wheelchair", ...g.accessibility.items.wheelchair },
        { key: "languages", ...g.accessibility.items.languages },
      ],
    },
  ];
}
