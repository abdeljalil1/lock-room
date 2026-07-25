import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FearDial } from "@/components/home/fear-dial";
import { MissionGallery, type GalleryShot } from "@/components/mission-gallery";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import {
  galleryShots,
  missionDetails,
  relatedCodes,
  stripShots,
} from "@/lib/data/mission-detail";
import { rooms } from "@/lib/data/rooms";
import { interpolate, isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

const specCell = "flex flex-col gap-[5px] bg-paper-alt px-3.5 py-4";
const specLabel = "font-mono text-[9.5px] tracking-[1.5px] text-ink-faint";
const specValue = "font-mono text-base";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    rooms.map((room) => ({ locale, code: room.code.toLowerCase() })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}): Promise<Metadata> {
  const { locale, code } = await params;
  if (!isLocale(locale)) return {};

  const room = rooms.find((entry) => entry.code.toLowerCase() === code.toLowerCase());
  if (!room) return {};

  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: `/missions/${room.code.toLowerCase()}`,
    title: dict.rooms[room.code].name,
    description: dict.rooms[room.code].hook,
  });
}

export default async function MissionPage({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  if (!isLocale(locale)) notFound();

  const room = rooms.find((entry) => entry.code.toLowerCase() === code.toLowerCase());
  if (!room) notFound();

  const dict = await getDictionary(locale);
  const m = dict.missionPage;
  const roomCopy = dict.rooms[room.code];
  const detail = missionDetails[room.code];

  // Only CD-01 ships a full dossier in the design; the rest render without the
  // briefing block rather than with invented copy.
  const dossier = detail.hasBriefing ? m.detail["CD-01"] : null;

  const officeLabel =
    room.office === "ALTSTADT" ? dict.missions.officeAltstadt : dict.missions.officeHafen;
  const tagLabel = room.comingSoon
    ? dict.missions.tagComingSoon
    : room.tag === "HORROR"
      ? dict.missions.tagHorror
      : dict.missions.tagAdventure;

  const shotLabels: Record<string, string> = {
    vault: m.shotVault,
    corridor: m.shotCorridor,
    office: m.shotOffice,
    team: m.shotTeam,
  };
  const shots: GalleryShot[] = galleryShots.map((shot) => ({
    key: shot.key,
    image: shot.image,
    label: shotLabels[shot.key],
    alt: roomCopy.imageAlt,
  }));

  const related = relatedCodes(room.code, rooms)
    .map((relatedCode) => rooms.find((entry) => entry.code === relatedCode))
    .filter((entry): entry is (typeof rooms)[number] => Boolean(entry));

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active="rooms" />

      <main id="main">
        <div className="gutter mx-auto max-w-[1440px]">
          <nav
            aria-label={m.breadcrumbLabel}
            className="py-[18px] font-mono text-[11px] tracking-[1.5px] text-ink-faint"
          >
            <Link href={routes.home(locale)} className="text-ink-muted">
              {m.breadcrumbHome}
            </Link>{" "}
            /{" "}
            <Link href={routes.missions(locale)} className="text-ink-muted">
              {m.breadcrumbFiles}
            </Link>{" "}
            / <span className="text-brass">{room.code}</span>
          </nav>

          <section
            aria-label={m.galleryLabel}
            className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-6"
          >
            <MissionGallery
              shots={shots}
              evidenceLabel={m.evidence}
              showShotLabel={m.showShot}
            />

            <div className="flex flex-col gap-[18px]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] tracking-[2px] text-ink-muted">
                  {interpolate(dict.missions.caseFile, { code: room.code })}
                </span>
                <span
                  className={cn(
                    "rounded-[2px] border px-[9px] py-1 font-mono text-[10px] tracking-[1.5px]",
                    room.comingSoon
                      ? "border-alarm text-alarm"
                      : room.tag === "HORROR"
                        ? "border-alarm/70 text-alarm-soft"
                        : "border-edge/50 text-brass",
                  )}
                >
                  {tagLabel}
                </span>
                <span className="rounded-[2px] border border-edge/30 px-[9px] py-1 font-mono text-[10px] tracking-[1.5px] text-ink-muted">
                  {officeLabel}
                </span>
              </div>

              <h1 className="m-0 font-display text-[clamp(40px,5vw,68px)] leading-[0.98] font-bold tracking-[2px]">
                {roomCopy.name}
              </h1>

              {detail.rating !== null && detail.reviewCount !== null && (
                <div className="flex items-center gap-2.5">
                  <span
                    role="img"
                    aria-label={interpolate(m.ratingAria, { rating: detail.rating })}
                    className="text-sm tracking-[2px] text-brass"
                  >
                    ★★★★★
                  </span>
                  <span className="text-[13px] text-ink-muted">
                    {interpolate(m.ratingSummary, {
                      rating: detail.rating,
                      count: detail.reviewCount,
                    })}
                  </span>
                </div>
              )}

              <p className="m-0 text-base leading-[1.7] text-pretty text-ink-soft">
                {dossier?.synopsis ?? roomCopy.hook}
              </p>

              {room.comingSoon ? (
                <p className="m-0 rounded-[5px] border border-dashed border-edge/40 bg-paper-alt px-4 py-3.5 text-[13.5px] text-ink-muted">
                  {m.comingSoonNote}
                </p>
              ) : (
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={routes.booking(locale)}
                    className={cn(goldButton, "inline-flex px-7 py-[15px] text-base")}
                  >
                    {interpolate(m.bookFrom, { price: detail.fromPrice })}
                  </Link>
                  <Link
                    href={routes.vouchers(locale)}
                    className="inline-flex items-center rounded-sm border border-edge/40 px-6 py-[15px] text-[15px] font-medium text-brass hover:bg-edge/8"
                  >
                    {m.giftVoucher}
                  </Link>
                </div>
              )}

              {/* Fixed 2/3 columns rather than auto-fit: six cells then always
                  divide evenly, instead of leaving a ragged empty block where
                  the container background shows through. */}
              <dl className="m-0 mt-1.5 grid grid-cols-2 gap-px border border-edge/20 bg-edge/20 sm:grid-cols-3">
                <div className={specCell}>
                  <dt className={specLabel}>{m.agents}</dt>
                  <dd className={cn(specValue, "m-0")}>{room.players}</dd>
                </div>
                <div className={specCell}>
                  <dt className={specLabel}>{m.duration}</dt>
                  <dd className={cn(specValue, "m-0")}>
                    {room.duration} {m.durationUnit}
                  </dd>
                </div>
                <div className={specCell}>
                  <dt className={specLabel}>{m.minAge}</dt>
                  <dd className={cn(specValue, "m-0")}>{detail.minAge}</dd>
                </div>
                <div className={cn(specCell, "gap-1.5")}>
                  <dt className={specLabel}>{m.fearLevel}</dt>
                  <dd className="m-0">
                    <FearDial
                      level={room.fear}
                      label={interpolate(dict.missions.fearAria, { n: room.fear })}
                    />
                  </dd>
                </div>
                <div className={specCell}>
                  <dt className={specLabel}>{m.difficulty}</dt>
                  <dd className={cn(specValue, "m-0")}>
                    {interpolate(m.difficultyValue, { value: detail.difficulty })}
                  </dd>
                </div>
                <div className={specCell}>
                  <dt className={specLabel}>{m.languages}</dt>
                  <dd className={cn(specValue, "m-0 text-[13px]")}>
                    {detail.languages.join(" · ")}
                  </dd>
                </div>
              </dl>

              <div className="flex items-start gap-3 rounded-[5px] border border-edge/20 bg-paper-alt px-4 py-3.5">
                <span
                  aria-hidden="true"
                  className="shrink-0 rounded-[2px] border border-edge/40 px-[7px] py-[3px] font-mono text-[11px] text-brass"
                >
                  ♿
                </span>
                <p className="m-0 text-[13.5px] leading-relaxed text-ink-muted">
                  {dossier?.accessibility ?? m.accessibilityDefault}
                </p>
              </div>
            </div>
          </section>

          {dossier && (
            <section
              aria-label={m.briefingLabel}
              className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[clamp(28px,4vw,64px)] py-[clamp(48px,6vw,80px)]"
            >
              <div className="flex flex-col gap-4">
                <span className="font-mono text-[11px] tracking-[3px] text-brass">
                  {m.briefingEyebrow}
                </span>
                <h2 className="m-0 font-display text-[clamp(26px,2.8vw,36px)] font-semibold tracking-[1.5px]">
                  {dossier.heading}
                </h2>
                <p className="m-0 text-[15px] leading-[1.75] text-pretty text-ink-soft">
                  {dossier.briefing1}
                </p>
                <p className="m-0 text-[15px] leading-[1.75] text-pretty text-ink-soft">
                  {dossier.briefing2}
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-mono text-[11px] tracking-[3px] text-brass">
                  {m.stillsEyebrow}
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {stripShots.map((src) => (
                    <div
                      key={src}
                      className="relative aspect-square overflow-hidden rounded-sm border border-edge/20"
                    >
                      <Image
                        src={src}
                        alt={m.stillAlt}
                        fill
                        sizes="(max-width: 800px) 30vw, 180px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex flex-col gap-3 rounded-[5px] border border-edge/20 bg-paper-alt p-[18px]">
                  <span className="font-mono text-[11px] tracking-[2px] text-ink-muted">
                    {interpolate(m.recentDebriefs, { code: room.code })}
                  </span>
                  <figure className="m-0 flex flex-col gap-1.5 border-b border-rule-soft pb-3">
                    <span className="text-xs tracking-[2px] text-brass">★★★★★</span>
                    <blockquote className="m-0 text-sm leading-relaxed text-ink-soft">
                      {dossier.review1}
                    </blockquote>
                    <figcaption className="font-mono text-[11px] text-ink-faint">
                      {dossier.review1By}
                    </figcaption>
                  </figure>
                  <figure className="m-0 flex flex-col gap-1.5">
                    <span className="text-xs tracking-[2px] text-brass">★★★★★</span>
                    <blockquote className="m-0 text-sm leading-relaxed text-ink-soft">
                      {dossier.review2}
                    </blockquote>
                    <figcaption className="font-mono text-[11px] text-ink-faint">
                      {dossier.review2By}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </section>
          )}

          <section
            aria-label={m.relatedLabel}
            className={cn(
              "flex flex-col gap-6 pb-[clamp(56px,7vw,90px)]",
              !dossier && "pt-[clamp(48px,6vw,80px)]",
            )}
          >
            <span className="font-mono text-[11px] tracking-[3px] text-brass">
              {m.relatedEyebrow}
            </span>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
              {related.map((entry) => (
                <Link
                  key={entry.code}
                  href={routes.mission(locale, entry.code)}
                  className="flex flex-col gap-2.5 rounded-md border border-edge/18 bg-white p-5 text-ink hover:border-edge/45 hover:text-ink"
                >
                  <span className="flex justify-between font-mono text-[10px] tracking-[1.5px] text-ink-muted">
                    <span>{entry.code}</span>
                    <span
                      className={entry.tag === "HORROR" ? "text-alarm-soft" : "text-brass"}
                    >
                      {entry.tag === "HORROR"
                        ? dict.missions.tagHorror
                        : dict.missions.tagAdventure}
                    </span>
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-[1.5px]">
                    {dict.rooms[entry.code].name}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {interpolate(m.relatedMeta, {
                      players: entry.players,
                      duration: entry.duration,
                      office:
                        entry.office === "ALTSTADT"
                          ? dict.missions.officeAltstadt
                          : dict.missions.officeHafen,
                    })}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter locale={locale} dict={dict} />

      {!room.comingSoon && (
        <div className="sticky bottom-0 z-[180] border-t border-edge/30 bg-white/96 backdrop-blur-[10px]">
          <div className="gutter flex items-center justify-between gap-4 py-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate font-mono text-[10px] tracking-[1.5px] text-ink-muted">
                {roomCopy.name}
              </span>
              <span className="text-[15px] font-semibold text-ink">
                {interpolate(m.stickyFrom, { price: detail.fromPrice })}
              </span>
            </div>
            <Link
              href={routes.booking(locale)}
              className="min-h-11 shrink-0 rounded-sm bg-gold px-[22px] py-[13px] text-[15px] font-semibold text-gold-ink hover:bg-gold-light hover:text-gold-ink"
            >
              {m.stickyCta}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
