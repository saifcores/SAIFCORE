import { getLocale, getTranslations } from "next-intl/server";
import {
  fetchRecentArticles,
  formatPublishedDate,
} from "@/blog/recent-articles";
import { Link } from "@/i18n/navigation";
import { getBlogIndexUrl } from "@/site";

export async function HomeJournal() {
  const t = await getTranslations("homeJournal");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const loc = locale === "fr" ? "fr" : "en";
  const articles = await fetchRecentArticles(loc, 3);
  const blogIndexUrl = getBlogIndexUrl(loc);
  const opensInNewTab = tCommon("opensInNewTab");

  return (
    <section
      id="writing"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)]"
      aria-labelledby="home-journal-heading"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="home-journal-heading"
            className="m-0 max-w-[20ch] font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
          >
            {t("title")}
          </h2>
          {blogIndexUrl ? (
            <a
              href={blogIndexUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("readAll")} (${opensInNewTab})`}
              className="inline-flex min-h-11 items-center text-base font-medium"
            >
              {t("readAll")} →
            </a>
          ) : (
            <Link
              href="/articles"
              className="inline-flex min-h-11 items-center text-base font-medium"
            >
              {t("readAll")} →
            </Link>
          )}
        </div>
        {articles.length === 0 ? (
          <p className="mt-10 m-0 max-w-[52ch] text-[15px] leading-relaxed text-[var(--text-muted)]">
            {t("empty")}
          </p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {articles.map((article) => (
              <a
                key={article.href}
                href={article.href}
                target={article.external ? "_blank" : undefined}
                rel={article.external ? "noopener noreferrer" : undefined}
                aria-label={
                  article.external
                    ? `${article.title} (${opensInNewTab})`
                    : undefined
                }
                className="lift flex min-h-[220px] flex-col gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 text-[var(--text-primary)] no-underline"
              >
                <span className="flex justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  <span>{article.kind}</span>
                  <span className="num">
                    {formatPublishedDate(article.publishedAt, loc)}
                  </span>
                </span>
                <span className="font-display text-2xl leading-snug">
                  {article.title}
                </span>
                <span className="mt-auto line-clamp-3 text-sm leading-snug text-[var(--text-muted)]">
                  {article.excerpt}
                </span>
              </a>
            ))}
          </div>
        )}
        <p className="mt-4 font-mono text-xs text-[var(--text-muted)]">
          {t("source")}
        </p>
      </div>
    </section>
  );
}
