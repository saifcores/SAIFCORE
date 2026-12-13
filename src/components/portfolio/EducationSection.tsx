import { getMessages, getTranslations } from "next-intl/server";
import { Reveal } from "./Reveal";

export async function EducationSection() {
  const messages = await getMessages();
  const { education } = messages;
  const t = await getTranslations("education");

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-[var(--border-subtle)]"
    >
      <div className="page-container section-y">
        <Reveal>
          <p className="section-label">{t("title")}</p>
          <h2
            id="education-heading"
            className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
          >
            {t("subtitle")}
          </h2>
        </Reveal>

        <ul className="mt-12 m-0 list-none border-t border-[var(--text-primary)] p-0">
          {education.items.map((item, i) => (
            <li
              key={`${item.degree}|${item.institution}`}
              className="border-b border-[var(--border-subtle)]"
            >
              <Reveal delay={i * 60}>
                <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="m-0 font-display text-[22px] font-normal leading-snug">
                      {item.degree}
                    </h3>
                    <p className="mt-1 m-0 text-[15px] text-[var(--text-muted)]">
                      {item.institution}
                    </p>
                  </div>
                  <p className="m-0 shrink-0 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {item.period}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
