import Image from "next/image";

import type {
  BookingCopy,
  BookingRoom,
  Category,
  OfficeChoice,
} from "@/components/booking/types";
import { cn } from "@/lib/cn";
import { interpolate } from "@/lib/i18n/config";

const chip =
  "min-h-11 cursor-pointer rounded-sm border px-4 py-2.5 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass";

/** Five discrete pips rather than the home page's dial — the design's choice. */
function FearPips({ level }: { level: number }) {
  return (
    <span aria-hidden="true" className="flex gap-[3px]">
      {[1, 2, 3, 4, 5].map((pip) => (
        <span
          key={pip}
          className={cn(
            "size-[6px] rounded-full",
            pip <= level ? (level >= 4 ? "bg-alarm" : "bg-brass") : "bg-rule",
          )}
        />
      ))}
    </span>
  );
}

export function StepMission({
  copy,
  rooms,
  office,
  category,
  selected,
  officeLabels,
  categoryLabels,
  onOffice,
  onCategory,
  onSelect,
}: {
  copy: BookingCopy;
  rooms: BookingRoom[];
  office: OfficeChoice;
  category: Category;
  selected: string | null;
  officeLabels: Record<OfficeChoice, string>;
  categoryLabels: Record<Category, string>;
  onOffice: (value: OfficeChoice) => void;
  onCategory: (value: Category) => void;
  onSelect: (code: string) => void;
}) {
  const s = copy.step1;

  const visible = rooms.filter(
    (room) =>
      (office === "ALL" || room.office === office) &&
      (category === "ALL" || room.tag === category),
  );

  return (
    <section className="flex flex-col gap-6">
      <h2 className="m-0 font-display text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[1.5px]">
        {s.heading}
      </h2>

      <div className="flex flex-col gap-3">
        <div
          role="group"
          aria-label={s.officeFilterLabel}
          className="flex flex-wrap gap-2"
        >
          {(["ALL", "ALTSTADT", "MEDIENHAFEN"] as OfficeChoice[]).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={office === value}
              onClick={() => onOffice(value)}
              className={cn(
                chip,
                office === value
                  ? "border-ink bg-ink text-paper"
                  : "border-edge/40 bg-transparent text-ink hover:border-brass",
              )}
            >
              {officeLabels[value]}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label={s.categoryFilterLabel}
          className="flex flex-wrap gap-2"
        >
          {(["ALL", "ADVENTURE", "HORROR"] as Category[]).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={category === value}
              onClick={() => onCategory(value)}
              className={cn(
                chip,
                category === value
                  ? "border-brass bg-edge/15 text-brass"
                  : "border-edge/30 bg-transparent text-ink-muted hover:border-brass",
              )}
            >
              {categoryLabels[value]}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="m-0 rounded-md border border-dashed border-edge/35 bg-paper-alt px-4 py-6 text-center text-sm text-ink-muted">
          {s.empty}
        </p>
      ) : (
        <div role="radiogroup" aria-label={s.missionListLabel} className="flex flex-col gap-3">
          {visible.map((room) => {
            const isSelected = room.code === selected;
            return (
              <button
                key={room.code}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(room.code)}
                className={cn(
                  "flex cursor-pointer items-center gap-4 rounded-md border-[1.5px] bg-white p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                  isSelected ? "border-brass" : "border-edge/18 hover:border-edge/45",
                )}
              >
                <div className="relative h-[66px] w-[88px] shrink-0 overflow-hidden rounded-sm">
                  <Image
                    src={room.image}
                    alt={room.imageAlt}
                    fill
                    sizes="88px"
                    className="object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-center gap-2">
                    <span className="font-display text-xl font-semibold tracking-[1px] text-ink">
                      {room.name}
                    </span>
                    {isSelected && (
                      <span className="rounded-[2px] border border-brass px-1.5 py-0.5 font-mono text-[9px] tracking-[1.5px] text-brass">
                        {s.assigned}
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-[10.5px] tracking-[1.5px] text-ink-muted">
                    {room.code} · {room.officeLabel} ·{" "}
                    {interpolate(s.meta, {
                      players: `${room.minPlayers}–${room.maxPlayers}`,
                      duration: room.duration,
                    })}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[9.5px] tracking-[1.5px] text-ink-faint">
                      {s.fear}
                    </span>
                    <FearPips level={room.fear} />
                  </span>
                </div>

                <span className="shrink-0 self-start font-mono text-[12.5px] text-brass">
                  {interpolate(s.from, { price: room.fromPrice })}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
