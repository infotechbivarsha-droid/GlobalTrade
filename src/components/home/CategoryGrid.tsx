"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

const INITIAL_COUNT = 12;

/**
 * Clean 6-column Shop by Category grid:
 * - Shows 2 crisp rows (12 categories) upfront with zero scroll-reveal flicker
 * - Clean inline toggle reveals the remaining categories
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? categories : categories.slice(0, INITIAL_COUNT);
  const extraCount = Math.max(0, categories.length - INITIAL_COUNT);

  return (
    <section className="container-site mt-20 md:mt-24" aria-labelledby="cat-title">
      <div className="mb-7 flex flex-col gap-2 md:mb-9 md:flex-row md:items-baseline md:justify-between md:gap-8">
        <h2 id="cat-title" className="display-heading shrink-0 text-h2 font-medium text-ink">
          Shop by Category
        </h2>
        <p className="text-balance text-sm text-ink-2 md:text-right">
          Steel daraz, office chairs, sofas, Godrej safes, padlocks, racks &amp; stationery.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visible.map((c) => (
          <li key={c.id} className="bg-canvas">
            <Link
              href={`/${c.slug}`}
              className="group flex h-full flex-col items-center px-4 py-6 text-center transition-colors duration-250 hover:bg-surface/80 sm:px-5 sm:py-7"
            >
              <div className="relative aspect-[5/4] w-full">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 23vw, 46vw"
                  className="object-contain mix-blend-multiply transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5 group-hover:scale-[1.06]"
                />
              </div>
              <p className="mt-3 text-sm font-medium text-ink">
                <span className="link-underline">{c.name}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted">{c.productCount} items</p>
            </Link>
          </li>
        ))}
      </ul>

      {extraCount > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/20 bg-canvas px-6 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-cta hover:text-white hover:shadow-[0_10px_22px_-12px_rgb(8_20_36/0.45)] active:translate-y-0"
          >
            <span>{expanded ? "Show Fewer Categories" : `Show All ${categories.length} Categories`}</span>
            <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", expanded && "rotate-180")} />
          </button>
        </div>
      )}
    </section>
  );
}
