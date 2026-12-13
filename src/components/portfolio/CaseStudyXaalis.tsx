import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { DOUBLE_ENTRY_LEDGER_CASE_STUDY_PATH } from "@/data/case-studies";
import { NextCaseStudyLink } from "./NextCaseStudyLink";
import { XAALIS_CASE_STUDY_ID } from "@/data/case-studies";

export async function CaseStudyXaalis() {
  const t = await getTranslations("caseStudyXaalis");
  const toc = t.raw("toc") as Record<string, string>;
  const sources = t.raw("sources") as { code: string; body: string }[];
  const decisions = t.raw("decisions") as {
    title: string;
    decision: string;
    why: string;
    tradeoff: string;
  }[];
  const stages = t.raw("stages") as { code: string; body: string }[];
  const rows = t.raw("rows") as {
    entry: string;
    account: string;
    debit: string;
    credit: string;
  }[];
  const totals = t.raw("totals") as { debit: string; credit: string };
  const stacks = t.raw("stacks") as string[];

  const tocItems = [
    ["context", toc.context],
    ["constraint", toc.constraint],
    ["decisions", toc.decisions],
    ["architecture", toc.architecture],
    ["outcome", toc.outcome],
    ["stack", toc.stack],
    ["differently", toc.differently],
  ] as const;

  return (
    <>
      <header className="page-container flex flex-col gap-7 pb-[clamp(48px,6vw,72px)] pt-[clamp(40px,6vw,80px)]">
        <Link
          href="/systems"
          className="inline-flex min-h-11 self-start items-center font-mono text-[13px]"
        >
          ← {t("backToWork")}
        </Link>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="work-label-lab rounded px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.08em]">
            {t("kind")}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
            {t("eyebrow")}
          </span>
        </div>
        <h1 className="m-0 font-display text-[clamp(56px,9vw,120px)] font-normal leading-[0.95] tracking-[-0.035em]">
          {t("title")}
        </h1>
        <p className="m-0 max-w-[34ch] text-balance font-display text-[clamp(22px,2.4vw,30px)] font-light leading-snug tracking-[-0.01em]">
          {t("subtitle")}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-px bg-[var(--border-subtle)] sm:grid-cols-4">
          {(
            [
              ["roleLabel", "role"],
              ["periodLabel", "period"],
              ["statusLabel", "status"],
              ["currencyLabel", "currency"],
            ] as const
          ).map(([labelKey, valueKey]) => (
            <div
              key={labelKey}
              className="flex flex-col gap-1 bg-[var(--bg-base)] py-4 pr-4"
            >
              <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {t(labelKey)}
              </dt>
              <dd
                className={`m-0 ${valueKey === "currency" ? "num text-sm" : "text-[15px]"}`}
              >
                {t(valueKey)}
              </dd>
            </div>
          ))}
        </dl>
        <nav aria-label={t("tocLabel")} className="lg:hidden">
          <p className="m-0 mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {t("tocLabel")}
          </p>
          <ol className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
            {tocItems.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center text-[15px] text-[var(--text-muted)] hover:text-[var(--accent-ink)]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <div className="page-container flex flex-wrap items-start gap-[clamp(40px,6vw,96px)] pb-20">
        <aside
          className="sticky top-[104px] hidden max-w-[240px] flex-1 basis-[200px] lg:block"
          aria-label={t("tocLabel")}
        >
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {t("tocLabel")}
          </p>
          <ol className="m-0 list-none border-l border-[var(--border-subtle)] p-0 text-[15px]">
            {tocItems.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block py-2 pl-4 text-[var(--text-muted)] no-underline hover:text-[var(--text-primary)]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="min-w-0 max-w-[760px] flex-[999_1_600px]">
          <section id="context" className="flex flex-col gap-5 pb-16 pt-2">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("contextLabel")}
            </span>
            <p className="m-0 text-lg leading-relaxed">{t("contextP1")}</p>
            <p className="m-0 text-lg leading-relaxed">{t("contextP2")}</p>
          </section>

          <section
            id="constraint"
            className="flex flex-col gap-5 border-t border-[var(--border-subtle)] py-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("constraintLabel")}
            </span>
            <h2 className="m-0 text-balance font-display text-[clamp(28px,3vw,38px)] font-normal leading-tight tracking-[-0.015em]">
              {t("constraintTitle")}
            </h2>
            <p className="m-0 text-lg leading-relaxed">{t("constraintBody")}</p>
            <ul className="m-0 list-none border-t border-[var(--text-primary)] p-0">
              {sources.map((source) => (
                <li
                  key={source.code}
                  className="grid grid-cols-[56px_minmax(0,1fr)] gap-3 border-b border-[var(--border-subtle)] py-4"
                >
                  <span className="num pt-0.5 text-[13px] text-[var(--accent-ink)]">
                    {source.code}
                  </span>
                  <span>{source.body}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 text-lg leading-relaxed">
              {t("constraintClose")}
            </p>
          </section>

          <section
            id="decisions"
            className="flex flex-col gap-6 border-t border-[var(--border-subtle)] py-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("decisionsLabel")}
            </span>
            <h2 className="m-0 text-balance font-display text-[clamp(28px,3vw,38px)] font-normal leading-tight tracking-[-0.015em]">
              {t("decisionsTitle")}
            </h2>
            {decisions.map((d) => (
              <div
                key={d.title}
                className="overflow-hidden rounded-lg border border-[var(--border-subtle)]"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-4">
                  <span className="font-mono text-[17px] font-medium leading-snug">
                    {d.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-[var(--signal-ink)]">
                    {t("accepted")}
                  </span>
                </div>
                <dl className="m-0 flex flex-col px-5 py-2 text-base leading-relaxed">
                  {(
                    [
                      ["decisionWord", d.decision],
                      ["whyWord", d.why],
                      ["tradeoffWord", d.tradeoff],
                    ] as const
                  ).map(([word, body], i) => (
                    <div
                      key={word}
                      className={`flex flex-wrap gap-x-4 gap-y-1 py-3 ${
                        i > 0 ? "border-t border-[var(--border-subtle)]" : ""
                      }`}
                    >
                      <dt className="w-24 pt-0.5 font-mono text-xs text-[var(--text-muted)]">
                        {t(word)}
                      </dt>
                      <dd className="m-0 min-w-0 flex-1 basis-[260px]">
                        {body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </section>

          <section
            id="architecture"
            className="flex flex-col gap-6 border-t border-[var(--border-subtle)] py-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("architectureLabel")}
            </span>
            <h2 className="m-0 text-balance font-display text-[clamp(28px,3vw,38px)] font-normal leading-tight tracking-[-0.015em]">
              {t("architectureTitle")}
            </h2>
            <figure className="m-0 flex flex-col gap-4 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6">
              <div className="flex flex-wrap items-stretch gap-2">
                {stages.map((stage, i) => (
                  <span key={stage.code} className="flex items-stretch gap-2">
                    {i > 0 ? (
                      <span
                        aria-hidden
                        className="flex items-center font-mono text-[var(--text-muted)]"
                      >
                        →
                      </span>
                    ) : null}
                    <div
                      className={`flex min-w-[120px] flex-1 flex-col gap-1.5 rounded-[6px] bg-[var(--bg-card)] p-3.5 ${
                        stage.code === "POST"
                          ? "border-[1.5px] border-[var(--accent)]"
                          : "border border-[var(--text-primary)]"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] ${
                          stage.code === "POST"
                            ? "text-[var(--accent-ink)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {stage.code}
                      </span>
                      <span className="text-[15px] font-medium leading-snug">
                        {stage.body}
                      </span>
                    </div>
                  </span>
                ))}
              </div>
              <figcaption className="font-mono text-xs leading-normal text-[var(--text-muted)]">
                {t("archCaption")}
              </figcaption>
            </figure>
            <p className="m-0">{t("tableIntro")}</p>
            <div className="overflow-x-auto rounded-lg">
              <table className="min-w-[560px] w-full border-collapse overflow-hidden rounded-lg border border-[var(--border-subtle)] text-[15px]">
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="bg-[var(--bg-elevated)] px-3.5 py-3 text-left font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)]"
                    >
                      {t("colEntry")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[var(--bg-elevated)] px-3.5 py-3 text-left font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)]"
                    >
                      {t("colAccount")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[var(--bg-elevated)] px-3.5 py-3 text-right font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)]"
                    >
                      {t("colDebit")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[var(--bg-elevated)] px-3.5 py-3 text-right font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)]"
                    >
                      {t("colCredit")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={`${row.entry}-${row.account}`}>
                      <td className="num border-t border-[var(--border-subtle)] px-3.5 py-3 text-[13px] text-[var(--text-muted)]">
                        {row.entry}
                      </td>
                      <th
                        scope="row"
                        className="border-t border-[var(--border-subtle)] px-3.5 py-3 text-left font-normal"
                      >
                        {row.account}
                      </th>
                      <td className="num border-t border-[var(--border-subtle)] px-3.5 py-3 text-right">
                        {row.debit}
                      </td>
                      <td className="num border-t border-[var(--border-subtle)] px-3.5 py-3 text-right">
                        {row.credit}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td className="border-t border-[var(--text-primary)] bg-[var(--bg-elevated)] px-3.5 py-3" />
                    <th
                      scope="row"
                      className="border-t border-[var(--text-primary)] bg-[var(--bg-elevated)] px-3.5 py-3 text-left font-mono text-xs font-medium tracking-[0.06em] text-[var(--signal-ink)]"
                    >
                      {t("balanced")}
                    </th>
                    <td className="num border-t border-[var(--text-primary)] bg-[var(--bg-elevated)] px-3.5 py-3 text-right font-medium">
                      {totals.debit}
                    </td>
                    <td className="num border-t border-[var(--text-primary)] bg-[var(--bg-elevated)] px-3.5 py-3 text-right font-medium">
                      {totals.credit}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="m-0 font-mono text-xs text-[var(--text-muted)]">
              {t("tableNote")}
            </p>
          </section>

          <section
            id="outcome"
            className="flex flex-col gap-5 border-t border-[var(--border-subtle)] py-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("outcomeLabel")}
            </span>
            <p className="m-0 max-w-[60ch] text-lg leading-relaxed">
              {t("outcomeNote")}
            </p>
            <Link
              href={DOUBLE_ENTRY_LEDGER_CASE_STUDY_PATH}
              className="link-more"
            >
              {t("ledgerLink")}
            </Link>
          </section>

          <section
            id="stack"
            className="flex flex-col gap-5 border-t border-[var(--border-subtle)] py-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("stackLabel")}
            </span>
            <div className="flex flex-wrap gap-2">
              {stacks.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[13px]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section
            id="differently"
            className="flex flex-col gap-5 border-t border-[var(--border-subtle)] py-16"
          >
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("differentlyLabel")}
            </span>
            <p className="m-0 max-w-[60ch] text-lg leading-relaxed">
              {t("differently")}
            </p>
            <NextCaseStudyLink currentId={XAALIS_CASE_STUDY_ID} />
          </section>
        </article>
      </div>
    </>
  );
}
