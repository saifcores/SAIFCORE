import { getMessages, getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { projectCaseStudyId } from "@/seo";
import {
  getCaseStudyHref,
  hasDedicatedCaseStudyPage,
  projectKind,
  projectStatusRank,
  sortProjectsForSystems,
  sortProjectsLiveFirst,
} from "@/data/case-studies";
import { projectIllustration } from "@/data/project-illustrations";
import type { FeaturedProjectItem } from "@/types/messages";
import { CaseStudyFilter } from "./CaseStudyFilter";
import { Reveal } from "./Reveal";

type Props = {
  /** Systems page: filter, proof cards, then lab mini cards. */
  showDetail?: boolean;
};

type CardLabels = {
  outcome: string;
  readCaseStudy: string;
  readPatterns: string;
  opensInNewTab: string;
};

export async function FeaturedProjects({ showDetail = false }: Props) {
  const messages = await getMessages();
  const items = showDetail
    ? sortProjectsForSystems(messages.featuredProjects.items)
    : sortProjectsLiveFirst(messages.featuredProjects.items);
  const t = await getTranslations("featuredProjects");
  const tSystems = await getTranslations("systemsPage");
  const tCommon = await getTranslations("common");
  const labels: CardLabels = {
    outcome: t("outcomeLabel"),
    readCaseStudy: t("readCaseStudy"),
    readPatterns: t("readPatterns"),
    opensInNewTab: tCommon("opensInNewTab"),
  };

  const counts = {
    all: items.length,
    live: items.filter((item) => projectKind(item) === "live").length,
    lab: items.filter((item) => projectKind(item) === "lab").length,
    confidential: items.filter((item) => projectKind(item) === "confidential")
      .length,
  };

  const proofItems = showDetail
    ? items.filter((item) => projectKind(item) !== "lab")
    : items;
  const labItems = showDetail
    ? items.filter((item) => projectKind(item) === "lab")
    : [];

  const proofGrid = (
    <ul
      data-proof-group
      className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3"
    >
      {proofItems.map((item, i) => (
        <li
          key={item.title}
          id={`case-${projectCaseStudyId(item)}`}
          data-kind={projectKind(item)}
          className="scroll-mt-28 xl:scroll-mt-24"
        >
          <Reveal delay={i * 60} className="h-full">
            <ProofCard item={item} labels={labels} />
          </Reveal>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      id="work"
      className={showDetail ? "pb-10 pt-2 sm:pb-12" : "py-14 sm:py-16 lg:py-20"}
    >
      <div className="page-container">
        {showDetail ? (
          <CaseStudyFilter
            label={tSystems("filterLabel")}
            labels={{
              all: tSystems("filterAll"),
              live: tSystems("filterLive"),
              lab: tSystems("filterLab"),
              confidential: tSystems("filterConfidential"),
            }}
            counts={counts}
          >
            {proofGrid}
            {labItems.length > 0 ? (
              <div data-labs-group className="mt-10 sm:mt-12">
                <h2 className="m-0 font-display text-[clamp(24px,2.6vw,32px)] font-normal tracking-[-0.015em]">
                  {tSystems("labsGroup")}
                </h2>
                <ul className="m-0 mt-5 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {labItems.map((item, i) => (
                    <li
                      key={item.title}
                      id={`case-${projectCaseStudyId(item)}`}
                      data-kind="lab"
                      className="scroll-mt-28 xl:scroll-mt-24"
                    >
                      <Reveal delay={i * 40} className="h-full">
                        <LabMiniCard item={item} labels={labels} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </CaseStudyFilter>
        ) : (
          proofGrid
        )}
      </div>
    </section>
  );
}

function StatusLabel({
  item,
  title,
}: {
  item: FeaturedProjectItem;
  title?: string;
}) {
  if (!item.status) return null;
  const isLive = projectStatusRank(item.status) === 0;
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
        isLive ? "text-[var(--accent-strong)]" : "text-[var(--text-muted)]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          isLive ? "bg-[var(--accent-strong)]" : "bg-[var(--text-muted)]"
        }`}
        aria-hidden
      />
      {item.status}
    </span>
  );
}

function StackList({ stacks }: { stacks: readonly string[] }) {
  if (stacks.length === 0) return null;
  return (
    <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-4">
      {stacks.slice(0, 3).map((tech) => (
        <span
          key={tech}
          className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--text-muted)]"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function ProofCard({
  item,
  labels,
}: {
  item: FeaturedProjectItem;
  labels: CardLabels;
}) {
  const kind = projectKind(item);
  const isLive = kind === "live";
  const external = item.href.trim();
  const disclosure = item.disclosure.trim();
  const showDeepCta = hasDedicatedCaseStudyPage(item);
  const primaryMetric = item.metrics?.[0];
  const illustration = projectIllustration(projectCaseStudyId(item));

  return (
    <article
      className={`lift relative flex h-full flex-col overflow-hidden rounded-lg border bg-[var(--bg-card)] ${
        isLive || showDeepCta
          ? "border-[var(--text-primary)]"
          : "border-[var(--border-subtle)]"
      }`}
    >
      {isLive ? (
        <div
          className="absolute inset-y-0 left-0 z-10 w-[2px] bg-[var(--accent-ink)]"
          aria-hidden
        />
      ) : null}

      {illustration ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)]">
          <Image
            src={illustration}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-5">
        <StatusLabel item={item} title={disclosure || undefined} />
        <h3 className="m-0 mt-2 font-display text-[20px] font-normal leading-snug tracking-[-0.015em] text-[var(--text-primary)]">
          {item.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.problem}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-secondary)]">
            {labels.outcome}
          </span>{" "}
          {item.impact || item.solution}
        </p>
        {primaryMetric ? (
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text-secondary)]">
              {primaryMetric.value}
            </span>{" "}
            {primaryMetric.label}
          </p>
        ) : null}

        <StackList stacks={item.stacks} />

        {showDeepCta || external ? (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 border-t border-[var(--border-subtle)] pt-3">
            {showDeepCta ? (
              <Link
                href={getCaseStudyHref(item)}
                className="inline-flex min-h-10 items-center text-sm font-semibold text-[var(--text-primary)] transition hover:opacity-70"
              >
                {disclosure ? labels.readPatterns : labels.readCaseStudy}
              </Link>
            ) : null}
            {external ? (
              <a
                href={external}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.linkLabel} (${labels.opensInNewTab})`}
                className="inline-flex min-h-10 items-center text-sm font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                {item.linkLabel}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function LabMiniCard({
  item,
  labels,
}: {
  item: FeaturedProjectItem;
  labels: CardLabels;
}) {
  const external = item.href.trim();
  const showDeepCta = hasDedicatedCaseStudyPage(item);
  const illustration = projectIllustration(projectCaseStudyId(item));
  const metrics = (item.metrics ?? []).slice(0, 3);
  const stretched =
    "after:absolute after:inset-0 after:rounded-lg after:content-['']";

  return (
    <article className="lift group relative flex h-full flex-col rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--text-primary)]">
      <div className="flex items-start gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          {illustration ? (
            <Image
              src={illustration}
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <span
              className="flex h-full w-full items-center justify-center font-display text-xl text-[var(--text-secondary)]"
              aria-hidden
            >
              {item.title.charAt(0)}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="m-0 font-display text-[17px] font-normal leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
            {showDeepCta ? (
              <Link href={getCaseStudyHref(item)} className={stretched}>
                {item.title}
              </Link>
            ) : external ? (
              <a
                href={external}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.title} (${labels.opensInNewTab})`}
                className={stretched}
              >
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h3>
          <div className="mt-1">
            <StatusLabel item={item} />
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
        {item.problem}
      </p>

      {metrics.length > 0 ? (
        <dl className="m-0 mt-3 grid grid-cols-3 gap-2">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex min-w-0 flex-col-reverse">
              <dt className="truncate text-[11px] text-[var(--text-muted)]">
                {metric.label}
              </dt>
              <dd className="m-0 truncate text-sm font-semibold text-[var(--text-primary)]">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {showDeepCta && external ? (
        <a
          href={external}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.linkLabel} (${labels.opensInNewTab})`}
          className="relative z-10 mt-3 inline-flex self-start text-xs font-medium text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
        >
          {item.linkLabel}
        </a>
      ) : null}

      <StackList stacks={item.stacks} />
    </article>
  );
}
