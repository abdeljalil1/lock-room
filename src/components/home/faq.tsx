import { eyebrow } from "@/components/ui/styles";
import { faqOrder } from "@/lib/data/faq";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function Faq({ dict }: { dict: Dictionary }) {
  const groups = faqOrder.map((group) => ({
    key: group.key,
    label: dict.faq.groups[group.key].label,
    items: (group.items as readonly string[]).map((itemKey) => {
      const items = dict.faq.groups[group.key].items as Record<
        string,
        { q: string; a: string }
      >;
      return { key: itemKey, ...items[itemKey] };
    }),
  }));

  // Rich result eligibility for "questions, answered" style queries.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    ),
  };

  return (
    <section
      aria-label={dict.faq.label}
      className="gutter mx-auto flex max-w-[900px] flex-col gap-8 py-[clamp(64px,8vw,110px)]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col gap-2.5">
        <span className={eyebrow}>{dict.faq.eyebrow}</span>
        <h2 className="m-0 font-display text-[clamp(30px,3.4vw,44px)] font-semibold tracking-[1.5px]">
          {dict.faq.heading}
        </h2>
      </div>

      {groups.map((group) => (
        <div key={group.key} className="flex flex-col gap-2">
          <h3 className="m-0 py-1.5 font-mono text-[11px] font-normal tracking-[2px] text-ink-muted">
            {group.label}
          </h3>

          {group.items.map((item) => (
            <details
              key={item.key}
              // One shared name: opening any question closes the previous one,
              // across all four groups, matching the design's single-open state.
              name="faq"
              className="group rounded-[5px] border border-edge/15 transition-colors open:border-edge/45 open:bg-white"
            >
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-[18px] text-[15.5px] font-medium text-ink hover:text-brass focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brass [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span aria-hidden="true" className="shrink-0 text-lg text-brass">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="m-0 px-5 pb-[18px] text-[14.5px] leading-[1.7] text-ink-soft group-open:animate-fade-up-fast">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      ))}
    </section>
  );
}
