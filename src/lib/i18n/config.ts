export const locales = ["en", "de", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Label shown in the header language switcher. */
export const localeLabels: Record<Locale, string> = {
  en: "EN",
  de: "DE",
  fr: "FR",
};

/** `lang` attribute / hreflang value for each locale. */
export const localeHtmlLang: Record<Locale, string> = {
  en: "en",
  de: "de-DE",
  fr: "fr-FR",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Fills `{placeholder}` slots in a translated string.
 *
 *   interpolate("Fear level {n} of 5", { n: 3 }) // "Fear level 3 of 5"
 */
export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
