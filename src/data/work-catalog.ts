export type WorkSector =
  "fintech" | "markets" | "commerce" | "public" | "learning";

/** Recruiter-facing status shown on cards. */
export type WorkStatus = "confidential" | "live" | "lab" | "inProgress";

export const WORK_CATALOG: Record<
  string,
  { sector: WorkSector; status: WorkStatus }
> = {
  xaalis: { sector: "fintech", status: "lab" },
  senwallet: { sector: "fintech", status: "lab" },
  "brvm-intelligence": { sector: "markets", status: "inProgress" },
  sencredit: { sector: "fintech", status: "inProgress" },
  "four-eyes": { sector: "fintech", status: "lab" },
  "ecom-360-pme": { sector: "commerce", status: "live" },
  "unified-api-gateway": { sector: "fintech", status: "confidential" },
  "payment-platform-disaster-lab": { sector: "fintech", status: "lab" },
  "double-entry-ledger-platform": { sector: "fintech", status: "lab" },
};

/** Home order: client work, live product, then public labs. */
export const HOME_WORK_IDS = [
  "unified-api-gateway",
  "ecom-360-pme",
  "payment-platform-disaster-lab",
  "senwallet",
] as const;

export type HomeWorkId = (typeof HOME_WORK_IDS)[number];
