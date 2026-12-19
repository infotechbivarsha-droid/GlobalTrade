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
    <section data-gsap-section="business" className="container-site mt-16 md:mt-20" aria-labelledby="biz-title">
      <div data-gsap-fade className="group/biz relative flex min-h-[340px] items-center overflow-hidden rounded-card bg-chrome text-white transition-shadow duration-500 hover:shadow-float md:min-h-[410px]">
        <span data-gsap-parallax className="pointer-events-none absolute -inset-y-8 inset-x-0 block will-change-transform">
          <Image
            src={IMAGES.business.src}
            alt={IMAGES.business.alt}
            fill
            sizes="100vw"
            className="object-cover object-center transition-transform duration-1000 ease-out-soft group-hover/biz:scale-[1.03]"
          />
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-[#081424]/90 via-[#081424]/68 to-[#081424]/30" />

        <div className="relative grid w-full gap-8 p-8 md:p-14 lg:grid-cols-12 lg:items-center lg:p-16">
          <div className="lg:col-span-7">
            <h2 id="biz-title" className="display-heading text-h2 font-medium text-white">
              Furnishing a Café, Hotel or Office?
            </h2>
            <p className="mt-3 max-w-xl text-[0.95rem] text-white/85">
              Bulk pricing, commercial-grade fabrics and frames, custom import sourcing, and one dedicated project lead from floor plan to handover.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {sectors.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  data-gsap-stagger
                  className="inline-flex items-center gap-2 rounded-ctrl border border-white/25 bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-colors duration-200 hover:border-white/55 hover:bg-white/15"
                >
                  <Icon className="h-3.5 w-3.5 text-highlight" /> {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <ButtonLink href="/quote?type=business" variant="highlight" size="lg">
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
