import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function HowIWork() {
  const t = await getTranslations("howIWork");
  const rules = t.raw("rules") as { title: string; body: string }[];

  return (
    <section
      id="method"
      className="scroll-mt-24 border-t border-[var(--border-subtle)]"
      aria-labelledby="how-i-work-heading"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <h2
          id="how-i-work-heading"
          className="mt-6 max-w-[20ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
        >
          {t("title")}
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-x-16">
          {rules.map((rule, i) => (
            <div
              key={rule.title}
              className="flex flex-col gap-2.5 border-t border-[var(--text-primary)] pt-5"
            >
              <span className="num text-[13px] text-[var(--accent-ink)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="m-0 font-mono text-[22px] font-medium leading-snug tracking-[-0.01em]">
                {rule.title}
              </h3>
              <p className="m-0 text-[17px] leading-relaxed text-[var(--text-muted)]">
                {rule.body}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/services#how"
          className="link-more mt-10 inline-flex min-h-11"
          data-arrow
        >
          {t("engagementCta")}
        </Link>
      </div>
    </section>
  );
}
