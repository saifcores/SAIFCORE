import { getMessages, getTranslations } from "next-intl/server";
import { Reveal } from "./Reveal";

export async function HowIThink() {
  const messages = await getMessages();
  const { steps, bullets } = messages.howIThink;
  const t = await getTranslations("howIThink");

  return (
    <section
      id="how-i-think"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="page-container section-y">
        <Reveal>
          <p className="section-label">{t("title")}</p>
          <h2 className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]">
            {t("subtitle")}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <ol className="m-0 grid list-none gap-8 p-0">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex flex-col gap-2 border-t border-[var(--text-primary)] pt-5"
                >
                  <span className="num text-[13px] text-[var(--accent-ink)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 font-display text-[22px] font-normal leading-snug">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[15px] leading-relaxed text-[var(--text-muted)]">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={80}>
            <div className="border-t border-[var(--text-primary)] pt-5">
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {t("operatingModel")}
              </p>
              <p className="mt-4 m-0 font-display text-[clamp(22px,2.2vw,28px)] font-light italic leading-snug tracking-[-0.01em]">
                {t("operatingBody")}
              </p>
              <ul className="mt-6 m-0 list-none border-t border-[var(--border-subtle)] p-0">
                {bullets.map((line) => (
                  <li
                    key={line}
                    className="border-b border-[var(--border-subtle)] py-3 text-[15px] leading-relaxed"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
