"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import type { ProductSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

type Tab = { key: string; label: string; products: ProductSummary[]; href: string };

export function ProductTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].key);
  const rail = useRef<HTMLUListElement>(null);
  const tab = tabs.find((t) => t.key === active)!;

  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="mt-24 md:mt-32" aria-labelledby="picks-title">
      <div className="container-site">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-rust">Loved in Kathmandu</p>
            <h2 id="picks-title" className="serif-soft text-h2">Pieces people keep coming back for</h2>
          </div>
          <div className="flex items-center gap-3">
            <div role="tablist" aria-label="Product collections" className="flex rounded-pill border border-line bg-white/50 p-1">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  role="tab"
                  id={`tab-${t.key}`}
                  aria-selected={t.key === active}
                  aria-controls={`panel-${t.key}`}
                  onClick={() => {
                    setActive(t.key);
                    rail.current?.scrollTo({ left: 0 });
                  }}
                  className={cn(
                    "rounded-pill px-4 py-2 text-sm font-medium transition-colors duration-300",
                    t.key === active ? "bg-ink text-cream" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="hidden gap-2 md:flex">
              <button onClick={() => scroll(-1)} aria-label="Scroll left" className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-cream">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button onClick={() => scroll(1)} aria-label="Scroll right" className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-cream">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-site">
        <ul
          ref={rail}
          id={`panel-${tab.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.key}`}
          className="no-scrollbar -mx-[clamp(1.25rem,4vw,3rem)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3rem)] px-[clamp(1.25rem,4vw,3rem)] pb-4"
        >
          {tab.products.map((p, i) => (
            <li key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] xl:w-[23.5%]">
              <ProductCard product={p} priority={i < 2} />
            </li>
          ))}
          <li className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] xl:w-[23.5%]">
            <Link href={tab.href} className="group flex aspect-[4/5] flex-col justify-end rounded-card bg-espresso p-8 text-cream">
              <p className="serif-soft text-3xl leading-tight">See all {tab.label.toLowerCase()}</p>
              <span className="mt-6 grid h-12 w-12 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
