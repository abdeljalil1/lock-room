import type { Room } from "@/lib/data/rooms";

/**
 * Price per agent by team size, in euros. Bigger squads pay less per head.
 * This is the single source of truth — the booking UI, the API handlers and
 * the admin price matrix all read it, so a quote can never disagree with what
 * gets charged.
 */
export const PRICE_MATRIX: Record<number, number> = {
  2: 42,
  3: 38,
  4: 34,
  5: 31,
  6: 29,
  7: 28,
};

/** Flex Rate: flat surcharge per agent, so it scales with team size. */
export const FLEX_SURCHARGE = 3;

export const VOUCHER_CODE = "AGENT10";
export const VOUCHER_PERCENT = 10;

export type Rate = "STD" | "FLEX";

export interface Quote {
  /** Team size after clamping to the room's bounds. */
  players: number;
  /** Per-agent price including any Flex surcharge. */
  perPerson: number;
  subtotal: number;
  saving: number;
  total: number;
}

export function clampPlayers(room: Pick<Room, "minPlayers" | "maxPlayers">, players: number) {
  return Math.min(Math.max(players, room.minPlayers), room.maxPlayers);
}

/**
 * @param voucherApplied whether a validated voucher is attached to the booking
 */
export function quote({
  room,
  players,
  rate,
  voucherApplied = false,
}: {
  room: Pick<Room, "minPlayers" | "maxPlayers">;
  players: number;
  rate: Rate;
  voucherApplied?: boolean;
}): Quote {
  const clamped = clampPlayers(room, players);
  const perPerson = PRICE_MATRIX[clamped] + (rate === "FLEX" ? FLEX_SURCHARGE : 0);
  const subtotal = perPerson * clamped;
  const saving = voucherApplied ? Math.round((subtotal * VOUCHER_PERCENT) / 100) : 0;

  return { players: clamped, perPerson, subtotal, saving, total: subtotal - saving };
}

/**
 * Lowest achievable per-agent price for a room — its price at a full team.
 *
 * The prototype advertised a flat "from €28" on every card, which a room
 * capped at four agents can never reach (its floor is €34).
 */
export function fromPrice(room: Pick<Room, "maxPlayers">): number {
  return PRICE_MATRIX[room.maxPlayers];
}

export function isValidVoucher(code: string): boolean {
  return code.trim().toUpperCase() === VOUCHER_CODE;
}
