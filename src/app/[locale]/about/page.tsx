import type { Locale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type { Metadata } from "next";
import { About } from "@/components/portfolio/About";
import { ContactBridgeStrip } from "@/components/portfolio/ContactBridgeStrip";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildPageMetadata, buildProfilePageGraph } from "@/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "aboutPage",
  });
  return buildPageMetadata({
    locale,
    path: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("aboutPage");
  const tAbout = await getTranslations("about");
  const tSpec = await getTranslations("aboutSpec");
  const tCommon = await getTranslations("common");
  const tMeta = await getTranslations("meta");
  const tStack = await getTranslations("techStack");
  const messages = await getMessages();

  const pageJsonLd = buildProfilePageGraph({
    locale,
    path: "/about",
    pageName: t("metaTitle"),
    pageDescription: t("metaDescription"),
    jobTitle: tMeta("jsonLdJobTitle"),
    personDescription: tMeta("jsonLdDescription"),
    breadcrumb: [
      { name: tCommon("home"), path: "/" },
      { name: t("title"), path: "/about" },
    ],
    personExtras: {
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Université numérique Cheikh Hamidou KANE (UN-CHK)",
      },
      knowsLanguage: [
        {
          "@type": "Language",
          name: tMeta("langFrench"),
          alternateName: "fr",
        },
        {
          "@type": "Language",
          name: tMeta("langEnglish"),
          alternateName: "en",
        },
      ],
      knowsAbout: [...messages.meta.knowsAbout],
      hasOccupation: messages.experience.items.map((item) => ({
        "@type": "Occupation",
        name: item.role,
        occupationalCategory: item.client || item.company,
        description: item.summary,
      })),
    },
  });

  return (
    <div className="flex min-h-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <Navbar />
      <main
        id="main-content"
        className="flex-1 pb-28 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base xl:pb-0"
        tabIndex={-1}
      >
        <About />
        <section className="border-t border-[var(--border-subtle)] py-10 sm:py-12">
          <div className="page-container flex flex-col gap-6 border-t border-[var(--text-primary)] pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 max-w-[52ch]">
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {t("experienceBridgeTitle")}
              </p>
              <h2 className="mt-3 m-0 max-w-xl font-display text-pretty text-[clamp(24px,2.6vw,32px)] font-normal tracking-[-0.015em]">
                {t("experienceBridgeHeading")}
              </h2>
              <p className="mt-2 m-0 max-w-lg text-[15px] leading-relaxed text-[var(--text-muted)]">
                {t("experienceBridgeBody")}
              </p>
            </div>
            <Link
              href="/experience"
              className="btn-outline inline-flex h-[52px] shrink-0 items-center justify-center gap-2 px-[22px] text-base font-medium"
            >
              {t("experienceBridgeCta")} →
            </Link>
          </div>
        </section>
        <section className="border-t border-[var(--border-subtle)] py-10 sm:py-12">
          <div className="page-container flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 max-w-[52ch]">
              <p className="m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                {tStack("title")}
              </p>
              <p className="mt-3 m-0 text-[15px] leading-relaxed text-[var(--text-primary)]">
                {tSpec("stackValue")}
              </p>
            </div>
            <Link
              href="/experience"
              className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
            >
              {tAbout("stackLink")} →
            </Link>
          </div>
        </section>

        <div className="page-container pb-16">
          <ContactBridgeStrip ns="aboutPage" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
