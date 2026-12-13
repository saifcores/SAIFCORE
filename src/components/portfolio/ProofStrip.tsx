import { getTranslations } from "next-intl/server";

export async function ProofStrip() {
  const t = await getTranslations("proofStrip");
  const chips = t.raw("chips") as string[];

  return (
    <section
      aria-label={t("aria")}
      className="border-y border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-elevated)_45%,transparent)]"
    >
      <div className="page-container flex flex-col gap-8 py-10">
        <div className="grid overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-3">
          <div className="flex flex-col gap-2 bg-[var(--bg-base)] p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              {t("synapseKicker")}
            </span>
            <span className="num text-[40px] leading-tight tracking-[-0.02em]">
              {t("synapseValue")}
            </span>
            <span className="text-[15px] leading-normal">{t("synapseBody")}</span>
          </div>
          <div className="flex flex-col gap-2 bg-[var(--bg-base)] p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              {t("engKicker")}
            </span>
            <span className="font-display text-[30px] leading-snug tracking-[-0.01em]">
              {t("engTitle")}
            </span>
            <span className="text-[15px] leading-normal">{t("engBody")}</span>
          </div>
          <div className="flex flex-col gap-2 bg-[var(--bg-base)] p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              {t("mafaliaKicker")}
            </span>
            <span className="font-display text-[30px] leading-snug tracking-[-0.01em]">
              {t("mafaliaTitle")}
            </span>
            <span className="text-[15px] leading-normal">
              {t("mafaliaBody")}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
            {t("domainLabel")}
          </span>
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[13px]"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
