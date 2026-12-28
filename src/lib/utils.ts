import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import type { Product, ProductSummary, StockStatus } from "@/lib/types";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["hero", "h2", "h3"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Nepali/Indian digit grouping: Rs. 1,89,000 */
export function formatNPR(amount: number) {
  return `Rs. ${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount)}`;
}

/** Single shared mapper from full Product to ProductSummary */
export function toProductSummary(p: Product): ProductSummary {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    subtitle: p.subtitle,
    categorySlug: p.categorySlug,
    brandId: p.brandId,
    origin: p.origin,
    materials: p.materials,
    steelGauge: p.steelGauge,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    quoteOnly: p.quoteOnly,
    bulkMinQty: p.bulkMinQty,
    swatches: p.swatches,
    images: p.images,
    badges: p.badges,
    rating: p.rating,
  };
}

/** Case-insensitive ownership check used to scope records to the signed-in user */
export function matchesUserEmail(userEmail: string, ...candidates: (string | undefined)[]): boolean {
  const target = userEmail.trim().toLowerCase();
  return candidates.some((c) => c?.trim().toLowerCase() === target);
}

/** Shared live badge styling for admin stock overrides across ProductCard & ProductDetail */
export function getStockBadge(override?: StockStatus): { label: string; tone: string } | null {
  if (override === "out_of_stock") {
    return { label: "Out of Stock", tone: "border border-red-200 bg-red-50 text-red-800" };
  }
  if (override === "low_stock") {
    return { label: "Low Stock", tone: "border border-amber-200 bg-amber-50 text-amber-900" };
  }
  if (override === "made_to_order") {
    return { label: "Made to Order", tone: "bg-white/95 text-ink" };
  }
  return null;
}
