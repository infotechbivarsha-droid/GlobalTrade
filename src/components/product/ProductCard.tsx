"use client";

import { FileText, Heart, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useHydrated } from "@/components/ui/motion";
import type { ProductBadge, ProductSummary } from "@/lib/types";
import { cn, getStockBadge } from "@/lib/utils";
import { useAdminInventory, useCart, useToast, useWishlist } from "@/store";

const badgeLabel: Record<ProductBadge, string> = {
  new: "New",
  bestseller: "Popular",
  sale: "Featured",
  ready_stock: "In Stock",
  custom: "Custom Size",
};

/**
 * Clean B2B product card (zero public pricing):
 * - Uniform 3:2 studio-gray (#ECEFF2) frame, smooth hover zoom + subtle elevation
 * - No star ratings, no public prices; finish swatches right-aligned on title row
 * - Dual actions: '+ Add to Cart' (build multi-item cart/RFQ) AND direct 'Request'
 */
export function ProductCard({ product, priority = false, className }: { product: ProductSummary; priority?: boolean; className?: string }) {
  const [swatch, setSwatch] = useState(product.swatches[0]);
  const hydrated = useHydrated();
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const add = useCart((s) => s.add);
  const showToast = useToast((s) => s.show);
  const stockOverride = useAdminInventory((s) => s.stockOverrides[product.id]);
  const isOutOfStock = hydrated && stockOverride === "out_of_stock";
  const stockBadge = hydrated ? getStockBadge(stockOverride) : null;
  const href = `/product/${product.slug}`;
  const img = product.images[0];
  const requestHref = `/quote?type=business&category=${encodeURIComponent(product.categorySlug)}&product=${encodeURIComponent(product.name)}${
    swatch ? `&finish=${encodeURIComponent(swatch.name)}` : ""
  }`;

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

        {/* Crisp corner badge (reflects live admin stock overrides) */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          {stockBadge ? (
            <span className={cn("rounded px-2 py-0.5 text-[0.7rem] font-semibold shadow-xs", stockBadge.tone)}>
              {stockBadge.label}
            </span>
          ) : (
            product.badges
              .filter((b) => b !== "sale")
              .slice(0, 1)
              .map((b) => (
                <span key={b} className="rounded bg-white/95 px-2 py-0.5 text-[0.7rem] font-medium text-ink shadow-xs">
                  {badgeLabel[b]}
                </span>
              ))
          )}
        </div>

        {/* Shortlist heart */}
        <button
          onClick={() => {
            const nextSaved = !wished;
            toggleWish(product.id);
            showToast(
              nextSaved ? `Saved ${product.name}` : `Removed ${product.name}`,
              nextSaved ? { label: "View Saved", href: "/wishlist" } : undefined,
            );
          }}
          aria-pressed={hydrated ? wished : false}
          aria-label={wished ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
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

      {/* Meta: Title + Finish swatches right-aligned */}
      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <h3 className="min-w-0 truncate text-[0.95rem] font-medium text-ink">
            <Link href={href} className="link-underline pb-0.5">{product.name}</Link>
          </h3>
          {product.swatches.length > 0 && (
            <div className="flex shrink-0 items-center gap-1.5" role="radiogroup" aria-label="Finish options">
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

        {/* Chair origin (chairs only) & plain availability line */}
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-ink-2">
          {product.origin ? (
            <span className="font-medium">Made in {product.origin}</span>
          ) : (
            <span className="font-medium">Ask for Price</span>
          )}
          {product.bulkMinQty ? (
            <span className="text-xs text-muted">{product.bulkMinQty}+ bulk discount</span>
          ) : (
            <span className="text-xs text-muted">VAT Bill Available</span>
          )}
        </div>

        {/* Dual CTA: Wide Request (left) + compact Add to Cart (right) */}
        <div className="mt-3 flex items-center gap-2 pt-1">
          <Link
            href={requestHref}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-ctrl bg-cta px-3.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_10px_20px_-10px_rgb(21_46_82/0.6)] active:translate-y-0 active:scale-[0.98]"
          >
            <FileText className="h-3.5 w-3.5 shrink-0 text-highlight" />
            <span>Request</span>
          </Link>
          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => {
              add(
                {
                  productId: product.id,
                  variantId: swatch ? `${product.id}-${swatch.id}` : undefined,
                  slug: product.slug,
                  name: product.name,
                  image: img,
                  swatchName: swatch?.name,
                  unitPrice: product.price,
                },
                1,
                { openDrawer: false },
              );
              showToast(`Added ${product.name} to cart`, { label: "View Cart", href: "/cart" });
            }}
            className={cn(
              "group/add inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-ctrl border px-2.5 text-xs font-semibold transition-all duration-200",
              isOutOfStock
                ? "cursor-not-allowed border-line bg-surface text-muted opacity-70"
                : "border-ink/25 bg-surface text-ink hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white active:translate-y-0 active:scale-[0.98]",
            )}
          >
            {isOutOfStock ? (
              <span className="whitespace-nowrap">Out of Stock</span>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 shrink-0 transition-transform duration-250 group-hover/add:rotate-90" />
                <span className="whitespace-nowrap">Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
