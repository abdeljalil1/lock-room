"use client";

import { useEffect, useMemo, useRef } from "react";

import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";

const DURATION_MS = 1600;

interface CountUpProps {
  value: number;
  /** BCP 47 tag used for digit grouping, e.g. `de-DE` → `12.400`. */
  locale: string;
  suffix?: string;
}

/**
 * Server-renders the final number (so it is correct without JS), then counts up
 * from zero the first time it scrolls into view. Frames are written straight to
 * the DOM; cleanup always restores the true value.
 */
export function CountUp({ value, locale, suffix = "" }: CountUpProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);

  const format = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const finalText = `${format.format(value)}${suffix}`;

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        element.textContent = `${format.format(0)}${suffix}`;

        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / DURATION_MS);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = `${format.format(Math.round(value * eased))}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = finalText;
    };
  }, [value, suffix, format, finalText, reducedMotion]);

  return <span ref={ref}>{finalText}</span>;
}
