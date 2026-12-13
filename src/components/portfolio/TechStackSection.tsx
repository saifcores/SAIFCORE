"use client";

import { MotionReveal } from "@/components/portfolio/motion/MotionReveal";

type Category = { label: string; items: string[] };

type Props = {
  title: string;
  subtitle: string;
  categories: Category[];
};

export function TechStackSection({ title, subtitle, categories }: Props) {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="scroll-mt-24 border-t border-[var(--border-subtle)] xl:scroll-mt-28"
    >
      <div className="page-container section-y">
        <MotionReveal>
          <p className="section-label">{title}</p>
          <h2
            id="stack-heading"
            className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
          >
            {subtitle}
          </h2>
        </MotionReveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, ci) => (
            <MotionReveal key={cat.label} delay={ci * 60}>
              <div className="border-t border-[var(--text-primary)] pt-5">
                <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {cat.label}
                </p>
                <p className="mt-4 m-0 font-mono text-[13px] leading-relaxed">
                  {cat.items.join(" · ")}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
