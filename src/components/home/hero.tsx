import Image from "next/image";
import Link from "next/link";

import { HeroHeadline } from "@/components/home/hero-headline";
import { TrailerLauncher } from "@/components/home/trailer-launcher";
import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { routes } from "@/lib/routes";

const officeCard =
  "grid min-h-11 flex-1 place-items-center rounded-sm border border-edge/35 px-3 py-2.5 text-center text-[13.5px] font-medium text-ink hover:border-brass hover:bg-edge/8 hover:text-brass";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section
      aria-label={dict.hero.label}
      className="relative flex min-h-[min(88vh,780px)] items-center overflow-hidden"
    >
      <Image
        src="/img/home-hero.jpg"
        alt={dict.hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(245,242,234,0.95)_0%,rgba(245,242,234,0.8)_45%,rgba(245,242,234,0.35)_100%)]"
      />

      {/* On md+ the office-picker card is absolutely positioned bottom-right;
          the trailing padding reserves its column so it cannot overlap the CTA
          row at large root font sizes. */}
      <div className="gutter relative mx-auto w-full max-w-[1440px] pt-24 pb-56 md:pb-24 md:pe-[320px]">
        <div className="flex max-w-[720px] animate-fade-up flex-col gap-[22px]">
          <span className="flex items-center gap-2.5 font-mono text-xs tracking-[3px] text-brass">
            <span
              aria-hidden="true"
              className="size-2 animate-pulse-dot rounded-full bg-brass"
            />
            {dict.hero.status}
          </span>

          <HeroHeadline text={dict.hero.headline} ariaLabel={dict.hero.headlineAria} />

          <p className="m-0 max-w-[520px] text-[clamp(16px,1.4vw,19px)] leading-relaxed text-pretty text-ink-soft">
            {dict.hero.body}
          </p>

          <div className="flex flex-wrap gap-3.5">
            <Link
              href={routes.booking(locale)}
              className={cn(goldButton, "inline-flex px-[30px] py-4 text-base")}
            >
              {dict.hero.bookCta}
            </Link>
            <TrailerLauncher
              labels={{
                open: dict.hero.trailerCta,
                dialogLabel: dict.trailer.dialogLabel,
                slate: dict.trailer.slate,
                close: dict.trailer.close,
                posterAlt: dict.trailer.posterAlt,
              }}
            />
          </div>
        </div>
      </div>

      <div className="gutter absolute inset-x-0 bottom-8 md:left-auto md:inset-x-auto md:right-[clamp(1rem,3vw,2.5rem)] md:pe-0 md:ps-0">
        <div className="flex flex-col gap-2.5 rounded-md border border-edge/25 bg-white/90 px-4 py-3.5 backdrop-blur-[8px] md:max-w-[280px]">
          <span className="font-mono text-[10px] tracking-[2px] text-ink-muted">
            {dict.hero.officePickerLabel}
          </span>
          <div className="flex gap-2">
            <Link href={routes.locationAltstadt(locale)} className={officeCard}>
              {dict.hero.officeAltstadt}
            </Link>
            <Link href={routes.locationHafen(locale)} className={officeCard}>
              {dict.hero.officeHafen}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
