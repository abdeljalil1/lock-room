"use client";

import { useEffect, useRef, useState } from "react";

import {
  control,
  errorText,
  fieldLabel,
  submitButton,
  successTick,
  textarea,
} from "@/components/ui/form";
import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import { groupSizeLimits } from "@/lib/data/events";
import { interpolate } from "@/lib/i18n/config";

const EMAIL = /.+@.+\..+/;

export interface QuoteLabels {
  trigger: string;
  dialogLabel: string;
  eyebrow: string;
  heading: string;
  close: string;
  date: string;
  size: string;
  budget: string;
  budgetUnsure: string;
  budgetU500: string;
  budget500: string;
  budget1000: string;
  budget2500: string;
  email: string;
  emailPlaceholder: string;
  notes: string;
  notesPlaceholder: string;
  submit: string;
  error: string;
  sentHeading: string;
  sentBody: string;
  sentFallbackEmail: string;
}

/**
 * Trigger + modal for one package. Each block renders its own instance, so the
 * operation code travels with the request without any shared state.
 */
export function QuoteRequest({ topic, labels }: { topic: string; labels: QuoteLabels }) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [size, setSize] = useState(String(groupSizeLimits.default));
  const [budget, setBudget] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const sizeNumber = Number(size);
  const sizeOk =
    Number.isFinite(sizeNumber) &&
    sizeNumber >= groupSizeLimits.min &&
    sizeNumber <= groupSizeLimits.max;
  const emailOk = EMAIL.test(email);
  const valid = sizeOk && emailOk;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setTried(true);
    if (!valid || sending) return;

    setSending(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ topic, date, size: sizeNumber, budget, email, notes }),
      });
      if (response.ok) setSent(true);
    } finally {
      setSending(false);
    }
  }

  const budgetOptions = [
    { value: "", label: labels.budgetUnsure },
    { value: "u500", label: labels.budgetU500 },
    { value: "500-1000", label: labels.budget500 },
    { value: "1000-2500", label: labels.budget1000 },
    { value: "2500+", label: labels.budget2500 },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSent(false);
          setTried(false);
          setOpen(true);
        }}
        className={cn(goldButton, "inline-flex cursor-pointer self-start px-[26px] py-3.5 text-[15px]")}
      >
        {labels.trigger}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.dialogLabel}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false);
        }}
        className="m-auto max-h-none max-w-none border-0 bg-transparent p-5 backdrop:bg-[rgba(7,8,9,0.85)]"
      >
        {open && (
          <div className="flex w-[min(560px,100vw-40px)] animate-fade-up-fast flex-col gap-4 rounded-lg bg-paper p-7 text-ink">
            {sent ? (
              <div className="flex flex-col items-center gap-3 py-4 text-center">
                <span aria-hidden="true" className={successTick}>
                  ✓
                </span>
                <h2 className="m-0 font-display text-[28px] font-semibold tracking-[1px]">
                  {labels.sentHeading}
                </h2>
                <p className="m-0 text-[14.5px] leading-relaxed text-ink-muted">
                  {interpolate(labels.sentBody, {
                    email: email || labels.sentFallbackEmail,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="min-h-11 cursor-pointer rounded-sm border-[1.5px] border-rule bg-transparent px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
                >
                  {labels.close}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] tracking-[2px] text-brass">
                      {interpolate(labels.eyebrow, { topic })}
                    </span>
                    <h2 className="m-0 font-display text-[28px] font-semibold tracking-[1px]">
                      {labels.heading}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={labels.close}
                    className="size-11 shrink-0 cursor-pointer rounded-sm border border-rule bg-transparent text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep"
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                </div>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
                  <label className={fieldLabel}>
                    {labels.date}
                    <input
                      type="date"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                      className={control()}
                    />
                  </label>

                  <label className={fieldLabel}>
                    {labels.size}
                    <input
                      type="number"
                      min={groupSizeLimits.min}
                      max={groupSizeLimits.max}
                      value={size}
                      onChange={(event) => setSize(event.target.value)}
                      aria-invalid={(tried && !sizeOk) || undefined}
                      className={cn(control(tried && !sizeOk), "font-mono")}
                    />
                  </label>

                  <label className={fieldLabel}>
                    {labels.budget}
                    <select
                      value={budget}
                      onChange={(event) => setBudget(event.target.value)}
                      className={control()}
                    >
                      {budgetOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className={fieldLabel}>
                    {labels.email}
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder={labels.emailPlaceholder}
                      aria-invalid={(tried && !emailOk) || undefined}
                      className={control(tried && !emailOk)}
                    />
                  </label>
                </div>

                <label className={fieldLabel}>
                  {labels.notes}
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder={labels.notesPlaceholder}
                    className={cn(control(), textarea)}
                  />
                </label>

                {tried && !valid && (
                  <span role="alert" className={errorText}>
                    {labels.error}
                  </span>
                )}

                <button type="submit" disabled={sending} className={submitButton}>
                  {labels.submit}
                </button>
              </form>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
