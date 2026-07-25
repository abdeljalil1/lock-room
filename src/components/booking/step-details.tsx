import Link from "next/link";

import type { BookingCopy } from "@/components/booking/types";
import { control, errorText, fieldHint, fieldLabel } from "@/components/ui/form";
import { VOUCHER_PERCENT } from "@/lib/booking/pricing";
import { cn } from "@/lib/cn";
import { interpolate } from "@/lib/i18n/config";

export function StepDetails({
  copy,
  privacyHref,
  name,
  email,
  phone,
  callsign,
  voucherCode,
  voucherStatus,
  voucherSaving,
  consent,
  tried,
  invalid,
  onName,
  onEmail,
  onPhone,
  onCallsign,
  onGenerateCallsign,
  onVoucherCode,
  onApplyVoucher,
  onConsent,
}: {
  copy: BookingCopy;
  privacyHref: string;
  name: string;
  email: string;
  phone: string;
  callsign: string;
  voucherCode: string;
  voucherStatus: null | "ok" | "bad";
  voucherSaving: number;
  consent: boolean;
  tried: boolean;
  invalid: { name: boolean; email: boolean; consent: boolean };
  onName: (v: string) => void;
  onEmail: (v: string) => void;
  onPhone: (v: string) => void;
  onCallsign: (v: string) => void;
  onGenerateCallsign: () => void;
  onVoucherCode: (v: string) => void;
  onApplyVoucher: () => void;
  onConsent: (v: boolean) => void;
}) {
  const s = copy.step4;
  const [consentBefore, consentAfter] = s.consent.split(s.consentLinkText);

  const checks = [
    { label: s.checkName, ok: Boolean(name.trim()) },
    { label: s.checkEmail, ok: !invalid.email && email.trim().length > 0 },
    { label: s.checkPhone, ok: Boolean(phone.trim()) },
    { label: s.checkConsent, ok: consent },
  ];

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="m-0 font-display text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[1.5px]">
          {s.heading}
        </h2>
        <p className="m-0 text-[14px] text-ink-muted">{s.intro}</p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
        <label className={fieldLabel}>
          {s.name}
          <input
            type="text"
            value={name}
            onChange={(event) => onName(event.target.value)}
            placeholder={s.namePlaceholder}
            aria-invalid={(tried && invalid.name) || undefined}
            aria-describedby={tried && invalid.name ? "lead-name-error" : undefined}
            className={control(tried && invalid.name)}
          />
          {tried && invalid.name && (
            <span id="lead-name-error" role="alert" className={errorText}>
              {s.nameError}
            </span>
          )}
        </label>

        <label className={fieldLabel}>
          {s.email}
          <input
            type="email"
            value={email}
            onChange={(event) => onEmail(event.target.value)}
            placeholder={s.emailPlaceholder}
            aria-invalid={(tried && invalid.email) || undefined}
            aria-describedby={tried && invalid.email ? "lead-email-error" : undefined}
            className={control(tried && invalid.email)}
          />
          {tried && invalid.email && (
            <span id="lead-email-error" role="alert" className={errorText}>
              {s.emailError}
            </span>
          )}
        </label>

        <label className={fieldLabel}>
          <span>
            {s.phone} <span className={fieldHint}>{s.phoneHint}</span>
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(event) => onPhone(event.target.value)}
            placeholder={s.phonePlaceholder}
            className={control()}
          />
        </label>

        <label className={fieldLabel}>
          <span>
            {s.callsign} <span className={fieldHint}>{s.callsignHint}</span>
          </span>
          <span className="flex gap-2">
            <input
              type="text"
              value={callsign}
              onChange={(event) => onCallsign(event.target.value.toUpperCase())}
              placeholder={s.callsignPlaceholder}
              className={cn(control(), "flex-1 font-mono uppercase")}
            />
            <button
              type="button"
              onClick={onGenerateCallsign}
              aria-label={s.generateCallsign}
              title={s.generateCallsign}
              className="size-12 shrink-0 cursor-pointer rounded-sm border-[1.5px] border-rule bg-white text-lg hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
            >
              <span aria-hidden="true">⚄</span>
            </button>
          </span>
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <label className={fieldLabel} htmlFor="voucher-input">
          {s.voucher}
        </label>
        <div className="flex flex-wrap gap-2">
          <input
            id="voucher-input"
            type="text"
            value={voucherCode}
            onChange={(event) => onVoucherCode(event.target.value.toUpperCase())}
            placeholder={s.voucherPlaceholder}
            className={cn(control(voucherStatus === "bad"), "min-w-0 flex-1 font-mono uppercase")}
          />
          <button
            type="button"
            onClick={onApplyVoucher}
            className="min-h-12 cursor-pointer rounded-sm border-[1.5px] border-edge/40 bg-transparent px-5 text-[14px] font-semibold text-brass hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            {s.applyVoucher}
          </button>
        </div>

        {voucherStatus === "ok" && (
          <span role="status" className="text-[13px] text-success">
            ✓{" "}
            {interpolate(s.voucherOk, {
              code: voucherCode.trim().toUpperCase(),
              percent: VOUCHER_PERCENT,
              saving: voucherSaving,
            })}
          </span>
        )}
        {voucherStatus === "bad" && (
          <span role="alert" className={errorText}>
            {s.voucherBad}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label
          className={cn(
            "flex cursor-pointer items-start gap-3 rounded-[5px] border-[1.5px] px-4 py-3.5 text-[13px] leading-relaxed text-ink-soft",
            tried && invalid.consent ? "border-alarm" : "border-rule-soft",
          )}
        >
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => onConsent(event.target.checked)}
            className="mt-px size-5 shrink-0 accent-brass"
          />
          <span>
            {consentBefore}
            <Link href={privacyHref}>{s.consentLinkText}</Link>
            {consentAfter}
          </span>
        </label>
        {tried && invalid.consent && (
          <span role="alert" className={errorText}>
            {s.consentError}
          </span>
        )}
      </div>

      <ul
        aria-label={s.checksLabel}
        className="m-0 flex list-none flex-wrap gap-2 p-0 font-mono text-[10px] tracking-[1.5px]"
      >
        {checks.map((check) => (
          <li
            key={check.label}
            className={cn(
              "rounded-[3px] border px-2.5 py-1.5",
              check.ok
                ? "border-success/40 text-success"
                : "border-edge/25 text-ink-muted",
            )}
          >
            <span aria-hidden="true">{check.ok ? "✓" : "○"}</span> {check.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
