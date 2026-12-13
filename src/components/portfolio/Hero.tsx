import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { LedgerFlow } from "@/components/portfolio/LedgerFlow";
import {
  getResumeDownloadFilename,
  getResumeUrl,
  isLocalResume,
} from "@/server/resume";

export async function Hero() {
  const [t, tCommon, locale] = await Promise.all([
    getTranslations("hero"),
    getTranslations("common"),
    getLocale(),
  ]);
  const resumeUrl = getResumeUrl(locale);
  const resumeDownload = getResumeDownloadFilename(locale);
  const localResume = Boolean(resumeUrl && isLocalResume(resumeUrl));
  const projectBriefHref = `${getPathname({
    href: "/contact",
    locale: locale === "fr" ? "fr" : "en",
  })}?intent=freelance`;

  return (
    <header
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[12%] -top-[30%] h-[140%] w-[72%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
      />
      <div className="page-container relative grid items-center gap-[clamp(28px,4vw,56px)] py-[clamp(28px,4.5vw,64px)] pb-[clamp(40px,5vw,72px)] lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-5">
          <p className="fade-up m-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {t("eyebrow")}
          </p>
          <h1
            id="hero-heading"
            className="fade-up m-0 font-display text-[clamp(36px,4.4vw,64px)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]"
            style={{ animationDelay: "60ms" }}
          >
            {t("title")} <span className="hero-accent">{t("titleAccent")}</span>{" "}
            {t("titleRest")}
          </h1>
          <div
            className="fade-up flex flex-wrap items-center gap-3"
            style={{ animationDelay: "120ms" }}
          >
            <a
              href={projectBriefHref}
              className="btn-primary inline-flex h-[52px] items-center gap-2.5 px-[22px] text-base"
            >
              {t("ctaProject")} <span aria-hidden>→</span>
            </a>
            <a
              href="#work"
              className="btn-outline inline-flex h-[52px] items-center px-[22px] text-base font-medium"
            >
              {t("ctaPrimary")}
            </a>
            {resumeUrl ? (
              <a
                href={resumeUrl}
                className="inline-flex h-[52px] items-center gap-2 px-2 text-base font-medium text-[var(--text-primary)]"
                {...(localResume
                  ? { download: resumeDownload }
                  : {
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": `${t("ctaResume")} (${tCommon("opensInNewTab")})`,
                    })}
              >
                <svg
                  width="14"
                  height="16"
                  viewBox="0 0 14 16"
                  aria-hidden
                  className="fill-none stroke-current stroke-[1.5]"
                >
                  <path d="M7 1v10M3 7l4 4 4-4M1 15h12" />
                </svg>
                {t("ctaResume")}
              </a>
            ) : null}
          </div>
          <p
            className="fade-up m-0 max-w-[46ch] text-[clamp(17px,1.5vw,19px)] leading-snug text-[var(--text-secondary)]"
            style={{ animationDelay: "180ms" }}
          >
            {t("subtitle")}
          </p>
          <p
            className="fade-up m-0 inline-flex h-9 items-center gap-2.5 self-start rounded-full border border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_70%,transparent)] px-3.5 text-sm"
            style={{ animationDelay: "240ms" }}
          >
            <span
              aria-hidden
              className="h-2 w-2 rounded-full bg-[var(--signal)] shadow-[0_0_0_3px_rgba(47,125,91,0.16)]"
            />
            {t("badge")}
          </p>
        </div>
        <LedgerFlow />
      </div>
    </header>
  );
}
