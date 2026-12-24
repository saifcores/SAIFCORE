import Image from "next/image";
import {
  Coins,
  Repeat,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type Rule = { title: string; body: string };

/** Same order as `howIWork.rules`. */
const RULE_ICONS: LucideIcon[] = [Coins, Repeat, Scale, ShieldCheck];

export async function ApproachBento() {
  const [tAbout, tRules, tLanding] = await Promise.all([
    getTranslations("homeAbout"),
    getTranslations("howIWork"),
    getTranslations("landing"),
  ]);
  const rules = tRules.raw("rules") as Rule[];

  return (
    <section
      id="method"
      aria-labelledby="approach-heading"
      className="scroll-mt-24"
    >
      <div className="page-container section-y">
        <div className="grid gap-4 lg:grid-cols-4">
          <article className="card flex flex-col p-7 sm:p-10 lg:col-span-2">
            <p className="section-label m-0">{tLanding("approachLabel")}</p>
            <h2
              id="approach-heading"
              className="m-0 mt-5 text-[clamp(1.625rem,2.6vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-balance"
            >
              {tAbout("title")}
            </h2>
            <p className="m-0 mt-5 max-w-[62ch] text-pretty text-[16px] leading-relaxed text-[var(--ink2)]">
              {tAbout("p1")}
            </p>
            <Link
              href="/about"
              className="link-more mt-auto self-start pt-8 text-[15px]"
              data-arrow
            >
              {tLanding("approachCta")}
            </Link>
          </article>

          <figure className="on-dark relative m-0 flex border border-[var(--line2)] flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-10 lg:col-span-2">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,color-mix(in_srgb,var(--brand)_28%,transparent),transparent_70%)]"
            />
            <blockquote className="relative m-0 text-[clamp(1.375rem,2.4vw,1.875rem)] font-medium leading-snug tracking-[-0.02em] text-balance">
              {tAbout("quote")}
            </blockquote>
            <figcaption className="relative mt-10 flex items-center gap-3">
              <Image
                src="/profile.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 rounded-full border border-[var(--line2)] object-cover"
              />
              <span className="font-mono text-xs text-[var(--ink2)]">
                {tAbout("caption")}
              </span>
            </figcaption>
          </figure>

          <h3 className="sr-only">{tLanding("rulesLabel")}</h3>
          {rules.map((rule, i) => {
            const Icon = RULE_ICONS[i] ?? ShieldCheck;
            return (
              <article key={rule.title} className="card lift flex flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="icon-tile">
                    <Icon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="num text-xs text-[var(--ink3)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="m-0 mt-6 text-[17px] font-semibold leading-snug tracking-[-0.01em]">
                  {rule.title}
                </h4>
                <p className="m-0 mt-2 text-[15px] leading-relaxed text-[var(--ink2)]">
                  {rule.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
