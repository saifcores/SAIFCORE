import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { resolveTrustLogoSrc } from "@/data/trust-brands";

type ExperienceItem = { company: string; client?: string; logo?: string };

/** Delivery clients without their own `experience.items` entry. */
const CLIENT_LOGOS: Record<string, string> = {
  "Bank of Africa": "boa.jpeg",
};

function clientLogo(client: string): string | undefined {
  const key = Object.keys(CLIENT_LOGOS).find((name) => client.includes(name));
  return key ? CLIENT_LOGOS[key] : undefined;
}

export async function EmployerStrip() {
  const [tLanding, tTrust, tExperience] = await Promise.all([
    getTranslations("landing"),
    getTranslations("trust"),
    getTranslations("experience"),
  ]);
  const items = tExperience.raw("items") as ExperienceItem[];

  const brands = items.flatMap((item) => {
    const own = item.logo ? [{ name: item.company, logo: item.logo }] : [];
    const client = item.client ? clientLogo(item.client) : undefined;
    return client && item.client
      ? [...own, { name: item.client, logo: client }]
      : own;
  });

  return (
    <section
      aria-labelledby="employers-heading"
      className="border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="page-container flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:gap-10">
        <h2
          id="employers-heading"
          className="eyebrow m-0 shrink-0 font-medium"
        >
          {tLanding("employersLabel")}
        </h2>
        <ul className="m-0 flex list-none flex-wrap items-center gap-x-8 gap-y-4 p-0">
          {brands.map((brand) => (
            <li key={brand.name} className="flex items-center gap-2.5">
              <Image
                src={resolveTrustLogoSrc(brand.logo)}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg border border-[var(--line)] object-cover grayscale transition-[filter] duration-300 hover:grayscale-0"
              />
              <span className="text-sm font-medium text-[var(--ink2)]">
                {brand.name}
              </span>
            </li>
          ))}
        </ul>
        <p className="m-0 text-xs leading-relaxed text-[var(--ink3)] lg:ml-auto lg:max-w-[30ch] lg:text-right">
          {tTrust("deliveryNote")}
        </p>
      </div>
    </section>
  );
}
