import { getMessages, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCaseStudyHref } from "@/data/case-studies";

export async function ExpertiseList() {
  const t = await getTranslations("expertise");
  const tPage = await getTranslations("expertisePage");
  const messages = await getMessages();
  const items = messages.expertise.items;

  return (
    <>
      <header className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-[15%] -top-[40%] h-[160%] w-[60%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
        />
        <div className="page-container relative flex flex-col gap-3 py-5 pb-4 sm:gap-4 sm:py-[clamp(24px,4vw,48px)] sm:pb-[clamp(20px,3vw,36px)]">
          <Link
            href="/"
            className="inline-flex min-h-10 self-start items-center font-mono text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            ← {tPage("backToHome")}
          </Link>
          <p className="m-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {tPage("kicker")}
          </p>
          <h1 className="m-0 max-w-[22ch] text-balance font-display text-[clamp(32px,4.4vw,56px)] font-normal leading-[1.06] tracking-[-0.025em]">
            {tPage("title")}
          </h1>
          <p className="m-0 max-w-[52ch] text-[clamp(16px,1.4vw,18px)] leading-snug text-[var(--text-muted)]">
            {tPage("subtitle")}
          </p>
          <nav aria-label={tPage("tocLabel")}>
            <ol className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 font-mono text-[13px]">
              {items.map((item) => (
                <li key={item.num}>
                  <a
                    href={`#expertise-${item.num}`}
                    className="inline-flex min-h-11 items-center text-[var(--text-muted)] hover:text-[var(--accent-ink)]"
                  >
                    <span className="num mr-2 text-[var(--accent-ink)]">
                      {item.num}
                    </span>
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <div className="page-container pb-8">
        {items.map((item) => {
          const evidenceHref =
            "evidenceHref" in item && item.evidenceHref
              ? item.evidenceHref
              : getCaseStudyHref(item.caseId);
          return (
            <article
              key={item.num}
              id={`expertise-${item.num}`}
              className="scroll-mt-24 grid gap-8 border-t border-[var(--border-subtle)] py-16 md:grid-cols-2 md:gap-16"
            >
              <div className="flex flex-col gap-4">
                <span className="num text-[13px] text-[var(--accent-ink)]">
                  {item.num}
                </span>
                <h2 className="m-0 text-balance font-display text-[clamp(28px,3vw,38px)] font-normal leading-tight tracking-[-0.015em]">
                  {item.title}
                </h2>
                <p className="m-0 text-lg leading-relaxed text-[var(--text-muted)]">
                  {item.long}
                </p>
              </div>
              <div className="flex flex-col gap-8">
                <div>
                  <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {t("problemsLabel")}
                  </p>
                  <ul className="mt-3 m-0 list-none border-t border-[var(--text-primary)] p-0">
                    {item.problems.map((problem) => (
                      <li
                        key={problem}
                        className="border-b border-[var(--border-subtle)] py-3 text-[15px]"
                      >
                        {problem}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {t("stackLabel")}
                  </p>
                  <p className="mt-3 m-0 font-mono text-[13px] leading-relaxed">
                    {item.stack}
                  </p>
                </div>
                <div>
                  <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {t("evidenceLabel")}
                  </p>
                  <Link
                    href={evidenceHref}
                    className="link-more mt-3 inline-flex min-h-11"
                  >
                    {item.evidence} →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
