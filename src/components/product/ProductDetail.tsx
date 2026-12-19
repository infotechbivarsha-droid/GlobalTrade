"use client";

import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Heart,
  Maximize2,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { whatsappLink } from "@/lib/site";
import type { Brand, Category, Product, ProductBadge, ProductSummary } from "@/lib/types";
import { cn, discountPercent, formatNPR } from "@/lib/utils";
import { useCart, useToast, useWishlist } from "@/store";

const badgeLabel: Record<ProductBadge, string> = {
  new: "New Arrival",
  bestseller: "Bestseller",
  sale: "Sale",
  ready_stock: "Ready Stock",
  custom: "Customisable",
};

type DetailTab = "overview" | "specs" | "delivery";

const cmToFtIn = (cm: number) => {
  const totalIn = Math.round(cm / 2.54);
  const ft = Math.floor(totalIn / 12);
  const inches = totalIn % 12;
  return `${ft}′ ${inches}″`;
};

export function ProductDetail({
  product,
  category,
  brand,
  related,
}: {
  product: Product;
  category: Category | null;
  brand: Brand | null;
  related: ProductSummary[];
}) {
  const [imgIdx, setImgIdx] = useState(0);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<DetailTab>("overview");
  const [unit, setUnit] = useState<"cm" | "ft">("cm");
  const [roomW, setRoomW] = useState(String(product.dimensions.width + 90));
  const [roomD, setRoomD] = useState(String(product.dimensions.depth + 100));
  const [addedFlash, setAddedFlash] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const pdpRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-pdp-gallery]", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
        gsap.from("[data-pdp-panel] > *", {
          y: 14,
          opacity: 0,
          duration: 0.5,
          stagger: 0.055,
          delay: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: pdpRef },
  );

  const hydrated = useHydrated();
  const add = useCart((s) => s.add);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const showToast = useToast((s) => s.show);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") setImgIdx((i) => (i - 1 + product.images.length) % product.images.length);
      if (e.key === "ArrowRight") setImgIdx((i) => (i + 1) % product.images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, product.images.length]);

  const handleToggleWish = () => {
    const nextSaved = !wished;
    toggleWish(product.id);
    showToast(
      nextSaved ? `Saved ${product.name} to wishlist` : `Removed ${product.name}`,
      nextSaved ? { label: "View", href: "/wishlist" } : undefined,
    );
  };

  const swatch = product.swatches[swatchIdx] ?? product.swatches[0];
  const variant = product.variants[swatchIdx] ?? product.variants[0];
  const off = discountPercent(product.price, product.compareAtPrice);
  const emiMonthly = product.price > 0 ? Math.round(product.price / 12) : 0;

  const activeImg = product.images[imgIdx] ?? product.images[0];
  const prevImg = () => setImgIdx((i) => (i - 1 + product.images.length) % product.images.length);
  const nextImg = () => setImgIdx((i) => (i + 1) % product.images.length);

  const handleAdd = () => {
    add(
      {
        productId: product.id,
        variantId: variant?.id ?? `${product.id}-${swatch?.id ?? "default"}`,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        swatchName: swatch?.name,
        unitPrice: product.price,
      },
      qty,
    );
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1800);
  };

  // Fit checker math (all in cm internally)
  const wInputCm = unit === "cm" ? Number(roomW) || 0 : (Number(roomW) || 0) * 30.48;
  const dInputCm = unit === "cm" ? Number(roomD) || 0 : (Number(roomD) || 0) * 30.48;
  const clearW = Math.round(wInputCm - product.dimensions.width);
  const clearD = Math.round(dInputCm - product.dimensions.depth);
  const fits = clearW >= 0 && clearD >= 0;
  const comfy = clearW >= 40 && clearD >= 60;

  const formatDim = (cm: number) => (unit === "cm" ? `${cm} cm` : cmToFtIn(cm));

  return (
    <div ref={pdpRef} className="pb-24 lg:pb-20">
      {/* Breadcrumb bar */}
      <div className="border-b border-line bg-canvas">
        <div className="container-site py-3.5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              ...(category ? [{ label: category.name, href: `/${category.slug}` }] : []),
              { label: product.name },
            ]}
          />
        </div>
      </div>

      {/* Main Product Section */}
      <section className="container-site pt-8 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Gallery */}
          <div data-pdp-gallery className="lg:col-span-7">
            <div className="group/gal relative aspect-[3/2] overflow-hidden rounded-card bg-[#ECEFF2]">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Zoom ${activeImg.alt}`}
                className="absolute inset-0 cursor-zoom-in"
              >
                <Image
                  src={activeImg.src}
                  alt={activeImg.alt}
                  fill
                  priority
                  quality={92}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover/gal:scale-[1.02]"
                />
              </button>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-screen zoom"
                className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-ctrl border border-line bg-white/95 px-2.5 py-1.5 text-xs font-medium text-ink shadow-xs transition-colors hover:bg-ink hover:text-white"
              >
                <Maximize2 className="h-3.5 w-3.5" /> Zoom
              </button>

              {/* Badges */}
              <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                {off > 0 && (
                  <span className="rounded bg-accent px-2.5 py-1 text-xs font-semibold text-white">{off}% OFF</span>
                )}
                {product.badges
                  .filter((b) => b !== "sale")
                  .map((b) => (
                    <span key={b} className="rounded bg-white/95 px-2.5 py-1 text-xs font-medium text-ink shadow-xs">
                      {badgeLabel[b]}
                    </span>
                  ))}
              </div>

              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImg}
                    aria-label="Previous image"
                    className="absolute left-3.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-ink shadow-xs transition-all hover:bg-ink hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={nextImg}
                    aria-label="Next image"
                    className="absolute right-3.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-ink shadow-xs transition-all hover:bg-ink hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail switcher */}
            {product.images.length > 1 && (
              <div className="mt-3.5 flex gap-3">
                {product.images.map((im, i) => (
                  <button
                    key={im.src}
                    onClick={() => setImgIdx(i)}
                    className={cn(
                      "group relative flex items-center gap-3 overflow-hidden rounded-ctrl border p-1.5 pr-3.5 transition-all",
                      imgIdx === i ? "border-ink bg-surface ring-1 ring-ink" : "border-line bg-canvas hover:border-ink/40",
                    )}
                  >
                    <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[4px] bg-[#ECEFF2]">
                      <Image src={im.src} alt="" fill sizes="80px" className="object-cover" />
                    </span>
                    <span className="text-left">
                      <span className="block text-xs font-semibold text-ink">{i === 0 ? "Studio View" : "In Room"}</span>
                      <span className="block text-[0.7rem] text-muted">{i === 0 ? "True color & form" : "Styled interior"}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sticky Purchase & Enquiry Panel */}
          <div data-pdp-panel className="lg:sticky lg:top-32 lg:col-span-5">
            <h1 className="display-heading text-h2 text-ink md:text-[2.1rem]">{product.name}</h1>
            <p className="mt-1 text-sm text-ink-2">{product.subtitle}</p>

            {/* Price */}
            <div className="mt-5 border-y border-line py-4">
              {product.quoteOnly ? (
                <div>
                  <p className="display-heading text-2xl text-ink">Price on Request</p>
                  <p className="mt-1 text-xs text-ink-2">Tailored pricing for bulk quantities, corporate workstations, and commercial fit-outs.</p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="display-heading text-3xl font-semibold text-ink tabular-nums">
                      {formatNPR(product.price)}
                    </span>
                    {off > 0 && product.compareAtPrice && (
                      <>
                        <s className="text-base text-muted tabular-nums">{formatNPR(product.compareAtPrice)}</s>
                        <span className="rounded bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
                          Save {formatNPR(product.compareAtPrice - product.price)}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-ink-2">
                    Inclusive of VAT · 0% Bank EMI from{" "}
                    <span className="font-semibold text-ink tabular-nums">{formatNPR(emiMonthly)}/mo</span> for 12 months
                  </p>
                </>
              )}
            </div>

            {/* Swatches */}
            {product.swatches.length > 0 && (
              <div className="mt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-2">
                    Finish: <strong className="font-semibold text-ink">{swatch?.name}</strong>
                  </span>
                  {swatch?.material && <span className="text-xs text-muted">{swatch.material}</span>}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Select finish">
                  {product.swatches.map((s, i) => (
                    <button
                      key={s.id}
                      role="radio"
                      aria-checked={swatchIdx === i}
                      onClick={() => setSwatchIdx(i)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                        swatchIdx === i
                          ? "border-ink bg-surface text-ink ring-1 ring-ink"
                          : "border-line bg-canvas text-ink-2 hover:border-ink/40",
                      )}
                    >
                      <span className="h-4 w-4 rounded-full border border-black/15" style={{ backgroundColor: s.hex }} />
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Dimensions pill */}
            <div className="mt-5 flex items-center justify-between rounded-ctrl border border-line bg-surface px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-ink">
                <Ruler className="h-4 w-4 text-ink-2" />
                W {product.dimensions.width} × D {product.dimensions.depth} × H {product.dimensions.height} cm
              </span>
              <a href="#fit-checker" className="font-semibold text-ink underline underline-offset-4 hover:text-accent-mid">
                Check fit
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="mt-6 space-y-2.5">
              {product.quoteOnly ? (
                <div className="flex gap-2.5">
                  <ButtonLink
                    href={`/quote?product=${product.slug}&type=business`}
                    size="lg"
                    className="flex-1 bg-accent-mid hover:bg-cta"
                  >
                    Request a Project Quote <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                  <button
                    onClick={handleToggleWish}
                    aria-pressed={hydrated ? wished : false}
                    aria-label="Save to wishlist"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-colors hover:border-ink hover:bg-surface"
                  >
                    <Heart className={cn("h-5 w-5", hydrated && wished && "fill-accent text-accent")} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2.5">
                  <div className="flex h-12 items-center rounded-ctrl border border-line bg-canvas">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="grid h-full w-10 place-items-center text-ink hover:bg-surface"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => setQty((q) => q + 1)}
                      className="grid h-full w-10 place-items-center text-ink hover:bg-surface"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    onClick={handleAdd}
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_24px_-10px_rgb(8_20_36/0.55)] active:translate-y-0"
                  >
                    {addedFlash ? (
                      <>
                        <Check className="h-4 w-4 text-highlight" /> Added to Cart
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Add to Cart
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleToggleWish}
                    aria-pressed={hydrated ? wished : false}
                    aria-label="Save to wishlist"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-ctrl border border-line bg-canvas text-ink transition-colors hover:border-ink hover:bg-surface"
                  >
                    <Heart className={cn("h-5 w-5", hydrated && wished && "fill-accent text-accent")} />
                  </button>
                </div>
              )}

              <div className="grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={whatsappLink(
                      `Hi Global Trade Concern! I'm interested in the ${product.name} (${swatch?.name ?? "standard finish"}${product.quoteOnly ? "" : `, ${formatNPR(product.price)}`}). Is it available at the Imadol showroom?`,
                    )}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#197841]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-white" /> Enquire on WhatsApp
                  </a>
                  <Link
                    href="/visit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-ctrl border border-ink/20 bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <CalendarDays className="h-4 w-4" /> See at Imadol Showroom
                  </Link>
              </div>
            </div>

            {/* Trust strip */}
            <div className="mt-6 space-y-3 rounded-card border border-line bg-band/60 p-4 text-xs">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                <div>
                  <p className="font-semibold text-ink">
                    Free Kathmandu Valley Delivery &amp; Assembly ({product.deliveryDays.min}–{product.deliveryDays.max} days)
                  </p>
                  <p className="text-ink-2">Delivered into your room and assembled by our own trained team.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                <div>
                  <p className="font-semibold text-ink">{product.warrantyYears}-Year Structural Warranty</p>
                  <p className="text-ink-2">Covers solid wood framing, joinery, and metal hardware.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                <div>
                  <p className="font-semibold text-ink">Flexible Nepal Payments</p>
                  <p className="text-ink-2">eSewa, Khalti, ConnectIPS, Fonepay, Cash on Delivery &amp; 0% Bank EMI.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications + Interactive Fit Checker */}
      <section id="fit-checker" className="container-site mt-16 border-t border-line pt-14 md:mt-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Tabs */}
          <div className="lg:col-span-7">
            <div className="flex gap-1 border-b border-line" role="tablist">
              {[
                { key: "overview", label: "Overview & Craft" },
                { key: "specs", label: "Dimensions & Specs" },
                { key: "delivery", label: "Delivery & Care" },
              ].map((t) => (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={tab === t.key}
                  onClick={() => setTab(t.key as DetailTab)}
                  className={cn(
                    "border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                    tab === t.key ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="pt-6 text-[0.95rem] leading-relaxed text-ink-2">
              {tab === "overview" && (
                <div className="space-y-4">
                  <p>{product.description}</p>
                  <p>
                    Every piece stocked or made by Global Trade Concern is inspected at our Kathmandu warehouse prior to dispatch. Want a custom length, fabric shade, or wood polish? Visit our showroom to handle real swatches with our design advisors.
                  </p>
                  <ul className="grid gap-2.5 pt-2 sm:grid-cols-2">
                    {product.materials.map((m) => (
                      <li key={m} className="flex items-center gap-2 rounded-ctrl border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink">
                        <Check className="h-4 w-4 text-success" /> {m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tab === "specs" && (
                <dl className="divide-y divide-line border-y border-line text-sm">
                  {[
                    ["Width", `${product.dimensions.width} cm (${cmToFtIn(product.dimensions.width)})`],
                    ["Depth", `${product.dimensions.depth} cm (${cmToFtIn(product.dimensions.depth)})`],
                    ["Height", `${product.dimensions.height} cm (${cmToFtIn(product.dimensions.height)})`],
                    ...(product.dimensions.seatHeight
                      ? [["Seat Height", `${product.dimensions.seatHeight} cm (${cmToFtIn(product.dimensions.seatHeight)})`]]
                      : []),
                    ["Materials", product.materials.join(", ")],
                    ...(brand ? [["Brand", brand.name]] : []),
                    ["Origin", product.origin],
                    ["Warranty", `${product.warrantyYears} years structural warranty`],
                    ["SKU", variant?.sku ?? product.id.toUpperCase()],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-2 py-3">
                      <dt className="font-medium text-muted">{k}</dt>
                      <dd className="font-medium text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {tab === "delivery" && (
                <div className="space-y-4 text-sm">
                  <p>
                    <strong className="text-ink">Inside Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur):</strong> Free doorstep delivery, upstairs carry-in, and complete on-site assembly by our trained crew within {product.deliveryDays.min}–{product.deliveryDays.max} business days.
                  </p>
                  <p>
                    <strong className="text-ink">Outside Valley (Pokhara, Chitwan, Biratnagar, Butwal &amp; nationwide):</strong> Safely packed in protective crating and dispatched via insured freight partners. Exact freight rate is confirmed before dispatch.
                  </p>
                  <p>
                    <strong className="text-ink">Care:</strong> Wipe dust gently with a dry microfiber cloth. Keep direct harsh afternoon sun off natural leather and solid wood finishes, and blot spills immediately.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Interactive "Will It Fit?" Checker */}
          <div className="rounded-card border border-line bg-band p-6 md:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="display-heading text-lg font-semibold text-ink">Will It Fit Your Room?</h2>
              <div className="inline-flex rounded-ctrl border border-line bg-canvas p-0.5 text-xs">
                {(["cm", "ft"] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => {
                      if (u === unit) return;
                      setUnit(u);
                      setRoomW(
                        u === "ft"
                          ? String(Math.round(((Number(roomW) || 260) / 30.48) * 10) / 10)
                          : String(Math.round((Number(roomW) || 9) * 30.48)),
                      );
                      setRoomD(
                        u === "ft"
                          ? String(Math.round(((Number(roomD) || 220) / 30.48) * 10) / 10)
                          : String(Math.round((Number(roomD) || 7) * 30.48)),
                      );
                    }}
                    className={cn(
                      "rounded-[4px] px-2.5 py-1 font-medium uppercase transition-colors",
                      unit === u ? "bg-cta text-white" : "text-ink-2 hover:text-ink",
                    )}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-1.5 text-xs text-ink-2">
              Piece footprint: <strong className="text-ink">{formatDim(product.dimensions.width)}</strong> wide ×{" "}
              <strong className="text-ink">{formatDim(product.dimensions.depth)}</strong> deep ×{" "}
              <strong className="text-ink">{formatDim(product.dimensions.height)}</strong> high.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="fit-w" className="block text-xs font-medium text-ink">
                  Your wall width ({unit})
                </label>
                <input
                  id="fit-w"
                  type="number"
                  step={unit === "ft" ? "0.5" : "5"}
                  value={roomW}
                  onChange={(e) => setRoomW(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-ctrl border border-line bg-canvas px-3 text-sm font-medium text-ink tabular-nums focus:border-ink focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="fit-d" className="block text-xs font-medium text-ink">
                  Available depth ({unit})
                </label>
                <input
                  id="fit-d"
                  type="number"
                  step={unit === "ft" ? "0.5" : "5"}
                  value={roomD}
                  onChange={(e) => setRoomD(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-ctrl border border-line bg-canvas px-3 text-sm font-medium text-ink tabular-nums focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div
              className={cn(
                "mt-4 flex items-start gap-2.5 rounded-ctrl border p-3.5 text-xs",
                comfy
                  ? "border-success/25 bg-success/10 text-success"
                  : fits
                    ? "border-highlight/50 bg-highlight/15 text-ink"
                    : "border-red-200 bg-red-50 text-red-800",
              )}
            >
              {comfy ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <div>
                {comfy ? (
                  <p className="font-semibold">
                    Fits comfortably — {clearW} cm extra side space &amp; {clearD} cm walk-around depth.
                  </p>
                ) : fits ? (
                  <p className="font-semibold">
                    Fits snugly ({clearW} cm side, {clearD} cm depth). Double-check doorway width before delivery.
                  </p>
                ) : (
                  <p className="font-semibold">
                    Slightly larger than your entered space. We can custom-build this design to fit your exact dimensions.
                  </p>
                )}
              </div>
            </div>

            <Link
              href={`/custom?category=${product.categorySlug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:underline underline-offset-4"
            >
              Need custom measurements? Request tailored sizing <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="container-site mt-16 border-t border-line pt-14 md:mt-20" aria-labelledby="related-title">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <h2 id="related-title" className="display-heading text-h2 text-ink">
                You May Also Like
              </h2>
              <p className="mt-1 text-sm text-ink-2">Pieces that pair naturally with {product.name}.</p>
            </div>
            {category && (
              <Link href={`/${category.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:underline underline-offset-4">
                All {category.name} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
          <div className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      {/* Mobile Sticky Buy Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 px-4 py-3 shadow-[0_-10px_28px_-14px_rgb(8_20_36/0.25)] backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-muted">{swatch?.name ?? product.name}</p>
            <p className="display-heading text-base font-semibold text-ink tabular-nums">
              {product.quoteOnly ? "Price on request" : formatNPR(product.price)}
            </p>
          </div>
          <a
            href={whatsappLink(
              `Hi Global Trade Concern! I'm interested in the ${product.name} (${swatch?.name ?? "standard finish"}).`,
            )}
            target="_blank"
            rel="noopener"
            aria-label="Enquire on WhatsApp"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-ctrl bg-[#1f8f4e] text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          {product.quoteOnly ? (
            <ButtonLink href={`/quote?product=${product.slug}&type=business`} size="md" className="bg-accent-mid px-4 text-xs hover:bg-cta">
              Request Quote
            </ButtonLink>
          ) : (
            <button
              onClick={handleAdd}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-ctrl bg-cta px-5 text-xs font-semibold text-white active:scale-[0.98]"
            >
              {addedFlash ? <Check className="h-4 w-4 text-highlight" /> : <Plus className="h-4 w-4" />}
              {addedFlash ? "Added" : "Add to Cart"}
            </button>
          )}
        </div>
      </div>

      {/* Full-Screen Image Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} zoom view`}
          className="fixed inset-0 z-[85] flex flex-col bg-[#081424]/95 p-4 text-white backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div className="flex items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="display-heading text-base font-medium text-white">{product.name}</p>
              <p className="text-xs text-white/65">
                {imgIdx === 0 ? "Studio View" : "In Room"} · {imgIdx + 1} / {product.images.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoom view"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative my-auto flex flex-1 items-center justify-center py-6" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-[3/2] max-h-[76vh] w-full max-w-5xl overflow-hidden rounded-card bg-[#ECEFF2]">
              <Image
                src={activeImg.src}
                alt={activeImg.alt}
                fill
                quality={92}
                sizes="95vw"
                className="object-contain"
              />
            </div>

            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImg}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/45 text-white hover:bg-white hover:text-ink sm:left-4"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={nextImg}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/45 text-white hover:bg-white hover:text-ink sm:right-4"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
