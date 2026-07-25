"use client";

import Link from "next/link";
import { useState } from "react";

import { control, fieldHint, fieldLabel, textarea } from "@/components/ui/form";
import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import {
  defaultVoucherAmount,
  voucherAmounts,
  voucherMessageLimit,
  type DeliveryMethod,
} from "@/lib/data/vouchers";
import { interpolate } from "@/lib/i18n/config";

export interface VoucherTierView {
  key: string;
  code: string;
  badge: string;
  name: string;
  desc: string;
  /** Fixed price in euros, or null for the open-budget tier. */
  price: number | null;
  priceLabel: string;
}

export interface VoucherLabels {
  tiersLabel: string;
  personalizeLabel: string;
  personalizeHeading: string;
  amount: string;
  recipientName: string;
  recipientPlaceholder: string;
  yourMessage: string;
  charactersLeft: string;
  messagePlaceholder: string;
  delivery: string;
  deliveryLabel: string;
  emailTitle: string;
  emailDesc: string;
  pdfTitle: string;
  pdfDesc: string;
  buy: string;
  previewLabel: string;
  previewEyebrow: string;
  deliveryEmail: string;
  deliveryPdf: string;
  topSecret: string;
  previewTier: string;
  previewNameFallback: string;
  previewMessageFallback: string;
  brand: string;
  redemptionEyebrow: string;
  redemption1: string;
  redemption1LinkText: string;
  redemption2: string;
  redemption3: string;
}

