import { ArrowRight, Building2, Check, Coffee, Hotel, School } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { IMAGES } from "@/lib/data/mock";

export const metadata: Metadata = {
  title: "For Business & Commercial Projects",
  description: "Bulk commercial furniture supply for offices, hotels, cafés, restaurants, and schools across Nepal with dedicated project management.",
};

const sectors = [
  { icon: Building2, title: "Offices & Co-working", desc: "Ergonomic chairs, modular workstations, executive desks, conference tables, and acoustic seating." },
  { icon: Hotel, title: "Hotels & Resorts", desc: "Guestroom beds, lobby lounges, bedside consoles, outdoor deck seating, and blackout curtains." },
  { icon: Coffee, title: "Cafés & Restaurants", desc: "Commercial-grade dining chairs, solid wood café tables, leather banquettes, and bar stools." },
  { icon: School, title: "Schools & Institutions", desc: "Durable metal cabinets, library tables, training desks, lockers, and auditorium seating." },
];

const featuredProjects = [
  {
    name: "Himalayan Brew Co.",
    location: "Jhamsikhel, Lalitpur",
    scope: "60 moulded café chairs · 18 oak tables · custom leather banquette",
    image: IMAGES.business.src,
  },
  {
    name: "Meridian Tech Studio",
    location: "Sanepa, Lalitpur",
    scope: "45 ergonomic workstations · conference table · executive lounge",
    image: "/images/room-office.jpg",
  },
  {
    name: "Summit Courtyard Hotel",
    location: "Lazimpat, Kathmandu",
    scope: "28 guestroom beds · lobby sofas · restaurant dining suite",
    image: "/images/room-hospitality.jpg",
  },
];

export default function BusinessPage() {
  return (
    <>
      <PageHeader
        tone="photo"
        title="Commercial Furniture for Cafés, Hotels & Offices"
        description="Bulk trade pricing, direct international import sourcing, custom solid-wood fabrication, and one dedicated project lead from floor plan to handover."
        image={{ src: IMAGES.business.src, alt: IMAGES.business.alt }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "For Business" }]}
        actions={
          <ButtonLink href="#b2b-quote" variant="highlight" size="lg">
            Request Project Quote <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      {/* Sectors */}
      <section className="container-site mt-14 md:mt-16">
        <h2 className="display-heading text-h2 text-ink">Industries We Furnish</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-card border border-line bg-canvas p-6 transition-all hover:border-ink/25 hover:shadow-card">
              <span className="grid h-10 w-10 place-items-center rounded-ctrl bg-chrome text-highlight">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="display-heading mt-4 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mt-16 border-y border-line bg-band py-14 md:mt-20 md:py-16">
        <div className="container-site">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display-heading text-h2 text-ink">Selected Commercial Fit-Outs</h2>
              <p className="mt-1.5 text-sm text-ink-2">Recent cafés, offices, and hospitality spaces supplied across Kathmandu Valley.</p>
            </div>
            <ButtonLink href="/projects" variant="outline" size="sm">
              View All Projects <ArrowRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-card border border-line bg-canvas">
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <Image src={p.image} alt={p.name} fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-muted">{p.location}</p>
                  <h3 className="display-heading mt-1 text-lg font-semibold text-ink">{p.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{p.scope}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Quote Form */}
      <section id="b2b-quote" className="container-site py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="display-heading text-h2 text-ink">Why Businesses Partner With Us</h2>
            <p className="mt-2.5 text-[0.95rem] text-ink-2">
              Whether you need 15 ergonomic chairs tomorrow or a 40-room resort package imported on schedule, we handle procurement, VAT billing, and full installation.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {[
                "Tiered wholesale pricing starting from 10+ units",
                "Proper VAT invoices & corporate procurement documentation",
                "Custom upholstery & commercial-rub-tested fabrics",
                "On-site assembly & nationwide delivery across Nepal",
                "Dedicated account lead from quotation to after-sales support",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading quote form…</div>}>
              <QuoteForm mode="business" defaultType="business" />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
