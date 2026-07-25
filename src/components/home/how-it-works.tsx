import { eyebrow } from "@/components/ui/styles";
import { steps } from "@/lib/data/steps";
import { interpolate } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const summaryStyles =
  "flex min-h-11 cursor-pointer list-none items-center py-2.5 text-[13.5px] font-semibold text-brass hover:text-brass-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass [&::-webkit-details-marker]:hidden";

export function HowItWorks({ dict }: { dict: Dictionary }) {
  return (
    <section
      aria-label={dict.steps.label}
      className="border-t border-edge/14 bg-paper-alt"
    >
      <div className="gutter mx-auto flex max-w-[1440px] flex-col gap-10 py-[clamp(56px,7vw,96px)]">
        <div className="flex flex-col gap-2.5">
          <span className={eyebrow}>{dict.steps.eyebrow}</span>
          <h2 className="m-0 font-display text-[clamp(30px,3.4vw,44px)] font-semibold tracking-[1.5px]">
            {dict.steps.heading}
          </h2>
        </div>

        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 p-0">
          {steps.map((step) => {
            const copy = dict.steps.items[step.key];
            return (
              <li
                key={step.key}
                className="flex flex-col gap-3.5 rounded-md border border-edge/18 bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 44 44"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d={step.icon}
                      stroke="var(--color-brass)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-mono text-[11px] tracking-[2px] text-ink-faint">
                    {interpolate(dict.steps.stepNumber, { n: step.n })}
                  </span>
                </div>

                <h3 className="m-0 font-display text-[26px] font-semibold tracking-[1.5px]">
                  {copy.title}
                </h3>
                <p className="m-0 text-[14.5px] leading-[1.65] text-ink-soft">
                  {copy.body}
                </p>

                {/* Shared `name` makes the three cards behave as one accordion
                    with no client-side state. */}
                <details name="sop-step" className="group mt-auto">
                  <summary className={summaryStyles}>
                    <span className="group-open:hidden">
                      {dict.steps[step.moreLabelKey]}
                    </span>
                    <span className="hidden group-open:inline">{dict.steps.less}</span>
                  </summary>
                  <p className="m-0 border-t border-edge/15 pt-3.5 text-[13.5px] leading-[1.65] text-ink-muted group-open:animate-fade-up-fast">
                    {copy.more}
                  </p>
                </details>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
