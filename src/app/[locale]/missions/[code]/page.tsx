import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/page-placeholder";
import { rooms } from "@/lib/data/rooms";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    rooms.map((room) => ({ locale, code: room.code.toLowerCase() })),
  );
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
  const copy = dict.rooms[room.code as keyof Dictionary["rooms"]];

  return <PagePlaceholder locale={locale} title={copy.name} active="rooms" />;
}
