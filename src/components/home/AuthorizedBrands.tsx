import { Globe2 } from "lucide-react";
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
    note: "Safes & Padlocks",
    href: "/godrej-safes",
    logo: { src: "/images/brands/godrej.svg", alt: "Godrej official logo", width: 132, height: 64, unoptimized: true },
  },
  {
    name: "Chandi Steel",
    note: "Daraz & Cabinets",
    href: "/steel-daraz?brand=chandi",
    logo: { src: "/images/brands/chandi.png", alt: "Chandi Steel official logo", width: 167, height: 77 },
  },
  {
    name: "KKS Steel & Safes",
    note: "Daraz, Racks & Safes",
    href: "/steel-daraz?brand=kks",
    monogram: "KKS",
  },
  {
    name: "Direct Chair Imports",
    note: "Nepal · India · China",
    href: "/office-chairs",
  },
  {
    name: "GTC Custom Steel",
    note: "Built-to-Size Steel",
    href: "/custom",
    logo: { src: "/images/gtc-logo.jpeg", alt: "Global Trade Concern Pvt. Ltd. official logo", width: 76, height: 76 },
  },
];

/** Clean, borderless partner logo strip on pure white with generous breathing room */
export function AuthorizedBrands() {
  return (
    <section data-gsap-section="brands" className="container-site mt-20 md:mt-24" aria-labelledby="brands-title">
      <h2 id="brands-title" className="display-heading text-center text-h2 font-medium text-ink">
        Authorized Brands &amp; Direct Sourcing
      </h2>

      <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 md:mt-14 lg:grid-cols-5">
          {partners.map((p) => (
            <li key={p.name} data-gsap-stagger>
              <Link
                href={p.href}
                className="group flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex h-12 items-center justify-center">
                  {p.logo ? (
                    <Image
                      src={p.logo.src}
                      alt={p.logo.alt}
                      width={p.logo.width}
                      height={p.logo.height}
                      unoptimized={p.logo.unoptimized}
                      className="max-h-11 w-auto object-contain"
                    />
                  ) : p.monogram ? (
                    <span className="display-heading inline-flex h-9 items-center rounded-[5px] bg-chrome px-3.5 text-base font-bold tracking-[0.16em] text-white">
                      {p.monogram}
                    </span>
                  ) : (
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-accent">
                      <Globe2 className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                  )}
                </div>

                <span className="mt-3 text-sm font-semibold text-ink">
                  {p.name}
                </span>
                <span className="mt-0.5 text-xs text-muted">{p.note}</span>
              </Link>
            </li>
          ))}
        </ul>
    </section>
  );
}
