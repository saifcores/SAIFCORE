import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { SitePath } from "@/seo";
import {
  getBlogIndexUrl,
  getContactEmail,
  getGithubUrl,
  getLinkedinUrl,
  getManarixSolutionsUrl,
  getProfileDisplayName,
} from "@/site";

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const loc = locale === "fr" ? "fr" : "en";
  const year = new Date().getFullYear();
  const profileName = getProfileDisplayName();
  const displayName =
    profileName === "SAIFCORE" ? tNav("brandName") : profileName;
  const blogIndexUrl = getBlogIndexUrl(loc);
  const linkedinUrl = getLinkedinUrl();
  const githubUrl = getGithubUrl();
  const contactEmail = getContactEmail();
  const solutionsUrl = getManarixSolutionsUrl();
  const opensInNewTab = tCommon("opensInNewTab");

  const site: { href: SitePath; label: string }[] = [
    { href: "/systems", label: t("work") },
    { href: "/expertise", label: t("expertise") },
    { href: "/experience", label: t("experience") },
    { href: "/lab", label: t("lab") },
    { href: "/about", label: t("about") },
    { href: "/services", label: t("services") },
  ];

  return (
    <footer className="on-dark">
      <div className="page-container flex flex-col gap-12 pb-10 pt-[72px]">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[420px] flex-1 basis-[320px] flex-col gap-3">
            <span className="font-display text-[26px]">{displayName}</span>
            <span className="text-[15px] leading-relaxed text-[var(--text-muted)]">
              {t("tagline")}
            </span>
            <span className="text-[15px] leading-relaxed text-[var(--text-primary)]">
              {tCommon("availabilityStatus")}
            </span>
          </div>
          <nav
            aria-label={t("pagesLabel")}
            className="flex flex-wrap gap-10 text-[15px] sm:gap-16"
          >
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {t("pagesLabel")}
              </span>
              {site.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                >
                  {item.label}
                </Link>
              ))}
              {blogIndexUrl ? (
                <a
                  href={blogIndexUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("insights")} (${opensInNewTab})`}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                >
                  {t("insights")}
                </a>
              ) : (
                <Link
                  href="/articles"
                  className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                >
                  {t("insights")}
                </Link>
              )}
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {t("connectLabel")}
              </span>
              {contactEmail ? (
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                >
                  {t("email")}
                </a>
              ) : null}
              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn (${opensInNewTab})`}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                >
                  LinkedIn
                </a>
              ) : null}
              {githubUrl ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub (${opensInNewTab})`}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                >
                  GitHub
                </a>
              ) : null}
              {solutionsUrl ? (
                <a
                  href={solutionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Manarix Solutions (${opensInNewTab})`}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                >
                  Manarix Solutions
                </a>
              ) : null}
            </div>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 font-mono text-xs text-[var(--text-muted)]">
          <span>{t("builtIn", { year })}</span>
          <Link
            href="/license"
            className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
          >
            {t("license")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
