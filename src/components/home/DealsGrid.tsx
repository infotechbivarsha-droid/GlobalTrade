"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import type { ProductSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

const bands = [
  { key: "all", label: "All Picks" },
  { key: "under50", label: "Under Rs. 50,000" },
  { key: "mid", label: "Rs. 50,000 – 1,25,000" },
  { key: "premium", label: "Above Rs. 1,25,000" },
  { key: "quote", label: "Bulk & Quote" },
] as const;

type BandKey = (typeof bands)[number]["key"];

/** Soft-tinted band with budget filters + 4-col product grid (Wooden Street / Ellementry / HomeTown pattern) */
export function DealsGrid({ products }: { products: ProductSummary[] }) {
  const [band, setBand] = useState<BandKey>("all");

  const curatedAll = products.filter((p) => ["p3", "p6", "p12", "p14", "p4", "p13", "p11", "p16"].includes(p.id));
  const filtered =
    band === "all"
      ? curatedAll
      : products.filter((p) => {
          if (band === "quote") return Boolean(p.quoteOnly);
          if (p.quoteOnly) return false;
          if (band === "under50") return p.price < 50000;
          if (band === "mid") return p.price >= 50000 && p.price <= 125000;
          return p.price > 125000;
        });

  return (
    <section className="mt-16 border-y border-line bg-band py-14 md:mt-20 md:py-16" aria-labelledby="budget-title">
      <div className="container-site">
        <div className="mb-7 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="budget-title" className="display-heading text-h2 font-medium text-ink">
              Shop by Budget
            </h2>
            <p className="mt-1.5 text-[0.95rem] text-ink-2">
              Quality furniture for first apartments, family homes, and executive spaces.
            </p>
          </div>
          <Link href="/offers" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4">
            See All Offers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="Price range">
          {bands.map((b) => (
            <button
              key={b.key}
              role="tab"
              aria-selected={band === b.key}
              onClick={() => setBand(b.key)}
              className={cn(
                "rounded-ctrl border px-3.5 py-2 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 sm:text-sm",
                band === b.key
                  ? "border-cta bg-cta text-white shadow-[0_8px_18px_-10px_rgb(8_20_36/0.5)]"
                  : "border-line bg-white text-ink-2 hover:border-ink hover:text-ink",
              )}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
