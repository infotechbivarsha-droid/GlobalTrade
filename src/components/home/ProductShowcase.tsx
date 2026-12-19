"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { gsap, useGSAP } from "@/lib/gsap";
import type { ProductSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

type Tab = { key: string; label: string; products: ProductSummary[]; href: string };

/**
 * 4-column tabbed storefront product grid with crisp GSAP scroll-reveal & tab switch stagger.
 */
export function ProductShowcase({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].key);
  const [switched, setSwitched] = useState(false);
  const tab = tabs.find((t) => t.key === active)!;
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;
      const cards = grid.querySelectorAll(":scope > article");
      if (!cards.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (switched) {
          gsap.fromTo(
            cards,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.045,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        } else {
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.58,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: grid, start: "top 86%", once: true },
          });
        }
      });
    },
    { scope: gridRef, dependencies: [active, switched] },
  );

  return (
    <section data-gsap-section="showcase" className="container-site mt-16 md:mt-20" aria-labelledby="showcase-title">
      <div data-gsap-heading className="mb-7 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between">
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
                onClick={() => {
                  if (t.key !== active) {
                    setSwitched(true);
                    setActive(t.key);
                  }
                }}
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
        ref={gridRef}
        id={`panel-${tab.key}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab.key}`}
        className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {tab.products.slice(0, 8).map((p, i) => (
          <ProductCard key={`${active}-${p.id}`} product={p} priority={i < 4} />
        ))}
      </div>
    </section>
  );
}
