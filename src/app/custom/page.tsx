import { ArrowRight, Check, Palette, Ruler, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProducts } from "@/lib/api";
import { IMAGES } from "@/lib/data/mock";

export const metadata: Metadata = {
  title: "Custom-Made Furniture",
  description: "Tailor exact dimensions, solid sheesham or oak wood, and upholstery swatches crafted in Kathmandu in 3–4 weeks.",
};

const steps = [
  { icon: Ruler, step: "01", title: "Exact Room Measurements", desc: "Share your room layout or let our Kathmandu team measure on-site so every sofa, bed, or wardrobe fits cleanly." },
  { icon: Palette, step: "02", title: "Wood, Finish & Upholstery", desc: "Choose from solid sheesham, walnut, oak, top-grain leather, performance velvet, bouclé, and washable linen swatches." },
  { icon: Sparkles, step: "03", title: "Crafted & Installed in 3–4 Weeks", desc: "Built to specification, quality-checked before dispatch, and delivered & assembled free inside Kathmandu Valley." },
];

const materialSwatches = [
  { name: "Solid Sheesham", origin: "Hardwood", hex: "#7a4a2a" },
  { name: "American Walnut", origin: "Veneer / Solid", hex: "#5b3a24" },
  { name: "Natural Oak", origin: "Kiln-dried", hex: "#c9a373" },
  { name: "Caramel Leather", origin: "Top-grain", hex: "#a8683a" },
  { name: "Forest Velvet", origin: "Stain-resistant", hex: "#2f4f3e" },
  { name: "Rust Bouclé", origin: "Heavy weave", hex: "#b4532f" },
  { name: "Oat Linen", origin: "Washable blend", hex: "#d9cdb8" },
  { name: "Charcoal Weave", origin: "Commercial grade", hex: "#3b3936" },
];

export default async function CustomPage() {
  const customisable = await getProducts({ badges: ["custom"], pageSize: 4 });

  return (
    <>
      <PageHeader
        tone="photo"
        title="Custom Made to Your Measure"
        description="Pick your exact length, corner orientation, solid wood polish, and upholstery swatches. Crafted and installed in Kathmandu within 3–4 weeks."
        image={{ src: IMAGES.bedroomCalm.src, alt: IMAGES.bedroomCalm.alt }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Custom Made" }]}
        actions={
          <ButtonLink href="#custom-form" variant="highlight" size="lg">
            Start a Custom Brief <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      {/* 3 Steps */}
      <section className="container-site mt-14 md:mt-16">
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, step, title, desc }) => (
            <div key={step} className="rounded-card border border-line bg-canvas p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-ctrl bg-accent-soft text-ink">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs font-semibold text-muted">{step}</span>
              </div>
              <h2 className="display-heading mt-5 text-lg font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Materials + Form */}
      <section id="custom-form" className="container-site mt-16 pb-20 md:mt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="display-heading text-h2 text-ink">Real Swatches You Can Touch</h2>
            <p className="mt-2.5 text-[0.95rem] text-ink-2">
              Over 120 upholstery fabrics, leathers, and timber finishes are ready to compare at our Kathmandu showroom.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {materialSwatches.map((m) => (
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
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Free swatch review at our Kathmandu showroom</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Same 2-year structural warranty as imported pieces</li>
              <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Transparent quote before production begins</li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading form…</div>}>
              <QuoteForm mode="custom" defaultType="home" />
            </Suspense>
          </div>
        </div>

        {customisable.items.length > 0 && (
          <div className="mt-16 border-t border-line pt-14">
            <h2 className="display-heading mb-6 text-h2 text-ink">Popular Customisable Designs</h2>
            <div className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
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
