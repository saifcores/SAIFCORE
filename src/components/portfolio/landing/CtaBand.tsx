import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";

export async function CtaBand() {
  const [tHero, tLanding, locale] = await Promise.all([
    getTranslations("hero"),
    getTranslations("landing"),
    getLocale(),
  ]);
  const navLocale = locale === "fr" ? "fr" : "en";
  const hiringHref = `${getPathname({
    href: "/contact",
    locale: navLocale,
  })}?intent=hiring`;
  const experienceHref = getPathname({
    href: "/experience",
    locale: navLocale,
  });

  return (
    <section aria-labelledby="cta-band-heading" className="page-container py-6">
      <div className="on-dark relative overflow-hidden rounded-3xl border border-[var(--line2)] px-7 py-12 sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_0%_100%,color-mix(in_srgb,var(--brand)_30%,transparent),transparent_70%)]"
        />
        <div
          aria-hidden
          className="hero-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom_left,black_5%,transparent_60%)]"
        />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-label m-0">{tLanding("ctaBandLabel")}</p>
            <h2
              id="cta-band-heading"
              className="m-0 mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em]"
            >
              {tLanding("ctaBandTitle")}
            </h2>
            <p className="m-0 mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[var(--ink2)]">
              {tLanding("ctaBandBody")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={hiringHref}
              className="btn-primary inline-flex h-12 px-6 text-[15px]"
            >
              {tHero("ctaContact")}
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
            <a
              href={experienceHref}
              className="btn-outline inline-flex h-12 items-center px-6 text-[15px]"
            >
              {tHero("ctaExperience")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
