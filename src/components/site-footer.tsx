import Link from "next/link";

import { NewsletterForm } from "@/components/newsletter-form";
import { fieldOffices, paymentMethods, socialLinks } from "@/lib/data/offices";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { routes } from "@/lib/routes";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  return (
    <footer className="border-t border-edge/18 bg-paper-deep text-ink-muted">
      <div className="gutter mx-auto max-w-[1440px] pt-14 pb-7">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-10">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid size-[30px] place-items-center rounded-full border-[1.5px] border-brass font-display text-[13px] font-bold text-brass"
              >
                CD
              </span>
              <span className="font-display text-[17px] font-semibold tracking-[3px] text-ink">
                {dict.common.brand}
              </span>
            </div>
            <p className="m-0 max-w-[280px] text-[13.5px] leading-relaxed">
              {dict.footer.blurb}
            </p>
            <div className="mt-1 flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.code}
                  href={social.href}
                  aria-label={social.label}
                  className="grid size-11 place-items-center rounded-sm border border-edge/30 font-mono text-[11px] hover:border-brass"
                >
                  {social.code}
                </a>
              ))}
            </div>
          </div>

          {fieldOffices.map((office) => {
            const copy = dict.footer.offices[office.key];
            return (
              <div
                key={office.key}
                className="flex flex-col gap-2 text-[13.5px] leading-[1.65]"
              >
                <span className="font-mono text-[11px] tracking-[2px] text-brass">
                  {copy.tag}
                </span>
                <span className="text-[15px] font-semibold text-ink">{copy.name}</span>
                <span>
                  {office.addr1}
                  <br />
                  {office.addr2}
                </span>
                <a href={`tel:${office.telRaw}`}>{office.tel}</a>
                <Link href={office.mapHref(locale)}>{dict.footer.viewOnMap}</Link>
                <span className="font-mono text-xs">
                  {copy.hours1}
                  <br />
                  {copy.hours2}
                </span>
              </div>
            );
          })}

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] tracking-[2px] text-brass">
              {dict.footer.newsletter.eyebrow}
            </span>
            <p className="m-0 text-[13.5px] leading-relaxed">
              {dict.footer.newsletter.body}
            </p>
            <NewsletterForm
              labels={{
                emailLabel: dict.footer.newsletter.emailLabel,
                emailPlaceholder: dict.footer.newsletter.emailPlaceholder,
                submit: dict.footer.newsletter.submit,
                success: dict.footer.newsletter.success,
              }}
            />
            <ul className="mt-2 flex list-none flex-wrap gap-2 p-0">
              {paymentMethods.map((method) => (
                <li
                  key={method}
                  className="rounded-[3px] border border-rule px-2.5 py-[5px] font-mono text-[10px] tracking-[0.5px]"
                >
                  {method}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-11 flex flex-wrap items-center justify-between gap-4 border-t border-rule-soft pt-5 text-[12.5px]">
          <span className="font-mono text-[11px] tracking-[1px]">
            {dict.footer.copyright}
          </span>
          <div className="flex flex-wrap gap-5">
            <Link href={routes.imprint(locale)} className="text-ink-muted hover:text-brass">
              {dict.footer.imprint}
            </Link>
            <Link href={routes.privacy(locale)} className="text-ink-muted hover:text-brass">
              {dict.footer.privacy}
            </Link>
            <Link href={routes.terms(locale)} className="text-ink-muted hover:text-brass">
              {dict.footer.terms}
            </Link>
            <Link
              href={routes.admin(locale)}
              className="font-mono text-[11px] tracking-[1px] text-ink-muted hover:text-brass"
            >
              {dict.footer.adminAccess}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
