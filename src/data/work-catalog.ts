export type WorkSector =
  "fintech" | "markets" | "commerce" | "public" | "learning";

export type WorkLabel = "client" | "product" | "case" | "concept" | "lab";

export const WORK_SECTORS: WorkSector[] = [
  "fintech",
  "markets",
  "commerce",
  "public",
  "learning",
];

export const WORK_CATALOG: Record<
  string,
  { sector: WorkSector; label: WorkLabel }
> = {
  xaalis: { sector: "fintech", label: "lab" },
  senwallet: { sector: "fintech", label: "case" },
  "brvm-intelligence": { sector: "markets", label: "product" },
  "ecom-360-pme": { sector: "commerce", label: "product" },
  "unified-api-gateway": { sector: "fintech", label: "client" },
  "payment-platform-disaster-lab": { sector: "fintech", label: "case" },
  "double-entry-ledger-platform": { sector: "fintech", label: "case" },
};

/** Home order: strongest proof first, then product / lab depth. */
export const HOME_WORK_IDS = [
  "unified-api-gateway",
  "ecom-360-pme",
  "payment-platform-disaster-lab",
  "senwallet",
  "xaalis",
  "brvm-intelligence",
] as const;
