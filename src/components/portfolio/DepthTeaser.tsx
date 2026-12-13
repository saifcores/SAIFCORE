import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MotionReveal } from "@/components/portfolio/motion/MotionReveal";

type Props = {
  /** Set home `#expertise` anchor (omit on other pages). */
  withAnchor?: boolean;
};

/**
 * Bridge to profile depth (stack, capabilities, principles)
 * without repeating full expertise cards.
 */
export async function DepthTeaser({ withAnchor = false }: Props) {
  const t = await getTranslations("depthTeaser");

  return (
    <section
      id={withAnchor ? "expertise" : undefined}
      className="border-t border-[var(--border-subtle)] py-10 sm:py-12"
    >
      <div className="page-container">
        <MotionReveal>
          <div className="flex flex-col gap-6 border-t border-[var(--text-primary)] pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 max-w-[52ch]">
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {t("title")}
              </p>
              <h2 className="mt-3 m-0 max-w-xl font-display text-pretty text-[clamp(24px,2.6vw,32px)] font-normal tracking-[-0.015em]">
                {t("heading")}
              </h2>
              <p className="mt-2 m-0 max-w-lg text-[15px] leading-relaxed text-[var(--text-muted)]">
                {t("body")}
              </p>
            </div>
            <Link
              href="/expertise"
              className="btn-outline inline-flex h-[52px] shrink-0 items-center justify-center px-[22px] text-base font-medium"
            >
              {t("cta")} →
            </Link>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
