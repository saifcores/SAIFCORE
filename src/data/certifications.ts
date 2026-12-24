/** Stable ids — copy keys must exist in `messages/*.json` → `certifications.items`. */
export const certificationIds = [
  "softwareDesign",
  "digitalBankingFundamentals",
  "certifiedMobileDevelopment",
] as const;

export type CertificationId = (typeof certificationIds)[number];

export type CertificationKind =
  | "academic"
  | "aws"
  | "security"
  | "kafka"
  | "kubernetes"
  | "docker"
  | "spring"
  | "domain";

/**
 * Credential progress — edit per cert in `certificationsMeta`.
 * At least one `obtained` cert unlocks nav, sitemap, and `/certifications`;
 * with none, the route 404s and teasers stay hidden —
 * do not publish a planned-only roadmap.
 *
 * To add a credential:
 * 1. Add its id to `certificationIds` and copy to `messages/*.json`.
 * 2. Set `status` and, when available, `verifyUrl` (Credly/issuer link).
 * 3. Redeploy — nav + sitemap update automatically.
 *
 * `inProgress` can surface in credential teasers once actively pursuing.
 */
export type CertificationStatus = "obtained" | "inProgress" | "notStarted";

export type CertificationMeta = {
  id: CertificationId;
  kind: CertificationKind;
  status: CertificationStatus;
  /** Credly / issuer verify URL — add when available */
  verifyUrl?: string;
};

export const certificationsMeta: CertificationMeta[] = [
  {
    id: "softwareDesign",
    kind: "academic",
    status: "obtained",
  },
  {
    id: "digitalBankingFundamentals",
    kind: "academic",
    status: "obtained",
  },
  {
    id: "certifiedMobileDevelopment",
    kind: "academic",
    status: "obtained",
  },
];

export function getCertificationMeta(id: CertificationId): CertificationMeta {
  const meta = certificationsMeta.find((c) => c.id === id);
  if (!meta) throw new Error(`Unknown certification id: ${id}`);
  return meta;
}

/** True when at least one credential is verified — gates nav, sitemap, and /certifications. */
export function hasObtainedCertifications(): boolean {
  return certificationsMeta.some((cert) => cert.status === "obtained");
}

/** Homepage teaser — certified + actively pursuing (excludes planned only). */
export function getTeaserCertifications(): CertificationMeta[] {
  return certificationsMeta.filter((cert) => cert.status !== "notStarted");
}
