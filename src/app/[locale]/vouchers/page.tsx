import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { VoucherBuilder, type VoucherTierView } from "@/components/voucher-builder";
import { voucherTiers } from "@/lib/data/vouchers";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

const PATH = "/vouchers";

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
    title: dict.vouchers.heading,
    description: dict.vouchers.intro,
  });
}

export default async function VouchersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);
  const v = dict.vouchers;

  const tiers: VoucherTierView[] = voucherTiers.map((tier) => ({
    key: tier.key,
    code: tier.code,
    badge: tier.badge,
    price: tier.price,
    name: v.tiers[tier.key].name,
    desc: v.tiers[tier.key].desc,
    priceLabel: v.tiers.open.priceLabel,
  }));

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active="booking" />

      <main id="main">
        <section className="gutter mx-auto flex max-w-[1440px] flex-col items-center gap-4 pt-[clamp(48px,6vw,80px)] pb-[clamp(32px,4vw,56px)] text-center">
          <span className="font-mono text-[11px] tracking-[3px] text-brass">
            {v.eyebrow}
          </span>
          <h1 className="m-0 max-w-[800px] font-display text-[clamp(38px,5vw,68px)] font-bold tracking-[2px]">
            {v.heading}
          </h1>
          <p className="m-0 max-w-[540px] text-base leading-relaxed text-pretty text-ink-soft">
            {v.intro}
          </p>
        </section>

        <VoucherBuilder
          tiers={tiers}
          bookingHref={routes.booking(locale)}
          labels={{
            tiersLabel: v.tiersLabel,
            personalizeLabel: v.personalizeLabel,
            personalizeHeading: v.personalizeHeading,
            amount: v.amount,
            recipientName: v.recipientName,
            recipientPlaceholder: v.recipientPlaceholder,
            yourMessage: v.yourMessage,
            charactersLeft: v.charactersLeft,
            messagePlaceholder: v.messagePlaceholder,
            delivery: v.delivery,
            deliveryLabel: v.deliveryLabel,
            emailTitle: v.emailTitle,
            emailDesc: v.emailDesc,
            pdfTitle: v.pdfTitle,
            pdfDesc: v.pdfDesc,
            buy: v.buy,
            previewLabel: v.previewLabel,
            previewEyebrow: v.previewEyebrow,
            deliveryEmail: v.deliveryEmail,
            deliveryPdf: v.deliveryPdf,
            topSecret: v.topSecret,
            previewTier: v.previewTier,
            previewNameFallback: v.previewNameFallback,
            previewMessageFallback: v.previewMessageFallback,
            brand: dict.common.brand,
            redemptionEyebrow: v.redemptionEyebrow,
            redemption1: v.redemption1,
            redemption1LinkText: v.redemption1LinkText,
            redemption2: v.redemption2,
            redemption3: v.redemption3,
          }}
        />
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
