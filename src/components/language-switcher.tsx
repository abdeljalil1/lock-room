"use client";

import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/cn";
import { locales, localeLabels, type Locale } from "@/lib/i18n/config";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Read back by `src/proxy.ts`, so a manual choice survives a visit to `/`. */
function rememberLocale(locale: Locale) {
  const secure = window.location.protocol === "https:" ? ";secure" : "";
  document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=${COOKIE_MAX_AGE};samesite=lax${secure}`;
}

interface LanguageSwitcherProps {
  locale: Locale;
  /** Accessible name for the button group. */
  label: string;
  /** The mobile menu uses larger tap targets than the header bar. */
  size?: "compact" | "roomy";
}

export function LanguageSwitcher({
  locale,
  label,
  size = "compact",
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Locale) {
    if (next === locale) return;

    rememberLocale(next);

    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/") || `/${next}`);
    router.refresh();
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="flex shrink-0 overflow-hidden rounded-sm border border-edge/30"
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => switchTo(code)}
            aria-pressed={active}
            className={cn(
              "cursor-pointer border-none font-mono tracking-[1px] transition-colors",
              size === "compact"
                ? "px-[11px] py-[7px] text-[11px]"
                : "px-[18px] py-3 text-xs",
              active ? "bg-ink text-paper" : "bg-transparent text-ink-muted hover:text-brass",
              "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brass",
            )}
          >
            {localeLabels[code]}
          </button>
        );
      })}
    </div>
  );
}
