import { ArrowUpRight, Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import {
  getResumeDownloadFilename,
  getResumeUrl,
  isLocalResume,
} from "@/server/resume";

type Fact = { value: string; label: string };
type Domain = { name: string; spec: string };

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
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-0"
      />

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

          <dl
            className="fade-up m-0 mt-10 grid max-w-2xl grid-cols-2 gap-y-5 border-t border-[var(--line)] pt-6 sm:grid-cols-4"
            style={{ animationDelay: "200ms" }}
          >
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1 pr-4">
                <dt className="order-2 font-mono text-[11px] leading-snug text-[var(--ink3)]">
                  {fact.label}
                </dt>
                <dd className="order-1 m-0 text-[clamp(1.375rem,2.4vw,1.75rem)] font-semibold tracking-[-0.03em]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <p
            className="fade-up m-0 mt-6 font-mono text-[13px] text-[var(--ink3)]"
            style={{ animationDelay: "220ms" }}
          >
            <span className="sr-only">{t("stackLabel")}: </span>
            {t("stackLine")}
          </p>
        </div>

        <DomainOrbit
          label={t("orbitLabel")}
          hub={t("hub")}
          domains={t.raw("orbit") as Domain[]}
        />
      </div>
    </header>
  );
}

type DomainOrbitProps = {
  label: string;
  hub: string;
  domains: Domain[];
};

const ORBIT_RADIUS = 36;

function DomainOrbit({ label, hub, domains }: DomainOrbitProps) {
  const nodes = domains.map((domain, i) => {
    const angle = ((-90 + (360 / domains.length) * i) * Math.PI) / 180;
    return {
      ...domain,
      x: 50 + ORBIT_RADIUS * Math.cos(angle),
      y: 50 + ORBIT_RADIUS * Math.sin(angle),
    };
  });

  return (
    <aside
      aria-label={label}
      className="fade-up card orbit-panel relative aspect-square w-full overflow-hidden shadow-[var(--shadow-lg)]"
      style={{ animationDelay: "240ms" }}
    >
      <p
        aria-hidden
        className="eyebrow absolute left-5 top-4 m-0 hidden xl:block"
      >
        {label}
      </p>

      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full"
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          className="orbit-ring orbit-spin"
          strokeDasharray="1 2"
        />
        <circle cx="50" cy="50" r={ORBIT_RADIUS} className="orbit-ring" />
        <circle cx="50" cy="50" r="24" className="orbit-ring" />
        {nodes.map((node, i) => (
          <g key={node.name}>
            <line
              x1="50"
              y1="50"
              x2={node.x}
              y2={node.y}
              className="orbit-spoke"
            />
            <line
              x1="50"
              y1="50"
              x2={node.x}
              y2={node.y}
              className="orbit-pulse"
              style={{ animationDelay: `${i * 0.6}s` }}
            />
          </g>
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 flex aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--ink)] shadow-[var(--shadow-lg)]">
        <span className="font-mono text-[clamp(0.625rem,1.6vw,0.8125rem)] font-semibold tracking-[0.18em] text-[var(--bg)]">
          {hub}
        </span>
      </div>

      <ul className="m-0 list-none p-0">
        {nodes.map((node) => (
          <li
            key={node.name}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl border border-[var(--line2)] bg-[var(--surface)] px-2 py-1 text-center shadow-[var(--shadow)] sm:px-3 sm:py-1.5"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[var(--ink)] sm:text-[13px]">
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]"
              />
              {node.name}
            </span>
            <span className="hidden whitespace-nowrap font-mono text-[10px] text-[var(--ink3)] sm:block">
              {node.spec}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
