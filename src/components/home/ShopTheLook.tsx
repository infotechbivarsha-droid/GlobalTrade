"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ProductSummary, ShopTheLook as Look } from "@/lib/types";
import { cn, formatNPR } from "@/lib/utils";

export function ShopTheLook({ look, products }: { look: Look; products: ProductSummary[] }) {
  const [active, setActive] = useState<string | null>(look.hotspots[0]?.productId ?? null);
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));

  return (
    <section className="container-site mt-24 md:mt-32" aria-labelledby="look-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4 text-rust">Shop the look</p>
          <h2 id="look-title" className="serif-soft text-h2">{look.title}</h2>
          <p className="mt-4 max-w-sm text-ink-2">Tap the dots to explore every piece in this room, styled by our in-house team at the showroom.</p>

          <ul className="mt-8 divide-y divide-line border-y border-line">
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
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className={cn("relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand ring-offset-2 ring-offset-canvas transition", on && "ring-2 ring-rust")}>
                      <Image src={p.images[0].src} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">{p.name}</span>
                      <span className="block text-sm text-muted">{p.subtitle}</span>
                    </span>
                    <span className="text-sm font-medium tabular-nums">{formatNPR(p.price)}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative lg:col-span-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sand md:aspect-[16/11]">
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
                  <span className={cn("absolute inset-0 rounded-full bg-cream/70", !on && "animate-ping")} />
                  <span className={cn("relative grid h-9 w-9 place-items-center rounded-full shadow-float transition-colors", on ? "bg-rust text-cream" : "bg-cream text-ink")}>
                    <Plus className={cn("h-4 w-4 transition-transform duration-300", on && "rotate-45")} />
                  </span>
                </button>
                <AnimatePresence>
                  {on && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.22 }}
                      className={cn("absolute bottom-8 z-10 w-56 rounded-2xl bg-canvas p-3 shadow-float", h.x > 60 ? "right-0" : "left-0")}
                    >
                      <Link href={`/product/${p.slug}`} className="flex items-center gap-3">
                        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                          <Image src={p.images[0].src} alt="" fill sizes="56px" className="object-cover" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium leading-tight">{p.name}</span>
                          <span className="block text-sm text-ink-2 tabular-nums">{formatNPR(p.price)}</span>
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
