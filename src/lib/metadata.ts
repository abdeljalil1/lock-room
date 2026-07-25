import type { Metadata } from "next";

import { defaultLocale, localeHtmlLang, locales, type Locale } from "./i18n/config";

/**
 * Absolute base for canonical/OG URLs. Set `NEXT_PUBLIC_SITE_URL` in the
 * deployment environment; without it canonicals point at localhost, which is
 * wrong but obvious, rather than silently relative.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Per-page canonical plus the full hreflang set for that same page.
 *
 * This has to live on the page rather than the layout: a layout's `alternates`
 * apply unchanged to every route beneath it, which would point all 24 mission
 * pages and every placeholder at the home page as their canonical.
 *
 * @param path Route below the locale prefix, e.g. `/booking`. Empty for home.
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  absoluteTitle = false,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description?: string;
  /** Skip the `%s · CIPHER DIVISION` template — used by the home page. */
  absoluteTitle?: boolean;
}): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [localeHtmlLang[l], `/${l}${path}`]),
  );
  languages["x-default"] = `/${defaultLocale}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    ...(description ? { description } : {}),
    alternates: { canonical: `/${locale}${path}`, languages },
    openGraph: {
      title,
      ...(description ? { description } : {}),
      url: `/${locale}${path}`,
      locale: localeHtmlLang[locale],
      type: "website",
    },
  };
}
