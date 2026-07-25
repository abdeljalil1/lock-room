import { cn } from "@/lib/cn";

/** Shared field chrome so Contact, Events and Vouchers stay visually identical. */

export const fieldLabel = "flex flex-col gap-1.5 text-[13px] font-semibold text-ink";

export const fieldHint = "font-normal text-ink-muted";

const controlBase =
  "rounded-sm border-[1.5px] bg-white px-3.5 py-3 text-[14.5px] font-sans text-ink placeholder:text-ink-muted/70 focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-gold-deep";

/** `invalid` swaps the hairline to the alarm colour after a failed submit. */
export function control(invalid = false) {
  return cn(controlBase, invalid ? "border-alarm" : "border-rule");
}

export const textarea = "resize-y";

/** Dark, full-width submit used by both the contact and quote forms. */
export const submitButton =
  "min-h-12 cursor-pointer rounded-sm border-none bg-ink px-4 py-3.5 text-[15px] font-semibold text-paper transition-colors hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep";

/** Green confirmation tick shown after a form succeeds. */
export const successTick =
  "grid size-14 place-items-center rounded-full border-2 border-success text-2xl text-success";

export const errorText = "text-[13px] text-alarm";
