"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";

/**
 * 2-row Shop by Category grid (preserves the spacious 6×2 plain cutout look)
 * with its own always-visible, draggable horizontal scroller bar underneath.
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [thumb, setThumb] = useState({ widthPct: 72, leftPct: 0 });
  const dragging = useRef(false);

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    const widthPct = el.scrollWidth > 0 ? Math.min(100, Math.max(18, (el.clientWidth / el.scrollWidth) * 100)) : 100;
    const progress = max > 0 ? el.scrollLeft / max : 0;
    setThumb({ widthPct, leftPct: progress * (100 - widthPct) });
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const scrollToClientX = (clientX: number, smooth = false) => {
    const el = scroller.current;
    const tr = track.current;
    if (!el || !tr) return;
    const rect = tr.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollTo({ left: ratio * max, behavior: smooth ? "smooth" : "auto" });
  };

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
        id="category-grid-list"
        ref={scroller}
        onScroll={sync}
        className="no-scrollbar grid grid-flow-col grid-rows-2 auto-cols-[44%] gap-x-5 gap-y-7 overflow-x-auto pb-4 sm:auto-cols-[29%] md:auto-cols-[21.5%] lg:auto-cols-[15.2%]"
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
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 22vw, 44vw"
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

      {/* Dedicated always-visible, interactive horizontal scroller bar */}
      <div className="mt-3 flex items-center gap-4">
        <div
          ref={track}
          role="scrollbar"
          aria-controls="category-grid-list"
          aria-orientation="horizontal"
          aria-valuenow={Math.round(thumb.leftPct)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scrollToClientX(e.clientX, false);
          }}
          onPointerMove={(e) => {
            if (dragging.current) scrollToClientX(e.clientX, false);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="relative h-1.5 flex-1 cursor-pointer rounded-full bg-line"
        >
          <span
            className="absolute top-0 block h-full rounded-full bg-ink transition-[background-color] hover:bg-accent-mid"
            style={{ width: `${thumb.widthPct}%`, left: `${thumb.leftPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
