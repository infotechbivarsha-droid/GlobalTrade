"use client";

import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CatalogView } from "@/components/catalog/CatalogView";
import { popularSearches } from "@/lib/nav";
import type { Category, Product } from "@/lib/types";

export function SearchPageClient({ products, categories }: { products: Product[]; categories: Category[] }) {
  const sp = useSearchParams();
  const router = useRouter();
  const qParam = sp.get("q") ?? "";
  const [input, setInput] = useState(qParam);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    router.replace(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  const pickChip = (term: string) => {
    setInput(term);
    router.replace(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <div>
      <div className="border-b border-line bg-canvas">
        <div className="container-site py-6">
          <form onSubmit={submit} role="search" className="relative max-w-2xl">
            <label htmlFor="page-search" className="sr-only">
              Search furniture
            </label>
            <input
              id="page-search"
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search leather sofa, oak desk, wingback chair, wardrobe…"
              className="h-12 w-full rounded-full border border-line bg-surface pl-5 pr-24 text-sm text-ink placeholder:text-muted focus:border-ink/50 focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {input && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setInput("");
                  router.replace("/search");
                }}
                className="absolute right-12 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-cta text-white transition-colors hover:bg-cta-hover"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted">Popular:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => pickChip(term)}
                className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      <CatalogView
        products={products}
        categories={categories}
        collectionName="Search"
        showCategoryFilter={true}
        initialQuery={qParam}
      />
    </div>
  );
}
