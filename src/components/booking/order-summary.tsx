import Image from "next/image";

import type { BookingCopy, BookingRoom } from "@/components/booking/types";
import { VOUCHER_PERCENT, type Quote, type Rate } from "@/lib/booking/pricing";
import { interpolate } from "@/lib/i18n/config";

const row = "flex items-baseline justify-between gap-4 py-2 text-[13.5px]";
const rowLabel = "font-mono text-[10.5px] tracking-[1.5px] text-ink-muted";

/** Sticky manifest shown alongside steps 3–5. */
export function OrderSummary({
  copy,
  room,
  whenLabel,
  quote,
  rate,
  voucherApplied,
}: {
  copy: BookingCopy;
  room: BookingRoom;
  whenLabel: string | null;
  quote: Quote;
  rate: Rate;
  voucherApplied: boolean;
}) {
  const s = copy.summary;

  return (
    <aside className="flex flex-col gap-3 rounded-md border border-edge/20 bg-white p-5 lg:sticky lg:top-[150px]">
      <span className="font-mono text-[11px] tracking-[2px] text-brass">{s.heading}</span>

      <div className="flex items-center gap-3 border-b border-edge/15 pb-3">
        <div className="relative h-[42px] w-14 shrink-0 overflow-hidden rounded-sm">
          <Image src={room.image} alt={room.imageAlt} fill sizes="56px" className="object-cover" />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-display text-lg font-semibold tracking-[1px]">
            {room.name}
          </span>
          <span className="font-mono text-[10.5px] tracking-[1.5px] text-ink-muted">
            {room.code} · {room.officeLabel}
          </span>
        </div>
      </div>

      <dl className="m-0 flex flex-col divide-y divide-edge/12">
        <div className={row}>
          <dt className={rowLabel}>{s.when}</dt>
          <dd className="m-0 font-mono text-[13px]">{whenLabel ?? s.notSelected}</dd>
        </div>
        <div className={row}>
          <dt className={rowLabel}>{s.team}</dt>
          <dd className="m-0 font-mono text-[13px]">
            {interpolate(s.agents, { n: quote.players })}
          </dd>
        </div>
        <div className={row}>
          <dt className={rowLabel}>{s.rate}</dt>
          <dd className="m-0 font-mono text-[13px]">
            {rate === "FLEX" ? s.rateFlex : s.rateStandard}
          </dd>
        </div>
        <div className={row}>
          <dt className={rowLabel}>
            {interpolate(s.lineItem, { players: quote.players, per: quote.perPerson })}
          </dt>
          <dd className="m-0 font-mono text-[13px]">€{quote.subtotal}</dd>
        </div>
        {voucherApplied && (
          <div className={row}>
            <dt className={`${rowLabel} text-success`}>
              {interpolate(s.voucherLine, { code: "AGENT10", percent: VOUCHER_PERCENT })}
            </dt>
            <dd className="m-0 font-mono text-[13px] text-success">−€{quote.saving}</dd>
          </div>
        )}
      </dl>

      <div className="flex items-baseline justify-between border-t border-edge/25 pt-3">
        <span className="font-display text-xl font-semibold tracking-[1px]">{s.total}</span>
        <span className="font-mono text-2xl text-brass">€{quote.total}</span>
      </div>
      <span className="font-mono text-[10px] tracking-[1px] text-ink-muted">{s.vatNote}</span>
    </aside>
  );
}
