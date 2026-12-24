import Image from "next/image";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import {
  getResumeDownloadFilename,
  getResumeUrl,
  isLocalResume,
} from "@/server/resume";

type Fact = { value: string; label: string };

export async function LandingHero() {
  const [t, tCommon, tTrust, tLanding, locale] = await Promise.all([
    getTranslations("hero"),
    getTranslations("common"),
    getTranslations("trust"),
    getTranslations("landing"),
    getLocale(),
  ]);
  const facts = tTrust.raw("facts") as Fact[];
  const navLocale = locale === "fr" ? "fr" : "en";
  const resumeUrl = getResumeUrl(locale);
  const resumeDownload = getResumeDownloadFilename(locale);
  const isResumeLocal = Boolean(resumeUrl && isLocalResume(resumeUrl));
  const hiringHref = `${getPathname({
    href: "/contact",
    locale: navLocale,
  })}?intent=hiring`;

  return (
    <header
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--line)]"
    >
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />

      <div className="page-container relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-24">
        <div className="flex min-w-0 flex-col">
          <p className="fade-up m-0 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line2)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--ink)]">
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-[var(--ok)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--ok)_18%,transparent)]"
            />
            {tLanding("availabilityShort")}
          </p>

          <p
            className="eyebrow fade-up m-0 mt-8"
            style={{ animationDelay: "40ms" }}
          >
            {t("eyebrow")}
          </p>

          <h1
            id="hero-heading"
            className="display fade-up m-0 mt-4 max-w-[18ch] text-[clamp(2.5rem,6vw,4.5rem)]"
            style={{ animationDelay: "80ms" }}
          >
            {t("title")} <span className="hero-accent">{t("titleAccent")}</span>{" "}
            {t("titleRest")}
          </h1>

          <p
            className="dek fade-up m-0 mt-6 max-w-2xl text-[var(--ink2)]"
            style={{ animationDelay: "120ms" }}
          >
            {t("subtitle")}
          </p>

          <div
            className="fade-up mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "160ms" }}
          >
            <a
              href={hiringHref}
              className="btn-primary inline-flex h-12 px-6 text-[15px]"
            >
              {t("ctaContact")}
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
            {resumeUrl ? (
              <a
                href={resumeUrl}
                className="btn-outline inline-flex h-12 items-center gap-2 px-6 text-[15px]"
                {...(isResumeLocal
                  ? { download: resumeDownload }
                  : {
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": `${t("ctaResume")} (${tCommon("opensInNewTab")})`,
                    })}
              >
                <Download aria-hidden className="h-4 w-4" />
                {t("ctaResume")}
              </a>
            ) : null}
          </div>

          <p
            className="fade-up m-0 mt-6 font-mono text-[13px] text-[var(--ink3)]"
            style={{ animationDelay: "200ms" }}
          >
            <span className="sr-only">{t("stackLabel")}: </span>
            {t("stackLine")}
          </p>
        </div>

        <aside
          aria-label={tLanding("profileLabel")}
          className="fade-up card relative p-6 shadow-[var(--shadow-lg)] sm:p-7"
          style={{ animationDelay: "220ms" }}
        >
          <p className="eyebrow m-0">{tLanding("profileLabel")}</p>
          <div className="mt-5 flex items-center gap-4">
            <Image
              src="/profile.png"
              alt={t("portraitAlt")}
              width={64}
              height={64}
              priority
              className="h-16 w-16 rounded-full border border-[var(--line)] object-cover"
            />
            <div className="min-w-0">
              <p className="m-0 text-[17px] font-semibold tracking-[-0.01em]">
                {t("identityName")}
              </p>
              <p className="m-0 text-sm leading-snug text-[var(--ink2)]">
                {t("identityRole")}
              </p>
              <p className="m-0 mt-1 inline-flex items-center gap-1 font-mono text-xs text-[var(--ink3)]">
                <MapPin aria-hidden className="h-3 w-3" />
                {tLanding("location")}
              </p>
            </div>
          </div>

          <dl className="m-0 mt-6 grid grid-cols-2 border-t border-[var(--line)]">
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`flex flex-col gap-1 py-4 ${
                  i % 2 === 0 ? "pr-4" : "border-l border-[var(--line)] pl-4"
                } ${i >= 2 ? "border-t border-[var(--line)]" : ""}`}
              >
                <dt className="order-2 font-mono text-[11px] leading-snug text-[var(--ink3)]">
                  {fact.label}
                </dt>
                <dd className="order-1 m-0 text-[clamp(1.375rem,2.4vw,1.75rem)] font-semibold tracking-[-0.03em]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="m-0 mt-2 border-t border-[var(--line)] pt-4 text-[13px] leading-relaxed text-[var(--ink2)]">
            {tCommon("availabilityStatus")}
          </p>
        </aside>
      </div>
    </header>
  );
}
