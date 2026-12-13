import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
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
    <section className="relative overflow-hidden py-[clamp(48px,7vw,96px)]">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[15%] -top-[40%] h-[160%] w-[60%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
      />
      <div className="page-container relative grid gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-20">
        <div className="flex max-w-[380px] flex-col gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-[var(--border-subtle)]">
            <Image
              src="/profile.png"
              alt={displayName}
              fill
              sizes="380px"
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

        <div className="flex max-w-[720px] flex-col gap-6">
          <p className="section-label">{t("title")}</p>
          <h1 className="m-0 text-balance font-display text-[clamp(42px,5.2vw,64px)] font-normal leading-[1.03] tracking-[-0.025em] text-[var(--text-primary)]">
            {t("p1")}
          </h1>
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
