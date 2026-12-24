import {
  Compass,
  Landmark,
  Network,
  Store,
  Wallet,
  Database,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionIntro } from "./SectionIntro";

type ExpertiseItem = {
  code: string;
  title: string;
  body: string;
  points: string[];
};

/** Same order as `homeExpertise.items` (E.01 → E.06). */
const EXPERTISE_ICONS: LucideIcon[] = [
  Wallet,
  Landmark,
  Network,
  Store,
  Database,
  Compass,
];

export async function ExpertiseGrid() {
  const [t, tLanding] = await Promise.all([
    getTranslations("homeExpertise"),
    getTranslations("landing"),
  ]);
  const items = t.raw("items") as ExpertiseItem[];

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="section-alt scroll-mt-24"
    >
      <div className="page-container section-y">
        <SectionIntro
          id="expertise-heading"
          label={tLanding("expertiseLabel")}
          title={t("title")}
          subtitle={tLanding("expertiseSubtitle")}
          align="center"
        />
        <ul className="m-0 mt-14 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = EXPERTISE_ICONS[i] ?? Compass;
            return (
              <li
                key={item.code}
                className="card lift flex flex-col bg-[var(--bg)] p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="icon-tile">
                    <Icon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="num text-xs text-[var(--ink3)]">
                    {item.code}
                  </span>
                </div>
                <h3 className="m-0 mt-6 text-lg font-semibold leading-snug tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="m-0 mt-2 text-[15px] leading-relaxed text-[var(--ink2)]">
                  {item.body}
                </p>
                <ul className="m-0 mt-6 flex list-none flex-wrap gap-1.5 p-0">
                  {item.points.map((point) => (
                    <li key={point} className="tag">
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex justify-center">
          <Link
            href="/expertise"
            className="btn-outline inline-flex h-11 items-center px-5 text-sm"
          >
            {t("viewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
