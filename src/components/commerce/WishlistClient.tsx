"use client";

import { ArrowRight, Heart } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import type { ProductSummary } from "@/lib/types";
import { useWishlist } from "@/store";

export function WishlistClient({ allProducts }: { allProducts: ProductSummary[] }) {
  const ids = useWishlist((s) => s.ids);
  const hydrated = useHydrated();

  if (!hydrated) {
    return <div className="container-site py-20 text-sm text-muted">Loading saved items…</div>;
  }

  const saved = allProducts.filter((p) => ids.includes(p.id));

  return (
    <div className="container-site py-10 md:py-14">
      {saved.length === 0 ? (
        <div className="rounded-card border border-line bg-band px-6 py-16 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-ink shadow-xs">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="display-heading mt-5 text-2xl text-ink">No saved pieces yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
            Tap the heart icon on any sofa, bed, or chair to shortlist favourites before visiting our Kathmandu showroom or checking out.
          </p>
          <ButtonLink href="/bestsellers" size="lg" className="mt-7">
            Explore Best Sellers <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      ) : (
        <>
          <p className="mb-6 text-sm text-ink-2">
            <span className="font-semibold text-ink tabular-nums">{saved.length}</span> saved{" "}
            {saved.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}

      <section className="mt-16 border-t border-line pt-12">
        <h2 className="display-heading mb-6 text-h2 text-ink">Popular at Global Trade Concern</h2>
        <div className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {allProducts.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
