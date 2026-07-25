"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { ghostButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";

interface TrailerLauncherProps {
  labels: {
    open: string;
    dialogLabel: string;
    slate: string;
    close: string;
    posterAlt: string;
  };
}

/**
 * Uses a native `<dialog>` opened with `showModal()`, which gives a real focus
 * trap, Escape-to-close, an inert background and focus restored to the opener —
 * all things a hand-rolled overlay has to reimplement and usually gets wrong.
 */
export function TrailerLauncher({ labels }: TrailerLauncherProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();

    if (!open) return;

    // `showModal()` blocks interaction but not scrolling.
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(ghostButton, "inline-flex cursor-pointer px-7 py-4 text-base")}
      >
        <span aria-hidden="true" className="text-xs">
          ▶
        </span>
        {labels.open}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.dialogLabel}
        onClose={() => setOpen(false)}
        // A click landing on the dialog itself is a click on the backdrop;
        // anything inside the panel stops at the panel.
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false);
        }}
        className="m-auto max-h-none max-w-none border-0 bg-transparent p-5 backdrop:bg-[rgba(7,8,9,0.9)]"
      >
        {/* Mounted only while open. A lazily-loaded image parsed inside a
            closed dialog never starts loading, and this way the poster is not
            fetched at all for visitors who never open the trailer. */}
        {open && (
          <div className="w-[min(960px,100vw-40px)] overflow-hidden rounded-lg border border-edge/30 bg-paper">
            <div className="flex items-center justify-between border-b border-edge/18 px-[18px] py-3">
              <span className="font-mono text-[11px] tracking-[2px] text-brass">
                {labels.slate}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={labels.close}
                className="size-11 cursor-pointer rounded-sm border border-edge/30 bg-transparent text-[15px] text-ink hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            <div className="relative aspect-video">
              <Image
                src="/img/home-trailer.jpg"
                alt={labels.posterAlt}
                fill
                sizes="(max-width: 1000px) 100vw, 960px"
                // Eager, not lazy: this subtree is committed while the dialog
                // is still closed, and an intersection-based lazy load never
                // fires for an image parsed inside a hidden element. It is
                // still only requested once the trailer is actually opened.
                loading="eager"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
