import { notFound } from "next/navigation";

import { PagePlaceholder } from "@/components/page-placeholder";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default async function MedienhafenPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  return <PagePlaceholder locale={locale} title={dict.nav.hafen} active="locations" />;
}
