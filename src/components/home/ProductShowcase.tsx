"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import type { ProductSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

type Tab = { key: string; label: string; products: ProductSummary[]; href: string };

/**
 * 4-column tabbed storefront product grid (Wakefit / Ferm Living / Nilkamal / HomeTown pattern).
 */
export function ProductShowcase({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].key);
  const tab = tabs.find((t) => t.key === active)!;

  return (
    <section className="container-site mt-16 md:mt-20" aria-labelledby="showcase-title">
      <div className="mb-7 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="showcase-title" className="display-heading text-h2 font-medium text-ink">
            Best Sellers &amp; New Arrivals
          </h2>
          <p className="mt-1.5 text-[0.95rem] text-ink-2">
            Transparent NPR pricing, real material swatches, and fast delivery across Kathmandu Valley.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div role="tablist" aria-label="Product collections" className="inline-flex rounded-ctrl border border-line bg-surface p-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                id={`tab-${t.key}`}
                aria-selected={t.key === active}
                aria-controls={`panel-${t.key}`}
                onClick={() => setActive(t.key)}
                className={cn(
                  "rounded-[4px] px-3.5 py-1.5 text-sm font-medium transition-all duration-200",
                  t.key === active ? "bg-cta text-white shadow-xs" : "text-ink-2 hover:bg-white hover:text-ink",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          <Link href={tab.href} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div
        id={`panel-${tab.key}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab.key}`}
        className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {tab.products.slice(0, 8).map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 4} />
        ))}
      </div>
    </section>
  );
}
