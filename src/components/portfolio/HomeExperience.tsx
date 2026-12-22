import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type HomeRole = {
  dates: string;
  title: string;
  company: string;
  line: string;
};

export async function HomeExperience() {
  const t = await getTranslations("homeExperience");
  const roles = t.raw("roles") as HomeRole[];

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-[var(--border-subtle)]"
      aria-labelledby="home-experience-heading"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <h2
          id="home-experience-heading"
          className="mt-6 max-w-[24ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
        >
          {t("title")}
        </h2>
        <ol className="mt-12 flex flex-col">
          {roles.map((role) => (
            <li
              key={`${role.company}-${role.dates}`}
              className="grid gap-x-10 gap-y-1.5 border-t border-[var(--border-subtle)] py-6 last:border-b md:grid-cols-[minmax(160px,200px)_minmax(0,1fr)]"
            >
              <span className="num font-mono text-[13px] text-[var(--text-muted)]">
                {role.dates}
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <h3 className="m-0 text-[19px] font-medium leading-snug">
                  {role.title}
                  <span className="text-[var(--text-muted)]">
                    {" · "}
                    {role.company}
                  </span>
                </h3>
                <p className="m-0 max-w-[70ch] text-[16px] leading-relaxed text-[var(--text-secondary)]">
                  {role.line}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          href="/experience"
          className="link-more mt-8 inline-flex min-h-11"
          data-arrow
        >
          {t("cta")}
        </Link>
        <div className="mt-12 flex flex-col gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 md:flex-row md:items-center md:justify-between md:gap-10">
          <p className="m-0 max-w-[62ch] text-[16px] leading-relaxed">
            {t("about")}
          </p>
          <div className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/about"
              className="link-more inline-flex min-h-11"
              data-arrow
            >
              {t("aboutLink")}
            </Link>
            <Link
              href="/expertise"
              className="link-more inline-flex min-h-11"
              data-arrow
            >
              {t("expertiseLink")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
