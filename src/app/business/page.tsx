import { ArrowRight, Building2, Check, Landmark, ShieldCheck, Sofa } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { IMAGES } from "@/lib/data/mock";

export const metadata: Metadata = {
  title: "For Business, Offices & Institutional Tenders",
  description:
    "B2B wholesale supply of Chandi & KKS steel furniture, Godrej safes & padlocks, Nepal/India/China office chairs, executive office sofas, office stationery, and AMC maintenance across Nepal.",
};

const sectors = [
  { icon: Building2, title: "Corporate Offices & IT", desc: "Ergonomic China/India/Nepal mesh chairs, steel pedestal tables, conference tables, and filing cabinets." },
  { icon: Landmark, title: "Banks & Cooperatives", desc: "Godrej Centiguard fire-resistant safes, KKS cash boxes, 4-drawer cabinets, and Navtal security padlocks." },
  { icon: Sofa, title: "Executive & Receptions", desc: "3-seater commercial office sofas, director cabin seating, stainless waiting benches, and glass bookcases." },
  { icon: ShieldCheck, title: "Government & NGOs", desc: "Tender-compliant Chandi Storwel daraz, slotted angle archive racks, staff lockers, VAT invoicing, and AMC." },
];

const featuredProjects = [
  {
    name: "Lalitpur Saving & Credit Cooperative",
    location: "Pulchowk & Imadol, Lalitpur",
    scope: "4 Godrej Centiguard Safes · 12 Chandi 4-drawer cabinets · 28 office chairs",
    image: IMAGES.business.src,
  },
  {
    name: "Himalayan Venture Group HQ",
    location: "Lazimpat, Kathmandu",
    scope: "6 executive reception sofas · 12 Chandi staff lockers · 8 glass steel bookcases",
    image: IMAGES.showroom.src,
  },
  {
    name: "Meridian IT Solutions Pvt. Ltd.",
    location: "New Baneshwor, Kathmandu",
    scope: "45 AeroPro ergonomic mesh chairs · steel office tables · quarterly Repair & AMC plan",
    image: IMAGES.hero.src,
  },
];

export default function BusinessPage() {
  return (
    <>
      <PageHeader
        tone="photo"
        title="B2B Steel Furniture, Chairs, Safes & Office Supply"
        description="Direct B2B distributor for Godrej Security, Chandi Steel, KKS, and NCE seating — plus custom steel fabrication, bulk stationery, VAT invoicing, and on-site repair."
        image={{ src: IMAGES.business.src, alt: IMAGES.business.alt }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "For Business" }]}
        actions={
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#b2b-quote" variant="highlight" size="lg">
              Request Bulk / Tender Quote <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/repair" variant="ghostLight" size="lg">
              Repair &amp; AMC Plans
            </ButtonLink>
          </div>
        }
      />

      <section className="container-site mt-14 md:mt-16">
        <h2 className="display-heading text-h2 text-ink">Institutions We Supply</h2>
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

      <section className="mt-16 border-y border-line bg-band py-14 md:mt-20 md:py-16">
        <div className="container-site">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display-heading text-h2 text-ink">Selected Institutional Deliveries</h2>
              <p className="mt-1.5 text-sm text-ink-2">Recent corporate offices, schools, and cooperatives supplied across Kathmandu Valley.</p>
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

      <section id="b2b-quote" className="container-site py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="display-heading text-h2 text-ink">Why Organizations Partner With GTC</h2>
            <p className="mt-2.5 text-[0.95rem] text-ink-2">
              One vendor for your steel daraz, office &amp; school chairs, Godrej vaults, padlocks, stationery, and ongoing repair — backed by formal VAT invoicing and fast technician dispatch.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {[
                "Authorized supply of Godrej Safes, Chandi Steel, KKS & NCE seating",
                "Chairs across all budgets sourced from Nepal, India & China",
                "Formal VAT invoices, PAN/tax clearance & tender documentation",
                "Custom 18G / 20G steel daraz, office reception sofas & institutional lockers",
                "Dedicated Repair & Maintenance technicians + Annual Maintenance Contracts",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading quotation form…</div>}>
              <QuoteForm mode="business" defaultType="business" />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
