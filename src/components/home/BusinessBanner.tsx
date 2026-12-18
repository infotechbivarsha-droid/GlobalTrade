import { ArrowRight, Building2, Coffee, Hotel, School } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { IMAGES } from "@/lib/data/mock";

const sectors = [
  { icon: Building2, label: "Offices & Co-working" },
  { icon: Hotel, label: "Hotels & Resorts" },
  { icon: Coffee, label: "Cafés & Restaurants" },
  { icon: School, label: "Schools & Institutions" },
];

/** Full-width contained campaign banner for B2B & Projects (Article / Wooden Street / Orange Tree pattern) */
export function BusinessBanner() {
  return (
    <section className="container-site mt-16 md:mt-20" aria-labelledby="biz-title">
      <div className="relative overflow-hidden rounded-card bg-chrome text-white">
        <Image
          src={IMAGES.business.src}
          alt={IMAGES.business.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/62 to-black/30" />

        <div className="relative grid gap-8 p-8 md:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 id="biz-title" className="display-heading text-h2 font-medium text-white">
              Furnishing a Café, Hotel or Office?
            </h2>
            <p className="mt-3 max-w-xl text-[0.95rem] text-white/85">
              Bulk pricing, commercial-grade fabrics and frames, custom import sourcing, and one dedicated project lead from floor plan to handover.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {sectors.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-ctrl border border-white/25 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
                  <Icon className="h-3.5 w-3.5 text-highlight" /> {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href="/quote?type=business" variant="light" size="lg">
              Request a Project Quote <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/projects" variant="ghostLight" size="lg">
              View Projects
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
