import { getTranslations } from "next-intl/server";
import { Reveal } from "./Reveal";

export async function IdentityLevels() {
  const t = await getTranslations("identity");
  const levels = t.raw("levels") as readonly {
    kicker: string;
    title: string;
    body: string;
  }[];

  return (
    <section
      aria-labelledby="identity-heading"
      className="scroll-mt-24 border-t border-[var(--border-subtle)]"
    >
      <div className="page-container section-y">
        <Reveal>
          <p className="section-label">{t("label")}</p>
          <h2
            id="identity-heading"
            className="mt-6 max-w-[20ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
          >
            {t("title")}
          </h2>
        </Reveal>
        <ol className="mt-12 m-0 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-x-12">
          {levels.map((level, index) => (
            <li key={level.kicker}>
              <Reveal delay={index * 50} className="h-full">
                <article className="flex h-full flex-col gap-2.5 border-t border-[var(--text-primary)] pt-5">
                  <span className="num text-[13px] text-[var(--accent-ink)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {level.kicker}
                  </p>
                  <h3 className="m-0 font-display text-[22px] font-normal leading-snug">
                    {level.title}
                  </h3>
                  <p className="m-0 text-pretty text-[15px] leading-relaxed text-[var(--text-muted)]">
                    {level.body}
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
