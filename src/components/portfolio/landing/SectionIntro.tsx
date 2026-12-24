import type { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  action?: ReactNode;
};

export function SectionIntro({
  id,
  label,
  title,
  subtitle,
  align = "start",
  action,
}: Props) {
  const isCentered = align === "center";

  return (
    <div
      className={
        isCentered
          ? "mx-auto flex max-w-3xl flex-col items-center text-center"
          : "flex flex-wrap items-end justify-between gap-x-10 gap-y-6"
      }
    >
      <div className={isCentered ? "flex flex-col items-center" : "max-w-3xl"}>
        <p className="section-label m-0">{label}</p>
        <h2 id={id} className="section-heading m-0 mt-4">
          {title}
        </h2>
        {subtitle ? (
          <p className="m-0 mt-4 max-w-[60ch] text-pretty text-[17px] leading-relaxed text-[var(--ink2)]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
