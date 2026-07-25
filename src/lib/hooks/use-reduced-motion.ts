"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

/** Assume reduced motion until the client tells us otherwise. */
function getServerSnapshot(): boolean {
  return true;
}

/**
 * Tracks `prefers-reduced-motion`. Returns `true` during SSR and the hydration
 * render, so animations only ever start once the preference is known.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
