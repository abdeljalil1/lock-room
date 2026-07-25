"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/cn";
import { interpolate } from "@/lib/i18n/config";

export interface GalleryShot {
  key: string;
  image: string;
  label: string;
  alt: string;
}

export function MissionGallery({
  shots,
  evidenceLabel,
  showShotLabel,
}: {
  shots: GalleryShot[];
  /** Template containing `{label}`, e.g. "EVIDENCE {label}". */
  evidenceLabel: string;
  /** Template containing `{label}` for the thumbnail's accessible name. */
  showShotLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const current = shots[index];

  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <div className="relative aspect-16/10 overflow-hidden rounded-md border border-edge/25">
        <Image
          src={current.image}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 800px) 100vw, 700px"
          className="object-cover"
        />
        <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-[2px] border border-edge/40 bg-white/90 px-2.5 py-[5px] font-mono text-[10px] tracking-[2px] text-brass">
          {interpolate(evidenceLabel, { label: current.label })}
        </span>
      </div>

      <div className="flex gap-2">
        {shots.map((shot, i) => (
          <button
            key={shot.key}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={interpolate(showShotLabel, { label: shot.label })}
            aria-pressed={i === index}
            className={cn(
              "h-16 flex-1 cursor-pointer rounded-sm border bg-white font-mono text-[10px] tracking-[1px] text-ink-muted hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
              i === index ? "border-brass" : "border-edge/20",
            )}
          >
            {shot.label}
          </button>
        ))}
      </div>
    </div>
  );
}
