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
      <div className="page-container relative flex flex-col gap-7 py-[clamp(48px,7vw,96px)] pb-[clamp(56px,7vw,88px)]">
        <Link
          href="/"
          className="inline-flex min-h-11 self-start items-center font-mono text-[13px]"
        >
          ← {backLabel}
        </Link>
        {kicker ? (
          <p className="m-0 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {kicker}
          </p>
        ) : null}
        <h1 className="m-0 max-w-[20ch] text-balance font-display text-[clamp(42px,5.6vw,76px)] font-normal leading-[1.03] tracking-[-0.025em]">
          {title}
        </h1>
        <p className="m-0 max-w-[52ch] text-[clamp(17px,1.5vw,20px)] leading-snug text-[var(--text-muted)]">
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
