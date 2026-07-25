import type { RoomCode } from "./rooms";

/**
 * Extra facts for the individual mission pages, beyond what the mission grid
 * needs.
 *
 * The design only specifies a full dossier for CD-01 — briefing prose, guest
 * reviews, rating and difficulty. Rather than inventing marketing copy and
 * customer reviews for the other seven rooms, those sections are optional:
 * a room without `briefing` or `reviews` simply does not render them. Fill
 * them in (dictionary + `hasBriefing`/`reviewCount`) as real copy arrives.
 */
export interface MissionDetail {
  code: RoomCode;
  minAge: string;
  /** Out of 5, shown as "3.5 / 5". */
  difficulty: number;
  languages: string[];
  /** Average star rating, or `null` when the room has no debriefs yet. */
  rating: number | null;
  reviewCount: number | null;
  /** From-price per agent, in euros. */
  fromPrice: number;
  /** True when the dictionary carries `missions.detail[code].briefing`. */
  hasBriefing: boolean;
  /** Number of translated review entries under `missions.detail[code].reviews`. */
  reviewEntries: number;
}

/** Gallery shots. The design ships one set, shared by every mission page. */
export const galleryShots = [
  { key: "vault", image: "/img/mission-main-1.jpg" },
  { key: "corridor", image: "/img/mission-main-2.jpg" },
  { key: "office", image: "/img/mission-main-3.jpg" },
  { key: "team", image: "/img/mission-main-4.jpg" },
] as const;

export const stripShots = [
  "/img/mission-strip-1.jpg",
  "/img/mission-strip-2.jpg",
  "/img/mission-strip-3.jpg",
] as const;

const DEFAULTS = {
  languages: ["EN", "DE", "FR"],
  fromPrice: 28,
  hasBriefing: false,
  reviewEntries: 0,
  rating: null,
  reviewCount: null,
} as const;

export const missionDetails: Record<RoomCode, MissionDetail> = {
  "CD-01": {
    code: "CD-01",
    minAge: "10+",
    difficulty: 3.5,
    rating: 4.9,
    reviewCount: 612,
    hasBriefing: true,
    reviewEntries: 2,
    languages: [...DEFAULTS.languages],
    fromPrice: DEFAULTS.fromPrice,
  },
  "CD-02": { code: "CD-02", minAge: "10+", difficulty: 2.5, ...DEFAULTS, languages: [...DEFAULTS.languages] },
  "CD-03": { code: "CD-03", minAge: "10+", difficulty: 3.5, ...DEFAULTS, languages: [...DEFAULTS.languages] },
  "CD-04": { code: "CD-04", minAge: "12+", difficulty: 4, ...DEFAULTS, languages: [...DEFAULTS.languages] },
  "CD-05": { code: "CD-05", minAge: "16+", difficulty: 4, ...DEFAULTS, languages: [...DEFAULTS.languages] },
  "CD-06": { code: "CD-06", minAge: "16+", difficulty: 4.5, ...DEFAULTS, languages: [...DEFAULTS.languages] },
  "CD-07": { code: "CD-07", minAge: "16+", difficulty: 3.5, ...DEFAULTS, languages: [...DEFAULTS.languages] },
  "CD-08": { code: "CD-08", minAge: "16+", difficulty: 0, ...DEFAULTS, languages: [...DEFAULTS.languages] },
};

/** Up to three other bookable rooms, preferring ones at the same office. */
export function relatedCodes(code: RoomCode, all: { code: RoomCode; office: string; comingSoon?: boolean }[]) {
  const self = all.find((room) => room.code === code);
  const others = all.filter((room) => room.code !== code && !room.comingSoon);
  const sameOffice = others.filter((room) => room.office === self?.office);
  const rest = others.filter((room) => room.office !== self?.office);
  return [...sameOffice, ...rest].slice(0, 3).map((room) => room.code);
}
