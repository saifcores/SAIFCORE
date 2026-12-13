import type { ReactNode } from "react";

type Props = {
  kicker: string;
  title: string;
  titleId?: string;
  subtitle?: string;
  action?: ReactNode;
};

export function SectionHeader({
  kicker,
  title,
  titleId,
  subtitle,
  action,
}: Props) {
  return (
    <div className="mb-9 flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
      <div className="flex max-w-xl flex-col gap-3">
        <p className="section-label">{kicker}</p>
        <h2 id={titleId} className="section-heading">
          {title}
        </h2>
        {subtitle ? (
          <p className="max-w-[52ch] text-pretty text-[15px] leading-relaxed text-[var(--text-muted)]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
