import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

/** Home teaser shows the three core pillars; full set lives on /expertise. */
const HOME_PILLAR_COUNT = 3;

const ICONS = [
  "M4 12h24l-5-5M32 24H8l5 5",
  "M4 13 18 5l14 8M6 13h24M9 16v11M15 16v11M21 16v11M27 16v11M4 31h28",
  "M8 9m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M28 9m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M18 28m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M12 9h12M10 12.5l6 12M26 12.5l-6 12",
  "M9 4h18v28l-3-2-3 2-3-2-3 2-3-2-3 2zM13 11h10M13 16h10M13 21h6",
  "M4 8l9-3 10 3 9-3v23l-9 3-10-3-9 3zM13 5v23M23 8v23",
  "M7 4h15l6 6v12M7 4v28h12M11 12h9M11 17h7",
];

export async function HomeExpertiseGrid() {
  const t = await getTranslations("homeExpertise");
  const items = (
    t.raw("items") as {
      code: string;
      title: string;
      body: string;
      points: string[];
    }[]
  ).slice(0, HOME_PILLAR_COUNT);

  return (
    <section
      id="expertise"
      className="scroll-mt-24 border-t border-[var(--border-subtle)]"
      aria-labelledby="home-expertise-heading"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <h2
          id="home-expertise-heading"
          className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
        >
          {t("title")}
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <article
              key={item.code}
              className="lift flex flex-col gap-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7"
            >
              <div className="flex items-start justify-between">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  aria-hidden
                  className="fill-none stroke-[var(--text-primary)] stroke-[1.25]"
                >
                  <path
                    d={ICONS[i] ?? ICONS[0]}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {item.code}
                </span>
              </div>
              <h3 className="m-0 font-display text-2xl font-normal leading-snug">
                {item.title}
              </h3>
              <p className="m-0 text-base leading-snug text-[var(--text-muted)]">
                {item.body}
              </p>
              <ul className="m-0 list-none p-0 text-[15px]">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="border-t border-[var(--border-subtle)] py-2.5"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Link href="/expertise" className="link-more mt-8 inline-flex min-h-11">
          {t("viewAll")}
        </Link>
      </div>
    </section>
  );
}
