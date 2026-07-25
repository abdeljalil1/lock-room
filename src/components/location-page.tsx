import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import type { LocationDetail } from "@/lib/data/locations";
import { playersLabel, rooms } from "@/lib/data/rooms";
import { interpolate, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { routes } from "@/lib/routes";

const card =
  "flex flex-col gap-3 rounded-md border border-edge/18 bg-white p-6";
const cardEyebrow = "font-mono text-[11px] tracking-[2px] text-brass";
const mapPlaceholder =
  "grid place-items-center rounded-sm border border-dashed border-edge/35 bg-[repeating-linear-gradient(45deg,var(--color-paper-alt),var(--color-paper-alt)_12px,var(--color-paper-deep)_12px,var(--color-paper-deep)_24px)]";

interface LocationPageProps {
  locale: Locale;
  location: LocationDetail;
}

export async function LocationPage({ locale, location }: LocationPageProps) {
  const dict = await getDictionary(locale);
  const copy = dict.locations[location.key];
  const shared = dict.locations.shared;

  const here = rooms.filter((room) => room.office === location.office);

  const dayRows = [
    { label: shared.monThu, time: location.hours.monThu },
    { label: shared.friday, time: location.hours.friday },
    { label: shared.saturday, time: location.hours.saturday },
    { label: shared.sunday, time: location.hours.sunday },
  ];

  const routeRows = [
    { label: shared.ubahn, text: copy.ubahn },
    { label: shared.tram, text: copy.tram },
    { label: shared.car, text: copy.car },
    { label: shared.bike, text: copy.bike },
  ];

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active="locations" />

      <main id="main">
        <section className="relative flex min-h-[420px] items-end overflow-hidden">
          <Image
            src={location.heroImage}
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* The design's ramp only reached ~30% opacity behind the eyebrow,
              leaving brass text on a dark photo. Reaching 0.8 by the point the
              copy starts keeps the image visible up top and the text legible. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(245,242,234,0.1)_0%,rgba(245,242,234,0.55)_45%,rgba(245,242,234,0.93)_72%,rgba(245,242,234,0.97)_100%)]"
          />
          <div className="gutter relative mx-auto flex w-full max-w-[1440px] flex-col gap-2.5 py-10">
            <span className="font-mono text-[11px] tracking-[3px] text-brass">
              {copy.eyebrow}
            </span>
            <h1 className="m-0 font-display text-[clamp(40px,6vw,76px)] font-bold tracking-[2px]">
              {copy.name}
            </h1>
            <p className="m-0 max-w-[520px] text-base text-ink-soft">{copy.blurb}</p>
          </div>
        </section>

        <section className="gutter mx-auto grid max-w-[1440px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 py-[clamp(40px,5vw,64px)]">
          <div className={card}>
            <span className={cardEyebrow}>{shared.coordinates}</span>
            <span className="text-[17px] font-semibold">
              {location.street}
              <br />
              {location.postcode} {location.city}
            </span>
            <a href={`tel:${location.telRaw}`} className="font-mono text-sm">
              {location.tel}
            </a>
            <a href={`mailto:${location.email}`} className="font-mono text-[13px]">
              {location.email}
            </a>
            <div className={cn(mapPlaceholder, "mt-1.5 aspect-video")}>
              <span className="font-mono text-[11px] tracking-[2px] text-ink-muted">
                {interpolate(shared.mapEmbed, { coords: location.coords })}
              </span>
            </div>
          </div>

          <div className={card}>
            <span className={cardEyebrow}>{shared.hours}</span>
            <div className="flex flex-col font-mono text-[13px]">
              {dayRows.map((row, index) => (
                <div
                  key={row.label}
                  className={cn(
                    "flex justify-between py-[9px]",
                    index < dayRows.length - 1 && "border-b border-rule-soft",
                  )}
                >
                  <span className="text-ink-muted">{row.label}</span>
                  <span>{row.time}</span>
                </div>
              ))}
            </div>
            <p className="m-0 text-[12.5px] leading-relaxed text-ink-muted">
              {copy.hoursNote}
            </p>
          </div>

          <div className={card}>
            <span className={cardEyebrow}>{shared.routes}</span>
            <div className="flex flex-col gap-2.5 text-[13.5px] leading-relaxed text-ink-soft">
              {routeRows.map((row) => (
                <span key={row.label}>
                  <strong className="text-ink">{row.label}</strong> {row.text}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="gutter mx-auto flex max-w-[1440px] flex-col gap-5 pb-[clamp(40px,5vw,64px)]">
          <h2 className="m-0 font-display text-[clamp(28px,3.2vw,42px)] font-semibold tracking-[1.5px]">
            {shared.missionsHere}
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
            {here.map((room) => {
              const roomCopy = dict.rooms[room.code];
              const meta = room.comingSoon
                ? interpolate(shared.roomMetaSoon, { eta: room.eta ?? "" })
                : interpolate(shared.roomMeta, {
                    players: playersLabel(room),
                    duration: room.duration,
                    fear: room.fear,
                  });
              const horror = room.tag === "HORROR";
              const tagLabel = room.comingSoon
                ? dict.missions.tagComingSoon
                : horror
                  ? dict.missions.tagHorror
                  : dict.missions.tagAdventure;

              return (
                <Link
                  key={room.code}
                  href={
                    room.comingSoon
                      ? routes.missions(locale)
                      : routes.mission(locale, room.code)
                  }
                  className="flex flex-col gap-2 rounded-md border border-edge/18 bg-white p-5 text-ink hover:border-edge/45 hover:text-ink"
                >
                  <span className="flex justify-between font-mono text-[10px] tracking-[1.5px] text-ink-muted">
                    <span>{room.code}</span>
                    <span
                      className={
                        room.comingSoon
                          ? "text-alarm"
                          : horror
                            ? "text-alarm-soft"
                            : "text-brass"
                      }
                    >
                      {tagLabel}
                    </span>
                  </span>
                  <span className="font-display text-[23px] font-semibold tracking-[1.5px]">
                    {roomCopy.name}
                  </span>
                  <span className="font-mono text-[11.5px] text-ink-muted">{meta}</span>
                </Link>
              );
            })}
          </div>
          <Link
            href={routes.booking(locale)}
            className={cn(goldButton, "inline-flex self-start px-7 py-[15px] text-[15px]")}
          >
            {copy.bookCta}
          </Link>
        </section>

        <section className="border-t border-edge/14 bg-paper-alt">
          <div className="gutter mx-auto grid max-w-[1440px] grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-center gap-[clamp(28px,4vw,56px)] py-[clamp(48px,6vw,80px)]">
            <div className="flex flex-col gap-3.5">
              <span className="font-mono text-[11px] tracking-[3px] text-brass">
                {copy.loungeEyebrow}
              </span>
              <h2 className="m-0 font-display text-[clamp(28px,3.2vw,42px)] font-semibold tracking-[1.5px]">
                {copy.loungeHeading}
              </h2>
              <p className="m-0 text-[15px] leading-[1.7] text-pretty text-ink-soft">
                {copy.loungeBody}
              </p>
              <p className="m-0 text-[13.5px] text-ink-muted">{copy.loungeNote}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-4/3 overflow-hidden rounded-[5px] border border-edge/20">
                <Image
                  src={location.loungeImages[0]}
                  alt={copy.loungeAlt1}
                  fill
                  sizes="(max-width: 900px) 50vw, 300px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-4/3 translate-y-4 overflow-hidden rounded-[5px] border border-edge/20">
                <Image
                  src={location.loungeImages[1]}
                  alt={copy.loungeAlt2}
                  fill
                  sizes="(max-width: 900px) 50vw, 300px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