export function VoucherBuilder({
  tiers,
  labels,
  bookingHref,
}: {
  tiers: VoucherTierView[];
  labels: VoucherLabels;
  bookingHref: string;
}) {
  const [tierKey, setTierKey] = useState(tiers[0]?.key ?? "duo");
  const [amount, setAmount] = useState<number>(defaultVoucherAmount);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [delivery, setDelivery] = useState<DeliveryMethod>("email");

  const tier = tiers.find((entry) => entry.key === tierKey) ?? tiers[0];
  const isOpenBudget = tier.price === null;
  const priceLabel = `€${isOpenBudget ? amount : tier.price}`;

  const deliveryName = delivery === "email" ? labels.deliveryEmail : labels.deliveryPdf;

  const [redeemBefore, redeemAfter] = labels.redemption1.split(
    labels.redemption1LinkText,
  );

  return (
    <>
      <section
        aria-label={labels.tiersLabel}
        className="gutter mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5"
      >
        {tiers.map((entry) => {
          const selected = entry.key === tierKey;
          return (
            <button
              key={entry.key}
              type="button"
              onClick={() => setTierKey(entry.key)}
              aria-pressed={selected}
              className={cn(
                "flex cursor-pointer flex-col overflow-hidden rounded-lg border-[1.5px] bg-white p-0 text-left font-sans transition-transform hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brass",
                selected ? "border-brass" : "border-edge/18",
              )}
            >
              {/* The design ramped this from #1D1A12, which put the dark code
                  and title text on a near-black corner. Starting from a warm
                  mid-tone keeps the diagonal wash and the text legible. */}
              <div className="flex items-start justify-between border-b-2 border-dashed border-edge/30 bg-[linear-gradient(150deg,#DED6C4,#FFFFFF)] p-6">
                <span className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] tracking-[2px] text-ink-muted">
                    {entry.code}
                  </span>
                  <span className="font-display text-[26px] font-semibold tracking-[1.5px] text-ink">
                    {entry.name}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-[52px] shrink-0 place-items-center rounded-full border-[1.5px] border-brass font-display text-[15px] font-bold text-brass"
                >
                  {entry.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2.5 px-6 py-5">
                <span className="font-mono text-2xl text-brass">
                  {entry.price === null ? entry.priceLabel : `€${entry.price}`}
                </span>
                <p className="m-0 text-[13.5px] leading-relaxed text-ink-muted">
                  {entry.desc}
                </p>
              </div>
            </button>
          );
        })}
      </section>

      <section
        aria-label={labels.personalizeLabel}
        className="gutter mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] items-start gap-8 pt-[clamp(40px,5vw,64px)] pb-[clamp(64px,8vw,100px)]"
      >
        <div className="flex flex-col gap-[18px]">
          <h2 className="m-0 font-display text-[clamp(26px,3vw,36px)] font-semibold tracking-[1.5px]">
            {labels.personalizeHeading}
          </h2>

          {isOpenBudget && (
            <div className="flex flex-col gap-2.5">
              <span className="text-sm font-semibold">{labels.amount}</span>
              <div className="flex flex-wrap gap-2">
                {voucherAmounts.map((value) => {
                  const selected = value === amount;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setAmount(value)}
                      aria-pressed={selected}
                      className={cn(
                        "min-h-11 cursor-pointer rounded-sm border-[1.5px] px-5 py-[11px] font-mono text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                        selected
                          ? "border-brass bg-brass text-gold-ink"
                          : "border-edge/30 bg-transparent text-ink",
                      )}
                    >
                      €{value}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <label className={cn(fieldLabel, "text-sm")}>
            {labels.recipientName}
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={labels.recipientPlaceholder}
              className={cn(control(), "border-edge/30 text-[15px]")}
            />
          </label>

          <label className={cn(fieldLabel, "text-sm")}>
            <span>
              {labels.yourMessage}{" "}
              <span className={fieldHint}>
                {interpolate(labels.charactersLeft, {
                  n: voucherMessageLimit - message.length,
                })}
              </span>
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(event) =>
                setMessage(event.target.value.slice(0, voucherMessageLimit))
              }
              placeholder={labels.messagePlaceholder}
              className={cn(control(), textarea, "border-edge/30 text-[15px]")}
            />
          </label>

          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold">{labels.delivery}</span>
            <div
              role="radiogroup"
              aria-label={labels.deliveryLabel}
              className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2.5"
            >
              {(
                [
                  { key: "email" as const, title: labels.emailTitle, desc: labels.emailDesc },
                  { key: "pdf" as const, title: labels.pdfTitle, desc: labels.pdfDesc },
                ] satisfies { key: DeliveryMethod; title: string; desc: string }[]
              ).map((option) => {
                const selected = delivery === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDelivery(option.key)}
                    className={cn(
                      "flex cursor-pointer flex-col gap-1 rounded-md border-[1.5px] bg-white p-4 text-left font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                      selected ? "border-brass" : "border-edge/18",
                    )}
                  >
                    <span className="text-[14.5px] font-semibold text-ink">
                      {option.title}
                    </span>
                    <span className="text-[12.5px] text-ink-muted">{option.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Link
            href={bookingHref}
            className={cn(goldButton, "inline-flex self-start px-[30px] py-4 text-base")}
          >
            {interpolate(labels.buy, { price: priceLabel })}
          </Link>
        </div>

        <div className="flex flex-col gap-3.5">
          <span className="font-mono text-[11px] tracking-[2px] text-ink-muted">
            {interpolate(labels.previewEyebrow, { delivery: deliveryName })}
          </span>

          <div
            aria-label={labels.previewLabel}
            className="flex -rotate-1 flex-col gap-4 rounded-md bg-[#EDE8DC] p-7 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.15)]"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="grid size-[30px] place-items-center rounded-full border-[1.5px] border-brass font-display text-[13px] font-bold text-brass"
                >
                  CD
                </span>
                <span className="font-display text-base font-semibold tracking-[2.5px]">
                  {labels.brand}
                </span>
              </span>
              <span className="rotate-6 border-2 border-alarm px-2.5 py-1 font-mono text-[10px] tracking-[2px] text-alarm">
                {labels.topSecret}
              </span>
            </div>

            <div className="flex flex-col gap-2 border-y-[1.5px] border-dashed border-[#B4AD9C] py-[18px]">
              <span className="font-mono text-[10px] tracking-[2px] text-ink-muted">
                {interpolate(labels.previewTier, { tier: tier.name })}
              </span>
              <span className="font-display text-[34px] font-bold tracking-[1.5px]">
                {name.trim() || labels.previewNameFallback}
              </span>
              <p className="m-0 font-mono text-[13px] leading-relaxed text-ink-soft">
                {message.trim() || labels.previewMessageFallback}
              </p>
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
              <span>CODE: GV-████-████</span>
              <span className="text-base text-brass">{priceLabel}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 rounded-[5px] border border-edge/20 bg-paper-alt p-[18px]">
            <span className="font-mono text-[11px] tracking-[2px] text-brass">
              {labels.redemptionEyebrow}
            </span>
            <ol className="m-0 flex list-decimal flex-col gap-1.5 pl-[18px] text-[13.5px] leading-relaxed text-ink-soft">
              <li>
                {redeemBefore}
                <Link href={bookingHref}>{labels.redemption1LinkText}</Link>
                {redeemAfter}
              </li>
              <li>{labels.redemption2}</li>
              <li>{labels.redemption3}</li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
