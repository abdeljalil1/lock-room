import type { MissionCard } from "@/components/home/missions";

import { rooms } from "./data/rooms";
import { interpolate, type Locale } from "./i18n/config";
import type { Dictionary } from "./i18n/dictionaries";
import { routes } from "./routes";

/**
 * Flattens room data + translations into the plain, serialisable shape the
 * client-side mission grid needs — so the whole dictionary never crosses the
 * server/client boundary.
 */
export function buildMissionCards(locale: Locale, dict: Dictionary): MissionCard[] {
  return rooms.map((room) => {
    const copy = dict.rooms[room.code as keyof Dictionary["rooms"]];
    const comingSoon = Boolean(room.comingSoon);

    const tagLabel = comingSoon
      ? dict.missions.tagComingSoon
      : room.tag === "HORROR"
        ? dict.missions.tagHorror
        : dict.missions.tagAdventure;

    return {
      code: room.code,
      name: copy.name,
      hook: copy.hook,
      image: room.image,
      imageAlt: copy.imageAlt,
      players: room.players,
      duration: room.duration,
      office: room.office,
      officeLabel:
        room.office === "ALTSTADT"
          ? dict.missions.officeAltstadt
          : dict.missions.officeHafen,
      tag: room.tag,
      tagLabel,
      fear: room.fear,
      fearAria: interpolate(dict.missions.fearAria, { n: room.fear }),
      caseFileLabel: interpolate(dict.missions.caseFile, { code: room.code }),
      comingSoon,
      etaLabel: room.eta
        ? interpolate(dict.missions.declassified, { eta: room.eta })
        : "",
      missionHref: routes.mission(locale, room.code),
      bookingHref: routes.booking(locale),
    };
  });
}
