import { notFound } from "next/navigation";

import { CookieBanner } from "@/components/cookie-banner";
import { Agency } from "@/components/home/agency";
import { AwardsBar } from "@/components/home/awards-bar";
import { BookCta } from "@/components/home/book-cta";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Missions } from "@/components/home/missions";
import { Testimonials } from "@/components/home/testimonials";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMissionCards } from "@/lib/mission-cards";
import { routes } from "@/lib/routes";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active="home" />

      <main>
        <Hero locale={locale} dict={dict} />
        <AwardsBar dict={dict} />
        <Agency locale={locale} dict={dict} />
        <HowItWorks dict={dict} />
        <Missions
          cards={buildMissionCards(locale, dict)}
          labels={{
            section: dict.missions.label,
            eyebrow: dict.missions.eyebrow,
            heading: dict.missions.heading,
            filterLabel: dict.missions.filterLabel,
            filterAll: dict.missions.filterAll,
            filterAltstadt: dict.missions.filterAltstadt,
            filterHafen: dict.missions.filterHafen,
            classified: dict.missions.classified,
            agents: dict.missions.agentsLabel,
            duration: dict.missions.durationLabel,
            durationUnit: dict.missions.durationUnit,
            fear: dict.missions.fearLabel,
            declassifyHint: dict.missions.declassifyHint,
            viewMission: dict.missions.viewMission,
            bookMission: dict.missions.bookMission,
          }}
        />
        <Testimonials dict={dict} />
        <Faq dict={dict} />
        <BookCta locale={locale} dict={dict} />
      </main>

      <SiteFooter locale={locale} dict={dict} />

      <CookieBanner
        detailsHref={routes.privacy(locale)}
        labels={{
          region: dict.cookies.label,
          body: dict.cookies.body,
          details: dict.cookies.details,
          decline: dict.cookies.decline,
          accept: dict.cookies.accept,
        }}
      />
    </>
  );
}
