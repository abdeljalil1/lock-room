"use client";

import { useEffect, useRef, useState } from "react";

import { OrderSummary } from "@/components/booking/order-summary";
import { StepDetails } from "@/components/booking/step-details";
import { StepMission } from "@/components/booking/step-mission";
import { StepPayment } from "@/components/booking/step-payment";
import { StepSchedule } from "@/components/booking/step-schedule";
import { StepTeam } from "@/components/booking/step-team";
import { StepTicket } from "@/components/booking/step-ticket";
import type {
  BookingCopy,
  BookingRoom,
  Category,
  MonthView,
  OfficeChoice,
  PaymentMethod,
  SlotView,
} from "@/components/booking/types";
import { goldButton } from "@/components/ui/styles";
import { isoDate } from "@/lib/booking/availability";
import { quote as computeQuote, type Rate } from "@/lib/booking/pricing";
import { randomCallsign } from "@/lib/booking/callsign";
import { isValidEmail } from "@/lib/booking/validation";
import { cn } from "@/lib/cn";
import { interpolate } from "@/lib/i18n/config";

type Step = 1 | 2 | 3 | 4 | 5 | 6;

export function BookingFlow({
  copy,
  locale,
  rooms,
  months,
  privacyHref,
  homeHref,
  officeLabels,
  categoryLabels,
}: {
  copy: BookingCopy;
  locale: string;
  rooms: BookingRoom[];
  months: MonthView[];
  privacyHref: string;
  homeHref: string;
  officeLabels: Record<OfficeChoice, string>;
  categoryLabels: Record<Category, string>;
}) {
  const [step, setStep] = useState<Step>(1);
  const [office, setOffice] = useState<OfficeChoice>("ALL");
  const [category, setCategory] = useState<Category>("ALL");
  const [roomCode, setRoomCode] = useState<string | null>(null);

  const [monthOffset, setMonthOffset] = useState(0);
  const [day, setDay] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [slots, setSlots] = useState<SlotView[]>([]);
  const [alternatives, setAlternatives] = useState<{ day: number; date: string }[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  /** Bumped to force a re-read of the same day after a lost race. */
  const [slotsNonce, setSlotsNonce] = useState(0);

  const [players, setPlayers] = useState(4);
  const [rate, setRate] = useState<Rate>("STD");
  const [compareOpen, setCompareOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [callsign, setCallsign] = useState("");
  const [triedDetails, setTriedDetails] = useState(false);
  const [voucherCode, setVoucherCode] = useState("");
  const [voucherStatus, setVoucherStatus] = useState<null | "ok" | "bad">(null);
  const [voucherSaving, setVoucherSaving] = useState(0);
  const [consent, setConsent] = useState(false);

  const [payment, setPayment] = useState<PaymentMethod>("CARD");
  const [holdId, setHoldId] = useState<string | null>(null);
  const [holdExpiresAt, setHoldExpiresAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [expired, setExpired] = useState(false);
  const [slotTaken, setSlotTaken] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const topRef = useRef<HTMLDivElement>(null);
  const expiryRef = useRef<HTMLDialogElement>(null);

  const room = rooms.find((entry) => entry.code === roomCode) ?? null;
  const month = months[monthOffset];

  const activeQuote = computeQuote({
    room: room ?? { minPlayers: 2, maxPlayers: 7 },
    players,
    rate,
    voucherApplied: voucherStatus === "ok",
  });

  const invalid = {
    name: !name.trim(),
    email: !isValidEmail(email),
    consent: !consent,
  };
  const detailsValid = !invalid.name && !invalid.email && !invalid.consent;

  const canAdvance =
    step === 1 ? Boolean(room) : step === 2 ? Boolean(day && slot) : step === 4 ? detailsValid : true;

  // Ticks only while a hold is running. Expiry is detected here rather than in
  // a second effect watching the derived value, and `now` is only ever read
  // from state so render stays pure.
  useEffect(() => {
    if (holdExpiresAt === null || expired) return;

    const tick = () => {
      const current = Date.now();
      setNow(current);
      if (current >= holdExpiresAt) setExpired(true);
    };

    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [holdExpiresAt, expired]);

  // `now` is seeded when the hold is created, so this never reads a stale zero.
  const remainingMs = holdExpiresAt === null ? null : Math.max(0, holdExpiresAt - now);

  useEffect(() => {
    const dialog = expiryRef.current;
    if (!dialog) return;
    if (expired && !dialog.open) dialog.showModal();
    if (!expired && dialog.open) dialog.close();
  }, [expired]);

  // Slot fetch. `slotsLoading` is set by the day handler, not here, so the
  // effect body performs no synchronous state update.
  useEffect(() => {
    if (day === null || !room) return;

    const controller = new AbortController();
    const date = isoDate(monthOffset, day);

    fetch(`/api/availability/slots?room=${room.code}&date=${date}`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data) return;
        setSlots(data.slots ?? []);
        setAlternatives(data.alternatives ?? []);
        setSlotsLoading(false);
      })
      .catch(() => {
        /* aborted or offline — the panel keeps its previous contents */
      });

    return () => controller.abort();
  }, [day, monthOffset, room, slotsNonce]);

  function goToStep(next: Step) {
    setStep(next);
    setSlotTaken(false);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function pickDay(nextDay: number) {
    setDay(nextDay);
    setSlot(null);
    setSlots([]);
    setSlotsLoading(true);
  }

  async function pickSlot(time: string) {
    setSlot(time);
    if (!room || day === null) return;

    try {
      const response = await fetch("/api/bookings/hold", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ room: room.code, date: isoDate(monthOffset, day), time }),
      });
      if (!response.ok) {
        // Someone else took it mid-selection. Re-read the day so the slot
        // visibly flips to booked rather than silently deselecting.
        setSlot(null);
        setSlotsLoading(true);
        setSlotsNonce((n) => n + 1);
        return;
      }
      const data = await response.json();
      setHoldId(data.holdId);
      setHoldExpiresAt(new Date(data.expiresAt).getTime());
      setNow(Date.now());
    } catch {
      /* keep the selection; confirmation re-checks the slot anyway */
    }
  }

  async function applyVoucher() {
    try {
      const response = await fetch("/api/vouchers/validate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: voucherCode, subtotal: activeQuote.subtotal }),
      });
      const data = await response.json();
      setVoucherStatus(data.valid ? "ok" : "bad");
      setVoucherSaving(data.saving ?? 0);
    } catch {
      setVoucherStatus("bad");
    }
  }

  async function confirmBooking() {
    if (!room || day === null || !slot || submitting) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          holdId,
          room: room.code,
          date: isoDate(monthOffset, day),
          time: slot,
          players: activeQuote.players,
          rate,
          voucher: voucherStatus === "ok" ? voucherCode : null,
          callsign: callsign.trim() || null,
          lead: { name, email, phone },
          paymentMethod: payment,
          consent,
        }),
      });

      if (response.status === 409) {
        setSlotTaken(true);
        return;
      }
      if (response.status === 410) {
        setExpired(true);
        return;
      }
      if (!response.ok) return;

      const data = await response.json();
      setReference(data.reference);
      setHoldExpiresAt(null);
      goToStep(6);
    } finally {
      setSubmitting(false);
    }
  }

  function handleNext() {
    if (step === 4) {
      setTriedDetails(true);
      if (!detailsValid) return;
      goToStep(5);
      return;
    }
    if (step === 5) {
      void confirmBooking();
      return;
    }
    if (!canAdvance) return;
    goToStep((step + 1) as Step);
  }

  function restartFromSchedule() {
    setExpired(false);
    setHoldId(null);
    setHoldExpiresAt(null);
    setSlot(null);
    setSlotTaken(false);
    goToStep(2);
  }

  const whenLabel =
    day !== null && slot
      ? `${new Intl.DateTimeFormat(locale, { month: "long", day: "numeric" })
          .format(new Date(Date.UTC(month.year, month.month - 1, day)))
          .toUpperCase()} · ${slot}`
      : null;

  const confirmWhen =
    day !== null && slot
      ? `${new Intl.DateTimeFormat(locale, { dateStyle: "long" })
          .format(new Date(Date.UTC(month.year, month.month - 1, day)))
          .toUpperCase()} · ${slot}`
      : "";

  const stepNames = [
    copy.stepMission,
    copy.stepDateTime,
    copy.stepTeam,
    copy.stepDetails,
    copy.stepPayment,
    copy.stepConfirmed,
  ];
  const phases = [
    copy.phase1,
    copy.phase2,
    copy.phase3,
    copy.phase4,
    copy.phase5,
    copy.phase6,
  ];
  const nextLabels = [copy.next1, copy.next2, copy.next3, copy.next4, null];
  const hints: Record<number, string | undefined> = {
    1: copy.hint1,
    2: copy.hint2,
    4: copy.hint4,
  };

  const clearance =
    step === 6 ? 100 : Math.min(96, (step - 1) * 16 + (canAdvance ? 14 : 4));

  const timerText =
    remainingMs === null
      ? null
      : `${String(Math.floor(remainingMs / 60000)).padStart(2, "0")}:${String(
          Math.floor((remainingMs % 60000) / 1000),
        ).padStart(2, "0")}`;

  return (
    <>
      <div ref={topRef} className="scroll-mt-[80px]" />

      <section className="border-b border-edge/30 bg-paper-alt">
        <div className="gutter mx-auto flex max-w-[1200px] flex-col gap-3 py-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] tracking-[3px] text-brass">
                {copy.eyebrow}
              </span>
              <h1 className="m-0 font-display text-[clamp(28px,4vw,44px)] font-bold tracking-[2px]">
                {copy.heading}
              </h1>
            </div>

            {timerText && step >= 2 && step <= 5 && (
              <span
                aria-label={copy.holdAria}
                className={cn(
                  "flex items-center gap-2 rounded-sm border px-3 py-2 font-mono text-[13px]",
                  remainingMs !== null && remainingMs < 120000
                    ? "border-alarm text-alarm"
                    : "border-edge/30 text-ink-muted",
                )}
              >
                <span className="text-[10px] tracking-[1.5px]">{copy.holdLabel}</span>
                <span data-testid="hold-timer">{timerText}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-rule">
              <div
                className="h-full rounded-full bg-linear-to-r from-gold-light to-gold-deep transition-[width] duration-500"
                style={{ width: `${clearance}%` }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[1.5px] text-ink-muted">
              {interpolate(copy.clearance, { pct: clearance })}
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[2px] text-brass">
            {phases[step - 1]}
          </span>
        </div>
      </section>

      <nav
        aria-label={copy.progressLabel}
        className="sticky top-[72px] z-[150] overflow-x-auto border-b border-edge/18 bg-white"
      >
        <ol className="gutter mx-auto flex max-w-[1200px] list-none gap-1 p-0">
          {stepNames.map((label, index) => {
            const n = index + 1;
            const done = n < step && step < 7;
            const current = n === step;
            const locked = n > step || step === 6;

            return (
              <li key={label}>
                <button
                  type="button"
                  disabled={locked}
                  aria-current={current ? "step" : undefined}
                  onClick={() => goToStep(n as Step)}
                  className={cn(
                    "flex min-h-[52px] items-center gap-2 border-b-[3px] px-3 whitespace-nowrap",
                    current ? "border-brass" : "border-transparent",
                    locked ? "cursor-default opacity-55" : "cursor-pointer",
                    "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brass",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-[22px] place-items-center rounded-full font-mono text-[11px]",
                      done
                        ? "bg-success text-white"
                        : current
                          ? "bg-ink text-paper"
                          : "bg-paper-alt text-ink-muted",
                    )}
                  >
                    {done ? "✓" : n}
                  </span>
                  <span
                    className={cn(
                      "text-[13px]",
                      current ? "font-semibold text-ink" : "font-medium text-ink-muted",
                    )}
                  >
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <main id="main" className="gutter mx-auto max-w-[1200px] py-8">
        <div
          className={cn(
            "grid items-start gap-8",
            step >= 3 && step <= 5 && "lg:grid-cols-[minmax(0,1fr)_360px]",
          )}
        >
          <div className="flex flex-col gap-8">
            {step === 1 && (
              <StepMission
                copy={copy}
                rooms={rooms}
                office={office}
                category={category}
                selected={roomCode}
                officeLabels={officeLabels}
                categoryLabels={categoryLabels}
                onOffice={setOffice}
                onCategory={setCategory}
                onSelect={(code) => {
                  setRoomCode(code);
                  // Team size must stay inside the new room's bounds.
                  const next = rooms.find((entry) => entry.code === code);
                  if (next) {
                    setPlayers((current) =>
                      Math.min(Math.max(current, next.minPlayers), next.maxPlayers),
                    );
                  }
                }}
              />
            )}

            {step === 2 && room && (
              <StepSchedule
                copy={copy}
                locale={locale}
                month={month}
                monthOffset={monthOffset}
                day={day}
                slot={slot}
                slots={slots}
                slotsLoading={slotsLoading}
                alternatives={alternatives}
                roomName={room.name}
                onMonth={(next) => {
                  setMonthOffset(next);
                  setDay(null);
                  setSlot(null);
                  setSlots([]);
                }}
                onDay={pickDay}
                onSlot={(time) => void pickSlot(time)}
                onChangeRoom={() => goToStep(1)}
              />
            )}

            {step === 3 && room && (
              <StepTeam
                copy={copy}
                room={room}
                players={players}
                rate={rate}
                quote={activeQuote}
                compareOpen={compareOpen}
                onPlayers={setPlayers}
                onRate={setRate}
                onToggleCompare={() => setCompareOpen((open) => !open)}
              />
            )}

            {step === 4 && (
              <StepDetails
                copy={copy}
                privacyHref={privacyHref}
                name={name}
                email={email}
                phone={phone}
                callsign={callsign}
                voucherCode={voucherCode}
                voucherStatus={voucherStatus}
                voucherSaving={voucherSaving}
                consent={consent}
                tried={triedDetails}
                invalid={invalid}
                onName={setName}
                onEmail={setEmail}
                onPhone={setPhone}
                onCallsign={setCallsign}
                onGenerateCallsign={() => setCallsign(randomCallsign())}
                onVoucherCode={(value) => {
                  setVoucherCode(value);
                  setVoucherStatus(null);
                }}
                onApplyVoucher={() => void applyVoucher()}
                onConsent={setConsent}
              />
            )}

            {step === 5 && (
              <StepPayment
                copy={copy}
                method={payment}
                payerName={name.trim()}
                slotTaken={slotTaken}
                slotTime={slot}
                onMethod={setPayment}
                onPickNewTime={restartFromSchedule}
              />
            )}

            {step === 6 && room && reference && (
              <StepTicket
                copy={copy}
                room={room}
                reference={reference}
                whenLabel={confirmWhen}
                players={activeQuote.players}
                callsign={callsign.trim() || null}
                homeHref={homeHref}
              />
            )}

            {step <= 5 && !slotTaken && (
              <div className="flex flex-wrap items-center gap-4 border-t border-edge/15 pt-5">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => goToStep((step - 1) as Step)}
                    className="min-h-12 cursor-pointer rounded-sm border border-edge/35 bg-transparent px-5 text-[14px] font-medium text-ink hover:border-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                  >
                    {copy.back}
                  </button>
                )}

                {!canAdvance && hints[step] && (
                  <span className="font-mono text-[10.5px] tracking-[1.5px] text-ink-muted">
                    {hints[step]}
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={submitting}
                  aria-disabled={!canAdvance || undefined}
                  className={cn(
                    "ms-auto min-h-12 px-6 text-[15px]",
                    canAdvance
                      ? cn(goldButton, "inline-flex cursor-pointer")
                      : "inline-flex cursor-default items-center justify-center rounded-sm bg-rule font-semibold text-[#8A8474]",
                  )}
                >
                  {step === 5
                    ? interpolate(copy.next5, { total: activeQuote.total })
                    : nextLabels[step - 1]}
                </button>
              </div>
            )}
          </div>

          {step >= 3 && step <= 5 && room && (
            <OrderSummary
              copy={copy}
              room={room}
              whenLabel={whenLabel}
              quote={activeQuote}
              rate={rate}
              voucherApplied={voucherStatus === "ok"}
            />
          )}
        </div>
      </main>

      <dialog
        ref={expiryRef}
        aria-labelledby="expiry-heading"
        onCancel={(event) => event.preventDefault()}
        className="m-auto max-w-none border-0 bg-transparent p-5 backdrop:bg-[rgba(7,8,9,0.85)]"
      >
        <div className="flex w-[min(480px,100vw-40px)] flex-col gap-3 rounded-lg bg-paper p-7">
          <span className="font-mono text-[10px] tracking-[2px] text-alarm">
            {copy.expiry.eyebrow}
          </span>
          <h2
            id="expiry-heading"
            className="m-0 font-display text-[28px] font-semibold tracking-[1px]"
          >
            {copy.expiry.heading}
          </h2>
          <p className="m-0 text-[14px] leading-relaxed text-ink-soft">{copy.expiry.body}</p>
          <button
            type="button"
            onClick={restartFromSchedule}
            className="mt-1 min-h-12 cursor-pointer self-start rounded-sm bg-ink px-5 text-[15px] font-semibold text-paper hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
          >
            {copy.expiry.cta}
          </button>
        </div>
      </dialog>
    </>
  );
}
