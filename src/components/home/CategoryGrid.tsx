"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";

const INITIAL_COUNT = 12;

/**
 * Clean 6-column Shop by Category grid:
 * - Shows 2 crisp rows (12 categories) upfront with zero nested scrollbars or scroll-trapping
 * - One smooth toggle reveals the remaining categories inline
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? categories : categories.slice(0, INITIAL_COUNT);
  const extraCount = Math.max(0, categories.length - INITIAL_COUNT);

  return (
    <section data-gsap-section="categories" className="container-site mt-14 md:mt-16" aria-labelledby="cat-title">
      <div data-gsap-heading>
        <SectionHeading
          title={<span id="cat-title">Shop by Category</span>}
          description="Everything for your home, office and hospitality spaces."
        />
      </div>

      <ul className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visible.map((c, idx) => {
          const isExtra = idx >= INITIAL_COUNT;
          return (
            <motion.li
              key={c.id}
              data-gsap-stagger={!isExtra ? "" : undefined}
              initial={isExtra ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: isExtra ? (idx - INITIAL_COUNT) * 0.04 : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/${c.slug}`}
                className="group flex flex-col items-center rounded-card px-2 py-2 text-center transition-colors duration-300 hover:bg-surface/80"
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
                <p className="mt-2.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
                  <span className="link-underline">{c.name}</span>
                </p>
                <p className="mt-0.5 text-xs text-muted">{c.productCount} items</p>
              </Link>
            </motion.li>
          );
        })}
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
