import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getGithubUrl, getLinkedinUrl, getProfileDisplayName } from "@/site";
import {
  getResumeDownloadFilename,
  getResumeUrl,
  isLocalResume,
} from "@/server/resume";

export async function About() {
  const t = await getTranslations("about");
  const tSpec = await getTranslations("aboutSpec");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const displayName = getProfileDisplayName();
  const linkedinUrl = getLinkedinUrl();
  const githubUrl = getGithubUrl();
  const resumeUrl = getResumeUrl(locale);
  const resumeDownload = getResumeDownloadFilename(locale);
  const opensInNewTab = tCommon("opensInNewTab");

  const spec = [
    { k: tSpec("role"), v: tSpec("roleValue") },
    { k: tSpec("focus"), v: tSpec("focusValue") },
    { k: tSpec("stack"), v: tSpec("stackValue") },
    { k: tSpec("location"), v: tSpec("locationValue") },
    { k: tSpec("languages"), v: tSpec("languagesValue") },
  ];

  return (
    <section className="relative overflow-hidden py-5 sm:py-[clamp(24px,4vw,48px)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[15%] -top-[40%] h-[160%] w-[60%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
      />
      <div className="page-container relative grid gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <div className="order-2 flex max-w-[380px] flex-col gap-4 lg:order-1 lg:max-w-none">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-lg border border-[var(--border-subtle)] sm:max-w-[260px] lg:mx-0 lg:max-w-none">
            <Image
              src="/profile.png"
              alt={displayName}
              fill
              sizes="(min-width: 1024px) 320px, 260px"
              className="object-cover"
              priority
            />
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
            {spec.map((row) => (
              <div key={row.k} className="contents">
                <dt className="font-mono text-xs text-[var(--text-muted)]">
                  {row.k}
                </dt>
                <dd className="m-0 text-[var(--text-primary)]">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 flex max-w-[720px] flex-col gap-5 lg:order-2">
          <p className="section-label">{t("title")}</p>
          <h1 className="m-0 text-balance font-display text-[clamp(32px,4.4vw,56px)] font-normal leading-[1.06] tracking-[-0.025em] text-[var(--text-primary)]">
            {t("legalName")}
          </h1>
          <p className="m-0 text-[clamp(16px,1.4vw,18px)] leading-snug text-[var(--text-primary)]">
            {tSpec("roleValue")}
          </p>
          <p className="m-0 text-[15px] leading-relaxed text-[var(--text-muted)]">
            {tSpec("stackValue")}
            {" · "}
            <Link
              href="/experience"
              className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent-ink)]"
            >
              {t("stackLink")}
            </Link>
          </p>
          <p className="m-0 text-pretty text-lg text-[var(--text-muted)]">
            {t("p1")}
          </p>
          <p className="text-pretty text-lg text-[var(--text-muted)]">
            {t("p2a")}{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              {t("p2b")}
            </strong>
            {t("p2c")}
          </p>
          <p className="text-pretty text-lg text-[var(--text-muted)]">
            {t("p3")}
          </p>
          <p className="text-pretty text-lg text-[var(--text-muted)]">
            {t("p5")}
          </p>
          <p className="text-pretty text-lg text-[var(--text-muted)]">
            {t("p6")}
          </p>
          <p className="m-0 border-t border-[var(--text-primary)] pt-5 text-pretty text-[15px] leading-relaxed">
            {t("collaboration")}
          </p>
          <div className="border-t border-[var(--border-subtle)] pt-5">
            <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              {tSpec("saifcoreTitle")}
            </p>
            <p className="mt-2 m-0 text-[15px] leading-relaxed text-[var(--text-muted)]">
              {tSpec("saifcoreBody")}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn (${opensInNewTab})`}
                className="btn-outline inline-flex min-h-11 items-center px-4 text-sm"
              >
                LinkedIn ↗
              </a>
            ) : null}
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub (${opensInNewTab})`}
                className="btn-outline inline-flex min-h-11 items-center px-4 text-sm"
              >
                GitHub ↗
              </a>
            ) : null}
            {resumeUrl ? (
              <a
                href={resumeUrl}
                className="btn-outline inline-flex min-h-11 items-center px-4 text-sm"
                {...(isLocalResume(resumeUrl)
                  ? { download: resumeDownload }
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                CV (PDF) ↓
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
