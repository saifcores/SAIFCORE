import { getTranslations } from "next-intl/server";

export async function LedgerFlow() {
  const t = await getTranslations("ledgerFlow");
  const steps = t.raw("steps") as {
    title: string;
    detail: string;
    status: string;
    settled?: boolean;
  }[];

  return (
    <figure
      aria-label={t("aria")}
      className="min-w-0 overflow-hidden rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-card)]"
    >
      <div className="flex justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
        <span>{t("kicker")}</span>
        <span>{t("currency")}</span>
      </div>
      <div className="relative px-5 pb-2 pt-1">
        <svg
          width="24"
          height="280"
          viewBox="0 0 24 280"
          aria-hidden
          className="absolute left-5 top-1 fill-none stroke-[var(--text-primary)] stroke-[1]"
        >
          <path className="draw" d="M12 28 L12 252" />
        </svg>
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="fade-up relative grid h-[56px] grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3"
            style={{ animationDelay: `${300 + i * 200}ms` }}
          >
            <span
              aria-hidden
              className={`mx-auto h-[10px] w-[10px] rounded-full border-[1.5px] ${
                step.settled
                  ? "border-[var(--signal)] bg-[var(--signal)]"
                  : "border-[var(--text-primary)] bg-[var(--bg-elevated)]"
              }`}
            />
            <span className="flex min-w-0 flex-col">
              <span className="text-[15px] font-medium leading-snug">
                {step.title}
              </span>
              <span className="hidden truncate text-[13px] leading-snug text-[var(--text-muted)] sm:block">
                {step.detail}
              </span>
            </span>
            <span
              className={`num shrink-0 text-[11px] tracking-[0.06em] ${
                step.settled
                  ? "font-medium text-[var(--signal-ink)]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {step.status}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="border-t border-[var(--border-subtle)] px-5 py-3 font-mono text-[11px] leading-normal text-[var(--text-muted)]">
        {t("caption")}
      </figcaption>
    </figure>
  );
}
