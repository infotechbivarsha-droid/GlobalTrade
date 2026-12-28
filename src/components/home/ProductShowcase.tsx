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
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.3,
              stagger: 0.025,
              ease: "power2.out",
              clearProps: "transform,opacity",
            },
          );
        } else {
          gsap.from(cards, {
            y: 12,
            opacity: 0,
            duration: 0.36,
            stagger: 0.028,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: grid, start: "top 98%", once: true },
          });
        }
      });
    },
    { scope: gridRef, dependencies: [active, switched] },
  );

  return (
    <section data-gsap-section="showcase" className="container-site mt-24 md:mt-28" aria-labelledby="showcase-title">
      <div data-gsap-heading className="mb-8 md:mb-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="showcase-title" className="display-heading text-h2 font-medium text-ink">
            Best Sellers &amp; New Arrivals
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 lg:justify-end">
            <div role="tablist" aria-label="Product collections" className="flex flex-wrap items-center gap-6">
              {tabs.map((t) => {
                const isActive = t.key === active;
                return (
                  <button
                    key={t.key}
                    role="tab"
                    id={`tab-${t.key}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${t.key}`}
                    onClick={() => {
                      if (t.key !== active) {
                        setSwitched(true);
                        setActive(t.key);
                      }
                    }}
                    className={cn(
                      "relative pb-1.5 text-sm transition-colors duration-200",
                      isActive
                        ? "font-semibold text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-ink"
                        : "font-medium text-muted hover:text-ink",
                    )}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <Link href={tab.href} className="inline-flex items-center gap-1 pb-1.5 text-sm font-medium text-ink hover:opacity-75">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div
        ref={gridRef}
        id={`panel-${tab.key}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab.key}`}
        className="-mx-2.5 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4"
      >
        {tab.products.slice(0, 8).map((p, i) => (
          <ProductCard key={`${active}-${p.id}`} product={p} priority={i < 4} />
        ))}
      </div>
    </section>
  );
}
