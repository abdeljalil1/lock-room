import type { DayStatus, SlotStatus } from "@/lib/booking/availability";
import type { Rate } from "@/lib/booking/pricing";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/** The booking copy, passed whole — the flow uses nearly all of it. */
export type BookingCopy = Dictionary["booking"];

export type Category = "ALL" | "ADVENTURE" | "HORROR";
export type OfficeChoice = "ALL" | "ALTSTADT" | "MEDIENHAFEN";
export type PaymentMethod = "CARD" | "PAYPAL" | "GIROPAY";

/** A room flattened for the client, with its translated strings resolved. */
export interface BookingRoom {
  code: string;
  name: string;
  imageAlt: string;
  image: string;
  office: "ALTSTADT" | "MEDIENHAFEN";
  officeLabel: string;
  officeAddress: string;
  tag: "ADVENTURE" | "HORROR";
  tagLabel: string;
  fear: number;
  minPlayers: number;
  maxPlayers: number;
  duration: number;
  /** Price per agent at a full team — the honest "from" figure. */
  fromPrice: number;
}

export interface MonthView {
  offset: number;
  key: string;
  year: number;
  month: number;
  length: number;
  firstWeekday: number;
  days: { day: number; status: DayStatus | "none" }[];
}

export interface SlotView {
  time: string;
  status: SlotStatus;
}

export interface BookingState {
  step: 1 | 2 | 3 | 4 | 5 | 6;
  office: OfficeChoice;
  category: Category;
  room: string | null;
  monthOffset: number;
  day: number | null;
  slot: string | null;
  slots: SlotView[];
  alternatives: { day: number; date: string }[];
  slotsLoading: boolean;
  players: number;
  rate: Rate;
  compareOpen: boolean;
  name: string;
  email: string;
  phone: string;
  callsign: string;
  triedDetails: boolean;
  voucherCode: string;
  voucherStatus: null | "ok" | "bad";
  voucherSaving: number;
  consent: boolean;
  payment: PaymentMethod;
  holdId: string | null;
  holdExpiresAt: number | null;
  expired: boolean;
  slotTaken: boolean;
  submitting: boolean;
  reference: string | null;
}
