import type { Locale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type { Metadata } from "next";
import { ContactBridgeStrip } from "@/components/portfolio/ContactBridgeStrip";
import { Footer } from "@/components/portfolio/Footer";
import { LabCatalog } from "@/components/portfolio/LabCatalog";
import { Navbar } from "@/components/portfolio/Navbar";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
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
    namespace: "labPage",
  });
  return buildPageMetadata({
    locale,
    path: "/lab",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function LabPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("labPage");
  const tDirection = await getTranslations("architectureLab");
  const tCommon = await getTranslations("common");
  const messages = await getMessages();

  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <main
        id="main-content"
        className="flex-1 pb-28 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base xl:pb-0"
        tabIndex={-1}
      >
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-[15%] -top-[40%] h-[160%] w-[60%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
          />
          <div className="page-container relative flex flex-col gap-3 py-5 pb-4 sm:gap-4 sm:py-[clamp(24px,4vw,48px)] sm:pb-6">
            <Link
              href="/"
              className="inline-flex min-h-10 self-start items-center font-mono text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              ← {t("backToHome")}
            </Link>
            <p className="m-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t("label")}
            </p>
            <h1 className="m-0 max-w-[22ch] text-balance font-display text-[clamp(32px,4.4vw,56px)] font-normal leading-[1.06] tracking-[-0.025em]">
              {t("title")}
            </h1>
            <p className="m-0 max-w-[52ch] text-[clamp(16px,1.4vw,18px)] leading-snug text-[var(--text-muted)]">
              {t("subtitle")}
            </p>
            <p className="m-0 max-w-[52ch] text-[15px] leading-relaxed text-[var(--text-muted)]">
              {tDirection("direction")}
            </p>
          </div>
          <div className="page-container pb-8">
            <LabCatalog
              allLabel={t("all")}
              filterLabel={t("filterLabel")}
              emptyLabel={t("emptyFilter")}
              cats={messages.labPage.cats}
              items={messages.labPage.items}
              opensInNewTab={tCommon("opensInNewTab")}
            />
          </div>
        </section>
        <div className="page-container pb-16">
          <ContactBridgeStrip ns="labPage" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
