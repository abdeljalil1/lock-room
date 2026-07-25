import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/page-placeholder";
import { rooms } from "@/lib/data/rooms";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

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
  return <PagePlaceholder locale={locale} title={dict.rooms[room.code].name} active="rooms" />;
}
