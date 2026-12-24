import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/portfolio/ContactForm";
import {
  getContactEmail,
  getContactMailto,
  getGithubUrl,
  getLinkedinUrl,
} from "@/site";
import { isContactFormConfigured } from "@/server/contact-mail";

export async function HomeContact() {
  const t = await getTranslations("homeContact");
  const tCta = await getTranslations("cta");
  const tCommon = await getTranslations("common");
  const tLanding = await getTranslations("landing");
  const opensInNewTab = tCommon("opensInNewTab");
  const formEnabled = isContactFormConfigured();
  const email = getContactEmail();
  const mailto = getContactMailto("[SAIFCORE] Contact");
  const linkedinUrl = getLinkedinUrl();
  const githubUrl = getGithubUrl();

  return (
    <section
      id="contact"
      aria-labelledby="home-contact-heading"
      className="section-alt scroll-mt-24"
    >
      <div className="page-container section-y">
        <p className="section-label m-0">{tLanding("contactLabel")}</p>
        <h2
          id="home-contact-heading"
          className="section-heading m-0 mt-4 max-w-3xl"
        >
          {t("title")}
        </h2>
        <p className="m-0 mt-4 max-w-[56ch] text-[17px] leading-relaxed text-[var(--ink2)]">
          {t("subtitle")}
        </p>
        <div className="mt-12 flex flex-wrap items-start gap-10 lg:gap-16">
          <div className="card min-w-0 flex-[999_1_520px] bg-[var(--bg)] p-6 sm:p-8">
            <ContactForm
              initialIntent="hiring"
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
              formMessagePlaceholderHiring={tCta(
                "formMessagePlaceholderHiring",
              )}
              formMessagePlaceholderFreelance={tCta(
                "formMessagePlaceholderFreelance",
              )}
              formSubmit={t("send")}
              formSending={tCta("formSending")}
              formSuccess={tCta("formSuccess")}
              formSuccessHint={tCta("formSuccessHint")}
              formSendAnother={tCta("formSendAnother")}
              formError={tCta("formError")}
              formNote={t("note")}
              formUnavailable={tCta("formUnavailable")}
              socialTitle={tCta("socialTitle")}
              linkedinLabel={tCta("socialTitle")}
              githubLabel={tCta("socialTitle")}
              emailLabel={tCta("startProject")}
            />
          </div>
          <ul className="card m-0 min-w-0 flex-[1_1_280px] list-none bg-[var(--bg)] px-6 py-2 [&>li:last-child]:border-b-0">
            {email && mailto ? (
              <li className="flex min-h-[60px] items-center justify-between gap-4 border-b border-[var(--border-subtle)]">
                <span className="shrink-0 font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {t("email")}
                </span>
                <a
                  href={mailto}
                  className="min-w-0 text-right [overflow-wrap:anywhere]"
                >
                  {email.split("@")[0]}@<wbr />
                  {email.split("@").slice(1).join("@")}
                </a>
              </li>
            ) : null}
            {linkedinUrl ? (
              <li className="flex min-h-[60px] items-center justify-between gap-4 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  LinkedIn
                </span>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <span className="sr-only">LinkedIn: </span>
                  Saïfoulaye Diallo ↗
                  <span className="sr-only"> ({opensInNewTab})</span>
                </a>
              </li>
            ) : null}
            {githubUrl ? (
              <li className="flex min-h-[60px] items-center justify-between gap-4 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  GitHub
                </span>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                  <span className="sr-only">GitHub: </span>
                  SaifCores ↗<span className="sr-only"> ({opensInNewTab})</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </section>
  );
}
