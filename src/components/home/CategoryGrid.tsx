"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";

/**
 * 2-row Shop by Category grid with its own sleek horizontal scroller:
 * - Preserves the spacious 2-row layout of plain colorful cutouts on white
 * - Scrollable horizontally with a visible custom thin scrollbar + subtle prev/next buttons
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = () => {
    const el = scroller.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, []);

  const step = (dir: -1 | 1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.65, behavior: "smooth" });
  };

  return (
    <section className="container-site mt-14 md:mt-16" aria-labelledby="cat-title">
      <SectionHeading
        title={<span id="cat-title">Shop by Category</span>}
        description="Everything for your home, office and hospitality spaces."
        action={
          <div className="flex items-center gap-2">
            <button
              onClick={() => step(-1)}
              disabled={!canPrev}
              aria-label="Scroll categories left"
              className="grid h-9 w-9 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => step(1)}
              disabled={!canNext}
              aria-label="Scroll categories right"
              className="grid h-9 w-9 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        }
      />

      <ul
        ref={scroller}
        onScroll={sync}
        className="category-scroller grid grid-flow-col grid-rows-2 auto-cols-[46%] gap-x-5 gap-y-7 overflow-x-auto pb-6 sm:auto-cols-[30%] md:auto-cols-[22%] lg:auto-cols-[17.5%]"
      >
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={`/${c.slug}`}
              className="group flex flex-col items-center rounded-card px-2 py-2 text-center transition-colors duration-300 hover:bg-surface/65"
            >
              <div className="relative aspect-[5/4] w-full">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 17vw, (min-width: 768px) 22vw, 46vw"
                  className="object-contain mix-blend-multiply transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5 group-hover:scale-[1.06]"
                />
              </div>
              <p className="mt-2.5 text-sm font-medium text-ink transition-colors group-hover:text-accent-mid">
                <span className="link-underline">{c.name}</span>
              </p>
              <p className="mt-0.5 text-xs text-muted">{c.productCount} items</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
