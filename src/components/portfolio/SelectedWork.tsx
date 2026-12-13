"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  getCaseStudyHref,
  projectKind,
  type ProjectKind,
} from "@/data/case-studies";
import {
  HOME_WORK_IDS,
  WORK_CATALOG,
  WORK_SECTORS,
  type WorkLabel,
  type WorkSector,
} from "@/data/work-catalog";
import type { FeaturedProjectItem } from "@/types/messages";

type Props = {
  items: FeaturedProjectItem[];
};

const LABEL_CLASS: Record<WorkLabel, string> = {
  client: "work-label-client",
  product: "work-label-product",
  case: "work-label-case",
  concept: "work-label-concept",
  lab: "work-label-lab",
};

function kindToLabel(kind: ProjectKind, catalog?: WorkLabel): WorkLabel {
  if (catalog) return catalog;
  if (kind === "confidential") return "client";
  if (kind === "live") return "product";
  return "case";
}

export function SelectedWork({ items }: Props) {
  const t = useTranslations("selectedWork");
  const tFeatured = useTranslations("featuredProjects");
  const [filter, setFilter] = useState<"all" | WorkSector>("all");

  const catalog = useMemo(() => {
    const byId = new Map(items.map((item) => [item.id, item]));
    return HOME_WORK_IDS.map((id) => byId.get(id)).filter(
      (item): item is FeaturedProjectItem => item != null,
    );
  }, [items]);

  const visible = catalog.filter((item) => {
    if (filter === "all") return true;
    return WORK_CATALOG[item.id]?.sector === filter;
  });

  const presentSectors = useMemo(() => {
    const sectors = new Set<WorkSector>();
    for (const item of catalog) {
      const sector = WORK_CATALOG[item.id]?.sector;
      if (sector) sectors.add(sector);
    }
    return WORK_SECTORS.filter((id) => sectors.has(id));
  }, [catalog]);

  const filters: { id: "all" | WorkSector; label: string }[] = [
    { id: "all", label: t("filterAll") },
    ...presentSectors.map((id) => ({
      id,
      label: t(`filter.${id}` as "filter.fintech"),
    })),
  ];

  return (
    <section
      id="work"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)]"
      aria-labelledby="selected-work-heading"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2
            id="selected-work-heading"
            className="m-0 max-w-[18ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
          >
            {t("title")}
          </h2>
          <div
            role="group"
            aria-label={t("filterAria")}
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const selected = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(f.id)}
                  className={`h-11 rounded-full px-3.5 font-mono text-xs tracking-[0.04em] ${
                    selected
                      ? "border border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-base)]"
                      : "border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
        {visible.length === 0 ? (
          <p className="mt-10 m-0 text-[15px] text-[var(--text-muted)]">
            {t("emptyFilter")}
          </p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((item) => {
              const meta = WORK_CATALOG[item.id];
              const kind = projectKind(item);
              const label = kindToLabel(kind, meta?.label);
              const href = getCaseStudyHref(item);
              return (
                <article key={item.id} className="h-full">
                  <Link
                    href={href}
                    className="lift flex min-h-[340px] h-full flex-col gap-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 text-[var(--text-primary)] no-underline"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em] ${LABEL_CLASS[label]}`}
                      >
                        {t(`labels.${label}` as "labels.product")}
                      </span>
                      <span className="text-right font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                        {t(
                          `sectors.${meta?.sector ?? "fintech"}` as "sectors.fintech",
                        )}
                      </span>
                    </div>
                    <h3 className="m-0 mt-2.5 font-display text-[28px] font-normal leading-tight tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="m-0 line-clamp-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
                      {item.impact}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {item.market}
                      </span>
                      <span className="inline-flex min-h-11 items-center whitespace-nowrap text-[15px] font-medium">
                        {tFeatured("readCaseStudy")} →
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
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
