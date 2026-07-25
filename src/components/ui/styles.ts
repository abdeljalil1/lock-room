/**
 * Class strings shared by the primary CTA, which appears in the header, the
 * hero, the mission cards and the closing band. Keeping it here means the gold
 * gradient and its focus ring are defined once.
 */

export const focusRingBrass =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass";

export const focusRingInk =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Solid gold gradient CTA — the highest-emphasis action on the page.
 *
 * Deliberately carries NO display utility. `cn()` is a plain join with no
 * tailwind-merge, so a baked-in `inline-flex` would sit alongside a caller's
 * `hidden` at equal specificity and win on source order — silently defeating
 * any attempt to hide the button responsively. Every call site sets its own
 * display.
 */
export const goldButton = [
  "items-center justify-center rounded-sm",
  "bg-linear-160 from-gold-light via-gold via-55% to-gold-deep",
  "font-semibold tracking-[0.3px] text-gold-ink",
  "shadow-[0_4px_24px_rgba(143,111,51,0.3)] transition-shadow",
  "hover:text-gold-ink hover:shadow-[0_6px_32px_rgba(143,111,51,0.5)]",
  focusRingInk,
].join(" ");

/** Outlined secondary action sitting next to the gold CTA. Also sets no display. */
export const ghostButton = [
  "items-center justify-center gap-2.5 rounded-sm",
  "border border-ink/40 bg-transparent font-medium text-ink",
  "transition-colors hover:border-brass hover:text-brass",
  focusRingBrass,
].join(" ");

/** Small caps monospace label used for every eyebrow in the design. */
export const eyebrow = "font-mono text-[11px] tracking-[3px] text-brass";
