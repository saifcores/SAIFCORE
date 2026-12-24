import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getCaseStudyHref } from "@/data/case-studies";
import {
  HOME_WORK_IDS,
  WORK_CATALOG,
  type HomeWorkId,
  type WorkStatus,
} from "@/data/work-catalog";
import type { FeaturedProjectItem } from "@/types/messages";
import { SectionIntro } from "./SectionIntro";

type Props = {
  items: FeaturedProjectItem[];
};

const STATUS_CLASS: Record<WorkStatus, string> = {
  confidential: "work-label-client",
  live: "work-label-product",
  lab: "work-label-lab",
  inProgress: "work-label-concept",
};

type Entry = {
  id: HomeWorkId;
  item: FeaturedProjectItem;
  status: WorkStatus;
  href: string;
};

export async function WorkShowcase({ items }: Props) {
  const [t, tFeatured, tCommon, tLanding] = await Promise.all([
    getTranslations("selectedWork"),
    getTranslations("featuredProjects"),
    getTranslations("common"),
    getTranslations("landing"),
  ]);

  const byId = new Map(items.map((item) => [item.id, item]));
  const entries: Entry[] = HOME_WORK_IDS.flatMap((id) => {
    const item = byId.get(id);
    return item
      ? [
          {
            id,
            item,
            status: WORK_CATALOG[id]?.status ?? "lab",
            href: getCaseStudyHref(item),
          },
        ]
      : [];
  });
  const spotlight = entries.find((entry) => entry.status === "live");
  const rest = entries.filter((entry) => entry !== spotlight);
  const ctaFor = (item: FeaturedProjectItem) =>
    item.disclosure.trim()
      ? tFeatured("readPatterns")
      : tFeatured("readCaseStudy");

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="section-alt scroll-mt-24"
    >
      <div className="page-container section-y">
        <SectionIntro
          id="selected-work-heading"
          label={tLanding("workLabel")}
          title={t("title")}
          subtitle={tFeatured("subtitle")}
          action={
            <Link
              href="/systems"
              className="btn-outline inline-flex h-11 shrink-0 items-center px-5 text-sm"
            >
              {tFeatured("viewAll")}
            </Link>
          }
        />

        {spotlight ? (
          <article
            aria-labelledby="spotlight-heading"
            className="card mt-12 grid overflow-hidden bg-[var(--bg)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
          >
            <div className="relative aspect-[16/10] border-b border-[var(--line)] lg:aspect-auto lg:min-h-full lg:border-b-0 lg:border-r">
              <Image
                src={`/projects/${spotlight.id}.jpg`}
                alt=""
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow">{tLanding("spotlightLabel")}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${STATUS_CLASS[spotlight.status]}`}
                >
                  {t(`labels.${spotlight.status}`)}
                </span>
              </div>
              <h3
                id="spotlight-heading"
                className="m-0 mt-5 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
              >
                {spotlight.item.title}
              </h3>
              <p className="m-0 mt-2 font-mono text-xs text-[var(--ink3)]">
                {spotlight.item.market}
              </p>
              <dl className="m-0 mt-6 grid gap-4">
                {(["problem", "result"] as const).map((field) => (
                  <div key={field}>
                    <dt className="eyebrow">
                      {t(
                        field === "problem" ? "fieldProblem" : "fieldResult",
                      )}
                    </dt>
                    <dd className="m-0 mt-1 text-[15px] leading-relaxed text-[var(--ink2)]">
                      {t(`cards.${spotlight.id}.${field}`)}
                    </dd>
                  </div>
                ))}
              </dl>
              {spotlight.item.homeProof ? (
                <p className="m-0 mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-[color-mix(in_srgb,var(--ok)_35%,transparent)] bg-[color-mix(in_srgb,var(--ok)_8%,transparent)] px-3 py-2 text-sm font-medium text-[var(--ok)]">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" />
                  {spotlight.item.homeProof}
                </p>
              ) : null}
              <ul className="m-0 mt-6 flex list-none flex-wrap gap-1.5 p-0">
                {spotlight.item.stacks.map((stack) => (
                  <li key={stack} className="tag">
                    {stack}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
                {spotlight.item.href ? (
                  <a
                    href={spotlight.item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex h-11 px-5 text-sm"
                  >
                    {tFeatured("viewProduct")}
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                    <span className="sr-only">
                      {" "}
                      ({tCommon("opensInNewTab")})
                    </span>
                  </a>
                ) : null}
                <Link
                  href={spotlight.href}
                  className="btn-outline inline-flex h-11 items-center px-5 text-sm"
                  aria-label={`${ctaFor(spotlight.item)}: ${spotlight.item.title}`}
                >
                  {ctaFor(spotlight.item)}
                </Link>
              </div>
            </div>
          </article>
        ) : null}

        <ul className="m-0 mt-4 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {rest.map(({ id, item, status, href }) => (
            <li
              key={id}
              className="card lift group relative flex flex-col overflow-hidden bg-[var(--bg)] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[var(--ring)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--line)]">
                <Image
                  src={`/projects/${id}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span
                  className={`self-start rounded-full px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${STATUS_CLASS[status]}`}
                >
                  {t(`labels.${status}`)}
                </span>
                <h3 className="m-0 mt-4 text-lg font-semibold leading-snug tracking-[-0.015em]">
                  <Link
                    href={href}
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    aria-label={`${ctaFor(item)}: ${item.title}`}
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="m-0 mt-2 line-clamp-3 text-[15px] leading-relaxed text-[var(--ink2)]">
                  {t(`cards.${id}.problem`)}
                </p>
                <p className="m-0 mt-auto pt-6 font-mono text-xs text-[var(--ink3)]">
                  <span className="sr-only">{t("fieldStack")}: </span>
                  {t(`cards.${id}.stack`)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
