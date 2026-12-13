import { getTranslations } from "next-intl/server";
import { MotionReveal } from "@/components/portfolio/motion/MotionReveal";

export async function FaqSection() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as readonly {
    question: string;
    answer: string;
  }[];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] xl:scroll-mt-28"
    >
      <div className="page-container section-y">
        <MotionReveal>
          <p className="section-label">{t("title")}</p>
          <h2
            id="faq-heading"
            className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
          >
            {t("subtitle")}
          </h2>
        </MotionReveal>

        <div className="mt-12 max-w-[68ch] border-t border-[var(--text-primary)]">
          {items.map((item, index) => (
            <MotionReveal key={item.question} delay={index * 40}>
              <details className="group border-b border-[var(--border-subtle)]">
                <summary className="cursor-pointer list-none py-4 text-[17px] marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-pretty pr-1">{item.question}</span>
                    <span
                      aria-hidden
                      className="num mt-0.5 text-[var(--text-muted)] transition group-open:text-[var(--accent-ink)]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </summary>
                <p className="m-0 pb-5 pr-10 text-pretty text-[15px] leading-relaxed text-[var(--text-muted)]">
                  {item.answer}
                </p>
              </details>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
