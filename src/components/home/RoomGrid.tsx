"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Room } from "@/lib/types";

/** Sideways horizontal slider for Shop by Room with prev/next arrows & smooth snap scrolling */
export function RoomGrid({ rooms }: { rooms: Room[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const step = (dir: -1 | 1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.72, behavior: "smooth" });
  };

  return (
    <section data-gsap-section="rooms" className="container-site mt-16 md:mt-20" aria-labelledby="rooms-title">
      <div data-gsap-heading>
        <SectionHeading
          title={<span id="rooms-title">Furnish by Sector</span>}
          description="Steel furniture, chairs, office sofas, safes, and stationery tailored for offices, banks, receptions, and institutions."
          action={
            <div className="flex items-center gap-3">
              <Link href="/rooms" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4">
                All Sectors <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => step(-1)}
                  disabled={!canPrev}
                  aria-label="Previous rooms"
                  className="grid h-9 w-9 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => step(1)}
                  disabled={!canNext}
                  aria-label="Next rooms"
                  className="grid h-9 w-9 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:border-line disabled:hover:bg-canvas disabled:hover:text-ink"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          }
        />
      </div>

      <ul
        ref={rail}
        onScroll={sync}
        className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-2 pt-1"
      >
        {rooms.map((r) => (
          <li key={r.slug} data-gsap-stagger-x className="w-[74%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[22.8%]">
            <Link href={`/rooms/${r.slug}`} className="group block transition-transform duration-300 ease-out-soft hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface transition-shadow duration-300 group-hover:shadow-card">
                <Image
                  src={r.image.src}
                  alt={r.image.alt}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 768px) 31vw, 74vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.07]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1 rounded-ctrl bg-white/95 px-2.5 py-1 text-xs font-medium text-ink opacity-0 shadow-xs transition-all duration-300 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </div>
              <h3 className="mt-3 text-[0.98rem] font-semibold text-ink transition-colors group-hover:text-accent-mid">{r.name}</h3>
              <p className="mt-0.5 text-xs text-ink-2">{r.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
