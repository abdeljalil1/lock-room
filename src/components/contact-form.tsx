"use client";

import Link from "next/link";
import { useState } from "react";

import {
  control,
  errorText,
  fieldHint,
  fieldLabel,
  submitButton,
  successTick,
  textarea,
} from "@/components/ui/form";
import { cn } from "@/lib/cn";

const EMAIL = /.+@.+\..+/;

export interface ContactLabels {
  formEyebrow: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phoneOptional: string;
  phonePlaceholder: string;
  office: string;
  officeAny: string;
  officeAltstadt: string;
  officeHafen: string;
  message: string;
  messagePlaceholder: string;
  consent: string;
  consentLinkText: string;
  error: string;
  submit: string;
  sentHeading: string;
  sentBody: string;
}

export function ContactForm({
  labels,
  privacyHref,
}: {
  labels: ContactLabels;
  privacyHref: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [office, setOffice] = useState("ANY");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const emailOk = EMAIL.test(email);
  const valid = Boolean(name.trim() && emailOk && message.trim() && consent);
  const showError = tried && !valid;

  // Only flag individual fields once a submit has been attempted.
  const bad = (ok: boolean) => tried && !ok;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setTried(true);
    if (!valid || sending) return;

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, phone, office, message, consent }),
      });
      if (response.ok) setSent(true);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="flex animate-fade-up-fast flex-col items-center gap-3 py-6 text-center">
        <span aria-hidden="true" className={successTick}>
          ✓
        </span>
        <h2 className="m-0 font-display text-[28px] font-semibold tracking-[1px]">
          {labels.sentHeading}
        </h2>
        <p className="m-0 text-[14.5px] leading-relaxed text-ink-muted">
          {labels.sentBody}
        </p>
      </div>
    );
  }

  // The consent sentence embeds a link, so it is split around the link text.
  const [consentBefore, consentAfter] = labels.consent.split(labels.consentLinkText);

  return (
    <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
      <span className="font-mono text-[10px] tracking-[2px] text-brass">
        {labels.formEyebrow}
      </span>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
        <label className={fieldLabel}>
          {labels.name}
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={labels.namePlaceholder}
            aria-invalid={bad(Boolean(name.trim())) || undefined}
            className={control(bad(Boolean(name.trim())))}
          />
        </label>

        <label className={fieldLabel}>
          {labels.email}
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={labels.emailPlaceholder}
            aria-invalid={bad(emailOk) || undefined}
            className={control(bad(emailOk))}
          />
        </label>

        <label className={fieldLabel}>
          <span>
            {labels.phone} <span className={fieldHint}>{labels.phoneOptional}</span>
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder={labels.phonePlaceholder}
            className={control()}
          />
        </label>

        <label className={fieldLabel}>
          {labels.office}
          <select
            value={office}
            onChange={(event) => setOffice(event.target.value)}
            className={control()}
          >
            <option value="ANY">{labels.officeAny}</option>
            <option value="ALTSTADT">{labels.officeAltstadt}</option>
            <option value="HAFEN">{labels.officeHafen}</option>
          </select>
        </label>
      </div>

      <label className={fieldLabel}>
        {labels.message}
        <textarea
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={labels.messagePlaceholder}
          aria-invalid={bad(Boolean(message.trim())) || undefined}
          className={cn(control(bad(Boolean(message.trim()))), textarea)}
        />
      </label>

      <label
        className={cn(
          "flex cursor-pointer items-start gap-3 rounded-[5px] border-[1.5px] px-4 py-3.5 text-[13px] leading-relaxed text-ink-soft",
          bad(consent) ? "border-alarm" : "border-rule-soft",
        )}
      >
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-px size-5 shrink-0 accent-brass"
        />
        <span>
          {consentBefore}
          <Link href={privacyHref}>{labels.consentLinkText}</Link>
          {consentAfter}
        </span>
      </label>

      {showError && (
        <span role="alert" className={errorText}>
          {labels.error}
        </span>
      )}

      <button type="submit" disabled={sending} className={submitButton}>
        {labels.submit}
      </button>
    </form>
  );
}
