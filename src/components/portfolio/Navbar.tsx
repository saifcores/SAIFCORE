"use client";

import { useTranslations, useLocale } from "next-intl";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, usePathname } from "@/i18n/navigation";
import type { NavPrimaryLinkKey } from "@/types/messages";
import { getBlogIndexUrl } from "@/site";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";

type NavItem = {
  href: string;
  labelKey: NavPrimaryLinkKey;
  external?: boolean;
};

function writingNavItem(locale: "en" | "fr"): NavItem {
  const blogIndexUrl = getBlogIndexUrl(locale);
  return blogIndexUrl
    ? { href: blogIndexUrl, labelKey: "insights", external: true }
    : { href: "/articles", labelKey: "insights" };
}

function buildDesktopNav(locale: "en" | "fr"): NavItem[] {
  return [
    { href: "/systems", labelKey: "work" },
    { href: "/expertise", labelKey: "expertise" },
    { href: "/experience", labelKey: "experience" },
    writingNavItem(locale),
    { href: "/about", labelKey: "about" },
    { href: "/services", labelKey: "services" },
  ];
}

function buildMobileExtraNav(): NavItem[] {
  return [{ href: "/lab", labelKey: "lab" }];
}

function isNavItemActive(pathname: string, href: string): boolean {
  const pathOnly = href.split("#")[0] || href;
  if (pathOnly === "/") return pathname === "/";
  return pathname === pathOnly || pathname.startsWith(`${pathOnly}/`);
}

export function Navbar() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const loc = locale === "fr" ? "fr" : "en";
  const opensInNewTab = tCommon("opensInNewTab");
  const desktopNav = useMemo(() => buildDesktopNav(loc), [loc]);

  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const [scrolled, setScrolled] = useState(false);
  const panelId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = false) => {
    setMenuPath(null);
    if (restoreFocus) {
      menuButtonRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("nav a, nav button")
        ?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close(true);
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const panelItems = [
        ...panel.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ),
      ].filter((el) => el.tabIndex !== -1);
      const items = [
        ...(menuButtonRef.current ? [menuButtonRef.current] : []),
        ...panelItems,
      ];
      if (items.length === 0) return;

      const index = items.indexOf(document.activeElement as HTMLElement);
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey) {
        if (index <= 0) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (index === -1 || index === items.length - 1) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <header className="site-header sticky top-0 z-50" data-scrolled={scrolled}>
      <div className="page-container flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-baseline gap-2.5 text-[var(--text-primary)] no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          onClick={() => close(false)}
          aria-label={t("brandHomeLabel")}
        >
          <span className="font-display text-[20px] tracking-[-0.01em] 2xl:text-[21px]">
            {t("brandName")}
          </span>
          <span className="hidden font-mono text-xs text-[var(--text-muted)] 2xl:inline">
            / {t("brandMark")}
          </span>
        </Link>

        <nav
          className="hidden min-w-0 items-center gap-3.5 whitespace-nowrap text-[13.5px] xl:flex 2xl:gap-5 2xl:text-[15px]"
          aria-label={t("primary")}
        >
          {desktopNav.map((l) =>
            l.external ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t(l.labelKey)} (${opensInNewTab})`}
                className="text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
              >
                {t(l.labelKey)}
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                className={
                  isNavItemActive(pathname, l.href)
                    ? "text-[var(--accent-ink)] underline decoration-[var(--accent-ink)] underline-offset-6"
                    : "text-[var(--text-primary)] hover:text-[var(--accent-ink)]"
                }
                aria-current={
                  isNavItemActive(pathname, l.href) ? "page" : undefined
                }
              >
                {t(l.labelKey)}
              </Link>
            ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <LocaleSwitcher
            navLabel={t("language")}
            labels={{ en: t("localeEn"), fr: t("localeFr") }}
          />
          <ThemeToggle />
          <Link
            href="/contact"
            className="btn-primary hidden h-10 items-center justify-center px-3.5 text-[14px] md:inline-flex 2xl:h-11 2xl:px-[18px] 2xl:text-[15px]"
          >
            {t("startConversation")}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] border border-[var(--border-strong)] text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] xl:hidden"
            onClick={() =>
              setMenuPath((current) => (current === pathname ? null : pathname))
            }
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t("closeMenu") : t("openMenu")}
          >
            {open ? (
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                aria-hidden
                className="fill-none stroke-current stroke-[1.5]"
              >
                <path d="M0 1h18M0 6h18M0 11h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 top-[72px] z-40 bg-[var(--overlay-scrim)] xl:hidden"
            aria-label={t("closeMenu")}
            tabIndex={-1}
            onClick={() => close(true)}
          />
          <div
            ref={panelRef}
            id={panelId}
            className="fixed inset-x-0 top-[72px] z-50 max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-[var(--border-subtle)] bg-[var(--bg-base)] pb-[max(1rem,env(safe-area-inset-bottom))] xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t("siteNavigation")}
          >
            <nav className="page-container py-4">
              <ul className="space-y-0.5">
                {desktopNav.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t(l.labelKey)} (${opensInNewTab})`}
                        className="block min-h-11 px-1 py-3 text-base font-medium"
                        onClick={() => close(false)}
                      >
                        {t(l.labelKey)}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="block min-h-11 px-1 py-3 text-base font-medium"
                        aria-current={
                          isNavItemActive(pathname, l.href) ? "page" : undefined
                        }
                        onClick={() => close(false)}
                      >
                        {t(l.labelKey)}
                      </Link>
                    )}
                  </li>
                ))}
                {buildMobileExtraNav().map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block min-h-11 px-1 py-3 text-base font-medium text-[var(--text-muted)]"
                      aria-current={
                        isNavItemActive(pathname, l.href) ? "page" : undefined
                      }
                      onClick={() => close(false)}
                    >
                      {t(l.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="btn-primary mt-4 inline-flex min-h-12 w-full items-center justify-center px-4 text-base"
                onClick={() => close(false)}
              >
                {t("startConversation")}
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
