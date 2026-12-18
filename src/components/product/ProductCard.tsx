"use client";

import { Heart, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useHydrated } from "@/components/ui/motion";
import type { ProductBadge, ProductSummary } from "@/lib/types";
import { cn, discountPercent, formatNPR } from "@/lib/utils";
import { useCart, useToast, useWishlist } from "@/store";

const badgeLabel: Record<ProductBadge, string> = {
  new: "New",
  bestseller: "Bestseller",
  sale: "Sale",
  ready_stock: "Ready Stock",
  custom: "Customisable",
};

/**
 * Clean storefront product card with tactile hover micro-interactions:
 * - Full-fit 3:2 frame (zero furniture cropping), smooth hover zoom + subtle elevation
 * - No star ratings; interactive color swatches on title row with scale pop
 * - Direct '+ Add to Cart' / 'Request Quote' with fill sweep & icon rotation
 */
export function ProductCard({ product, priority = false, className }: { product: ProductSummary; priority?: boolean; className?: string }) {
  const [swatch, setSwatch] = useState(product.swatches[0]);
  const hydrated = useHydrated();
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const showToast = useToast((s) => s.show);
  const add = useCart((s) => s.add);
  const off = discountPercent(product.price, product.compareAtPrice);
  const href = `/product/${product.slug}`;
  const img = product.images[0];

  return (
    <article
      className={cn(
        "group flex flex-col rounded-card border border-transparent p-2.5 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-ink/20 hover:bg-canvas hover:shadow-card",
        className,
      )}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[6px] bg-[#ECEFF2]">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 23vw, (min-width: 768px) 32vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]"
          />
          <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/[0.04]" />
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
          onClick={() => {
            const nextSaved = !wished;
            toggleWish(product.id);
            showToast(
              nextSaved ? `Saved ${product.name} to wishlist` : `Removed ${product.name}`,
              nextSaved ? { label: "View", href: "/wishlist" } : undefined,
            );
          }}
          aria-pressed={hydrated ? wished : false}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="group/wish absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-ink shadow-xs transition-all duration-200 hover:scale-110 hover:bg-ink hover:text-white active:scale-95"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              hydrated && wished && "fill-accent text-accent group-hover/wish:fill-highlight group-hover/wish:text-highlight",
            )}
          />
        </button>
      </div>

      {/* Meta: Title + Color swatches right-aligned */}
      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 truncate text-[0.95rem] font-medium text-ink">
            <Link href={href} className="link-underline pb-0.5">{product.name}</Link>
          </h3>
          {product.swatches.length > 0 && (
            <div className="flex shrink-0 items-center gap-1.5" role="radiogroup" aria-label="Color options">
              {product.swatches.map((s) => (
                <button
                  key={s.id}
                  role="radio"
                  aria-checked={swatch?.id === s.id}
                  aria-label={s.name}
                  title={s.name}
                  onClick={() => setSwatch(s)}
                  className={cn(
                    "h-3.5 w-3.5 rounded-full border border-ink/20 ring-offset-2 ring-offset-canvas transition-transform duration-200 hover:scale-125",
                    swatch?.id === s.id && "scale-110 ring-1 ring-ink",
                  )}
                  style={{ backgroundColor: s.hex }}
                />
              ))}
            </div>
          )}
        </div>
        <p className="mt-0.5 truncate text-xs text-muted">{product.subtitle}</p>

        {/* Price */}
        <p className="mt-2 flex items-baseline gap-2">
          {product.quoteOnly ? (
            <span className="text-sm font-semibold text-ink">Price on request</span>
          ) : (
            <>
              <span className="text-[0.95rem] font-semibold text-ink tabular-nums">{formatNPR(product.price)}</span>
              {off > 0 && <s className="text-xs text-muted tabular-nums">{formatNPR(product.compareAtPrice!)}</s>}
            </>
          )}
        </p>

        {/* Action */}
        <div className="mt-3 pt-1">
          {product.quoteOnly ? (
            <Link
              href={`/quote?product=${product.slug}`}
              className="flex h-9 w-full items-center justify-center rounded-ctrl bg-accent-mid text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta hover:shadow-[0_8px_18px_-10px_rgb(8_20_36/0.55)] active:translate-y-0 active:scale-[0.98]"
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
              className="group/add flex h-9 w-full items-center justify-center gap-1.5 rounded-ctrl bg-cta text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_10px_20px_-10px_rgb(8_20_36/0.6)] active:translate-y-0 active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5 transition-transform duration-250 group-hover/add:rotate-90" /> Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
