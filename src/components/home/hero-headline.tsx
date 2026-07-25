"use client";

import { useEffect, useRef } from "react";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

/** Glyphs the headline cycles through before each character locks in. */
const SCRAMBLE_CHARS = "█▓▒░XKQZ#/\\|10";
const TICK_MS = 45;
const CHARS_PER_TICK = 0.9;

interface HeroHeadlineProps {
  /** May contain `\n`; rendered with `white-space: pre-line`. */
  text: string;
  /** Clean sentence-case version announced to screen readers. */
  ariaLabel: string;
}

/**
 * Renders the final headline during SSR — so it is crawlable and causes no
 * layout shift — then replays the decrypt-style reveal once mounted, unless the
 * visitor prefers reduced motion.
 *
 * The reveal writes to the DOM directly rather than through state: it ticks
 * ~22 times a second and React never needs to know about the intermediate
 * frames. Cleanup always restores the real text.
 */
export function HeroHeadline({ text, ariaLabel }: HeroHeadlineProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    let tick = 0;
    const timer = setInterval(() => {
      tick += 1;
      const revealed = Math.floor(tick * CHARS_PER_TICK);

      let out = "";
      for (let i = 0; i < text.length; i += 1) {
        const char = text[i];
        if (char === "\n" || char === " " || i < revealed) {
          out += char;
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      element.textContent = out;

      if (revealed >= text.length) clearInterval(timer);
    }, TICK_MS);

    return () => {
      clearInterval(timer);
      element.textContent = text;
    };
  }, [text, reducedMotion]);

  return (
    <h1
      ref={ref}
      aria-label={ariaLabel}
      className="m-0 font-display text-[clamp(44px,7vw,92px)] leading-[0.98] font-bold tracking-[2px] whitespace-pre-line text-ink"
    >
      {text}
    </h1>
  );
}
