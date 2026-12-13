import { getMessages, getTranslations } from "next-intl/server";
import { Reveal } from "./Reveal";

export async function SkillsMatrix() {
  const t = await getTranslations("experiencePage");
  const messages = await getMessages();
  const groups = messages.skillsMatrix.groups;

  return (
    <section
      id="stack"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] xl:scroll-mt-28"
    >
      <div className="page-container section-y">
        <Reveal>
          <p className="section-label">{t("skillsTitle")}</p>
          <h2
            id="skills-heading"
            className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
          >
            {t("skillsSubtitle")}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 40}>
              <div className="border-t border-[var(--text-primary)] pt-5">
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {group.label}
                </p>
                <p className="mt-4 m-0 font-mono text-[13px] leading-relaxed">
                  {group.items.join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
