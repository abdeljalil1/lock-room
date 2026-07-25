import type { BookingCopy, BookingRoom } from "@/components/booking/types";
import { FLEX_SURCHARGE, PRICE_MATRIX, type Quote, type Rate } from "@/lib/booking/pricing";
import { cn } from "@/lib/cn";
import { interpolate } from "@/lib/i18n/config";

export function StepTeam({
  copy,
  room,
  players,
  rate,
  quote,
  compareOpen,
  onPlayers,
  onRate,
  onToggleCompare,
}: {
  copy: BookingCopy;
  room: BookingRoom;
  players: number;
  rate: Rate;
  quote: Quote;
  compareOpen: boolean;
  onPlayers: (next: number) => void;
  onRate: (next: Rate) => void;
  onToggleCompare: () => void;
}) {
  const s = copy.step3;

  // Compared against a duo at the same rate, so Flex does not skew the saving.
  const duoPerPerson = PRICE_MATRIX[2] + (rate === "FLEX" ? FLEX_SURCHARGE : 0);
  const perAgentSaving = duoPerPerson - quote.perPerson;

  const stepper =
    "grid size-12 place-items-center rounded-sm border border-edge/35 text-xl text-ink disabled:cursor-default disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass";

  return (
    <section className="flex flex-col gap-6">
      <h2 className="m-0 font-display text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[1.5px]">
        {s.heading}
      </h2>

      <div className="flex flex-col gap-3 rounded-md border border-edge/20 bg-white p-5">
        <span className="text-sm font-semibold">{s.teamSize}</span>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onPlayers(players - 1)}
            disabled={quote.players <= room.minPlayers}
            aria-label={s.decrease}
            className={cn(stepper, "cursor-pointer")}
          >
            <span aria-hidden="true">−</span>
          </button>

          <span
            aria-live="polite"
            className="min-w-14 text-center font-display text-[44px] leading-none font-bold text-brass tabular-nums"
          >
            {quote.players}
          </span>

          <button
            type="button"
            onClick={() => onPlayers(players + 1)}
            disabled={quote.players >= room.maxPlayers}
            aria-label={s.increase}
            className={cn(stepper, "cursor-pointer")}
          >
            <span aria-hidden="true">+</span>
          </button>

          <span className="ms-auto text-right font-mono text-[11px] tracking-[1.5px] text-ink-muted">
            {interpolate(s.capacity, {
              room: room.name,
              min: room.minPlayers,
              max: room.maxPlayers,
            })}
          </span>
        </div>

        <p className="m-0 text-[13.5px] text-ink-soft">
          {quote.players > room.minPlayers
            ? interpolate(s.squadBonus, { saving: perAgentSaving })
            : s.soloHint}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-sm font-semibold">{s.rateLabel}</span>
        <div role="radiogroup" aria-label={s.rateLabel} className="grid gap-3 sm:grid-cols-2">
          {(
            [
              { key: "STD" as const, title: s.standard, desc: s.standardDesc, extra: null },
              { key: "FLEX" as const, title: s.flex, desc: s.flexDesc, extra: s.flexSurcharge },
            ]
          ).map((option) => {
            const selected = rate === option.key;
            return (
              <button
                key={option.key}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onRate(option.key)}
                className={cn(
                  "flex cursor-pointer flex-col gap-1.5 rounded-md border-[1.5px] bg-white p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                  selected ? "border-brass" : "border-edge/18 hover:border-edge/45",
                )}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span className="text-[15px] font-semibold text-ink">{option.title}</span>
                  {option.extra && (
                    <span className="font-mono text-[11px] text-brass">{option.extra}</span>
                  )}
                </span>
                <span className="text-[13px] leading-relaxed text-ink-muted">
                  {option.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <details open={compareOpen} className="group">
        <summary
          onClick={(event) => {
            event.preventDefault();
            onToggleCompare();
          }}
          className="flex min-h-11 w-fit cursor-pointer list-none items-center py-2 text-[13.5px] font-semibold text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass [&::-webkit-details-marker]:hidden"
        >
          {compareOpen ? s.compareHide : s.compareShow}
        </summary>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-[#FBF9F3]">
                <th scope="col" className="p-3 text-left font-semibold">
                  {s.compareFeature}
                </th>
                <th scope="col" className="p-3 text-left font-semibold">
                  {s.compareStandard}
                </th>
                <th scope="col" className="p-3 text-left font-semibold">
                  {s.compareFlex}
                </th>
              </tr>
            </thead>
            <tbody className="text-ink-soft">
              {[
                [s.compareReschedule, s.compareRescheduleStd, s.compareRescheduleFlex],
                [s.compareInside, s.compareInsideStd, s.compareInsideFlex],
                [s.comparePrice, s.comparePriceStd, s.comparePriceFlex],
              ].map((cells) => (
                <tr key={cells[0]} className="border-t border-edge/15">
                  <th scope="row" className="p-3 text-left font-medium text-ink">
                    {cells[0]}
                  </th>
                  <td className="p-3">{cells[1]}</td>
                  <td className="p-3">{cells[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
