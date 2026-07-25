"use client";

import { useState } from "react";

interface NewsletterFormProps {
  labels: {
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    success: string;
  };
}

/**
 * Mirrors the design's behaviour: submitting swaps the form for a confirmation.
 * There is no signup endpoint yet — wire `onSubmit` to a server action when the
 * mailing list backend exists.
 */
export function NewsletterForm({ labels }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (subscribed) {
    return (
      <p
        role="status"
        className="m-0 rounded-sm border border-[rgba(90,160,110,0.5)] bg-[rgba(90,160,110,0.1)] px-3.5 py-3 text-[13.5px] text-success"
      >
        {labels.success}
      </p>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubscribed(true);
      }}
      className="flex gap-2"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-label={labels.emailLabel}
        placeholder={labels.emailPlaceholder}
        className="min-w-0 flex-1 rounded-sm border border-edge/30 bg-white px-3.5 py-3 font-mono text-[13px] text-ink focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-brass"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-sm border-none bg-gold px-4 py-3 text-[13.5px] font-semibold text-gold-ink transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {labels.submit}
      </button>
    </form>
  );
}
