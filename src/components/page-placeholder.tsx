import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { eyebrow } from "@/components/ui/styles";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { NavKey } from "@/lib/nav";
import { routes } from "@/lib/routes";

/**
 * Only Home has been implemented so far. Its copy lives in the real
 * dictionaries; this scaffolding copy is kept local so the translated
 * dictionaries stay free of placeholder strings.
 */
const STUB_COPY: Record<Locale, { eyebrow: string; body: string; back: string }> = {
  en: {
    eyebrow: "FILE PENDING",
    body: "This case file has not been declassified yet — the page is still being built.",
    back: "← Back to the home page",
  },
  de: {
    eyebrow: "AKTE IN VORBEREITUNG",
    body: "Diese Akte ist noch nicht freigegeben — die Seite wird derzeit aufgebaut.",
    back: "← Zurück zur Startseite",
  },
  fr: {
    eyebrow: "DOSSIER EN ATTENTE",
    body: "Ce dossier n'est pas encore déclassifié — la page est en cours de construction.",
    back: "← Retour à l'accueil",
  },
};

interface PagePlaceholderProps {
  locale: Locale;
  /** Page heading, normally taken from an existing `nav.*` label. */
  title: string;
  active?: NavKey;
}

export async function PagePlaceholder({
  locale,
  title,
  active,
}: PagePlaceholderProps) {
  const dict = await getDictionary(locale);
  const copy = STUB_COPY[locale];

  return (
    <>
      <SiteHeader locale={locale} dict={dict} active={active} />

      <main
        id="main"
        className="gutter mx-auto flex min-h-[60vh] max-w-[900px] flex-col items-start justify-center gap-5 py-[clamp(64px,10vw,140px)]"
      >
        <span className={eyebrow}>{copy.eyebrow}</span>
        <h1 className="m-0 font-display text-[clamp(36px,6vw,72px)] font-bold tracking-[2px] text-ink">
          {title}
        </h1>
        <p className="m-0 max-w-[520px] text-base leading-relaxed text-ink-soft">
          {copy.body}
        </p>
        <Link href={routes.home(locale)} className="text-[15px] font-semibold">
          {copy.back}
        </Link>
      </main>

      <SiteFooter locale={locale} dict={dict} />
    </>
  );
}
