"use client";

import { ArrowRight, Search, TrendingUp, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { popularSearches } from "@/lib/nav";
import type { Category, ProductSummary } from "@/lib/types";
import { cn, formatNPR } from "@/lib/utils";

export interface SearchData {
  products: ProductSummary[];
  categories: Category[];
}

/**
 * Live typeahead search bar (swappable for GET /search/suggest?q= when Node API connects):
 * - Focus reveals popular search chips + quick category cutouts
 * - Typing filters products & categories instantly with keyboard support (↑/↓/Enter/Esc)
 */
export function HeaderSearch({
  data,
  className,
  variant = "light",
  open: controlledOpen,
  onOpenChange,
}: {
  data: SearchData;
  className?: string;
  variant?: "light" | "dark";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = (next: boolean) => {
    setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  const q = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!q) {
      return {
        categories: data.categories.slice(0, 4),
        products: [] as ProductSummary[],
      };
    }
    const categories = data.categories.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 4);
    const products = data.products
      .filter((p) => `${p.name} ${p.subtitle} ${p.categorySlug}`.toLowerCase().includes(q))
      .slice(0, 5);
    return { categories, products };
  }, [data, q]);

  const flatLinks = useMemo(() => {
    if (!q) return [];
    return [
      ...matches.categories.map((c) => `/${c.slug}`),
      ...matches.products.map((p) => `/product/${p.slug}`),
    ];
  }, [matches, q]);

  useEffect(() => {
    if (!open) inputRef.current?.blur();
  }, [open]);

  useEffect(() => {
    const onPointer = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setUncontrolledOpen(false);
        onOpenChange?.(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setUncontrolledOpen(false);
        onOpenChange?.(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onOpenChange]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIdx >= 0 && flatLinks[activeIdx]) {
      setOpen(false);
      router.push(flatLinks[activeIdx]);
      return;
    }
    const trimmed = query.trim();
    setOpen(false);
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!open || flatLinks.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % flatLinks.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i <= 0 ? flatLinks.length - 1 : i - 1));
    }
  };

  const hasResults = matches.categories.length > 0 || matches.products.length > 0;

  return (
    <div ref={rootRef} className={cn("relative w-full", className)}>
      <form onSubmit={submit} role="search" className="relative">
        <label htmlFor="site-search" className="sr-only">
          Search furniture
        </label>
        <input
          ref={inputRef}
          id="site-search"
          name="q"
          type="search"
          role="combobox"
          autoComplete="off"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(-1);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          aria-expanded={open}
          aria-controls="search-suggestions"
          aria-autocomplete="list"
          placeholder="Search sofas, beds, dining tables, office chairs…"
          className={cn(
            "h-11 w-full rounded-full border pl-5 text-sm text-ink placeholder:text-muted transition-all duration-200 focus:outline-none [&::-webkit-search-cancel-button]:hidden",
            variant === "dark"
              ? "border-white/15 bg-white shadow-[0_2px_12px_rgb(0_0_0/0.2)] hover:border-white/40 focus:border-highlight focus:shadow-[0_0_0_3px_rgb(201_164_92/0.35)]"
              : "border-line bg-surface hover:border-ink/30 hover:bg-white focus:border-ink/50 focus:bg-white focus:shadow-[0_0_0_3px_rgb(8_20_36/0.07)]",
            query ? "pr-20" : "pr-12",
          )}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setActiveIdx(-1);
              inputRef.current?.focus();
            }}
            className="absolute right-11 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-ink text-white transition-all duration-200 hover:scale-[1.04] hover:bg-accent-hover active:scale-95"
        >
          <Search className="h-3.5 w-3.5" strokeWidth={2.2} />
        </button>
      </form>

      {open && (
        <div
          id="search-suggestions"
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+8px)] z-[60] overflow-hidden rounded-card border border-line bg-canvas shadow-float"
        >
          {!q ? (
            <div className="p-4">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                <TrendingUp className="h-3.5 w-3.5" /> Popular searches
              </p>
              <div className="flex flex-wrap gap-1.5">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      setActiveIdx(-1);
                      inputRef.current?.focus();
                    }}
                    className="rounded-ctrl border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="mt-4 border-t border-line pt-4">
                <p className="mb-2.5 text-xs font-semibold text-muted">Quick categories</p>
                <div className="grid grid-cols-4 gap-2">
                  {matches.categories.map((c) => (
                    <Link
                      key={c.id}
                      href={`/${c.slug}`}
                      onClick={() => setOpen(false)}
                      className="group flex flex-col items-center rounded-ctrl p-2 text-center transition-colors hover:bg-surface"
                    >
                      <span className="relative h-12 w-full">
                        <Image src={c.image.src} alt="" fill sizes="80px" className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105" />
                      </span>
                      <span className="mt-1.5 text-xs font-medium text-ink">{c.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : !hasResults ? (
            <div className="p-6 text-center">
              <p className="text-sm font-medium text-ink">No matches for &ldquo;{query}&rdquo;</p>
              <p className="mt-1 text-xs text-muted">Try searching for sofa, bed, chair, dining, desk, or wardrobe.</p>
            </div>
          ) : (
            <div className="divide-y divide-line">
              {matches.categories.length > 0 && (
                <div className="p-3">
                  <p className="mb-1.5 px-2 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-muted">Categories</p>
                  <ul>
                    {matches.categories.map((c, i) => (
                      <li key={c.id}>
                        <Link
                          href={`/${c.slug}`}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-ctrl px-2 py-2 text-sm transition-colors hover:bg-surface",
                            activeIdx === i && "bg-surface",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="relative h-8 w-10 shrink-0">
                              <Image src={c.image.src} alt="" fill sizes="40px" className="object-contain mix-blend-multiply" />
                            </span>
                            <span className="font-medium text-ink">{c.name}</span>
                          </span>
                          <span className="text-xs text-muted">{c.productCount} items</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {matches.products.length > 0 && (
                <div className="p-3">
                  <p className="mb-1.5 px-2 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-muted">Products</p>
                  <ul>
                    {matches.products.map((p, i) => {
                      const flatIndex = matches.categories.length + i;
                      return (
                        <li key={p.id}>
                          <Link
                            href={`/product/${p.slug}`}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "group flex items-center gap-3 rounded-ctrl px-2 py-2 transition-colors hover:bg-surface",
                              activeIdx === flatIndex && "bg-surface",
                            )}
                          >
                            <span className="relative h-11 w-14 shrink-0 overflow-hidden rounded bg-surface">
                              <Image src={p.images[0].src} alt="" fill sizes="56px" className="object-cover" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium text-ink group-hover:text-accent-mid">{p.name}</span>
                              <span className="block truncate text-xs text-muted">{p.subtitle}</span>
                            </span>
                            <span className="shrink-0 text-xs font-semibold text-ink tabular-nums">
                              {p.quoteOnly ? "On request" : formatNPR(p.price)}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <Link
                href={`/search?q=${encodeURIComponent(query.trim())}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between bg-surface/70 px-5 py-3 text-xs font-semibold text-ink transition-colors hover:bg-surface"
              >
                <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
