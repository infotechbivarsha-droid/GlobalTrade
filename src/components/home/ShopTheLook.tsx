"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ProductSummary, ShopTheLook as Look } from "@/lib/types";
import { cn, formatNPR } from "@/lib/utils";

/** Interactive room hotspot showcase with crisp storefront styling */
export function ShopTheLook({ look, products }: { look: Look; products: ProductSummary[] }) {
  const [active, setActive] = useState<string | null>(look.hotspots[0]?.productId ?? null);
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));

  return (
    <section data-gsap-section="look" className="container-site mt-16 md:mt-20" aria-labelledby="look-title">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div data-gsap-split-left className="lg:col-span-4">
          <h2 id="look-title" className="display-heading text-h2 font-medium text-ink">
            Shop the Room: {look.title}
          </h2>
          <p className="mt-2.5 text-[0.95rem] text-ink-2">
            Tap any hotspot to see the exact piece styled by our Imadol showroom team.
          </p>

          <ul className="mt-6 divide-y divide-line border-y border-line">
            {look.hotspots.map((h) => {
              const p = byId[h.productId];
              if (!p) return null;
              const on = active === h.productId;
              return (
                <li key={h.productId}>
                  <Link
                    href={`/product/${p.slug}`}
                    onMouseEnter={() => setActive(h.productId)}
                    onFocus={() => setActive(h.productId)}
                    className={cn(
                      "group flex items-center gap-3.5 rounded-ctrl px-2 py-3.5 transition-all duration-250 hover:bg-surface/80",
                      on && "bg-surface/60",
                    )}
                  >
                    <span className={cn("relative h-14 w-14 shrink-0 overflow-hidden rounded-ctrl bg-surface ring-offset-2 ring-offset-canvas transition", on && "ring-2 ring-accent")}>
                      <Image src={p.images[0].src} alt="" fill sizes="56px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink group-hover:text-accent-mid">{p.name}</span>
                      <span className="block truncate text-xs text-muted">{p.subtitle}</span>
                    </span>
                    <span className="text-sm font-semibold tabular-nums">{formatNPR(p.price)}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div data-gsap-split-right className="relative lg:col-span-8">
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-surface">
            <Image src={look.image.src} alt={look.image.alt} fill sizes="(min-width: 1024px) 64vw, 100vw" className="object-cover" />
          </div>
          {look.hotspots.map((h) => {
            const p = byId[h.productId];
            if (!p) return null;
            const on = active === h.productId;
            return (
              <div key={h.productId} className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
                <button
                  onClick={() => setActive(on ? null : h.productId)}
                  onMouseEnter={() => setActive(h.productId)}
                  aria-label={`Show ${p.name}`}
                  aria-expanded={on}
                  className="relative -translate-x-1/2 -translate-y-1/2"
                >
                  <span className={cn("absolute inset-0 rounded-full bg-white/75", !on && "animate-ping")} />
                  <span className={cn("relative grid h-8 w-8 place-items-center rounded-full shadow-float transition-colors", on ? "bg-accent text-white" : "bg-white text-ink")}>
                    <Plus className={cn("h-4 w-4 transition-transform duration-200", on && "rotate-45")} />
                  </span>
                </button>
                <AnimatePresence>
                  {on && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className={cn("absolute bottom-7 z-10 w-56 rounded-card border border-line bg-white p-2.5 shadow-float", h.x > 60 ? "right-0" : "left-0")}
                    >
                      <Link href={`/product/${p.slug}`} className="flex items-center gap-3">
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-ctrl bg-surface">
                          <Image src={p.images[0].src} alt="" fill sizes="48px" className="object-cover" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-ink">{p.name}</span>
                          <span className="block text-xs font-semibold text-accent tabular-nums">{formatNPR(p.price)}</span>
                        </span>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
