import { ArrowUpRight, Globe2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BrandPartner {
  name: string;
  note: string;
  href: string;
  logo?: { src: string; alt: string; width: number; height: number; unoptimized?: boolean };
  monogram?: string;
}

const partners: BrandPartner[] = [
  {
    name: "Godrej Security",
    note: "Safes & Padlocks · India",
    href: "/godrej-safes",
    logo: { src: "/images/brands/godrej.svg", alt: "Godrej official logo", width: 132, height: 64, unoptimized: true },
  },
  {
    name: "Chandi Steel",
    note: "Storwel, Cabinets & Lockers · Nepal",
    href: "/steel-daraz?brand=chandi",
    logo: { src: "/images/brands/chandi.png", alt: "Chandi Steel official logo", width: 167, height: 77 },
  },
  {
    name: "KKS Steel & Safes",
    note: "Daraz, Angle Racks & Safes · Nepal",
    href: "/steel-daraz?brand=kks",
    monogram: "KKS",
  },
  {
    name: "Direct Chair Imports",
    note: "Nepal · India · China Seating",
    href: "/office-chairs",
  },
  {
    name: "GTC Custom Steel",
    note: "18G / 20G Fabricated Daraz · Nepal",
    href: "/custom",
    logo: { src: "/images/gtc-logo.jpeg", alt: "Global Trade Concern Pvt. Ltd. official logo", width: 76, height: 76 },
  },
];

/** Clean architectural partner & sourcing strip featuring official brand logos */
export function AuthorizedBrands() {
  return (
    <section data-gsap-section="brands" className="container-site mt-12 md:mt-14" aria-labelledby="brands-title">
      <div className="rounded-card border border-line bg-surface/75 px-5 py-6 md:px-7">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="brands-title" className="display-heading text-base font-semibold text-ink md:text-lg">
            Authorized Brands &amp; Direct Sourcing
          </h2>
          <p className="text-xs text-muted">Nepal · India · China commercial supply chain</p>
        </div>

        <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {partners.map((p) => (
            <li key={p.name} data-gsap-stagger>
              <Link
                href={p.href}
                className="group flex h-full flex-col justify-between rounded-ctrl border border-line bg-canvas px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 items-center">
                    {p.logo ? (
                      <Image
                        src={p.logo.src}
                        alt={p.logo.alt}
                        width={p.logo.width}
                        height={p.logo.height}
                        unoptimized={p.logo.unoptimized}
                        className="max-h-10 w-auto object-contain"
                      />
                    ) : p.monogram ? (
                      <span className="display-heading inline-flex h-9 items-center rounded-[5px] bg-chrome px-3 text-base font-bold tracking-[0.16em] text-white">
                        {p.monogram}
                      </span>
                    ) : (
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
                        <Globe2 className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </div>

                <div className="mt-3 border-t border-line/70 pt-2.5">
                  <span className="block text-sm font-semibold text-ink group-hover:text-accent">{p.name}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-ink-2">{p.note}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
