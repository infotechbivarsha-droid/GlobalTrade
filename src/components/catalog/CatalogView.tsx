"use client";

import { ArrowRight, ArrowUpRight, Check, FileText, LayoutGrid, SlidersHorizontal, Sparkles, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, useGSAP } from "@/lib/gsap";
import { whatsappLink } from "@/lib/site";
import type { Category, Product, ProductBadge } from "@/lib/types";
import { cn, toProductSummary } from "@/lib/utils";

type SortKey = "featured" | "newest" | "name_asc";

const BRAND_LABELS: Record<string, { slug: string; name: string }> = {
  b1: { slug: "godrej", name: "Godrej Security" },
  b2: { slug: "chandi", name: "Chandi Steel" },
  b3: { slug: "kks", name: "KKS Steel & Safes" },
  b4: { slug: "nce", name: "NCE Office Seating" },
  b5: { slug: "gtc-import", name: "GTC Direct Import" },
  b6: { slug: "gtc-custom", name: "GTC Custom Steel" },
};

export function CatalogView({
  products,
  fallbackProducts = [],
  categories,
  roomCutouts,
  activeCategorySlug,
  collectionName,
  showCategoryFilter = true,
  initialQuery = "",
}: {
  products: Product[];
  fallbackProducts?: Product[];
  categories: Category[];
  roomCutouts?: Category[];
  activeCategorySlug?: string;
  collectionName: string;
  showCategoryFilter?: boolean;
  initialQuery?: string;
}) {
  const sp = useSearchParams();
  const urlQ = sp.get("q") ?? initialQuery;
  const urlStock = sp.get("stock");
  const urlMaterial = sp.get("material");
  const urlOrigin = sp.get("origin");
  const urlBrand = sp.get("brand");
  const urlSort = sp.get("sort");
  const urlSubTag =
    sp.get("style") ?? sp.get("size") ?? sp.get("seats") ?? sp.get("shape") ?? sp.get("type") ?? "";

  const [selectedCategory, setSelectedCategory] = useState<string>(activeCategorySlug ?? "all");
  const [selectedOrigin, setSelectedOrigin] = useState<string>(urlOrigin ?? "");
  const [selectedBrand, setSelectedBrand] = useState<string>(urlBrand ?? "");
  const [subTag, setSubTag] = useState<string>(urlSubTag);
  const [onlyReadyStock, setOnlyReadyStock] = useState(urlStock === "ready");
  const [onlyCustom, setOnlyCustom] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(urlMaterial ?? "");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [sort, setSort] = useState<SortKey>(() => {
    if (urlSort === "newest" || urlSort === "name_asc") return urlSort;
    return "featured";
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const originsList = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.origin) set.add(p.origin);
    });
    return Array.from(set);
  }, [products]);

  const brandsList = useMemo(() => {
    const seen = new Map<string, string>();
    products.forEach((p) => {
      const info = p.brandId ? BRAND_LABELS[p.brandId] : undefined;
      if (info && !seen.has(info.slug)) seen.set(info.slug, info.name);
    });
    return Array.from(seen.entries()).map(([slug, name]) => ({ slug, name }));
  }, [products]);

  const materialsList = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.materials.forEach((m) => set.add(m)));
    return Array.from(set).slice(0, 10);
  }, [products]);

  const swatchesList = useMemo(() => {
    const map = new Map<string, { id: string; name: string; hex: string }>();
    products.forEach((p) =>
      p.swatches.forEach((s) => {
        if (!map.has(s.id)) map.set(s.id, { id: s.id, name: s.name, hex: s.hex });
      }),
    );
    return Array.from(map.values());
  }, [products]);

  const { filtered, subTagSoftFallback } = useMemo(() => {
    const q = urlQ.trim().toLowerCase();
    const applyBase = (items: Product[]) =>
      items.filter((p) => {
        if (showCategoryFilter && selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
        if (selectedOrigin && (p.origin ?? "").toLowerCase() !== selectedOrigin.toLowerCase()) return false;
        if (selectedBrand) {
          const info = p.brandId ? BRAND_LABELS[p.brandId] : undefined;
          if (!info || info.slug !== selectedBrand.toLowerCase()) return false;
        }
        if (q) {
          const hay = `${p.name} ${p.subtitle} ${p.categorySlug} ${p.origin ?? ""} ${p.materials.join(" ")} ${p.description}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (onlyReadyStock && !p.badges.includes("ready_stock" as ProductBadge)) return false;
        if (onlyCustom && !p.badges.includes("custom" as ProductBadge)) return false;
        if (selectedMaterial) {
          const hay = `${p.materials.join(" ")} ${p.subtitle}`.toLowerCase();
          if (!hay.includes(selectedMaterial.toLowerCase())) return false;
        }
        if (selectedColor && !p.swatches.some((s) => s.id === selectedColor)) return false;
        return true;
      });

    let list = applyBase(products);
    let softFallback = false;

    if (subTag) {
      const needle = subTag.replaceAll("-", " ").toLowerCase();
      const matched = list.filter((p) =>
        `${p.name} ${p.subtitle} ${p.materials.join(" ")} ${p.description}`
          .replaceAll("-", " ")
          .toLowerCase()
          .includes(needle),
      );
      if (matched.length > 0) {
        list = matched;
      } else if (list.length > 0) {
        softFallback = true;
      }
    }

    if (sort === "newest") list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "name_asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return { filtered: list, subTagSoftFallback: softFallback };
  }, [
    products,
    showCategoryFilter,
    selectedCategory,
    selectedOrigin,
    selectedBrand,
    urlQ,
    subTag,
    onlyReadyStock,
    onlyCustom,
    selectedMaterial,
    selectedColor,
    sort,
  ]);

  const filterKey = `${selectedCategory}|${selectedOrigin}|${selectedBrand}|${subTag}|${onlyReadyStock}|${onlyCustom}|${selectedMaterial}|${selectedColor}|${sort}|${urlQ}`;

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;
      const cards = grid.querySelectorAll(":scope > article");
      if (!cards.length) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cards,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      });
    },
    { scope: gridRef, dependencies: [filterKey] },
  );

  const activeFiltersCount =
    (showCategoryFilter && selectedCategory !== "all" ? 1 : 0) +
    (selectedOrigin ? 1 : 0) +
    (selectedBrand ? 1 : 0) +
    (subTag ? 1 : 0) +
    (onlyReadyStock ? 1 : 0) +
    (onlyCustom ? 1 : 0) +
    (selectedMaterial ? 1 : 0) +
    (selectedColor ? 1 : 0);

  const resetAll = () => {
    if (showCategoryFilter) setSelectedCategory("all");
    setSelectedOrigin("");
    setSelectedBrand("");
    setSubTag("");
    setOnlyReadyStock(false);
    setOnlyCustom(false);
    setSelectedMaterial("");
    setSelectedColor("");
  };

  /* Empty showroom-orderable category (e.g. Outdoor, Curtains, Flooring, Safes in prototype) */
  if (products.length === 0) {
    return (
      <section className="container-site py-12 md:py-16">
        <div className="rounded-card border border-line bg-band p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="display-heading text-h2 text-ink">
                {collectionName} — Available at Our Kathmandu Showroom &amp; On Order
              </h2>
              <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-ink-2">
                Our full {collectionName.toLowerCase()} catalogue is curated in-store with live material samples, custom measurements, and direct import sourcing. Message our advisors for current stock sheets and pricing, or book a quick showroom visit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                  href={whatsappLink(`Hi Global Trade Concern! Could you share your latest ${collectionName} catalogue and pricing?`)}
                  target="_blank"
                  rel="noopener"
                  size="md"
                  className="bg-[#1f8f4e] text-white hover:bg-[#197841]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" /> Request {collectionName} Catalogue
                </ButtonLink>
                <ButtonLink href="/custom" size="md">
                  Start a Custom Order <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/visit" variant="outline" size="md">
                  Visit Showroom
                </ButtonLink>
              </div>
            </div>
            <div className="rounded-card border border-line bg-canvas p-6 lg:col-span-4">
              <p className="text-sm font-semibold text-ink">Included with every order</p>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-2">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Free Valley delivery &amp; installation</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Custom sizing &amp; finish swatches</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> 2-year structural warranty</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-success" /> Bulk pricing for hotels, cafés &amp; offices</li>
              </ul>
            </div>
          </div>
        </div>

        {fallbackProducts.length > 0 && (
          <div className="mt-14">
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <h2 className="display-heading text-h2 text-ink">Popular Pieces Available Online Today</h2>
                <p className="mt-1 text-sm text-ink-2">Explore ready-to-order pieces while our {collectionName.toLowerCase()} listings are being added.</p>
              </div>
              <Link href="/bestsellers" className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:underline underline-offset-4">
                All Best Sellers <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
              {fallbackProducts.slice(0, 8).map((p) => (
                <ProductCard key={p.id} product={toProductSummary(p)} />
              ))}
            </div>
          </div>
        )}
      </section>
    );
  }

  const filterPanel = (
    <div className="space-y-6">
      {showCategoryFilter && (
        <div>
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-muted">Category</p>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "flex w-full items-center justify-between rounded-ctrl px-2.5 py-1.5 text-left text-sm transition-colors",
                selectedCategory === "all" ? "bg-cta font-medium text-white" : "text-ink-2 hover:bg-surface hover:text-ink",
              )}
            >
              <span>All Furniture</span>
              <span className={cn("text-xs tabular-nums", selectedCategory === "all" ? "text-white/75" : "text-muted")}>
                {products.length}
              </span>
            </button>
            {categories
              .filter((c) => products.some((p) => p.categorySlug === c.slug))
              .map((c) => {
                const count = products.filter((p) => p.categorySlug === c.slug).length;
                const active = selectedCategory === c.slug;
                return (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCategory(c.slug)}
                    className={cn(
                      "flex w-full items-center justify-between rounded-ctrl px-2.5 py-1.5 text-left text-sm transition-colors",
                      active ? "bg-cta font-medium text-white" : "text-ink-2 hover:bg-surface hover:text-ink",
                    )}
                  >
                    <span>{c.name}</span>
                    <span className={cn("text-xs tabular-nums", active ? "text-white/75" : "text-muted")}>{count}</span>
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {originsList.length > 1 && (
        <div className={cn(showCategoryFilter && "border-t border-line pt-5")}>
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-muted">Chair Origin (Nepal / India / China)</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSelectedOrigin("")}
              className={cn(
                "rounded-ctrl border px-2.5 py-1 text-xs font-medium transition-colors",
                !selectedOrigin ? "border-cta bg-cta text-white" : "border-line bg-canvas text-ink-2 hover:border-ink/35 hover:text-ink",
              )}
            >
              All Origins
            </button>
            {originsList.map((orig) => (
              <button
                key={orig}
                onClick={() => setSelectedOrigin(selectedOrigin === orig ? "" : orig)}
                className={cn(
                  "rounded-ctrl border px-2.5 py-1 text-xs font-medium transition-colors",
                  selectedOrigin === orig
                    ? "border-cta bg-cta text-white"
                    : "border-line bg-canvas text-ink-2 hover:border-ink/35 hover:text-ink",
                )}
              >
                {orig}
              </button>
            ))}
          </div>
        </div>
      )}

      {brandsList.length > 1 && (
        <div className="border-t border-line pt-5">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-muted">Brand / Supplier</p>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedBrand("")}
              className={cn(
                "flex w-full items-center justify-between rounded-ctrl px-2.5 py-1.5 text-left text-sm transition-colors",
                !selectedBrand ? "bg-accent-soft font-semibold text-ink" : "text-ink-2 hover:bg-surface hover:text-ink",
              )}
            >
              <span>All Brands</span>
              {!selectedBrand && <Check className="h-3.5 w-3.5 text-ink" />}
            </button>
            {brandsList.map((b) => (
              <button
                key={b.slug}
                onClick={() => setSelectedBrand(selectedBrand === b.slug ? "" : b.slug)}
                className={cn(
                  "flex w-full items-center justify-between rounded-ctrl px-2.5 py-1.5 text-left text-sm transition-colors",
                  selectedBrand === b.slug ? "bg-accent-soft font-semibold text-ink" : "text-ink-2 hover:bg-surface hover:text-ink",
                )}
              >
                <span>{b.name}</span>
                {selectedBrand === b.slug && <Check className="h-3.5 w-3.5 text-ink" />}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={cn((showCategoryFilter || originsList.length > 1 || brandsList.length > 1) && "border-t border-line pt-5")}>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-muted">Availability</p>
        <div className="space-y-2.5">
          {[
            { label: "Ready Stock (Fast Dispatch)", checked: onlyReadyStock, onChange: setOnlyReadyStock },
            { label: "Customisable to Measure", checked: onlyCustom, onChange: setOnlyCustom },
          ].map((item) => (
            <label key={item.label} className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-2 hover:text-ink">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={(e) => item.onChange(e.target.checked)}
                className="h-4 w-4 rounded border-line accent-ink"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-card bg-chrome p-4 text-white">
        <p className="text-xs font-semibold text-highlight">Office &amp; Bulk Orders</p>
        <p className="mt-1 text-xs leading-relaxed text-white/80">
          Need bulk prices or a VAT bill for {collectionName.toLowerCase()}?
        </p>
        <Link
          href={`/quote?type=business&category=${encodeURIComponent(collectionName)}`}
          className="mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-ctrl bg-highlight px-3 text-xs font-semibold text-ink transition hover:bg-[#d7b46e]"
        >
          <FileText className="h-3.5 w-3.5" /> Request for Quotation
        </Link>
      </div>

      {swatchesList.length > 0 && (
        <div className="border-t border-line pt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.09em] text-muted">Finish &amp; Color</p>
          <div className="flex flex-wrap gap-2">
            {swatchesList.map((s) => {
              const active = selectedColor === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedColor(active ? "" : s.id)}
                  title={s.name}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-all",
                    active ? "border-ink bg-ink text-white" : "border-line bg-canvas text-ink-2 hover:border-ink/40 hover:text-ink",
                  )}
                >
                  <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: s.hex }} />
                  {s.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {materialsList.length > 0 && (
        <div className="border-t border-line pt-5">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.09em] text-muted">Material</p>
          <div className="flex flex-wrap gap-1.5">
            {materialsList.map((m) => {
              const active = selectedMaterial.toLowerCase() === m.toLowerCase();
              return (
                <button
                  key={m}
                  onClick={() => setSelectedMaterial(active ? "" : m)}
                  className={cn(
                    "rounded-ctrl border px-2.5 py-1 text-xs font-medium transition-colors",
                    active ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink-2 hover:border-ink/40 hover:text-ink",
                  )}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="rounded-card border border-line bg-chrome p-5 text-white">
        <Sparkles className="h-4 w-4 text-highlight" />
        <p className="display-heading mt-2.5 text-base font-medium text-white">Need a custom dimension?</p>
        <p className="mt-1 text-xs leading-relaxed text-white/75">
          We fabricate custom 18G/20G steel daraz, personal lockers, filing cabinets &amp; office tables to your exact layout.
        </p>
        <Link
          href="/custom"
          className="mt-4 inline-flex items-center gap-1.5 rounded-ctrl bg-highlight px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-[#d7b46e]"
        >
          Configure Custom Steel <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );

  return (
    <section className="container-site py-8 md:py-10">
      {/* Room Quick-Filter Floating Cutout Strip */}
      {roomCutouts && roomCutouts.length > 0 && (
        <div className="mb-8 border-b border-line pb-7">
          <div className="no-scrollbar flex items-stretch gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-3 md:grid-cols-6">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "group flex min-w-[120px] flex-col items-center justify-center rounded-card border px-3 py-3 text-center transition-all duration-200 sm:min-w-0",
                selectedCategory === "all"
                  ? "border-ink bg-surface shadow-xs"
                  : "border-transparent bg-canvas hover:border-line hover:bg-surface/60",
              )}
            >
              <span
                className={cn(
                  "grid h-14 w-14 place-items-center rounded-full transition-colors",
                  selectedCategory === "all" ? "bg-cta text-white" : "bg-surface text-ink group-hover:bg-accent-soft",
                )}
              >
                <LayoutGrid className="h-5 w-5" />
              </span>
              <span className="mt-2.5 text-xs font-semibold text-ink">All {collectionName}</span>
              <span className="mt-0.5 text-[0.7rem] text-muted">{products.length} pieces</span>
            </button>

            {roomCutouts.map((c) => {
              const inRoomCount = products.filter((p) => p.categorySlug === c.slug).length;
              const isActive = selectedCategory === c.slug;

              if (inRoomCount === 0) {
                return (
                  <Link
                    key={c.id}
                    href={`/${c.slug}`}
                    className="group flex min-w-[120px] flex-col items-center justify-between rounded-card border border-transparent bg-canvas px-3 py-3 text-center transition-all duration-200 hover:border-line hover:bg-surface/60 sm:min-w-0"
                  >
                    <span className="relative h-20 w-full">
                      <Image
                        src={c.image.src}
                        alt={c.image.alt}
                        fill
                        sizes="160px"
                        className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-2 inline-flex items-center gap-0.5 text-xs font-medium text-ink">
                      {c.name} <ArrowUpRight className="h-3 w-3 text-muted" />
                    </span>
                    <span className="mt-0.5 text-[0.7rem] text-muted">Browse all</span>
                  </Link>
                );
              }

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(isActive ? "all" : c.slug)}
                  className={cn(
                    "group flex min-w-[120px] flex-col items-center justify-between rounded-card border px-3 py-3 text-center transition-all duration-200 sm:min-w-0",
                    isActive
                      ? "border-ink bg-surface shadow-xs"
                      : "border-transparent bg-canvas hover:border-line hover:bg-surface/60",
                  )}
                >
                  <span className="relative h-20 w-full">
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      fill
                      sizes="160px"
                      className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                    />
                  </span>
                  <span className={cn("mt-2 text-xs text-ink", isActive ? "font-semibold" : "font-medium")}>
                    {c.name}
                  </span>
                  <span className="mt-0.5 text-[0.7rem] text-muted">
                    {inRoomCount} {inRoomCount === 1 ? "piece" : "pieces"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-9 items-center gap-2 rounded-ctrl border border-line bg-surface px-3.5 text-sm font-medium text-ink lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters{activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ""}
          </button>
          <p className="text-sm text-ink-2">
            Showing <span className="font-semibold text-ink tabular-nums">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "piece" : "pieces"}
            {urlQ ? (
              <>
                {" "}
                for <span className="font-semibold text-ink">&ldquo;{urlQ}&rdquo;</span>
              </>
            ) : null}
          </p>
          {subTag && (
            <button
              onClick={() => setSubTag("")}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold capitalize text-ink transition-colors hover:bg-ink hover:text-white"
            >
              {subTag.replaceAll("-", " ")} <X className="h-3 w-3" />
            </button>
          )}
          {activeFiltersCount > 0 && (
            <button onClick={resetAll} className="text-xs font-medium text-accent underline underline-offset-4 hover:text-ink">
              Reset filters ({activeFiltersCount})
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="catalog-sort" className="text-xs font-medium text-muted">
            Sort by
          </label>
          <select
            id="catalog-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-9 rounded-ctrl border border-line bg-canvas px-3 text-sm font-medium text-ink focus:border-ink focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest Arrivals</option>
            <option value="name_asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Main layout: sidebar + grid */}
      <div className="grid gap-10 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block" aria-label="Product filters">
          {filterPanel}
        </aside>

        <div>
          {subTag && subTagSoftFallback && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-ctrl border border-line bg-band px-4 py-3 text-xs text-ink-2">
              <span>
                Showing all <strong className="text-ink">{collectionName}</strong> — custom{" "}
                <strong className="capitalize text-ink">{subTag.replaceAll("-", " ")}</strong> pieces are also available on order at our Imadol showroom.
              </span>
              <Link href="/custom" className="font-semibold text-ink underline underline-offset-4">
                Request Custom Size →
              </Link>
            </div>
          )}
          {filtered.length === 0 ? (
            <div className="rounded-card border border-line bg-band px-6 py-14 text-center">
              <p className="display-heading text-xl text-ink">No matching furniture found</p>
              <p className="mt-2 text-sm text-ink-2">Try clearing one or more filters, or ask our team to source or custom-make what you need.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  onClick={resetAll}
                  className="inline-flex h-10 items-center rounded-ctrl bg-cta px-5 text-sm font-medium text-white hover:bg-cta-hover"
                >
                  Clear All Filters
                </button>
                <ButtonLink href="/custom" variant="outline" size="md">
                  Request Custom Order
                </ButtonLink>
              </div>
            </div>
          ) : (
            <div ref={gridRef} className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={toProductSummary(p)} priority={i < 3} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-xs" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-canvas shadow-float">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="display-heading text-lg font-semibold text-ink">Filter Furniture</p>
              <button aria-label="Close filters" onClick={() => setMobileFiltersOpen(false)} className="rounded-ctrl p-1.5 hover:bg-surface">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterPanel}</div>
            <div className="flex gap-2.5 border-t border-line p-4">
              <button
                onClick={resetAll}
                className="flex-1 rounded-ctrl border border-line py-2.5 text-sm font-medium text-ink"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-ctrl bg-cta py-2.5 text-sm font-semibold text-white"
              >
                Show {filtered.length} Items
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
