import type { BookingCopy, PaymentMethod } from "@/components/booking/types";
import { control, fieldLabel } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { interpolate } from "@/lib/i18n/config";

export function StepPayment({
  copy,
  method,
  payerName,
  slotTaken,
  slotTime,
  onMethod,
  onPickNewTime,
}: {
  copy: BookingCopy;
  method: PaymentMethod;
  payerName: string;
  slotTaken: boolean;
  slotTime: string | null;
  onMethod: (next: PaymentMethod) => void;
  onPickNewTime: () => void;
}) {
  const s = copy.step5;

  const methods: { key: PaymentMethod; title: string; sub: string; badge: string }[] = [
    { key: "CARD", title: s.card, sub: s.cardSub, badge: s.cardBadge },
    { key: "PAYPAL", title: s.paypal, sub: s.paypalSub, badge: s.paypalBadge },
    { key: "GIROPAY", title: s.giropay, sub: s.giropaySub, badge: s.giropayBadge },
  ];

  if (slotTaken) {
    return (
      <section className="flex flex-col gap-4">
        <div className="flex flex-col items-start gap-3 rounded-md border border-alarm/40 bg-[#FBEFED] p-5">
          <h2 className="m-0 font-display text-[26px] font-semibold tracking-[1px] text-[#8A2A1D]">
            {interpolate(s.takenHeading, { time: slotTime ?? "" })}
          </h2>
          <p className="m-0 text-[14px] leading-relaxed text-[#5C3A33]">{s.takenBody}</p>
          <button
            type="button"
            onClick={onPickNewTime}
            className="min-h-11 cursor-pointer rounded-sm bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            {s.takenCta}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <h2 className="m-0 font-display text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[1.5px]">
        {s.heading}
      </h2>

      <div role="radiogroup" aria-label={s.methodLabel} className="flex flex-col gap-2.5">
        {methods.map((option) => {
          const selected = method === option.key;
          return (
            <button
              key={option.key}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onMethod(option.key)}
              className={cn(
                "flex cursor-pointer items-center gap-4 rounded-md border-[1.5px] bg-white p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                selected ? "border-brass" : "border-edge/18 hover:border-edge/45",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full border-[1.5px]",
                  selected ? "border-brass" : "border-edge/40",
                )}
              >
                {selected && <span className="size-2.5 rounded-full bg-brass" />}
              </span>
              <span className="flex flex-1 flex-col">
                <span className="text-[15px] font-semibold text-ink">{option.title}</span>
                <span className="text-[12.5px] text-ink-muted">{option.sub}</span>
              </span>
              <span className="shrink-0 rounded-[3px] border border-rule px-2 py-1 font-mono text-[10px] tracking-[1px] text-ink-muted">
                {option.badge}
              </span>
            </button>
          );
        })}
      </div>

      {method === "CARD" && (
        <div className="flex flex-col gap-3 rounded-md border border-edge/20 bg-white p-4">
          {/* Inputs are disabled on purpose: this is a demo checkout and no
              card data is collected, stored or transmitted anywhere. */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-3">
            <label className={cn(fieldLabel, "sm:col-span-2")}>
              {s.cardNumber}
              <input
                type="text"
                disabled
                placeholder={s.cardNumberPlaceholder}
                className={cn(control(), "font-mono opacity-60")}
              />
            </label>
            <label className={fieldLabel}>
              {s.expiry}
              <input
                type="text"
                disabled
                placeholder={s.expiryPlaceholder}
                className={cn(control(), "font-mono opacity-60")}
              />
            </label>
            <label className={fieldLabel}>
              {s.cvc}
              <input
                type="text"
                disabled
                placeholder={s.cvcPlaceholder}
                className={cn(control(), "font-mono opacity-60")}
              />
            </label>
          </div>
          <p className="m-0 rounded-sm border border-edge/25 bg-paper-alt px-3 py-2.5 text-[12.5px] text-ink-muted">
            {s.demoNote}
          </p>
        </div>
      )}

      <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[12.5px] text-ink-muted">
        <li>
          <span aria-hidden="true">🔒</span> {s.trustEncrypted}
        </li>
        <li>
          <span aria-hidden="true">✓</span> {s.trustReschedule}
        </li>
        <li>
          <span aria-hidden="true">✓</span> {s.trustInstant}
        </li>
        <li>
          <span aria-hidden="true">✓</span>{" "}
          {interpolate(s.trustPayer, { name: payerName || s.payerFallback })}
        </li>
      </ul>
    </section>
  );
}
