/** Card art for featured projects. Keys match `featuredProjects.items[].id`. */
const projectIllustrations: Record<string, string> = {
  "ecom-360-pme": "/projects/ecom-360-pme.jpg",
  "payment-platform-disaster-lab":
    "/projects/payment-platform-disaster-lab.jpg",
  "pan-african-payment-sdk": "/projects/pan-african-payment-sdk.jpg",
  "double-entry-ledger-platform": "/projects/double-entry-ledger-platform.jpg",
  senwallet: "/projects/senwallet.jpg",
  "brvm-intelligence": "/projects/brvm-intelligence.jpg",
  "four-eyes": "/projects/four-eyes.jpg",
  sencredit: "/projects/sencredit.jpg",
  "unified-api-gateway": "/projects/unified-api-gateway.jpg",
};

export function projectIllustration(id: string): string | undefined {
  return projectIllustrations[id];
}
