import Link from "next/link";

import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { routes } from "@/lib/routes";

export function BookCta({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      aria-label={dict.bookCta.label}
      className="border-t border-edge/18 bg-linear-to-b from-paper-alt to-paper-warm"
    >
      <div className="gutter mx-auto flex max-w-[1440px] flex-col items-center gap-[22px] py-[clamp(56px,7vw,90px)] text-center">
        <h2 className="m-0 font-display text-[clamp(36px,5vw,64px)] font-bold tracking-[2px]">
          {dict.bookCta.heading}
        </h2>
        <p className="m-0 max-w-[480px] text-base text-ink-soft">{dict.bookCta.body}</p>
        <Link
          href={routes.booking(locale)}
          className={cn(goldButton, "inline-flex px-10 py-[18px] text-[17px]")}
        >
          {dict.bookCta.cta}
        </Link>
      </div>
    </section>
  );
}
