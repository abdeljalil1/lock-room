import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { QuoteRequest } from "@/components/quote-request";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/cn";
import { eventBlocks } from "@/lib/data/events";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";

const PATH = "/events";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: dict.events.heading,
    description: dict.events.intro,
  });
}

export default async function EventsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const e = dict.events;

  const quoteLabels = {
    trigger: e.requestQuote,
    dialogLabel: e.form.dialogLabel,
    eyebrow: e.form.eyebrow,
    heading: e.form.heading,
    close: e.form.close,
    date: e.form.date,
    size: e.form.size,
    budget: e.form.budget,
    budgetUnsure: e.form.budgetUnsure,
    budgetU500: e.form.budgetU500,
    budget500: e.form.budget500,
    budget1000: e.form.budget1000,
    budget2500: e.form.budget2500,
    email: e.form.email,
    emailPlaceholder: e.form.emailPlaceholder,
    notes: e.form.notes,
    notesPlaceholder: e.form.notesPlaceholder,
    submit: e.form.submit,
    error: e.form.error,
    sentHeading: e.form.sentHeading,
    sentBody: e.form.sentBody,
    sentFallbackEmail: e.form.sentFallbackEmail,
  };

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active="events" />

      <main id="main">
        <section className="gutter mx-auto flex max-w-[1440px] flex-col gap-4 pt-[clamp(48px,6vw,80px)] pb-[clamp(24px,3vw,40px)]">
          <span className="font-mono text-[11px] tracking-[3px] text-brass">
            {e.eyebrow}
          </span>
          <h1 className="m-0 max-w-[900px] font-display text-[clamp(38px,5vw,68px)] font-bold tracking-[2px]">
            {e.heading}
          </h1>
          <p className="m-0 max-w-[560px] text-base leading-relaxed text-pretty text-ink-soft">
            {e.intro}
          </p>
        </section>

        <div className="gutter mx-auto flex max-w-[1440px] flex-col gap-6 pb-[clamp(64px,8vw,100px)]">
          {eventBlocks.map((block) => {
            const copy = e.blocks[block.key];
            return (
              <section
                key={block.key}
                aria-label={copy.title}
                className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] overflow-hidden rounded-lg border border-edge/18 bg-white"
              >
                <div
                  className={cn(
                    "relative min-h-[280px]",
                    // Image right on alternating blocks, but only once the
                    // grid is actually two columns.
                    block.reverse && "md:order-2",
                  )}
                >
                  <Image
                    src={block.image}
                    alt={copy.imageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col gap-3.5 p-[clamp(28px,4vw,48px)]">
                  <span className="font-mono text-[11px] tracking-[2px] text-ink-muted">
                    {block.code}
                  </span>
                  <h2 className="m-0 font-display text-[clamp(28px,3vw,40px)] font-semibold tracking-[1.5px]">
                    {copy.title}
                  </h2>
                  <p className="m-0 text-[15px] leading-[1.7] text-pretty text-ink-soft">
                    {copy.body}
                  </p>
                  <span className="font-mono text-[12.5px] text-brass">{copy.price}</span>
                  <div className="mt-1.5 flex">
                    <QuoteRequest topic={block.code} labels={quoteLabels} />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
