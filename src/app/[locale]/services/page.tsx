import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/seo";
import { getManarixSolutionsUrl } from "@/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "servicesPage",
  });
  return buildPageMetadata({
    locale,
    path: "/services",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("servicesPage");
  const tCommon = await getTranslations("common");
  const solutionsUrl = getManarixSolutionsUrl();
  const items = t.raw("items") as {
    code: string;
    title: string;
    body: string;
    deliverables: string[];
    bestWhen: string;
    timingLabel: "duration" | "rhythm";
    timing: string;
  }[];
  const steps = t.raw("steps") as { title: string; body: string }[];
  const audiences = t.raw("audiences") as string[];

  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <main
        id="main-content"
        className="flex-1 pb-28 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base xl:pb-0"
        tabIndex={-1}
      >
        <header className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-[15%] -top-[40%] h-[160%] w-[60%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
          />
          <div className="page-container relative flex flex-col gap-7 py-[clamp(48px,7vw,96px)] pb-[clamp(56px,7vw,88px)]">
            <p className="m-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("kicker")}
            </p>
            <h1 className="m-0 max-w-[17ch] text-balance font-display text-[clamp(42px,5.6vw,76px)] font-normal leading-[1.03] tracking-[-0.025em]">
              {t("title")}
            </h1>
            <p className="m-0 max-w-[52ch] text-[clamp(17px,1.5vw,20px)] leading-snug text-[var(--text-muted)]">
              {t("subtitle")}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-primary inline-flex h-[52px] items-center px-[22px] text-base"
              >
                {t("cta")}
              </Link>
            </div>
          </div>
        </header>

        <section
          aria-label={t("forLabel")}
          className="border-y border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)]"
        >
          <div className="page-container flex flex-wrap items-center gap-3 py-7 sm:gap-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              {t("forLabel")}
            </span>
            {audiences.map((name, i) => (
              <span key={name} className="flex items-center gap-3 sm:gap-8">
                {i > 0 ? (
                  <span aria-hidden className="text-[var(--accent)]">
                    /
                  </span>
                ) : null}
                <span className="font-display text-[22px]">{name}</span>
              </span>
            ))}
          </div>
        </section>

        <section className="page-container section-y">
          <p className="section-label">{t("engagementsLabel")}</p>
          <h2 className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]">
            {t("engagementsTitle")}
          </h2>
          <div className="mt-12 border-t border-[var(--text-primary)]">
            {items.map((item) => (
              <article
                key={item.code}
                className="grid gap-6 border-b border-[var(--border-subtle)] py-10 md:grid-cols-3 md:gap-12"
              >
                <div className="flex flex-col gap-3">
                  <span className="num text-xs text-[var(--accent-ink)]">
                    {item.code}
                  </span>
                  <h3 className="m-0 font-display text-[32px] font-normal leading-tight tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-base leading-snug text-[var(--text-muted)]">
                    {item.body}
                  </p>
                </div>
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {t("whatYouGet")}
                  </span>
                  <ul className="m-0 list-none p-0 text-base">
                    {item.deliverables.map((d) => (
                      <li
                        key={d}
                        className="border-t border-[var(--border-subtle)] py-2.5 last:border-b"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <dl className="m-0 flex flex-col gap-3.5 text-[15px]">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {t("bestWhen")}
                    </dt>
                    <dd className="m-0">{item.bestWhen}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {item.timingLabel === "rhythm"
                        ? t("rhythm")
                        : t("duration")}
                    </dt>
                    <dd className="m-0">{item.timing}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {t("pricing")}
                    </dt>
                    <dd className="m-0">{t("pricingValue")}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section
          id="how"
          className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)]"
        >
          <div className="page-container section-y">
            <p className="section-label">{t("howLabel")}</p>
            <h2 className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]">
              {t("howTitle")}
            </h2>
            <ol className="mt-12 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 xl:grid-cols-4">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className={`relative flex flex-col gap-2 border-t pt-6 ${
                    i === steps.length - 1
                      ? "border-[var(--signal)]"
                      : "border-[var(--text-primary)]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-[-5px] h-[9px] w-[9px] rounded-full ${
                      i === steps.length - 1
                        ? "bg-[var(--signal)]"
                        : "bg-[var(--text-primary)]"
                    }`}
                  />
                  <span className="num text-xs text-[var(--text-muted)]">
                    {t("step", { n: i + 1 })}
                  </span>
                  <span className="font-display text-2xl leading-snug">
                    {step.title}
                  </span>
                  <span className="text-[15px] leading-snug text-[var(--text-muted)]">
                    {step.body}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {solutionsUrl ? (
          <section className="border-t border-[var(--border-subtle)]">
            <div className="page-container flex flex-wrap items-center justify-between gap-6 py-16">
              <div className="flex max-w-xl flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {t("companyKicker")}
                </span>
                <p className="m-0 font-display text-[clamp(22px,2.2vw,28px)] leading-snug">
                  {t("companyBody")}
                </p>
              </div>
              <a
                href={solutionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("companyCta")} (${tCommon("opensInNewTab")})`}
                className="btn-outline inline-flex h-[52px] items-center px-[22px] text-base font-medium"
              >
                {t("companyCta")}
              </a>
            </div>
          </section>
        ) : null}

        <section id="contact" className="on-dark">
          <div className="page-container flex flex-col gap-12 pb-10 pt-[clamp(72px,8vw,112px)]">
            <div className="flex flex-wrap items-end justify-between gap-8">
              <h2 className="m-0 max-w-[16ch] text-balance font-display text-[clamp(36px,4.6vw,60px)] font-normal leading-[1.05] tracking-[-0.02em]">
                {t("closeTitle")}
              </h2>
              <div className="flex flex-col items-start gap-3">
                <Link
                  href="/contact"
                  className="btn-primary inline-flex h-[52px] items-center px-[22px] text-base font-medium"
                >
                  {t("cta")}
                </Link>
                <span className="font-mono text-[13px] text-[var(--text-muted)]">
                  {t("closeNote")}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
