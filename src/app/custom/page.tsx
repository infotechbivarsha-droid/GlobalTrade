import { ArrowRight, Check, Layers, Palette, Ruler } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProducts } from "@/lib/api";
import { IMAGES } from "@/lib/data/mock";

export const metadata: Metadata = {
  title: "Custom-Made Steel Daraz & Institutional Steel Furniture",
  description:
    "Order custom-fabricated 18G, 20G, or 22G CRCA steel daraz, personal lockers, slotted angle racks, and commercial office steel furniture built to your exact specifications.",
};

const gauges = [
  {
    icon: Layers,
    code: "22 Gauge",
    title: "Standard Office & Light Storage",
    desc: "Cost-effective CRCA steel ideal for stationery cupboards, classroom cabinets, and everyday document storage.",
  },
  {
    icon: Ruler,
    code: "20 Gauge",
    title: "Heavy Institutional (Most Popular)",
    desc: "Chandi-grade structural thickness for 2-door steel daraz, 4-drawer filing cabinets, and multi-door staff lockers.",
  },
  {
    icon: Palette,
    code: "18 Gauge",
    title: "Bank, Archive & Industrial Grade",
    desc: "Extra-rigid steel sheet for cash coffers, heavy archive racks, reinforced lockers, and high-traffic commercial storage.",
  },
];

const powderFinishes = [
  { name: "Dove Grey Steel", origin: "Classic Office", hex: "#9aa4b0" },
  { name: "Slate Navy Steel", origin: "Corporate Accent", hex: "#233c5d" },
  { name: "Ivory Cream", origin: "Schools & Clinics", hex: "#ded8cc" },
  { name: "Charcoal Matte", origin: "Executive / Safes", hex: "#2f343b" },
  { name: "Industrial Olive", origin: "Archives & Racks", hex: "#4d5d53" },
  { name: "Dual-Tone Grey/Navy", origin: "Custom Lockers", hex: "#3c5472" },
];

export default async function CustomPage() {
  const customisable = await getProducts({ badges: ["custom"], pageSize: 4 });

  return (
    <>
      <PageHeader
        tone="photo"
        title="Custom-Made Steel Daraz & Institutional Steel Furniture"
        description="Built to your exact floor plan, sheet gauge (18G / 20G / 22G), internal shelf/locker layout, and anti-rust powder-coat finish—with bulk pricing and VAT invoicing."
        image={{ src: IMAGES.custom.src, alt: IMAGES.custom.alt }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Custom Steel" }]}
        actions={
          <ButtonLink href="#custom-form" variant="highlight" size="lg">
            Specify Custom Steel Order <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      {/* Steel Sheet Gauge Guide */}
      <section className="container-site mt-14 md:mt-16">
        <div className="mb-6 max-w-2xl">
          <h2 className="display-heading text-h2 text-ink">Choose Your CRCA Steel Sheet Gauge</h2>
          <p className="mt-1.5 text-sm text-ink-2">
            Every custom daraz, locker bank, archive rack, and office cabinet is fabricated from prime cold-rolled steel and oven-cured with epoxy powder coating.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {gauges.map(({ icon: Icon, code, title, desc }) => (
            <div key={code} className="rounded-card border border-line bg-canvas p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-ctrl bg-accent-soft text-ink">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="rounded bg-chrome px-2.5 py-1 font-mono text-xs font-semibold text-highlight">{code}</span>
              </div>
              <h3 className="display-heading mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Powder-Coat Finishes + Custom Steel Form */}
      <section id="custom-form" className="container-site mt-16 pb-20 md:mt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="display-heading text-h2 text-ink">Powder-Coat Finishes &amp; Lock Options</h2>
            <p className="mt-2.5 text-[0.95rem] text-ink-2">
              Compare real steel gauge plates, Godrej 3-way locks, padlock hasps, and powder-coated color swatches at our Imadol, Lalitpur showroom.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {powderFinishes.map((m) => (
                <div key={m.name} className="flex items-center gap-3 rounded-ctrl border border-line bg-surface p-3">
                  <span className="h-9 w-9 shrink-0 rounded-full border border-black/15" style={{ backgroundColor: m.hex }} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-ink">{m.name}</p>
                    <p className="truncate text-[0.7rem] text-muted">{m.origin}</p>
                  </div>
                </div>
              ))}
            </div>
            <ul className="mt-6 space-y-2 text-sm text-ink-2">
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Custom shelf counts, inner secret lockers &amp; glass doors</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> 2, 4, 6, 9, and 12-door modular staff &amp; student lockers</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Up to 5-year structural warranty &amp; formal VAT billing</li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading form…</div>}>
              <QuoteForm mode="custom" defaultType="business" />
            </Suspense>
          </div>
        </div>

        {customisable.items.length > 0 && (
          <div className="mt-16 border-t border-line pt-14">
            <h2 className="display-heading mb-6 text-h2 text-ink">Popular Customisable Steel Units</h2>
            <div className="-mx-2.5 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {customisable.items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
