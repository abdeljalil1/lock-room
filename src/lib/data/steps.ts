import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * The three "steps to deployment". Copy lives in the dictionaries under
 * `steps.items[key]`; only the number and the icon geometry are here.
 */
export interface Step {
  key: keyof Dictionary["steps"]["items"];
  /** Zero-padded, shown as "STEP 01". */
  n: string;
  /** Single `d` attribute for a 44×44 stroked SVG. */
  icon: string;
  /** Step 02 gets a pricing-specific disclosure label. */
  moreLabelKey: "more" | "pricing";
}

export const steps: Step[] = [
  {
    key: "assemble",
    n: "01",
    icon: "M14 20 a5 5 0 1 0 0.01 0 M30 20 a5 5 0 1 0 0.01 0 M6 36 c0-6 5-9 8-9 s8 3 8 9 M22 36 c0-6 5-9 8-9 s8 3 8 9",
    moreLabelKey: "more",
  },
  {
    key: "pick",
    n: "02",
    icon: "M8 10 h28 v26 h-28 z M8 18 h28 M15 10 v-4 M29 10 v-4 M14 25 h4 M22 25 h4 M30 25 h4 M14 31 h4 M22 31 h4",
    moreLabelKey: "pricing",
  },
  {
    key: "report",
    n: "03",
    icon: "M22 6 v8 M22 6 l6 3 -6 3 M10 38 v-12 a12 12 0 0 1 24 0 v12 M10 32 h24 M17 38 v-6 M27 38 v-6",
    moreLabelKey: "more",
  },
];
