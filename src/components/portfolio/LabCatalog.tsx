"use client";

import { useMemo, useState } from "react";

type LabItem = {
  cat: string;
  type: string;
  title: string;
  description: string;
  href: string;
  cta: string;
};

type Props = {
  allLabel: string;
  filterLabel: string;
  emptyLabel: string;
  cats: readonly string[];
  items: readonly LabItem[];
  opensInNewTab: string;
};

export function LabCatalog({
  allLabel,
  filterLabel,
  emptyLabel,
  cats,
  items,
  opensInNewTab,
}: Props) {
  const [cat, setCat] = useState("all");
  const visible = useMemo(
    () => (cat === "all" ? items : items.filter((item) => item.cat === cat)),
    [cat, items],
  );

  const tabs = [
    { id: "all", label: allLabel, count: items.length },
    ...cats
      .map((c) => ({
        id: c,
        label: c,
        count: items.filter((item) => item.cat === c).length,
      }))
      .filter((tab) => tab.count > 0),
  ];

  return (
    <>
      <div
        role="tablist"
        aria-label={filterLabel}
        className="mb-8 flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const selected = cat === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setCat(tab.id)}
              className={`h-11 rounded-full px-3.5 font-mono text-xs tracking-[0.04em] ${
                selected
                  ? "border border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-base)]"
                  : "border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
              <span className="num ml-1.5">{tab.count}</span>
            </button>
          );
        })}
      </div>
      {visible.length === 0 ? (
        <p className="m-0 text-[15px] text-[var(--text-muted)]">{emptyLabel}</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <a
              key={`${item.cat}-${item.title}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.cta}: ${item.title} (${opensInNewTab})`}
              className="lift flex min-h-[220px] flex-col gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 text-[var(--text-primary)] no-underline"
            >
              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                <span>{item.cat}</span>
                <span>{item.type}</span>
              </div>
              <h3 className="m-0 font-display text-[22px] font-normal leading-snug tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="m-0 text-pretty text-[15px] leading-relaxed text-[var(--text-muted)]">
                {item.description}
              </p>
              <span className="mt-auto border-t border-[var(--border-subtle)] pt-4 text-[15px] font-medium">
                {item.cta} ↗
              </span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}
