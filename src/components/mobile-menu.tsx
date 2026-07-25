"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "@/components/language-switcher";
import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import type { MobileNavItem } from "@/lib/nav";

interface MobileMenuProps {
  locale: Locale;
  items: MobileNavItem[];
  bookingHref: string;
  labels: {
    menu: string;
    language: string;
    cta: string;
  };
}

export function MobileMenu({ locale, items, bookingHref, labels }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close when navigation lands on a new route. Adjusting state during render
  // (rather than in an effect) avoids a frame with the stale menu still up.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={labels.menu}
        className="ml-auto grid size-11 cursor-pointer place-items-center rounded-sm border border-edge/35 bg-transparent text-lg text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass desk:hidden"
      >
        <span aria-hidden="true">{open ? "✕" : "☰"}</span>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[72px] bottom-0 flex animate-fade-down flex-col gap-1 overflow-y-auto bg-paper px-5 pt-6 pb-10 desk:hidden"
        >
          {items.map((item) => (
            <Link
              key={item.href + item.code}
              href={item.href}
              className={cn(
                "flex min-h-[52px] items-center justify-between border-b border-edge/12 px-3 py-2 font-display tracking-[2px] text-ink hover:text-brass",
                item.primary ? "text-[26px] font-semibold" : "text-lg font-medium",
              )}
            >
              <span>{item.label}</span>
              <span className="font-mono text-[10px] tracking-[1px] text-ink-muted">
                {item.code}
              </span>
            </Link>
          ))}

          <div className="mt-6 flex items-center gap-3 px-3">
            <LanguageSwitcher locale={locale} label={labels.language} size="roomy" />
            <Link
              href={bookingHref}
              className={cn(goldButton, "inline-flex flex-1 px-5 py-3.5 text-[15px]")}
            >
              {labels.cta}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
