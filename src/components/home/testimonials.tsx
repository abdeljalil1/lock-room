import { eyebrow } from "@/components/ui/styles";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const ORDER = ["one", "two", "three"] as const;

export function Testimonials({ dict }: { dict: Dictionary }) {
  return (
    <section
      aria-label={dict.testimonials.label}
      className="border-t border-edge/14 bg-paper-alt"
    >
      <div className="gutter mx-auto flex max-w-[1200px] flex-col gap-11 py-[clamp(56px,7vw,96px)]">
        <span className={`${eyebrow} text-center`}>{dict.testimonials.eyebrow}</span>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[clamp(24px,3vw,48px)]">
          {ORDER.map((key) => {
            const item = dict.testimonials.items[key];
            return (
              <figure
                key={key}
                className="m-0 flex flex-col gap-4 border-l-2 border-brass pl-[22px]"
              >
                <blockquote className="m-0 font-display text-[clamp(20px,1.8vw,25px)] leading-[1.25] font-medium tracking-[0.5px] text-ink">
                  {item.quote}
                </blockquote>
                <figcaption className="font-mono text-xs tracking-[1px] text-ink-muted">
                  {item.attribution}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
