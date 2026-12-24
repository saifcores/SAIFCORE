import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type { Locale } from "next-intl";
import { Footer } from "@/components/portfolio/Footer";
import { HomeContact } from "@/components/portfolio/HomeContact";
import { Navbar } from "@/components/portfolio/Navbar";
import { ApproachBento } from "@/components/portfolio/landing/ApproachBento";
import { CtaBand } from "@/components/portfolio/landing/CtaBand";
import { EmployerStrip } from "@/components/portfolio/landing/EmployerStrip";
import { ExperienceGrid } from "@/components/portfolio/landing/ExperienceGrid";
import { ExpertiseGrid } from "@/components/portfolio/landing/ExpertiseGrid";
import { JournalGrid } from "@/components/portfolio/landing/JournalGrid";
import { LandingHero } from "@/components/portfolio/landing/LandingHero";
import { WorkShowcase } from "@/components/portfolio/landing/WorkShowcase";
import { fetchRecentArticles } from "@/blog/recent-articles";
import {
  buildArticleItemListJsonLd,
  buildExternalItemListJsonLd,
  buildJsonLdGraph,
  getLocaleHomeUrl,
  getLocalePageUrl,
} from "@/seo";
import { getCaseStudyHref } from "@/data/case-studies";
import {
  getContactEmail,
  getProfileDisplayName,
  getProfileLocation,
  getSiteUrl,
  getSocialLinks,
} from "@/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations({
    locale: locale as Locale,
    namespace: "meta",
  });
  const tInsights = await getTranslations("insights");
  const tFeatured = await getTranslations("featuredProjects");
  const contentLoc = locale === "fr" ? "fr" : "en";

  const messages = await getMessages();

  const siteUrl = getSiteUrl();
  const sameAs = getSocialLinks();
  const loc = getProfileLocation();
  const contactEmail = getContactEmail();
  const homeUrl = getLocaleHomeUrl(locale);
  const personId = `${homeUrl}#person`;

  const jsonLdPerson: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: getProfileDisplayName(),
    alternateName: "SAIFCORE",
    jobTitle: t("jsonLdJobTitle"),
    description: t("jsonLdDescription"),
    url: siteUrl,
    image: new URL("/profile.png", `${siteUrl}/`).toString(),
    knowsLanguage: [
      { "@type": "Language", name: t("langFrench"), alternateName: "fr" },
      { "@type": "Language", name: t("langEnglish"), alternateName: "en" },
    ],
    knowsAbout: [...messages.meta.knowsAbout],
    address: {
      "@type": "PostalAddress",
      addressLocality: loc.city,
      addressCountry: loc.countryCode,
    },
    worksFor: {
      "@type": "Organization",
      name: "Synapse Groupe",
    },
  };

  const jsonLdWebPage = {
    "@type": "WebPage",
    "@id": `${homeUrl}#webpage`,
    url: homeUrl,
    name: t("ogTitle"),
    description: t("description"),
    inLanguage: locale === "fr" ? "fr-FR" : "en-US",
    isPartOf: { "@id": `${homeUrl}#website` },
    about: { "@id": personId },
    mainEntity: { "@id": personId },
  };

  if (sameAs.length > 0) {
    jsonLdPerson.sameAs = sameAs;
  }

  if (contactEmail) {
    jsonLdPerson.email = contactEmail;
  }

  const latestArticles = await fetchRecentArticles(contentLoc, 3);
  const insightsItemListJsonLd = latestArticles.some(
    (article) => article.external,
  )
    ? buildExternalItemListJsonLd({
        name: tInsights("title"),
        items: latestArticles.map((article) => ({
          name: article.title,
          url: article.href,
        })),
      })
    : buildArticleItemListJsonLd(locale, {
        name: tInsights("title"),
        items: latestArticles.map((article) => ({
          name: article.title,
          slug: article.slug,
        })),
      });

  const graphNodes: Record<string, unknown>[] = [jsonLdPerson, jsonLdWebPage];

  if (
    insightsItemListJsonLd.itemListElement &&
    Array.isArray(insightsItemListJsonLd.itemListElement) &&
    insightsItemListJsonLd.itemListElement.length > 0
  ) {
    graphNodes.push(insightsItemListJsonLd);
  }

  const systemsUrl = getLocalePageUrl(locale, "/systems");
  const caseStudiesItemListJsonLd = buildExternalItemListJsonLd({
    name: tFeatured("heading"),
    items: messages.featuredProjects.items.map((item) => {
      const href = getCaseStudyHref(item);
      const url = href.includes("#")
        ? `${systemsUrl}${href.slice(href.indexOf("#"))}`
        : getLocalePageUrl(locale, href as `/systems/${string}`);
      return {
        name: item.title,
        url,
      };
    }),
  });
  if (
    caseStudiesItemListJsonLd.itemListElement &&
    Array.isArray(caseStudiesItemListJsonLd.itemListElement) &&
    caseStudiesItemListJsonLd.itemListElement.length > 0
  ) {
    graphNodes.push(caseStudiesItemListJsonLd);
  }

  const homeJsonLd = buildJsonLdGraph(...graphNodes);

  return (
    <div className="flex min-h-full flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Navbar />
      <main
        id="main-content"
        className="flex-1 pb-28 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base xl:pb-0"
        tabIndex={-1}
      >
        <LandingHero />
        <EmployerStrip />
        <ApproachBento />
        <ExpertiseGrid />
        <CtaBand />
        <ExperienceGrid />
        <WorkShowcase items={[...messages.featuredProjects.items]} />
        <JournalGrid />
        <HomeContact />
      </main>
      <Footer />
    </div>
  );
}
