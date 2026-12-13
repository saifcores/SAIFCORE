"use client";

import { useLocale } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

type Props = {
  labels: { en: string; fr: string };
  navLabel: string;
};

export function LocaleSwitcher({ labels, navLabel }: Props) {
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <div
      className="flex h-9 overflow-hidden rounded-[6px] border border-[var(--border-strong)] font-mono text-xs"
      role="group"
      aria-label={navLabel}
    >
      {routing.locales.map((loc) => {
        const active = loc === locale;
        const href = getPathname({
          locale: loc,
          href: pathname,
          forcePrefix: true,
        });
        return (
          <a
            key={loc}
            href={href}
            lang={loc}
            aria-current={active ? "page" : undefined}
            className={`inline-flex h-full min-w-10 items-center justify-center px-2.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)] ${
              active
                ? "bg-[var(--text-primary)] text-[var(--bg-base)]"
                : "bg-transparent text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
            }`}
            onClick={(event) => {
              const suffix = `${window.location.search}${window.location.hash}`;
              if (!suffix) return;
              event.preventDefault();
              window.location.assign(`${href}${suffix}`);
            }}
          >
            {loc === "en" ? labels.en : labels.fr}
          </a>
        );
      })}
    </div>
  );
}
