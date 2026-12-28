import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { IMAGES } from "@/lib/data/mock";

export const metadata: Metadata = {
  title: "Institutional Projects & Deliveries",
  description: "Offices, banks, schools, cooperatives, and archive facilities outfitted by Global Trade Concern Pvt. Ltd.",
};

const portfolio = [
  {
    title: "Lalitpur Saving & Credit Cooperative",
    category: "Bank & Cooperative",
    location: "Pulchowk & Imadol, Lalitpur",
    summary: "Supplied 4 Godrej Centiguard fire-resistant safes, 12 Chandi 4-drawer filing cabinets, 28 NCE ergonomic chairs, and Godrej Navtal security padlocks across two branches.",
    image: IMAGES.business.src,
  },
  {
    title: "Himalayan Venture Group HQ",
    category: "Executive Reception & Office",
    location: "Lazimpat, Kathmandu",
    summary: "Furnished executive cabins and visitor reception with 6 commercial leatherette office sofas, 12 Chandi 6-door staff lockers, 8 glass-front steel bookcases, and monthly stationery supply.",
    image: IMAGES.showroom.src,
  },
  {
    title: "Meridian IT Solutions Pvt. Ltd.",
    category: "Corporate Office",
    location: "New Baneshwor, Kathmandu",
    summary: "Equipped a 45-seat tech floor with direct China-import AeroPro mesh chairs, modular steel desks, executive cabins, and an ongoing on-site Repair & AMC contract.",
    image: IMAGES.hero.src,
  },
  {
    title: "Central Archive & Records Facility",
    category: "Government & Archive",
    location: "Singha Durbar Area, Kathmandu",
    summary: "Installed 36 KKS 5-tier heavy-duty slotted angle steel racks, 14 custom 18-gauge steel daraz cupboards, and bulk arch-lever filing stationery.",
    image: IMAGES.warehouse.src,
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Institutions We Have Equipped"
        description="Banks, schools, corporate offices, and archives supplied with steel furniture, chairs, Godrej safes, and maintenance across Nepal."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Business", href: "/business" },
          { label: "Projects" },
        ]}
        actions={
          <ButtonLink href="/quote?type=business" size="md">
            Request Institutional Quote <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      <section className="container-site py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {portfolio.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-card border border-line bg-canvas transition-shadow hover:shadow-card">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" />
                <span className="absolute left-3.5 top-3.5 rounded bg-chrome/90 px-2.5 py-1 text-xs font-medium text-white">
                  {p.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-muted">{p.location}</p>
                <h2 className="display-heading mt-1 text-2xl font-medium text-ink">{p.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{p.summary}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-card bg-chrome p-8 text-white md:flex md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="display-heading text-h2 text-white">Planning an Office, School or Branch Rollout?</h2>
            <p className="mt-2 text-sm text-white/80">Send your BOQ or quantity list and our Imadol B2B team will issue a formal VAT quotation within 1 business day.</p>
          </div>
          <ButtonLink href="/quote?type=business" variant="highlight" size="lg" className="mt-6 md:mt-0">
            Request Bulk Quote <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
