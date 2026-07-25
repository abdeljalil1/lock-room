import type { Locale } from "./config";
import { en } from "./dictionaries/en";

/**
 * Widens the `as const` literal types in `en.ts` down to plain `string`, so a
 * translation file satisfies the shape without having to repeat the English
 * text. Missing or misspelled keys in `de.ts` / `fr.ts` become type errors.
 */
type Translated<T> = {
  [K in keyof T]: T[K] extends string ? string : Translated<T[K]>;
};

export type Dictionary = Translated<typeof en>;

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: async () => en,
  de: async () => (await import("./dictionaries/de")).de,
  fr: async () => (await import("./dictionaries/fr")).fr,
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}
