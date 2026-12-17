import { ArrowUpRight, Building2, Coffee, Hotel, School } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";

const sectors = [
  { icon: Building2, label: "Offices & co-working" },
  { icon: Hotel, label: "Hotels & resorts" },
  { icon: Coffee, label: "Cafés & restaurants" },
  { icon: School, label: "Schools & institutions" },
];

export function ForBusiness() {
  return (
    <section className="container-site mt-24 md:mt-32" aria-labelledby="biz-title">
      <div className="grid overflow-hidden rounded-[1.75rem] border border-line lg:grid-cols-2">
        <div className="relative min-h-[320px]">
          <Image src="/images/business-cafe.jpg" alt="Café interior with exposed brick, leather sofas and wooden tables" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <Reveal className="flex flex-col justify-center bg-canvas-2 p-8 md:p-14">
          <p className="eyebrow mb-4 text-rust">For business</p>
          <h2 id="biz-title" className="serif-soft text-h2">Furnishing a café, hotel or office?</h2>
          <p className="mt-4 max-w-lg text-ink-2">
            Bulk pricing, contract-grade materials and one dedicated project manager, from the first floor plan to the final chair.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3">
            {sectors.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl bg-canvas px-4 py-3 text-sm">
                <Icon className="h-4 w-4 text-rust" /> {label}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/quote?type=business" variant="dark">
              Request a project quote <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/projects" variant="outline">See our projects</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
