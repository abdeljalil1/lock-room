/**
 * Postal details for the two field offices. Names, tags and opening hours are
 * translated (`footer.offices[key]`); addresses and phone numbers are not.
 */
export interface FieldOffice {
  key: "altstadt" | "hafen";
  addr1: string;
  addr2: string;
  /** Display form, e.g. "+49 211 555 01 44". */
  tel: string;
  /** `tel:` href form, digits and leading `+` only. */
  telRaw: string;
  mapHref: (locale: string) => string;
}

export const fieldOffices: FieldOffice[] = [
  {
    key: "altstadt",
    addr1: "Kurze Straße 12",
    addr2: "40213 Düsseldorf",
    tel: "+49 211 555 01 44",
    telRaw: "+492115550144",
    mapHref: (locale) => `/${locale}/locations/altstadt`,
  },
  {
    key: "hafen",
    addr1: "Speditionstraße 9",
    addr2: "40221 Düsseldorf",
    tel: "+49 211 555 02 88",
    telRaw: "+492115550288",
    mapHref: (locale) => `/${locale}/locations/medienhafen`,
  },
];

/** Payment methods shown as plain text chips in the footer. */
export const paymentMethods = [
  "VISA",
  "MASTERCARD",
  "PAYPAL",
  "KLARNA",
  "GIROPAY",
] as const;

export const socialLinks = [
  { code: "IG", label: "Instagram", href: "#" },
  { code: "TT", label: "TikTok", href: "#" },
  { code: "YT", label: "YouTube", href: "#" },
  { code: "LI", label: "LinkedIn", href: "#" },
] as const;
