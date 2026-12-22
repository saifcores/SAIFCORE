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

type Props = {
  items: FeaturedProjectItem[];
};

const STATUS_CLASS: Record<WorkStatus, string> = {
  confidential: "work-label-client",
  live: "work-label-product",
  lab: "work-label-lab",
  inProgress: "work-label-concept",
};

export async function SelectedWork({ items }: Props) {
  const t = await getTranslations("selectedWork");
  const tFeatured = await getTranslations("featuredProjects");

  const byId = new Map(items.map((item) => [item.id, item]));
  const cards = HOME_WORK_IDS.flatMap((id) => {
    const item = byId.get(id);
    return item ? [{ id, item }] : [];
  });

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)]"
      aria-labelledby="selected-work-heading"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <h2
          id="selected-work-heading"
          className="m-0 mt-6 max-w-[18ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
        >
          {t("title")}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {cards.map(({ id, item }) => (
            <WorkCard
              key={id}
              id={id}
              title={item.title}
              href={getCaseStudyHref(item)}
              status={WORK_CATALOG[id]?.status ?? "lab"}
              cta={
                item.disclosure.trim()
                  ? tFeatured("readPatterns")
                  : tFeatured("readCaseStudy")
              }
              t={t}
            />
          ))}
        </div>
        <Link
          href="/systems"
          className="link-more mt-8 inline-flex min-h-11"
          data-arrow
        >
          {tFeatured("viewAll")}
        </Link>
      </div>
    </section>
  );
}

type WorkCardProps = {
  id: HomeWorkId;
  title: string;
  href: string;
  status: WorkStatus;
  cta: string;
  t: Awaited<ReturnType<typeof getTranslations<"selectedWork">>>;
};

function WorkCard({ id, title, href, status, cta, t }: WorkCardProps) {
  const fields = [
    { label: t("fieldProblem"), value: t(`cards.${id}.problem`) },
    { label: t("fieldRole"), value: t(`cards.${id}.role`) },
    { label: t("fieldResult"), value: t(`cards.${id}.result`) },
  ];

  return (
    <article className="flex h-full flex-col gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 text-[var(--text-primary)]">
      <span
        className={`self-start rounded px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${STATUS_CLASS[status]}`}
      >
        {t(`labels.${status}`)}
      </span>
      <h3 className="m-0 font-display text-[28px] font-normal leading-tight tracking-[-0.01em]">
        {title}
      </h3>
      <dl className="m-0 grid gap-3">
        {fields.map((field) => (
          <div key={field.label}>
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              {field.label}
            </dt>
            <dd className="m-0 mt-1 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <p className="m-0 font-mono text-xs text-[var(--text-muted)]">
          <span className="sr-only">{t("fieldStack")}: </span>
          {t(`cards.${id}.stack`)}
        </p>
        <Link
          href={href}
          className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-medium text-[var(--text-primary)] underline-offset-4 hover:underline"
          aria-label={`${cta}: ${title}`}
        >
          {cta} →
        </Link>
      </div>
    </article>
  );
}
