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
  ready_stock: "Ready Stock",
  custom: "Customisable",
};

/**
 * Clean storefront product card (Ferm Living × Wooden Street × Normann pattern):
 * Sharp 8px frame, studio surface, clear NPR price + MRP + % off, swatches,
 * and always-accessible outlined '+ Add to Cart' or 'Request Quote' action.
 */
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
    <article className={cn("group flex flex-col", className)}>
      <div className="relative aspect-[4/4] overflow-hidden rounded-card bg-surface">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 23vw, (min-width: 768px) 32vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
          />
        </Link>

        {/* Crisp corner badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          {off > 0 && <span className="rounded bg-accent px-2 py-0.5 text-[0.7rem] font-semibold text-white">{off}% OFF</span>}
          {product.badges
            .filter((b) => b !== "sale")
            .slice(0, 1)
            .map((b) => (
              <span key={b} className="rounded bg-white/95 px-2 py-0.5 text-[0.7rem] font-medium text-ink shadow-xs">
                {badgeLabel[b]}
              </span>
            ))}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleWish(product.id)}
          aria-pressed={hydrated ? wished : false}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/95 shadow-xs transition-transform hover:scale-105"
        >
          <Heart className={cn("h-4 w-4 transition-colors", hydrated && wished ? "fill-accent text-accent" : "text-ink")} />
        </button>
      </div>

      {/* Meta */}
      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate text-[0.95rem] font-medium text-ink">
            <Link href={href} className="hover:underline underline-offset-4">{product.name}</Link>
          </h3>
          {product.rating && (
            <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-ink-2" aria-label={`Rated ${product.rating.average} out of 5`}>
              <Star className="h-3.5 w-3.5 fill-highlight text-highlight" /> {product.rating.average}
            </span>
          )}
        </div>
        <p className="mt-0.5 truncate text-xs text-muted">{product.subtitle}</p>

        {/* Price + swatches */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <p className="flex items-baseline gap-2">
            {product.quoteOnly ? (
              <span className="text-sm font-semibold text-ink">Price on request</span>
            ) : (
              <>
                <span className="text-[0.95rem] font-semibold text-ink tabular-nums">{formatNPR(product.price)}</span>
                {off > 0 && <s className="text-xs text-muted tabular-nums">{formatNPR(product.compareAtPrice!)}</s>}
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
                    "h-4 w-4 rounded-full border border-ink/20 ring-offset-2 ring-offset-canvas transition-shadow",
                    swatch?.id === s.id && "ring-1 ring-ink",
                  )}
                  style={{ backgroundColor: s.hex }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Always-visible clean add-to-cart / quote button (Ferm Living + Guchaa pattern) */}
        <div className="mt-3 pt-1">
          {product.quoteOnly ? (
            <Link
              href={`/quote?product=${product.slug}`}
              className="flex h-9 w-full items-center justify-center rounded-ctrl border border-ink/25 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              Request Quote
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
              className="flex h-9 w-full items-center justify-center gap-1.5 rounded-ctrl border border-line bg-white text-xs font-medium text-ink transition-colors hover:border-cta hover:bg-cta hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" /> Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
