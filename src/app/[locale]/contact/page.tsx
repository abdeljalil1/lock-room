import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/cn";
import { locations } from "@/lib/data/locations";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

const PATH = "/contact";

const infoCard =
  "flex flex-col gap-2 rounded-md border border-edge/18 bg-white p-[22px] text-[13.5px] leading-relaxed text-ink-soft";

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
    title: dict.contact.heading,
    description: dict.contact.intro,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const c = dict.contact;

  const offices = [
    {
      key: "altstadt" as const,
      label: c.officeAltstadt,
      href: routes.locationAltstadt(locale),
      detail: locations.altstadt,
    },
    {
      key: "hafen" as const,
      label: c.officeHafen,
      href: routes.locationHafen(locale),
      detail: locations.hafen,
    },
  ];

  const [beforeFaq, afterFaq] = c.beforeYouWriteBody.split(c.faqLinkText);

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active="contact" />

      <main id="main">
        <section className="gutter mx-auto flex max-w-[1440px] flex-col gap-3.5 pt-[clamp(48px,6vw,80px)] pb-[clamp(24px,3vw,40px)]">
          <span className="font-mono text-[11px] tracking-[3px] text-brass">
            {c.eyebrow}
          </span>
          <h1 className="m-0 font-display text-[clamp(38px,5vw,68px)] font-bold tracking-[2px]">
            {c.heading}
          </h1>
          <p className="m-0 max-w-[540px] text-base leading-relaxed text-ink-soft">
            {c.intro}
          </p>
        </section>

        <div className="gutter mx-auto grid max-w-[1440px] grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] items-start gap-8 pb-[clamp(64px,8vw,100px)]">
          <div className="rounded-lg border border-rule bg-white p-[clamp(22px,3vw,32px)]">
            <ContactForm
              privacyHref={routes.privacy(locale)}
              labels={{
                formEyebrow: c.formEyebrow,
                name: c.name,
                namePlaceholder: c.namePlaceholder,
                email: c.email,
                emailPlaceholder: c.emailPlaceholder,
                phone: c.phone,
                phoneOptional: c.phoneOptional,
                phonePlaceholder: c.phonePlaceholder,
                office: c.office,
                officeAny: c.officeAny,
                officeAltstadt: c.officeAltstadt,
                officeHafen: c.officeHafen,
                message: c.message,
                messagePlaceholder: c.messagePlaceholder,
                consent: c.consent,
                consentLinkText: c.consentLinkText,
                error: c.error,
                submit: c.submit,
                sentHeading: c.sentHeading,
                sentBody: c.sentBody,
              }}
            />
          </div>

          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
              {offices.map((office) => (
                <div key={office.key} className={infoCard}>
                  <span className="font-mono text-[11px] tracking-[2px] text-brass">
                    {office.label.toUpperCase()}
                  </span>
                  <span className="text-[15px] font-semibold text-ink">
                    {office.detail.street} · {office.detail.postcode}
                  </span>
                  <a
                    href={`tel:${office.detail.telRaw}`}
                    className="font-mono text-[13.5px]"
                  >
                    {office.detail.tel}
                  </a>
                  <Link href={office.href}>{c.officeDetails}</Link>
                </div>
              ))}
            </div>

            <div
              className={cn(
                "grid aspect-16/7 place-items-center rounded-md border border-dashed border-edge/35",
                "bg-[repeating-linear-gradient(45deg,var(--color-paper-alt),var(--color-paper-alt)_12px,var(--color-paper-deep)_12px,var(--color-paper-deep)_24px)]",
              )}
            >
              <span className="font-mono text-[11px] tracking-[2px] text-ink-muted">
                {c.mapBoth}
              </span>
            </div>

            <div className={infoCard}>
              <span className="font-mono text-[11px] tracking-[2px] text-brass">
                {c.beforeYouWrite}
              </span>
              <p className="m-0">
                {beforeFaq}
                <Link href={routes.missions(locale)}>{c.faqLinkText}</Link>
                {afterFaq}
              </p>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
