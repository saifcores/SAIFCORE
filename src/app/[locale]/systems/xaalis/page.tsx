import type { Locale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type { Metadata } from "next";
import { CaseStudyXaalis } from "@/components/portfolio/CaseStudyXaalis";
import { ContactBridgeStrip } from "@/components/portfolio/ContactBridgeStrip";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { routing } from "@/i18n/routing";
import { buildCaseStudyPageGraph, buildPageMetadata } from "@/seo";
import { XAALIS_CASE_STUDY_PATH } from "@/data/case-studies";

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
    namespace: "caseStudyXaalis",
  });
  return buildPageMetadata({
    locale,
    path: XAALIS_CASE_STUDY_PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function XaalisCaseStudyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("caseStudyXaalis");
  const tCommon = await getTranslations("common");
  const tSystems = await getTranslations("systemsPage");
  const messages = await getMessages();
  const stacks = [...messages.caseStudyXaalis.stacks];

  const pageJsonLd = buildCaseStudyPageGraph({
    locale,
    path: XAALIS_CASE_STUDY_PATH,
    pageName: t("metaTitle"),
    pageDescription: t("metaDescription"),
    workName: t("title"),
    workDescription: t("subtitle"),
    keywords: stacks,
    breadcrumb: [
      { name: tCommon("home"), path: "/" },
      { name: tSystems("title"), path: "/systems" },
      { name: t("title"), path: XAALIS_CASE_STUDY_PATH },
    ],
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
        <CaseStudyXaalis />
        <div className="page-container pb-16">
          <ContactBridgeStrip ns="systemsPage" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
