import Link from "next/link";

import type { BookingCopy, BookingRoom } from "@/components/booking/types";
import { QR_PATH, QR_VIEWBOX } from "@/lib/booking/qr";
import { interpolate } from "@/lib/i18n/config";

const statCard =
  "flex flex-col gap-1 rounded-md border border-edge/20 bg-white p-4";

export function StepTicket({
  copy,
  room,
  reference,
  whenLabel,
  players,
  callsign,
  homeHref,
}: {
  copy: BookingCopy;
  room: BookingRoom;
  reference: string;
  whenLabel: string;
  players: number;
  callsign: string | null;
  homeHref: string;
}) {
  const s = copy.step6;

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-lg bg-ink p-6 text-paper sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] tracking-[2px] text-gold-light">
              {interpolate(s.confirmed, { reference })}
            </span>
            <span className="font-display text-[clamp(30px,4vw,46px)] leading-none font-bold tracking-[2px]">
              {room.name}
            </span>
            <span className="font-mono text-[12.5px] text-[#9B9484]">
              {interpolate(s.summary, {
                when: whenLabel,
                players,
                office: room.officeLabel,
              })}
            </span>
            {callsign && (
              <span className="font-mono text-[12.5px] text-gold-light">
                {interpolate(s.callsign, { callsign })}
              </span>
            )}
          </div>

          <svg
            width="110"
            height="110"
            viewBox={QR_VIEWBOX}
            role="img"
            aria-label={s.qrLabel}
            className="shrink-0 rounded-sm bg-paper p-1.5"
          >
            <path d={QR_PATH} fill="var(--color-ink)" />
          </svg>
        </div>

        <div className="border-t border-dashed border-gold-deep/50 pt-4">
          <span className="inline-block -rotate-3 border-2 border-gold-light px-3 py-1.5 font-mono text-[12px] tracking-[3px] text-gold-light">
            {s.stamp}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {[s.addCalendar, s.share, s.resend].map((label) => (
          <button
            key={label}
            type="button"
            className="min-h-11 cursor-pointer rounded-sm border border-edge/35 bg-transparent px-4 py-2.5 text-[13.5px] font-medium text-ink hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
        <div className={statCard}>
          <span className="font-mono text-[10px] tracking-[1.5px] text-ink-muted">
            {s.agentNumberLabel}
          </span>
          <span className="font-display text-3xl font-bold text-brass">#40,214</span>
          <span className="text-[12.5px] text-ink-muted">{s.agentNumberNote}</span>
        </div>
        <div className={statCard}>
          <span className="font-mono text-[10px] tracking-[1.5px] text-ink-muted">
            {s.recordLabel}
          </span>
          <span className="font-display text-3xl font-bold text-brass">41:12</span>
          <span className="text-[12.5px] text-ink-muted">{s.recordNote}</span>
        </div>
        <div className={statCard}>
          <span className="font-mono text-[10px] tracking-[1.5px] text-ink-muted">
            {s.escapeRateLabel}
          </span>
          <span className="font-display text-3xl font-bold text-brass">48%</span>
          <span className="text-[12.5px] text-ink-muted">{s.escapeRateNote}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-md border border-edge/20 bg-paper-alt p-5">
        <span className="font-mono text-[11px] tracking-[2px] text-brass">
          {s.checklistHeading}
        </span>
        <ol className="m-0 flex list-decimal flex-col gap-2 pl-5 text-[13.5px] leading-relaxed text-ink-soft">
          <li>
            {interpolate(s.check1, {
              office: room.officeLabel,
              address: room.officeAddress,
            })}
          </li>
          <li>{s.check2}</li>
          <li>{s.check3}</li>
          <li>{s.check4}</li>
        </ol>
      </div>

      <Link href={homeHref} className="text-[15px] font-semibold">
        {s.backHome}
      </Link>
    </section>
  );
}
