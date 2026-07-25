"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { FearDial } from "@/components/home/fear-dial";
import { eyebrow } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import type { OfficeFilter, RoomTag } from "@/lib/data/rooms";

export interface MissionCard {
  code: string;
  name: string;
  hook: string;
  image: string;
  imageAlt: string;
  players: string;
  duration: number;
  office: Exclude<OfficeFilter, "ALL">;
  officeLabel: string;
  tag: RoomTag;
  tagLabel: string;
  fear: number;
  fearAria: string;
  caseFileLabel: string;
  comingSoon: boolean;
  etaLabel: string;
  missionHref: string;
  bookingHref: string;
}

export interface MissionsLabels {
  section: string;
  eyebrow: string;
  heading: string;
  filterLabel: string;
  filterAll: string;
  filterAltstadt: string;
  filterHafen: string;
  classified: string;
  agents: string;
  duration: string;
  durationUnit: string;
  fear: string;
  declassifyHint: string;
  viewMission: string;
  bookMission: string;
}

const metaLabel = "font-mono text-[9.5px] tracking-[1.5px] text-ink-faint";
const metaValue = "font-mono text-[13px] text-ink";

export function Missions({
  cards,
  labels,
}: {
  cards: MissionCard[];
  labels: MissionsLabels;
}) {
  const [office, setOffice] = useState<OfficeFilter>("ALL");

  const filters: { key: OfficeFilter; label: string }[] = [
    { key: "ALL", label: labels.filterAll },
    { key: "ALTSTADT", label: labels.filterAltstadt },
    { key: "MEDIENHAFEN", label: labels.filterHafen },
  ];

  const visible =
    office === "ALL" ? cards : cards.filter((card) => card.office === office);

  return (
    <section
      id="missions"
      aria-label={labels.section}
      className="gutter mx-auto flex max-w-[1440px] scroll-mt-[72px] flex-col gap-9 py-[clamp(64px,8vw,110px)]"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex flex-col gap-2.5">
          <span className={eyebrow}>{labels.eyebrow}</span>
          <h2 className="m-0 font-display text-[clamp(30px,3.4vw,44px)] font-semibold tracking-[1.5px]">
            {labels.heading}
          </h2>
        </div>

        {/* Toggle buttons rather than ARIA tabs: there are no tab panels here,
            the controls just filter one shared grid. */}
        <div role="group" aria-label={labels.filterLabel} className="flex gap-2">
          {filters.map((filter) => {
            const active = office === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                aria-pressed={active}
                onClick={() => setOffice(filter.key)}
                className={cn(
                  "min-h-11 cursor-pointer rounded-sm border px-[18px] py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-edge/45 bg-transparent text-ink hover:border-brass",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(310px,1fr))] gap-6">
        {visible.map((card) => (
          <article
            key={card.code}
            className="group relative flex flex-col overflow-hidden rounded-md border border-edge/18 bg-white transition-[transform,border-color] duration-250 hover:-translate-y-1 hover:border-edge/45"
          >
            <div className="flex items-center justify-between border-b border-dashed border-edge/25 px-[18px] py-3">
              <span className="font-mono text-[10.5px] tracking-[2px] text-ink-muted">
                {card.caseFileLabel}
              </span>
              <span
                className={cn(
                  "rounded-[2px] border px-[9px] py-1 font-mono text-[10px] tracking-[1.5px]",
                  card.comingSoon
                    ? "border-alarm text-alarm"
                    : card.tag === "HORROR"
                      ? "border-alarm/70 text-alarm-soft"
                      : "border-edge/50 text-brass",
                )}
              >
                {card.tagLabel}
              </span>
            </div>

            <div
              className={cn(
                "relative h-[190px]",
                card.comingSoon
                  ? "[filter:blur(6px)_brightness(0.5)_saturate(0.4)]"
                  : "[filter:saturate(0.85)]",
              )}
            >
              <Image
                src={card.image}
                alt={card.imageAlt}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 340px"
                className="object-cover"
              />
            </div>
            {card.comingSoon && (
              <div className="pointer-events-none absolute inset-x-0 top-[52px] grid h-[190px] place-items-center">
                <span className="-rotate-8 border-2 border-alarm bg-paper/75 px-[18px] py-2 font-mono text-[15px] tracking-[3px] text-alarm">
                  {labels.classified}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col gap-3 px-[18px] pt-5 pb-[18px]">
              <h3 className="m-0 font-display text-[27px] font-semibold tracking-[1.5px] text-ink">
                {card.name}
              </h3>

              {/* Redaction bar: the hook is blacked out until hover. It also
                  reveals when anything in the card takes keyboard focus — the
                  text is otherwise unreadable for sighted keyboard users — and
                  outright on devices with no hover at all. */}
              <p
                title={labels.declassifyHint}
                className="m-0 cursor-default rounded-[2px] bg-ink-soft text-sm leading-relaxed text-transparent transition-all duration-350 group-focus-within:bg-transparent group-focus-within:text-ink-soft hover:bg-transparent hover:text-ink-soft [@media(hover:none)]:bg-transparent [@media(hover:none)]:text-ink-soft"
              >
                {card.hook}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-x-[18px] gap-y-2">
                <span className="flex flex-col gap-[3px]">
                  <span className={metaLabel}>{labels.agents}</span>
                  <span className={metaValue}>{card.players}</span>
                </span>
                <span className="flex flex-col gap-[3px]">
                  <span className={metaLabel}>{labels.duration}</span>
                  <span className={metaValue}>
                    {card.duration} {labels.durationUnit}
                  </span>
                </span>
                <span className="ms-auto flex flex-col items-center gap-[3px]">
                  <span className={metaLabel}>{labels.fear}</span>
                  <FearDial level={card.fear} label={card.fearAria} />
                </span>
              </div>

              <div className="flex gap-2.5 pt-1.5">
                {card.comingSoon ? (
                  <span className="flex-1 rounded-sm border border-dashed border-edge/30 px-2.5 py-[13px] text-center font-mono text-xs tracking-[1px] text-ink-muted">
                    {card.etaLabel}
                  </span>
                ) : (
                  <>
                    <Link
                      href={card.missionHref}
                      className="box-border min-h-11 flex-1 rounded-sm border border-edge/40 px-2.5 py-3 text-center text-sm font-semibold text-brass hover:bg-edge/10"
                    >
                      {labels.viewMission}
                    </Link>
                    <Link
                      href={card.bookingHref}
                      className="box-border min-h-11 flex-1 rounded-sm bg-gold px-2.5 py-3 text-center text-sm font-semibold text-gold-ink hover:bg-gold-light hover:text-gold-ink"
                    >
                      {labels.bookMission}
                    </Link>
                  </>
                )}
              </div>
            </div>

            <span className="absolute top-[52px] -right-px rounded-l-[3px] border border-r-0 border-edge/25 bg-paper px-2.5 py-[5px] font-mono text-[9.5px] tracking-[1.5px] text-ink-muted">
              {card.officeLabel}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
