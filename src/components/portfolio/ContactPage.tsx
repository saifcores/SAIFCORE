import { getLocale, getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/portfolio/ContactForm";
import {
  getContactEmail,
  getContactMailto,
  getGithubUrl,
  getLinkedinUrl,
} from "@/site";
import {
  getResumeDownloadFilename,
  getResumeUrl,
  isLocalResume,
} from "@/server/resume";
import { isContactFormConfigured } from "@/server/contact-mail";

type Props = {
  initialIntent?: string;
};

export async function ContactPage({ initialIntent = "" }: Props) {
  const t = await getTranslations("contactPage");
  const tCta = await getTranslations("cta");
  const tFooter = await getTranslations("footer");
  const tCommon = await getTranslations("common");
  const locale = await getLocale();
  const resumeUrl = getResumeUrl(locale);
  const resumeDownload = getResumeDownloadFilename(locale);
  const formEnabled = isContactFormConfigured();
  const mailto = getContactMailto("[SAIFCORE] Contact");
  const email = getContactEmail();
  const linkedinUrl = getLinkedinUrl();
  const githubUrl = getGithubUrl();
  const opensInNewTab = tCommon("opensInNewTab");

  const links = [
    mailto && email ? { href: mailto, label: t("email"), hint: email } : null,
    linkedinUrl
      ? { href: linkedinUrl, label: t("linkedin"), hint: "↗", external: true }
      : null,
    githubUrl
      ? { href: githubUrl, label: t("github"), hint: "↗", external: true }
      : null,
    resumeUrl
      ? {
          href: resumeUrl,
          label: t("resume"),
          hint: "↓",
          download: resumeDownload,
        }
      : null,
  ].filter((link): link is NonNullable<typeof link> => link != null);

  return (
    <section id="contact" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[15%] -top-[40%] h-[160%] w-[60%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
      />
      <div className="page-container relative grid gap-12 py-[clamp(48px,7vw,96px)] lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-7">
          <p className="m-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {t("label")}
          </p>
          <h1 className="m-0 max-w-[16ch] text-balance font-display text-[clamp(42px,5.6vw,76px)] font-normal leading-[1.03] tracking-[-0.025em]">
            {t("title")}
          </h1>
          <p className="m-0 max-w-[44ch] text-[clamp(17px,1.5vw,20px)] leading-snug text-[var(--text-muted)]">
            {t("subtitle")}
          </p>
          <ul className="m-0 flex list-none flex-col border-t border-[var(--text-primary)] p-0">
            {links.map((link) => {
              const isDownload =
                "download" in link &&
                Boolean(link.download) &&
                Boolean(resumeUrl) &&
                isLocalResume(resumeUrl);
              const isMailto = link.href.startsWith("mailto:");
              const isExternal = "external" in link && link.external;
              return (
                <li
                  key={link.label}
                  className="border-b border-[var(--border-subtle)]"
                >
                  <a
                    href={link.href}
                    className="flex min-h-[60px] items-center justify-between gap-4 text-[15px] text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                    aria-label={
                      isExternal
                        ? `${link.label} (${opensInNewTab})`
                        : undefined
                    }
                    {...(isDownload
                      ? { download: link.download }
                      : isMailto
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {link.label}
                    <span className="font-mono text-[13px] text-[var(--text-muted)]">
                      {link.hint}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <ContactForm
          initialIntent={initialIntent}
          showAside={false}
          subject={tCta("emailSubject")}
          formEnabled={formEnabled}
          formName={tCta("formName")}
          formEmail={tCta("formEmail")}
          formCompany={tCta("formCompany")}
          formIntent={tCta("formIntent")}
          formIntentPlaceholder={tCta("formIntentPlaceholder")}
          formIntentHiring={tCta("formIntentHiring")}
          formIntentFreelance={tCta("formIntentFreelance")}
          formIntentOther={tCta("formIntentOther")}
          formMessage={tCta("formMessage")}
          formMessagePlaceholder={tCta("formMessagePlaceholder")}
          formMessagePlaceholderHiring={tCta("formMessagePlaceholderHiring")}
          formMessagePlaceholderFreelance={tCta(
            "formMessagePlaceholderFreelance",
          )}
          formSubmit={tCta("formSubmit")}
          formSending={tCta("formSending")}
          formSuccess={tCta("formSuccess")}
          formSuccessHint={tCta("formSuccessHint")}
          formSendAnother={tCta("formSendAnother")}
          formError={tCta("formError")}
          formNote={tCta("formNote")}
          formUnavailable={tCta("formUnavailable")}
          socialTitle={tCta("socialTitle")}
          linkedinLabel={tFooter("linkedin")}
          githubLabel={tFooter("github")}
          emailLabel={tCta("startProject")}
        />
      </div>
    </section>
  );
}
