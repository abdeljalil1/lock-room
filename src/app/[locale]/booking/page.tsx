import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookingFlow } from "@/components/booking/booking-flow";
import type { BookingRoom, MonthView } from "@/components/booking/types";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { MONTH_COUNT, dayStatus, monthMeta } from "@/lib/booking/availability";
import { fromPrice } from "@/lib/booking/pricing";
import { fieldOffices } from "@/lib/data/offices";
import { bookableRooms } from "@/lib/data/rooms";
import { isLocale, localeHtmlLang } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

const PATH = "/booking";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);
  return {
    ...pageMetadata({
      locale,
      path: PATH,
      title: dict.booking.heading,
      description: dict.meta.description,
    }),
    // A checkout flow has nothing to index.
    robots: { index: false, follow: true },
  };
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  // The calendar window is deterministic, so it is computed here rather than
  // fetched — only per-day slots need a round trip.
  const months: MonthView[] = Array.from({ length: MONTH_COUNT }, (_, offset) => {
    const meta = monthMeta(offset);
    return {
      ...meta,
      days: Array.from({ length: meta.length }, (_, i) => ({
        day: i + 1,
        status: dayStatus(offset, i + 1),
      })),
    };
  });

  const rooms: BookingRoom[] = bookableRooms.map((room) => {
    const office = room.office === "ALTSTADT" ? fieldOffices[0] : fieldOffices[1];
    return {
      code: room.code,
      name: dict.rooms[room.code].name,
      imageAlt: dict.rooms[room.code].imageAlt,
      image: room.image,
      office: room.office,
      officeLabel:
        room.office === "ALTSTADT"
          ? dict.missions.officeAltstadt
          : dict.missions.officeHafen,
      officeAddress: office.addr1,
      tag: room.tag === "HORROR" ? "HORROR" : "ADVENTURE",
      tagLabel:
        room.tag === "HORROR" ? dict.missions.tagHorror : dict.missions.tagAdventure,
      fear: room.fear,
      minPlayers: room.minPlayers,
      maxPlayers: room.maxPlayers,
      duration: room.duration,
      fromPrice: fromPrice(room),
    };
  });

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active="booking" />

      <BookingFlow
        copy={dict.booking}
        locale={localeHtmlLang[locale]}
        rooms={rooms}
        months={months}
        privacyHref={routes.privacy(locale)}
        homeHref={routes.home(locale)}
        officeLabels={{
          ALL: dict.booking.step1.allOffices,
          ALTSTADT: dict.missions.filterAltstadt,
          MEDIENHAFEN: dict.missions.filterHafen,
        }}
        categoryLabels={{
          ALL: dict.booking.step1.allTypes,
          ADVENTURE: dict.missions.tagAdventure,
          HORROR: dict.missions.tagHorror,
        }}
      />

      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
