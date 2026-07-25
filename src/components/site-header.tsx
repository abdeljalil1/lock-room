import Link from "next/link";

import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileMenu } from "@/components/mobile-menu";
import { goldButton } from "@/components/ui/styles";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { buildMobileNav, buildNav, type NavKey } from "@/lib/nav";
import { routes } from "@/lib/routes";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
  /** Highlights the current section in the desktop nav. */
  active?: NavKey;
}

export function SiteHeader({ locale, dict, active }: SiteHeaderProps) {
  const nav = buildNav(locale, dict);
  const mobileNav = buildMobileNav(locale, dict);

  return (
    <header className="sticky top-0 z-[200] border-b border-edge/18">
      {/* The translucent blur sits on its own layer. `backdrop-filter` on the
          <header> itself would make it a containing block for position:fixed
          descendants, which traps the mobile menu inside the 72px bar. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-paper/92 backdrop-blur-[12px]"
      />
      <div className="gutter mx-auto flex h-[72px] max-w-[1440px] items-center gap-4">
        <Link
          href={routes.home(locale)}
          aria-label={dict.common.homeAriaLabel}
          className="flex shrink-0 items-center gap-3"
        >
          <span
            aria-hidden="true"
            className="grid size-[34px] place-items-center rounded-full border-[1.5px] border-brass font-display text-[15px] font-bold tracking-[1px] text-brass"
          >
            CD
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[19px] font-semibold tracking-[3px] text-ink">
              {dict.common.brand}
            </span>
            <span className="mt-[3px] font-mono text-[9px] tracking-[2.5px] text-ink-muted">
              {dict.common.brandTagline}
            </span>
          </span>
        </Link>

        {/* Desktop navigation. Dropdowns open on hover and on keyboard focus,
            so they need no client-side state. */}
        <nav
          aria-label={dict.nav.mainLabel}
          className="ml-auto hidden items-center desk:flex"
        >
          {nav.map((item) => (
            <div key={item.key} className="group relative">
              <Link
                href={item.href}
                aria-current={active === item.key ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-2.5 text-[14.5px] font-medium whitespace-nowrap hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                  active === item.key ? "text-brass" : "text-ink",
                )}
              >
                {item.label}
                {item.children.length > 0 && (
                  <span aria-hidden="true" className="text-[9px] text-ink-muted">
                    ▾
                  </span>
                )}
              </Link>

              {item.children.length > 0 && (
                <div className="invisible absolute top-full left-0 min-w-[250px] rounded-md border border-edge/25 bg-white p-2 opacity-0 shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-[opacity,visibility] group-focus-within:visible group-focus-within:animate-fade-down group-focus-within:opacity-100 group-hover:visible group-hover:animate-fade-down group-hover:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href + child.code}
                      href={child.href}
                      className="flex items-baseline justify-between gap-3.5 rounded-sm px-3 py-2.5 text-sm text-ink hover:bg-edge/10 hover:text-brass focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brass"
                    >
                      <span>{child.label}</span>
                      <span className="font-mono text-[10px] tracking-[1px] text-ink-muted">
                        {child.code}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden desk:block">
          <LanguageSwitcher locale={locale} label={dict.nav.languageLabel} />
        </div>

        <Link
          href={routes.booking(locale)}
          className={cn(
            goldButton,
            "hidden shrink-0 px-5 py-[11px] text-sm shadow-[0_2px_12px_rgba(143,111,51,0.25)] hover:shadow-[0_4px_18px_rgba(143,111,51,0.45)] desk:inline-flex",
          )}
        >
          {dict.nav.cta}
        </Link>

        <MobileMenu
          locale={locale}
          items={mobileNav}
          bookingHref={routes.booking(locale)}
          labels={{
            menu: dict.nav.menuLabel,
            language: dict.nav.languageLabel,
            cta: dict.nav.cta,
          }}
        />
      </div>
    </header>
  );
}
