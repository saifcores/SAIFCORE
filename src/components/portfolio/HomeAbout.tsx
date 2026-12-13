import Image from "next/image";
import { getTranslations } from "next-intl/server";

export async function HomeAbout() {
  const t = await getTranslations("homeAbout");

  return (
    <section
      id="about"
      className="section-y scroll-mt-24"
      aria-labelledby="home-about-heading"
    >
      <div className="page-container">
        <p className="section-label">{t("label")}</p>
        <div className="mt-12 flex flex-wrap items-start gap-[clamp(40px,6vw,96px)]">
          <div className="flex max-w-[380px] flex-1 basis-[280px] flex-col gap-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <Image
                src="/profile.png"
                alt={t("portraitAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 380px"
              />
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {t("caption")}
            </span>
          </div>
          <div className="flex min-w-0 max-w-[68ch] flex-[999_1_480px] flex-col gap-6">
            <h2
              id="home-about-heading"
              className="m-0 text-balance font-display text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.02em]"
            >
              {t("title")}
            </h2>
            <p className="m-0 text-lg leading-relaxed">{t("p1")}</p>
            <p className="m-0 text-lg leading-relaxed">{t("p2")}</p>
            <blockquote className="m-0 border-t border-[var(--text-primary)] pt-7 font-display text-[clamp(24px,2.6vw,32px)] font-light italic leading-snug tracking-[-0.01em]">
              {t("quote")}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
