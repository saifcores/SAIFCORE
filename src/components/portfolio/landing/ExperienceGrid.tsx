import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { resolveTrustLogoSrc } from "@/data/trust-brands";
import { SectionIntro } from "./SectionIntro";

type HomeRole = {
  dates: string;
  title: string;
  company: string;
  line: string;
};

type ExperienceItem = { company: string; logo?: string };

export async function ExperienceGrid() {
  const [t, tExperience, tLanding] = await Promise.all([
    getTranslations("homeExperience"),
    getTranslations("experience"),
    getTranslations("landing"),
  ]);
  const roles = t.raw("roles") as HomeRole[];
  const items = tExperience.raw("items") as ExperienceItem[];
  const logoFor = (company: string) =>
    items.find((item) => company.startsWith(item.company))?.logo;

  return (
    <section
      id="experience"
      aria-labelledby="home-experience-heading"
      className="scroll-mt-24"
    >
      <div className="page-container section-y">
        <SectionIntro
          id="home-experience-heading"
          label={tLanding("experienceLabel")}
          title={t("title")}
          subtitle={t("about")}
          action={
            <Link
              href="/experience"
              className="btn-outline inline-flex h-11 shrink-0 items-center px-5 text-sm"
            >
              {t("cta")}
            </Link>
          }
        />
        <ol className="m-0 mt-12 grid list-none gap-4 p-0 md:grid-cols-2">
          {roles.map((role, i) => {
            const logo = logoFor(role.company);
            return (
              <li
                key={`${role.company}-${role.dates}`}
                className={`card lift flex flex-col p-7 ${
                  i === 0
                    ? "border-[color-mix(in_srgb,var(--brand)_35%,var(--line))]"
                    : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  {logo ? (
                    <Image
                      src={resolveTrustLogoSrc(logo)}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-xl border border-[var(--line)] object-cover"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <p className="m-0 text-[15px] font-semibold leading-snug">
                      {role.company}
                    </p>
                    <p className="num m-0 text-xs text-[var(--ink3)]">
                      {role.dates}
                    </p>
                  </div>
                </div>
                <h3 className="m-0 mt-6 text-lg font-semibold leading-snug tracking-[-0.015em]">
                  {role.title}
                </h3>
                <p className="m-0 mt-2 text-[15px] leading-relaxed text-[var(--ink2)]">
                  {role.line}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
