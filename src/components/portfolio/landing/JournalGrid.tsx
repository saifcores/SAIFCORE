import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import {
  fetchRecentArticles,
  formatPublishedDate,
} from "@/blog/recent-articles";
import { getBlogIndexUrl } from "@/site";
import { SectionIntro } from "./SectionIntro";

export async function JournalGrid() {
  const [t, tCommon, tInsights, tLanding, locale] = await Promise.all([
    getTranslations("homeJournal"),
    getTranslations("common"),
    getTranslations("insights"),
    getTranslations("landing"),
    getLocale(),
  ]);
  const loc = locale === "fr" ? "fr" : "en";
  const articles = await fetchRecentArticles(loc, 3);
  const blogIndexUrl = getBlogIndexUrl(loc);
  const opensInNewTab = tCommon("opensInNewTab");

  return (
    <section
      id="writing"
      aria-labelledby="home-journal-heading"
      className="scroll-mt-24"
    >
      <div className="page-container section-y">
        <SectionIntro
          id="home-journal-heading"
          label={tLanding("journalLabel")}
          title={t("title")}
          subtitle={tInsights("subtitle")}
          action={
            blogIndexUrl ? (
              <a
                href={blogIndexUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("readAll")} (${opensInNewTab})`}
                className="btn-outline inline-flex h-11 shrink-0 items-center gap-1.5 px-5 text-sm"
              >
                {t("readAll")}
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </a>
            ) : null
          }
        />

        {articles.length === 0 ? (
          <p className="m-0 mt-10 max-w-[52ch] text-[15px] leading-relaxed text-[var(--ink3)]">
            {t("empty")}
          </p>
        ) : (
          <ul className="m-0 mt-12 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.href} className="flex">
                <a
                  href={article.href}
                  target={article.external ? "_blank" : undefined}
                  rel={article.external ? "noopener noreferrer" : undefined}
                  className="card lift group flex w-full flex-col overflow-hidden text-[var(--ink)] no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--line)] bg-[var(--code)]">
                    {article.coverImage ? (
                      <Image
                        src={article.coverImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div aria-hidden className="hero-grid absolute inset-0" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="eyebrow num">
                      {formatPublishedDate(article.publishedAt, loc)}
                    </span>
                    <span className="mt-3 text-lg font-semibold leading-snug tracking-[-0.015em]">
                      <InlineCode text={article.title} />
                      {article.external ? (
                        <span className="sr-only"> ({opensInNewTab})</span>
                      ) : null}
                    </span>
                    <span className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-[var(--ink2)]">
                      <InlineCode text={article.excerpt} />
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-[var(--ink)] group-hover:text-[var(--acc)]">
                      {tCommon("readMore")}
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="m-0 mt-4 font-mono text-xs text-[var(--ink3)]">
          {t("source")}
        </p>
      </div>
    </section>
  );
}

function InlineCode({ text }: { text: string }) {
  return text.split(/`([^`]+)`/).map((part, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="rounded-md border border-[var(--line)] bg-[var(--subtle)] px-1 py-px font-mono text-[0.85em]"
      >
        {part}
      </code>
    ) : (
      part
    ),
  );
}
