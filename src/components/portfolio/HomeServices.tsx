import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getManarixSolutionsUrl } from "@/site";

export async function HomeServices() {
  const t = await getTranslations("homeServices");
  const tCommon = await getTranslations("common");
  const solutionsUrl = getManarixSolutionsUrl();
  const items = t.raw("items") as {
    code: string;
    title: string;
    body: string;
    price: string;
  }[];

  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-[var(--border-subtle)]"
      aria-labelledby="home-services-heading"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <h2
          id="home-services-heading"
          className="mt-6 max-w-[22ch] text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
        >
          {t("title")}
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.code}
              href="/services"
              className="lift flex flex-col gap-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 text-[var(--text-primary)] no-underline"
            >
              <span className="num text-xs text-[var(--text-muted)]">
                {item.code}
              </span>
              <h3 className="m-0 font-display text-[26px] font-normal leading-snug">
                {item.title}
              </h3>
              <p className="m-0 text-base leading-snug text-[var(--text-muted)]">
                {item.body}
              </p>
              <span className="mt-auto border-t border-[var(--border-subtle)] pt-4 font-mono text-xs text-[var(--text-muted)]">
                {item.price}
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap justify-between gap-3 text-base">
          {solutionsUrl ? (
            <span>
              {t("company")}{" "}
              <a
                href={solutionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("companyCta")} (${tCommon("opensInNewTab")})`}
                className="font-medium underline-offset-4 hover:underline"
              >
                {t("companyCta")}
              </a>
            </span>
          ) : null}
          <Link href="/services" className="link-more" data-arrow>
            {t("allServices")}
          </Link>
        </div>
      </div>
    </section>
  );
}
