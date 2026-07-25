import type { BookingCopy, MonthView, SlotView } from "@/components/booking/types";
import { isDayDisabled, MONTH_COUNT } from "@/lib/booking/availability";
import { cn } from "@/lib/cn";
import { interpolate } from "@/lib/i18n/config";

const legendDot = "inline-block size-2.5 rounded-[3px]";

export function StepSchedule({
  copy,
  locale,
  month,
  monthOffset,
  day,
  slot,
  slots,
  slotsLoading,
  alternatives,
  roomName,
  onMonth,
  onDay,
  onSlot,
  onChangeRoom,
}: {
  copy: BookingCopy;
  locale: string;
  month: MonthView;
  monthOffset: number;
  day: number | null;
  slot: string | null;
  slots: SlotView[];
  slotsLoading: boolean;
  alternatives: { day: number; date: string }[];
  roomName: string;
  onMonth: (offset: number) => void;
  onDay: (day: number) => void;
  onSlot: (time: string) => void;
  onChangeRoom: () => void;
}) {
  const s = copy.step2;

  // Month names come from Intl rather than the dictionary, so they are correct
  // in every locale without translating twelve more strings.
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  })
    .format(new Date(Date.UTC(month.year, month.month - 1, 1)))
    .toUpperCase();

  const dayLabel =
    day === null
      ? null
      : new Intl.DateTimeFormat(locale, { month: "long", day: "numeric" })
          .format(new Date(Date.UTC(month.year, month.month - 1, day)))
          .toUpperCase();

  const weekdays = [s.mon, s.tue, s.wed, s.thu, s.fri, s.sat, s.sun];

  const statusWord: Record<string, string> = {
    avail: s.dayAvailable,
    few: s.dayFew,
    booked: s.dayBooked,
    past: s.dayPast,
    cutoff: s.dayCutoff,
    empty: s.dayAvailable,
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 font-display text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[1.5px]">
          {s.heading}
        </h2>
        <span className="flex items-center gap-2 font-mono text-[11px] tracking-[1.5px] text-ink-muted">
          {roomName}
          <button
            type="button"
            onClick={onChangeRoom}
            className="cursor-pointer rounded-sm border border-edge/30 px-2.5 py-1.5 text-[11px] text-brass hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            {s.change}
          </button>
        </span>
      </div>

      <div className="flex flex-col gap-4 rounded-md border border-edge/20 bg-white p-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onMonth(monthOffset - 1)}
            disabled={monthOffset === 0}
            aria-label={s.previousMonth}
            className="size-11 cursor-pointer rounded-sm border border-edge/30 text-ink disabled:cursor-default disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <span aria-hidden="true">←</span>
          </button>
          <span className="font-display text-xl font-semibold tracking-[1.5px]">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={() => onMonth(monthOffset + 1)}
            disabled={monthOffset >= MONTH_COUNT - 1}
            aria-label={s.nextMonth}
            className="size-11 cursor-pointer rounded-sm border border-edge/30 text-ink disabled:cursor-default disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div role="group" aria-label={s.calendarLabel} className="flex flex-col gap-1.5">
          <div className="grid grid-cols-7 gap-1">
            {weekdays.map((label) => (
              <span
                key={label}
                aria-hidden="true"
                className="py-1 text-center font-mono text-[10px] tracking-[1px] text-ink-faint"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: month.firstWeekday }, (_, i) => (
              // Spacer, not a control — the prototype rendered focusable
              // disabled buttons here, which added seven dead tab stops.
              <span key={`blank-${i}`} aria-hidden="true" />
            ))}

            {month.days.map(({ day: d, status }) => {
              const disabled = isDayDisabled(status);
              const isSelected = d === day;
              return (
                <button
                  key={d}
                  type="button"
                  disabled={disabled}
                  aria-pressed={isSelected}
                  aria-label={`${dayLabelFor(locale, month, d)}, ${statusWord[status] ?? ""}`}
                  onClick={() => onDay(d)}
                  className={cn(
                    "relative min-h-11 rounded-sm border text-[13px] font-medium transition-colors",
                    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brass",
                    isSelected
                      ? "border-brass bg-brass text-gold-ink"
                      : disabled
                        ? "cursor-default border-transparent text-ink-muted/50"
                        : "cursor-pointer border-edge/20 text-ink hover:border-brass",
                    status === "booked" && !isSelected && "bg-[#E9E4D7]",
                    (status === "past" || status === "cutoff") && "line-through",
                  )}
                >
                  {d}
                  {status === "few" && !isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1 mx-auto size-1 rounded-full bg-[#C77B21]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-edge/12 pt-3 text-[11px] text-ink-muted">
          <span className="flex items-center gap-1.5">
            <span className={cn(legendDot, "border border-edge/30")} /> {s.legendAvailable}
          </span>
          <span className="flex items-center gap-1.5">
            <span className={cn(legendDot, "bg-[#C77B21]")} /> {s.legendFew}
          </span>
          <span className="flex items-center gap-1.5">
            <span className={cn(legendDot, "bg-[#E9E4D7]")} /> {s.legendBooked}
          </span>
          <span className="flex items-center gap-1.5">
            <span className={cn(legendDot, "bg-rule")} /> {s.legendPast}
          </span>
        </div>
      </div>

      <div
        aria-live="polite"
        className="flex flex-col gap-3 rounded-md border border-edge/20 bg-white p-4"
      >
        <span className="font-mono text-[11px] tracking-[2px] text-brass">
          {dayLabel ?? s.selectDay}
        </span>

        {slotsLoading ? (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                aria-hidden="true"
                className="h-[62px] animate-pulse rounded-sm bg-paper-alt"
              />
            ))}
            <span className="sr-only">{s.loading}</span>
          </div>
        ) : day === null ? null : slots.length === 0 ? (
          <div className="flex flex-col items-start gap-3 rounded-sm border border-dashed border-edge/35 p-4">
            <span className="font-mono text-[11px] tracking-[1.5px] text-ink-muted">
              {s.maintenance}
            </span>
            <div className="flex flex-wrap gap-2">
              {alternatives.map((alt) => (
                <button
                  key={alt.date}
                  type="button"
                  onClick={() => onDay(alt.day)}
                  className="min-h-11 cursor-pointer rounded-sm border border-edge/35 px-4 py-2.5 text-[13px] text-brass hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  {interpolate(s.tryDay, {
                    date: dayLabelFor(locale, month, alt.day),
                  })}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2">
            {slots.map((entry) => {
              const booked = entry.status === "booked";
              const isSelected = entry.time === slot;
              const sub =
                entry.status === "booked"
                  ? s.slotBooked
                  : entry.status === "few"
                    ? s.slotLast
                    : s.slotOpen;
              const ariaSuffix =
                entry.status === "booked"
                  ? s.slotBookedAria
                  : entry.status === "few"
                    ? s.slotFewAria
                    : s.slotAvailableAria;

              return (
                <button
                  key={entry.time}
                  type="button"
                  disabled={booked}
                  aria-pressed={isSelected}
                  aria-label={`${entry.time}, ${ariaSuffix}`}
                  onClick={() => onSlot(entry.time)}
                  className={cn(
                    "flex min-h-[62px] flex-col items-center justify-center gap-1 rounded-sm border transition-colors",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                    isSelected
                      ? "border-brass bg-brass text-gold-ink"
                      : booked
                        ? "cursor-default border-edge/15 bg-paper-alt text-ink-muted/60 line-through"
                        : "cursor-pointer border-edge/25 bg-white text-ink hover:border-brass",
                  )}
                >
                  <span className="font-mono text-[15px]">{entry.time}</span>
                  <span
                    className={cn(
                      "font-mono text-[9px] tracking-[1.5px]",
                      isSelected
                        ? "text-gold-ink/80"
                        : entry.status === "few"
                          ? "text-[#C77B21]"
                          : entry.status === "avail"
                            ? "text-success"
                            : "text-ink-muted/70",
                    )}
                  >
                    {sub}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {day !== null && slot && (
          <p className="m-0 rounded-sm border border-[rgba(90,160,110,0.5)] bg-[rgba(90,160,110,0.1)] px-3.5 py-2.5 font-mono text-[11px] tracking-[1px] text-success">
            {interpolate(s.locked, { day: dayLabel ?? "", time: slot })}
          </p>
        )}
      </div>
    </section>
  );
}

function dayLabelFor(locale: string, month: MonthView, day: number) {
  return new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" })
    .format(new Date(Date.UTC(month.year, month.month - 1, day)))
    .toUpperCase();
}
