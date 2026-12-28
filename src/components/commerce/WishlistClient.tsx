"use client";

import { ArrowRight, FileText, Heart, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import type { ProductSummary } from "@/lib/types";
import { useCart, useToast, useWishlist } from "@/store";

export function WishlistClient({ allProducts }: { allProducts: ProductSummary[] }) {
  const router = useRouter();
  const ids = useWishlist((s) => s.ids);
  const addMany = useCart((s) => s.addMany);
  const showToast = useToast((s) => s.show);
  const hydrated = useHydrated();

  if (!hydrated) {
    return <div className="container-site py-20 text-sm text-muted">Loading saved items…</div>;
  }

  const saved = allProducts.filter((p) => ids.includes(p.id));

  const toCartLines = () =>
    saved.map((p) => ({
      productId: p.id,
      variantId: p.swatches[0] ? `${p.id}-${p.swatches[0].id}` : undefined,
      slug: p.slug,
      name: p.name,
      image: p.images[0],
      swatchName: p.swatches[0]?.name,
      unitPrice: p.price,
      quantity: 1,
    }));

  const handleAddAllToCart = () => {
    addMany(toCartLines(), { openDrawer: true });
    showToast(`Added ${saved.length} shortlisted ${saved.length === 1 ? "item" : "items"} to cart`);
  };

  const handleQuoteAll = () => {
    addMany(toCartLines(), { openDrawer: false });
    router.push("/quote?type=business&fromCart=1");
  };

  return (
    <div className="container-site py-10 md:py-14">
      {saved.length === 0 ? (
        <div className="rounded-card border border-line bg-band px-6 py-16 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-ink shadow-xs">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="display-heading mt-5 text-2xl text-ink">No saved items yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
            Tap the heart icon on any steel daraz, office chair, sofa, or Godrej safe to save it here and ask for a combined price quote later.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/steel-daraz" size="lg">
              Explore Steel &amp; Chairs <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/quote?type=business" variant="outline" size="lg">
              Request for Quotation
            </ButtonLink>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <p className="text-sm text-ink-2">
              <span className="font-semibold tabular-nums text-ink">{saved.length}</span> saved{" "}
              {saved.length === 1 ? "item" : "items"}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleAddAllToCart}
                className="inline-flex h-10 items-center gap-2 rounded-ctrl border border-line bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Add All to Cart
              </button>
              <button
                type="button"
                onClick={handleQuoteAll}
                className="inline-flex h-10 items-center gap-2 rounded-ctrl bg-cta px-4 text-xs font-semibold text-white transition-colors hover:bg-cta-hover"
              >
                <FileText className="h-3.5 w-3.5 text-highlight" /> Request Quote for All <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="-mx-2.5 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}

      <section className="mt-16 border-t border-line pt-12">
        <h2 className="display-heading mb-6 text-h2 text-ink">Popular at Global Trade Concern</h2>
        <div className="-mx-2.5 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {allProducts.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
