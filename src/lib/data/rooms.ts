import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * Structural facts about each escape room. Everything here is
 * language-independent — the name, hook and image alt text live in the
 * dictionaries under `rooms[code]`.
 */

export const offices = ["ALTSTADT", "MEDIENHAFEN"] as const;
export type Office = (typeof offices)[number];

/** `ALL` is the default state of the field-office filter, not a real office. */
export type OfficeFilter = Office | "ALL";
export const officeFilters = ["ALL", ...offices] as const;

export type RoomTag = "ADVENTURE" | "HORROR" | "COMING_SOON";

/** 1 (tense) through 5 (live actors, darkness, sudden sound). */
export type FearLevel = 1 | 2 | 3 | 4 | 5;

/**
 * Tied to the dictionaries, so adding a room without its translated name, hook
 * and alt text is a compile error rather than a runtime crash during SSR.
 */
export type RoomCode = keyof Dictionary["rooms"];

export interface Room {
  code: RoomCode;
  tag: RoomTag;
  fear: FearLevel;
  /** Team-size bounds. The booking flow clamps and prices against these. */
  minPlayers: number;
  maxPlayers: number;
  /** Minutes. `0` for unreleased rooms. */
  duration: number;
  office: Office;
  image: string;
  comingSoon?: boolean;
  /** Release window, shown in place of the booking buttons. */
  eta?: string;
}

export const rooms: Room[] = [
  {
    code: "CD-01",
    tag: "ADVENTURE",
    fear: 2,
    minPlayers: 2,
    maxPlayers: 6,
    duration: 60,
    office: "ALTSTADT",
    image: "/img/room-cd01.jpg",
  },
  {
    code: "CD-02",
    tag: "ADVENTURE",
    fear: 1,
    minPlayers: 2,
    maxPlayers: 7,
    duration: 60,
    office: "ALTSTADT",
    image: "/img/room-cd02.jpg",
  },
  {
    code: "CD-03",
    tag: "ADVENTURE",
    fear: 2,
    minPlayers: 2,
    maxPlayers: 5,
    duration: 75,
    office: "MEDIENHAFEN",
    image: "/img/room-cd03.jpg",
  },
  {
    code: "CD-04",
    tag: "ADVENTURE",
    fear: 3,
    minPlayers: 3,
    maxPlayers: 7,
    duration: 90,
    office: "MEDIENHAFEN",
    image: "/img/room-cd04.jpg",
  },
  {
    code: "CD-05",
    tag: "HORROR",
    fear: 5,
    minPlayers: 2,
    maxPlayers: 6,
    duration: 60,
    office: "ALTSTADT",
    image: "/img/room-cd05.jpg",
  },
  {
    code: "CD-06",
    tag: "HORROR",
    fear: 4,
    minPlayers: 2,
    maxPlayers: 4,
    duration: 75,
    office: "ALTSTADT",
    image: "/img/room-cd06.jpg",
  },
  {
    code: "CD-07",
    tag: "HORROR",
    fear: 4,
    minPlayers: 2,
    maxPlayers: 6,
    duration: 60,
    office: "MEDIENHAFEN",
    image: "/img/room-cd07.jpg",
  },
  {
    code: "CD-08",
    tag: "COMING_SOON",
    fear: 5,
    minPlayers: 2,
    maxPlayers: 6,
    duration: 0,
    office: "MEDIENHAFEN",
    image: "/img/room-cd08.jpg",
    comingSoon: true,
    eta: "OCT 2026",
  },
];

/** "2–6", or "?–?" while a room is still classified. */
export function playersLabel(room: Room): string {
  return room.comingSoon ? "?–?" : `${room.minPlayers}–${room.maxPlayers}`;
}

export function findRoom(code: string): Room | undefined {
  return rooms.find((room) => room.code.toLowerCase() === code.toLowerCase());
}

/** Rooms that can actually be booked — used for the header's mission dropdown. */
export const bookableRooms = rooms.filter((room) => !room.comingSoon);
