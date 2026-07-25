import Link from "next/link";

import { CountUp } from "@/components/home/count-up";
import { eyebrow } from "@/components/ui/styles";
import { localeHtmlLang, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { routes } from "@/lib/routes";

const statCell =
  "flex flex-col gap-2 bg-paper-alt px-4 py-[clamp(20px,2.5vw,36px)] text-center";
const statValue =
  "font-display text-[clamp(34px,3.6vw,52px)] font-bold text-brass tabular-nums";
const statLabel = "font-mono text-[10.5px] tracking-[1.5px] text-ink-muted";

export function Agency({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const numberLocale = localeHtmlLang[locale];

  return (
    <section
      aria-label={dict.agency.label}
      className="gutter mx-auto grid max-w-[1440px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-center gap-[clamp(32px,5vw,80px)] py-[clamp(64px,8vw,110px)]"
    >
      <div className="flex flex-col gap-5">
        <span className={eyebrow}>{dict.agency.eyebrow}</span>
        <h2 className="m-0 font-display text-[clamp(34px,4vw,54px)] leading-[1.02] font-semibold tracking-[1.5px]">
          {dict.agency.heading}
        </h2>
        <p className="m-0 text-base leading-[1.7] text-pretty text-ink-soft">
          {dict.agency.body}
        </p>
        <Link href={routes.missions(locale)} className="text-[15px] font-semibold">
          {dict.agency.link}
        </Link>
      </div>

      {/* 1px gaps over a brass background render as hairline rules. */}
      <dl className="m-0 grid grid-cols-3 gap-px border border-edge/20 bg-edge/20">
        <div className={statCell}>
          <dd className={`${statValue} order-1 m-0`}>
            <CountUp value={12400} locale={numberLocale} />
          </dd>
          <dt className={`${statLabel} order-2`}>{dict.agency.statMissions}</dt>
        </div>
        <div className={statCell}>
          <dd className={`${statValue} order-1 m-0`}>
            <CountUp value={40213} locale={numberLocale} />
          </dd>
          <dt className={`${statLabel} order-2`}>{dict.agency.statAgents}</dt>
        </div>
        <div className={statCell}>
          <dd className={`${statValue} order-1 m-0`}>
            <CountUp value={61} locale={numberLocale} suffix="%" />
          </dd>
          <dt className={`${statLabel} order-2`}>{dict.agency.statRate}</dt>
        </div>
      </dl>
    </section>
  );
}
