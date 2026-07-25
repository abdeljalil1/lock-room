import type { Dictionary } from "@/lib/i18n/dictionaries";

/** Inset double ring that makes each badge read like a wax seal. */
const badge =
  "grid size-14 shrink-0 place-items-center rounded-full border-[1.5px] border-brass font-display font-bold text-brass shadow-[inset_0_0_0_3px_var(--color-paper-alt),inset_0_0_0_4px_rgba(143,111,51,0.4)]";

export function AwardsBar({ dict }: { dict: Dictionary }) {
  return (
    <section
      aria-label={dict.awards.label}
      className="border-y border-edge/14 bg-paper-alt"
    >
      <div className="gutter mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-[clamp(20px,4vw,64px)] gap-y-5 py-7">
        <div className="flex items-center gap-3.5">
          <span className={`${badge} text-lg`} aria-hidden="true">
            4.9
          </span>
          <span className="flex flex-col gap-0.5">
            <span
              className="text-[13px] tracking-[2px] text-brass"
              aria-label={dict.awards.googleStarsAria}
              role="img"
            >
              ★★★★★
            </span>
            <span className="text-[12.5px] text-ink-muted">
              {dict.awards.googleReviews}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3.5">
          <span className={`${badge} text-lg`} aria-hidden="true">
            5.0
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-[13.5px] font-semibold text-ink">
              {dict.awards.tripadvisor}
            </span>
            <span className="text-[12.5px] text-ink-muted">
              {dict.awards.tripadvisorSub}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3.5">
          <span className={`${badge} text-[15px]`} aria-hidden="true">
            TERA
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-[13.5px] font-semibold text-ink">
              {dict.awards.tera}
            </span>
            <span className="text-[12.5px] text-ink-muted">{dict.awards.teraSub}</span>
          </span>
        </div>

        <div className="flex items-center gap-3.5">
          <span className={`${badge} text-base`} aria-hidden="true">
            40K
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-[13.5px] font-semibold text-ink">
              {dict.awards.agents}
            </span>
            <span className="text-[12.5px] text-ink-muted">
              {dict.awards.agentsSub}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
