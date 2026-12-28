"use client";

import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { gsap, useGSAP } from "@/lib/gsap";
import type { ProductSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

const groups = [
  { key: "all", label: "All Popular" },
  { key: "steel", label: "Steel Daraz & Filing" },
  { key: "seating", label: "Chairs & Sofas" },
  { key: "security", label: "Godrej Safes & Locks" },
  { key: "custom", label: "Custom & Bulk" },
] as const;

type GroupKey = (typeof groups)[number]["key"];

/** Soft-tinted B2B supply band with category tabs + 4-col Request grid (zero public prices) */
export function DealsGrid({ products }: { products: ProductSummary[] }) {
  const [group, setGroup] = useState<GroupKey>("all");
  const [switched, setSwitched] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const curatedAll = products.filter((p) => ["p1", "p4", "p3", "p8", "p12", "p15", "p17", "p18"].includes(p.id));
  const filtered =
    group === "all"
      ? curatedAll
      : products.filter((p) => {
          if (group === "steel") return ["steel-daraz", "filing-cabinets", "lockers", "angle-racks", "bookcases"].includes(p.categorySlug);
          if (group === "seating") return ["office-chairs", "office-sofas", "visitor-seating"].includes(p.categorySlug);
          if (group === "security") return ["godrej-safes", "padlocks"].includes(p.categorySlug);
          return p.badges.includes("custom") || Boolean(p.quoteOnly) || Boolean(p.bulkMinQty);
        });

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
              duration: 0.4,
              stagger: 0.05,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        } else {
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.58,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: grid, start: "top 86%", once: true },
          });
        }
      });
    },
    { scope: gridRef, dependencies: [group, switched] },
  );

  return (
    <section data-gsap-section="budget" className="mt-16 border-t border-line bg-canvas pt-14 md:mt-20 md:pt-16" aria-labelledby="supply-title">
      <div className="container-site">
        <div data-gsap-heading className="mb-7 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="supply-title" className="display-heading text-h2 font-medium text-ink">
              Popular Office Furniture
            </h2>
            <p className="mt-1.5 text-[0.95rem] text-ink-2">
              Choose any item to ask for a price quote with VAT bill and delivery.
            </p>
          </div>
          <Link
            href="/quote?type=business"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-ctrl bg-cta px-4 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cta-hover"
          >
            <FileText className="h-3.5 w-3.5 text-highlight" /> Request for Quotation <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mb-7 flex flex-wrap gap-2" role="tablist" aria-label="B2B supply categories">
          {groups.map((g) => (
            <button
              key={g.key}
              role="tab"
              aria-selected={group === g.key}
              onClick={() => {
                if (g.key !== group) {
                  setSwitched(true);
                  setGroup(g.key);
                }
              }}
              className={cn(
                "h-9 rounded-full px-4 text-sm font-medium transition-all duration-200",
                group === g.key
                  ? "bg-cta text-white shadow-xs"
                  : "border border-line bg-canvas text-ink-2 hover:border-ink/30 hover:text-ink",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
