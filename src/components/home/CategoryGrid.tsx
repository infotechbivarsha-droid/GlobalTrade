"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";

/**
 * 6-column Shop by Category grid with a dedicated top-to-bottom vertical scroller:
 * - Shows 2 clean rows upfront (~440px tall) and scrolls vertically to reveal all 16 categories
 * - Always-visible, draggable vertical scrollbar rail on the right + up/down header controls
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [canUp, setCanUp] = useState(false);
  const [canDown, setCanDown] = useState(true);
  const [thumb, setThumb] = useState({ heightPct: 62, topPct: 0 });
  const dragging = useRef(false);

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    setCanUp(el.scrollTop > 4);
    setCanDown(el.scrollTop < max - 4);
    const heightPct = el.scrollHeight > 0 ? Math.min(100, Math.max(20, (el.clientHeight / el.scrollHeight) * 100)) : 100;
    const progress = max > 0 ? el.scrollTop / max : 0;
    setThumb({ heightPct, topPct: progress * (100 - heightPct) });
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const scrollToClientY = (clientY: number, smooth = false) => {
    const el = scroller.current;
    const tr = track.current;
    if (!el || !tr) return;
    const rect = tr.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    el.scrollTo({ top: ratio * max, behavior: smooth ? "smooth" : "auto" });
  };

  const step = (dir: -1 | 1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ top: dir * 230, behavior: "smooth" });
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
              disabled={!canUp}
              aria-label="Scroll categories up"
              className="grid h-9 w-9 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              onClick={() => step(1)}
              disabled={!canDown}
              aria-label="Scroll categories down"
              className="grid h-9 w-9 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        }
      />

      <div className="relative flex gap-4 sm:gap-5">
        <div className="relative min-w-0 flex-1">
          <ul
            id="category-grid-list"
            ref={scroller}
            onScroll={sync}
            className="no-scrollbar grid max-h-[455px] grid-cols-2 gap-x-5 gap-y-7 overflow-y-auto pr-1 pt-1 pb-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {categories.map((c) => (
              <li key={c.id}>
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
              </li>
            ))}
          </ul>

          {/* Subtle bottom fade hint while more rows exist below */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-canvas to-transparent transition-opacity duration-300 ${canDown ? "opacity-100" : "opacity-0"}`}
          />
        </div>

        {/* Dedicated always-visible vertical scroller track on the right */}
        <div className="flex flex-col py-2">
          <div
            ref={track}
            role="scrollbar"
            aria-controls="category-grid-list"
            aria-orientation="vertical"
            aria-valuenow={Math.round(thumb.topPct)}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            onPointerDown={(e) => {
              dragging.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scrollToClientY(e.clientY, false);
            }}
            onPointerMove={(e) => {
              if (dragging.current) scrollToClientY(e.clientY, false);
            }}
            onPointerUp={() => {
              dragging.current = false;
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                step(1);
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                step(-1);
              }
            }}
            className="relative w-1.5 flex-1 cursor-pointer rounded-full bg-line"
          >
            <span
              className="absolute left-0 block w-full rounded-full bg-accent transition-colors hover:bg-accent-hover"
              style={{ height: `${thumb.heightPct}%`, top: `${thumb.topPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
