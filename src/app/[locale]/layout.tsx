import type { Metadata } from "next";
import { Big_Shoulders, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";

import "../globals.css";
import { CookieBanner } from "@/components/cookie-banner";
import { routes } from "@/lib/routes";
import {
  isLocale,
  locales,
  localeHtmlLang,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { siteUrl } from "@/lib/metadata";

/**
 * "Big Shoulders Display" was merged into the "Big Shoulders" family upstream;
 * this is the same typeface under its current Google Fonts name.
 */
const display = Big_Shoulders({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-big-shoulders",
  display: "swap",
  // Next has no metric overrides for this family, so name a condensed stack
  // rather than letting it fall back to a much wider default.
  fallback: ["Arial Narrow", "Helvetica Neue Condensed", "sans-serif"],
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = await getDictionary(locale);

  // Only site-wide defaults belong here. Canonical and hreflang are per-page
  // (see `pageMetadata`) — a layout would apply the home page's canonical to
  // every route beneath it.
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: dict.meta.title,
      template: `%s · ${dict.common.brand}`,
    },
    description: dict.meta.description,
    openGraph: {
      siteName: dict.common.brand,
      locale: localeHtmlLang[locale],
      type: "website",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    // The font variables must land on :root — Tailwind's @theme tokens
    // (--font-display etc.) reference them from there.
    <html
      lang={localeHtmlLang[locale as Locale]}
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] focus:rounded-sm focus:border focus:border-brass focus:bg-paper focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
        >
          {dict.common.skipToContent}
        </a>

        {children}

        {/* In the layout, not the page: a visitor landing on any route needs
            the same consent prompt. */}
        <CookieBanner
          detailsHref={routes.privacy(locale)}
          labels={{
            region: dict.cookies.label,
            body: dict.cookies.body,
            details: dict.cookies.details,
            decline: dict.cookies.decline,
            accept: dict.cookies.accept,
          }}
        />
      </body>
    </html>
  );
}
