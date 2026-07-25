import { bookableRooms } from "./data/rooms";
import type { Locale } from "./i18n/config";
import type { Dictionary } from "./i18n/dictionaries";
import { routes } from "./routes";

export type NavKey = "home" | "locations" | "rooms" | "booking" | "events" | "contact";

export interface NavChild {
  label: string;
  href: string;
  /** Case-file style code shown right-aligned in the dropdown. */
  code: string;
}

export interface NavItem {
  key: NavKey;
  label: string;
  href: string;
  children: NavChild[];
}

export function buildNav(locale: Locale, dict: Dictionary): NavItem[] {
  return [
    {
      key: "locations",
      label: dict.nav.locations,
      href: routes.locationAltstadt(locale),
      children: [
        { label: dict.nav.altstadt, href: routes.locationAltstadt(locale), code: "LOC-A" },
        { label: dict.nav.hafen, href: routes.locationHafen(locale), code: "LOC-B" },
      ],
    },
    {
      key: "rooms",
      label: dict.nav.rooms,
      href: routes.missions(locale),
      children: bookableRooms.map((room) => ({
        label: dict.rooms[room.code as keyof Dictionary["rooms"]].name,
        href: routes.mission(locale, room.code),
        code: room.code,
      })),
    },
    {
      key: "booking",
      label: dict.nav.booking,
      href: routes.booking(locale),
      children: [
        { label: dict.nav.book, href: routes.booking(locale), code: "BK" },
        { label: dict.nav.vouchers, href: routes.vouchers(locale), code: "GV" },
      ],
    },
    { key: "events", label: dict.nav.events, href: routes.events(locale), children: [] },
    { key: "contact", label: dict.nav.contact, href: routes.contact(locale), children: [] },
  ];
}

export interface MobileNavItem {
  label: string;
  href: string;
  code: string;
  /** Primary entries are set larger in the design. */
  primary: boolean;
}

export function buildMobileNav(locale: Locale, dict: Dictionary): MobileNavItem[] {
  return [
    { label: dict.nav.rooms, href: routes.missions(locale), code: dict.nav.codeFiles, primary: true },
    { label: dict.nav.cta, href: routes.booking(locale), code: "BK-01", primary: true },
    { label: dict.nav.vouchers, href: routes.vouchers(locale), code: "GV-02", primary: false },
    { label: dict.nav.events, href: routes.events(locale), code: "EV-03", primary: false },
    { label: dict.nav.altstadt, href: routes.locationAltstadt(locale), code: "LOC-A", primary: false },
    { label: dict.nav.hafen, href: routes.locationHafen(locale), code: "LOC-B", primary: false },
    { label: dict.nav.contact, href: routes.contact(locale), code: "CT-04", primary: false },
  ];
}
