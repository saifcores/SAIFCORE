import { getLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { Reveal } from "./Reveal";

type Namespace =
  | "articlesPage"
  | "insights"
  | "systemsPage"
  | "experiencePage"
  | "aboutPage"
  | "certificationsPage"
  | "expertisePage"
  | "labPage"
  | "caseStudyEcom360"
  | "caseStudyPaymentDisasterLab"
  | "caseStudyDoubleEntryLedger";

type Props = {
  ns: Namespace;
};

const PROJECT_NAMESPACES = new Set<Namespace>([
  "systemsPage",
  "expertisePage",
  "labPage",
  "insights",
  "articlesPage",
  "caseStudyEcom360",
  "caseStudyPaymentDisasterLab",
  "caseStudyDoubleEntryLedger",
]);

export async function ContactBridgeStrip({ ns }: Props) {
  const t = await getTranslations(ns);
  const locale = await getLocale();
  const contactPath = getPathname({
    href: "/contact",
    locale: locale === "fr" ? "fr" : "en",
  });
  const intent = PROJECT_NAMESPACES.has(ns)
    ? "freelance"
    : ns === "experiencePage" || ns === "aboutPage"
      ? "hiring"
      : null;
  const href = intent ? `${contactPath}?intent=${intent}` : contactPath;

  return (
    <section
      className="border-t border-[var(--text-primary)] py-10"
      aria-labelledby={`contact-bridge-${ns}`}
    >
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[52ch]">
            <h2
              id={`contact-bridge-${ns}`}
              className="m-0 text-balance font-display text-[clamp(24px,2.6vw,34px)] font-normal leading-snug tracking-[-0.015em]"
            >
              {t("endCtaTitle")}
            </h2>
            <p className="mt-3 m-0 text-[15px] leading-relaxed text-[var(--text-muted)]">
              {t("endCtaSubtitle")}
            </p>
          </div>
          <a
            href={href}
            className="btn-primary inline-flex h-[52px] w-full shrink-0 items-center justify-center px-[22px] text-base sm:w-auto"
          >
            {t("endCtaButton")}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
