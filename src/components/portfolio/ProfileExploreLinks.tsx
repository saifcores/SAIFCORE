import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { hasObtainedCertifications } from "@/data/certifications";
import { Reveal } from "./Reveal";

type SitePath =
  | "/about"
  | "/experience"
  | "/systems"
  | "/expertise"
  | "/lab"
  | "/contact"
  | "/certifications";

type Props = {
  className?: string;
  excludePath?: SitePath;
  compact?: boolean;
};

export async function ProfileExploreLinks({
  className = "",
  excludePath,
  compact = false,
}: Props) {
  const t = await getTranslations("profileExplore");
  const tNav = await getTranslations("nav");

  const links = [
    { href: "/systems" as const, label: tNav("systems") },
    { href: "/expertise" as const, label: tNav("expertise") },
    { href: "/experience" as const, label: tNav("experience") },
    { href: "/lab" as const, label: tNav("lab") },
    { href: "/about" as const, label: tNav("about") },
    ...(hasObtainedCertifications()
      ? [{ href: "/certifications" as const, label: tNav("credentials") }]
      : []),
    { href: "/contact" as const, label: tNav("contact") },
  ].filter((link) => link.href !== excludePath);

  if (links.length === 0) return null;

  return (
    <nav aria-label={t("label")} className={className}>
      <Reveal delay={compact ? 0 : 80}>
        {!compact ? (
          <p className="mb-3 m-0 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
            {t("title")}
          </p>
        ) : null}
        <ul
          className={
            compact
              ? "m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0"
              : "m-0 grid list-none gap-0 border-t border-[var(--text-primary)] p-0 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {links.map((link) => (
            <li
              key={link.href}
              className={compact ? undefined : "border-b border-[var(--border-subtle)]"}
            >
              <Link
                href={link.href}
                className={
                  compact
                    ? "inline-flex min-h-11 items-center font-mono text-[13px] text-[var(--text-muted)] hover:text-[var(--accent-ink)]"
                    : "flex min-h-11 items-center justify-between px-0 py-3 text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                }
              >
                {link.label}
                {!compact ? <span aria-hidden>→</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </nav>
  );
}
