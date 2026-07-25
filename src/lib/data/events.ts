import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * The four group-booking packages. Title, body and price line are translated
 * (`dict.events.blocks[key]`); only the code, image and layout direction are
 * structural.
 */
export interface EventBlock {
  key: keyof Dictionary["events"]["blocks"];
  /** Operation code shown above the title, and sent with a quote request. */
  code: string;
  image: string;
  /** Alternating layout: `reverse` puts the image on the right. */
  reverse: boolean;
}

export const eventBlocks: EventBlock[] = [
  { key: "corporate", code: "OP-CORP", image: "/img/events-corp.jpg", reverse: false },
  { key: "celebration", code: "OP-HEN", image: "/img/events-hen.jpg", reverse: true },
  { key: "student", code: "OP-STUDENT", image: "/img/events-student.jpg", reverse: false },
  { key: "seasonal", code: "OP-SEASON", image: "/img/events-season.jpg", reverse: true },
];

/** Budget bands offered in the quote-request form. */
export const budgetBands = ["u500", "500-1000", "1000-2500", "2500+"] as const;
export type BudgetBand = (typeof budgetBands)[number];

export const groupSizeLimits = { min: 8, max: 120, default: 12 } as const;
