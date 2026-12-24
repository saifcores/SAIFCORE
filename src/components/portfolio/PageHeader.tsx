import { Link } from "@/i18n/navigation";
import { ProfileFactChips } from "./ProfileFactChips";
import {
  RecruiterActionBar,
  type ActionBarVariant,
} from "./RecruiterActionBar";

type Props = {
  title: string;
  subtitle: string;
  backLabel: string;
  kicker?: string;
  showFacts?: boolean;
  actionVariant?: ActionBarVariant | "none";
};

export async function PageHeader({
  title,
  subtitle,
  backLabel,
  kicker,
  showFacts = false,
  actionVariant = "balanced",
}: Props) {
  return (
    <header className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[15%] -top-[40%] h-[160%] w-[60%] bg-[radial-gradient(closest-side,var(--glow-primary),transparent)]"
      />
      <div className="page-container relative flex flex-col gap-3 py-5 pb-4 sm:gap-4 sm:py-[clamp(24px,4vw,48px)] sm:pb-[clamp(20px,3vw,36px)]">
        <Link
          href="/"
          className="inline-flex min-h-10 self-start items-center font-mono text-[12px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          ← {backLabel}
        </Link>
        {kicker ? (
          <p className="m-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {kicker}
          </p>
        ) : null}
        <h1 className="m-0 max-w-[22ch] text-balance font-display text-[clamp(32px,4.4vw,56px)] font-normal leading-[1.06] tracking-[-0.025em]">
          {title}
        </h1>
        <p className="m-0 max-w-[52ch] text-[clamp(16px,1.4vw,18px)] leading-snug text-[var(--text-muted)]">
          {subtitle}
        </p>

        {showFacts ? <ProfileFactChips /> : null}

        {actionVariant === "none" ? null : (
          <RecruiterActionBar variant={actionVariant} />
        )}
      </div>
    </header>
  );
}
