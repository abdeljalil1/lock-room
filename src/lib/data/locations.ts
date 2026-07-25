import type { Office } from "./rooms";

/**
 * Structural facts about the two field offices. Prose — the hero blurb, the
 * travel directions, the lounge copy — lives in `dict.locations[key]`.
 */
export interface LocationDetail {
  key: "altstadt" | "hafen";
  /** Matches `Room.office`, so the mission list can be derived. */
  office: Office;
  street: string;
  postcode: string;
  city: string;
  tel: string;
  telRaw: string;
  email: string;
  /** Shown in the map placeholder until a real embed is wired up. */
  coords: string;
  heroImage: string;
  loungeImages: [string, string];
  /** Opening times, keyed by day group. Labels are translated. */
  hours: {
    monThu: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  /** Number of travel-route entries in `dict.locations[key].routes`. */
  routeKeys: readonly ["ubahn", "tram", "car", "bike"];
}

export const locations: Record<LocationDetail["key"], LocationDetail> = {
  altstadt: {
    key: "altstadt",
    office: "ALTSTADT",
    street: "Kurze Straße 12",
    postcode: "40213",
    city: "Düsseldorf",
    tel: "+49 211 555 01 44",
    telRaw: "+492115550144",
    email: "altstadt@cipherdivision.de",
    coords: "51.2254° N, 6.7723° E",
    heroImage: "/img/loc-altstadt-hero.jpg",
    loungeImages: ["/img/loc-altstadt-lounge-1.jpg", "/img/loc-altstadt-lounge-2.jpg"],
    hours: {
      monThu: "14:00 – 22:00",
      friday: "12:00 – 23:30",
      saturday: "10:00 – 23:30",
      sunday: "10:00 – 22:00",
    },
    routeKeys: ["ubahn", "tram", "car", "bike"],
  },
  hafen: {
    key: "hafen",
    office: "MEDIENHAFEN",
    street: "Speditionstraße 9",
    postcode: "40221",
    city: "Düsseldorf",
    tel: "+49 211 555 02 88",
    telRaw: "+492115550288",
    email: "hafen@cipherdivision.de",
    coords: "51.2160° N, 6.7592° E",
    heroImage: "/img/loc-hafen-hero.jpg",
    loungeImages: ["/img/loc-hafen-lounge-1.jpg", "/img/loc-hafen-lounge-2.jpg"],
    hours: {
      monThu: "15:00 – 22:00",
      friday: "12:00 – 23:30",
      saturday: "10:00 – 23:30",
      sunday: "10:00 – 22:00",
    },
    routeKeys: ["ubahn", "tram", "car", "bike"],
  },
};

export const locationKeys = ["altstadt", "hafen"] as const;

/** URL slug per office — `/locations/altstadt`, `/locations/medienhafen`. */
export const locationSlugs: Record<LocationDetail["key"], string> = {
  altstadt: "altstadt",
  hafen: "medienhafen",
};
