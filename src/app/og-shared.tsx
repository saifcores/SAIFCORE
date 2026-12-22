import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;

export type OgLocale = "en" | "fr";

const PAPER = "#F5F2EB";
const INK = "#0E1116";
const MUTED = "#5B6270";
const RULE = "#D6CFC0";
const ACCENT = "#A8431C";

const OG_COPY: Record<
  OgLocale,
  {
    alt: string;
    eyebrow: string;
    name: string;
    title: string;
    stack: string;
    ledger: [string, string][];
  }
> = {
  en: {
    alt: "Saïfoulaye Diallo — Senior Backend Engineer, Payments & Banking",
    eyebrow: "Dakar · UTC+0",
    name: "Saïfoulaye Diallo",
    title: "Senior Backend Engineer, Payments & Banking",
    stack: "Java · Spring Boot · Kafka · PostgreSQL · AWS · Docker · Kubernetes",
    ledger: [
      ["accepted", "debit 10 000 XOF"],
      ["confirmed", "credit 10 000 XOF"],
      ["settled", "balance 0"],
    ],
  },
  fr: {
    alt: "Saïfoulaye Diallo — Ingénieur backend senior, paiements et banque",
    eyebrow: "Dakar · UTC+0",
    name: "Saïfoulaye Diallo",
    title: "Ingénieur backend senior, paiements et banque",
    stack: "Java · Spring Boot · Kafka · PostgreSQL · AWS · Docker · Kubernetes",
    ledger: [
      ["accepté", "débit 10 000 XOF"],
      ["confirmé", "crédit 10 000 XOF"],
      ["réglé", "solde 0"],
    ],
  },
};

/** @deprecated Use getOgAlt(locale) */
export const ogAlt = OG_COPY.en.alt;

export function getOgAlt(locale: OgLocale): string {
  return OG_COPY[locale].alt;
}

export function createOgImageResponse(locale: OgLocale = "en") {
  const copy = OG_COPY[locale];

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: PAPER,
        color: INK,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 20,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: MUTED,
        }}
      >
        <div style={{ width: 40, height: 2, background: ACCENT }} />
        {copy.eyebrow}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.02,
          }}
        >
          {copy.name}
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 40,
            lineHeight: 1.2,
            color: ACCENT,
          }}
        >
          {copy.title}
        </div>
        <div style={{ marginTop: 28, fontSize: 22, color: MUTED }}>
          {copy.stack}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 48 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            borderTop: `2px solid ${INK}`,
          }}
        >
          {copy.ledger.map(([state, entry]) => (
            <div
              key={state}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 0",
                borderBottom: `1px solid ${RULE}`,
                fontSize: 18,
                color: MUTED,
              }}
            >
              <span>{state}</span>
              <span>{entry}</span>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.02em",
          }}
        >
          saifcore.tech
        </div>
      </div>
    </div>,
    { ...OG_SIZE },
  );
}
