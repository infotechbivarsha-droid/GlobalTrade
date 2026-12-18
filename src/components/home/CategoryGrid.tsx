"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";

/**
 * Horizontal slider for Shop by Category (replaces "View All").
 * Plain isolated colorful studio cutouts directly on pure white,
 * with crisp arrow controls and smooth snap scrolling.
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = () => {
    const el = rail.current;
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
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.72, behavior: "smooth" });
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
              aria-label="Previous categories"
              className="grid h-10 w-10 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => step(1)}
              disabled={!canNext}
              aria-label="Next categories"
              className="grid h-10 w-10 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        }
      />

      <ul
        ref={rail}
        onScroll={sync}
        className="no-scrollbar -mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-3"
      >
        {categories.slice(0, 12).map((c) => (
          <li
            key={c.id}
            className="w-[46%] shrink-0 snap-start sm:w-[30%] md:w-[22.5%] lg:w-[15.2%]"
          >
            <Link href={`/${c.slug}`} className="group flex flex-col items-center rounded-card px-2 py-2 text-center transition-colors duration-300 hover:bg-surface/60">
              <div className="relative aspect-[5/4] w-full">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 23vw, 46vw"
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
