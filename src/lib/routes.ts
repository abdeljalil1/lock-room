import type { Locale } from "./i18n/config";

/**
 * Every link in the site goes through here so locale prefixes stay consistent
 * and the flat `*.dc.html` filenames from the design source have exactly one
 * mapping to a real route.
 */
export const routes = {
  home: (l: Locale) => `/${l}`,
  booking: (l: Locale) => `/${l}/booking`,
  vouchers: (l: Locale) => `/${l}/vouchers`,
  events: (l: Locale) => `/${l}/events`,
  contact: (l: Locale) => `/${l}/contact`,
  admin: (l: Locale) => `/${l}/admin`,
  missions: (l: Locale) => `/${l}#missions`,
  mission: (l: Locale, code: string) => `/${l}/missions/${code.toLowerCase()}`,
  locationAltstadt: (l: Locale) => `/${l}/locations/altstadt`,
  locationHafen: (l: Locale) => `/${l}/locations/medienhafen`,
  imprint: (l: Locale) => `/${l}/imprint`,
  privacy: (l: Locale) => `/${l}/privacy`,
  terms: (l: Locale) => `/${l}/terms`,
} as const;
