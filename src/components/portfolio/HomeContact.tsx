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
      className="scroll-mt-24 border-t border-[var(--border-subtle)]"
    >
      <div className="page-container section-y">
        <p className="section-label">{t("label")}</p>
        <h2
          id="home-contact-heading"
          className="mt-6 max-w-[18ch] text-balance font-display text-[clamp(38px,5vw,68px)] font-normal leading-[1.04] tracking-[-0.025em]"
        >
          {t("title")}
        </h2>
        <div className="mt-14 flex flex-wrap items-start gap-12 lg:gap-24">
          <div className="min-w-0 flex-[999_1_520px]">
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
          <ul className="m-0 min-w-0 flex-[1_1_280px] list-none border-t border-[var(--text-primary)] p-0">
            {email && mailto ? (
              <li className="flex min-h-[60px] items-center justify-between gap-4 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {t("email")}
                </span>
                <a href={mailto}>{email}</a>
              </li>
            ) : null}
            {linkedinUrl ? (
              <li className="flex min-h-[60px] items-center justify-between gap-4 border-b border-[var(--border-subtle)]">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  LinkedIn
                </span>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">GitHub: </span>
                  SaifCores ↗
                  <span className="sr-only"> ({opensInNewTab})</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </section>
  );
}
