"use client";

import { Heart, Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useHydrated } from "@/components/ui/motion";
import type { ProductBadge, ProductSummary } from "@/lib/types";
import { cn, discountPercent, formatNPR } from "@/lib/utils";
import { useCart, useWishlist } from "@/store";

const badgeLabel: Record<ProductBadge, string> = {
  new: "New",
  bestseller: "Bestseller",
  sale: "Sale",
  ready_stock: "Ready stock",
  custom: "Customisable",
};

export function ProductCard({ product, priority = false, className }: { product: ProductSummary; priority?: boolean; className?: string }) {
  const [swatch, setSwatch] = useState(product.swatches[0]);
  const hydrated = useHydrated();
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const add = useCart((s) => s.add);
  const off = discountPercent(product.price, product.compareAtPrice);
  const href = `/product/${product.slug}`;
  const img = product.images[0];

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 33vw, 70vw"
            className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.04]"
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {off > 0 && <span className="rounded-pill bg-rust px-2.5 py-1 text-[0.7rem] font-semibold text-cream">−{off}%</span>}
          {product.badges
            .filter((b) => b !== "sale")
            .slice(0, 1)
            .map((b) => (
              <span key={b} className="rounded-pill bg-canvas/90 px-2.5 py-1 text-[0.7rem] font-medium text-ink backdrop-blur">
                {badgeLabel[b]}
              </span>
            ))}
        </div>

        <button
          onClick={() => toggleWish(product.id)}
          aria-pressed={hydrated ? wished : false}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-canvas/90 backdrop-blur transition-transform hover:scale-110"
        >
          <Heart className={cn("h-[18px] w-[18px] transition-colors", hydrated && wished ? "fill-rust text-rust" : "text-ink")} />
        </button>

        {/* Quick add — slides up on hover (always visible on touch) */}
        <div className="absolute inset-x-3 bottom-3 translate-y-0 opacity-100 transition-all duration-500 ease-out-soft md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          {product.quoteOnly ? (
            <Link href={`/quote?product=${product.slug}`} className="flex h-11 w-full items-center justify-center gap-2 rounded-pill bg-ink text-sm font-medium text-cream">
              Request a quote
            </Link>
          ) : (
            <button
              onClick={() =>
                add({
                  productId: product.id,
                  variantId: swatch ? `${product.id}-${swatch.id}` : undefined,
                  slug: product.slug,
                  name: product.name,
                  image: img,
                  swatchName: swatch?.name,
                  unitPrice: product.price,
                })
              }
              className="flex h-11 w-full items-center justify-center gap-2 rounded-pill bg-canvas/95 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-ink hover:text-cream"
            >
              <Plus className="h-4 w-4" /> Add to cart
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-[1.02rem] font-medium">
            <Link href={href} className="hover:underline underline-offset-4">{product.name}</Link>
          </h3>
          <p className="truncate text-sm text-muted">{product.subtitle}</p>
        </div>
        {product.rating && (
          <p className="flex shrink-0 items-center gap-1 text-sm text-ink-2" aria-label={`Rated ${product.rating.average} out of 5`}>
            <Star className="h-3.5 w-3.5 fill-brass text-brass" /> {product.rating.average}
          </p>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="flex items-baseline gap-2">
          {product.quoteOnly ? (
            <span className="font-medium">Price on request</span>
          ) : (
            <>
              <span className="font-medium tabular-nums">{formatNPR(product.price)}</span>
              {off > 0 && <s className="text-sm text-muted tabular-nums">{formatNPR(product.compareAtPrice!)}</s>}
            </>
          )}
        </p>
        {product.swatches.length > 1 && (
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Finish">
            {product.swatches.map((s) => (
              <button
                key={s.id}
                role="radio"
                aria-checked={swatch?.id === s.id}
                aria-label={s.name}
                title={s.name}
                onClick={() => setSwatch(s)}
                className={cn(
                  "h-5 w-5 rounded-full border border-ink/15 ring-offset-2 ring-offset-canvas transition-shadow",
                  swatch?.id === s.id && "ring-1 ring-ink",
                )}
                style={{ backgroundColor: s.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
