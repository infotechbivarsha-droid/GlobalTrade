"use client";

import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import type { ProductSummary } from "@/lib/types";
import { formatNPR } from "@/lib/utils";
import { useCart } from "@/store";

const PROMOS: Record<string, { label: string; rate: number }> = {
  WELCOME5: { label: "5% Welcome Discount", rate: 0.05 },
  GTC10: { label: "10% Showroom Privilege", rate: 0.1 },
};

export function CartPageClient({ recommended }: { recommended: ProductSummary[] }) {
  const { lines, setQty, remove } = useCart();
  const hydrated = useHydrated();
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");

  if (!hydrated) {
    return <div className="container-site py-20 text-sm text-muted">Loading your cart…</div>;
  }

  const subtotal = lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);
  const discount = appliedPromo && PROMOS[appliedPromo] ? Math.round(subtotal * PROMOS[appliedPromo].rate) : 0;
  const total = Math.max(0, subtotal - discount);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMOS[code]) {
      setAppliedPromo(code);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try WELCOME5 or GTC10.");
    }
  };

  return (
    <div className="container-site py-10 md:py-14">
      {lines.length === 0 ? (
        <div className="rounded-card border border-line bg-band px-6 py-16 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-ink shadow-xs">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h2 className="display-heading mt-5 text-2xl text-ink">Your shopping cart is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
            Explore our ready-stock sofas, beds, dining sets, and custom solid wood pieces — delivered and assembled free across Kathmandu Valley.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/sofas" size="lg">
              Browse Sofas <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/bestsellers" variant="outline" size="lg">
              View Best Sellers
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-2.5 rounded-ctrl border border-line bg-accent-soft px-4 py-3 text-xs font-medium text-ink">
              <Truck className="h-4 w-4 shrink-0 text-ink" />
              <span>Your order qualifies for free delivery &amp; room assembly inside Kathmandu Valley.</span>
            </div>

            <div className="divide-y divide-line rounded-card border border-line bg-canvas">
              {lines.map((l) => (
                <div key={l.productId + (l.variantId ?? "")} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <Link
                    href={`/product/${l.slug}`}
                    className="relative aspect-[3/2] w-full shrink-0 overflow-hidden rounded-[6px] bg-[#ECEFF2] sm:w-36"
                  >
                    <Image src={l.image.src} alt={l.image.alt} fill sizes="160px" className="object-cover" />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link href={`/product/${l.slug}`} className="display-heading text-base font-semibold text-ink hover:underline">
                          {l.name}
                        </Link>
                        {l.swatchName && <p className="mt-0.5 text-xs text-muted">Finish: {l.swatchName}</p>}
                        <p className="mt-1 text-xs text-ink-2 tabular-nums">{formatNPR(l.unitPrice)} each</p>
                      </div>
                      <p className="text-base font-semibold text-ink tabular-nums">
                        {formatNPR(l.unitPrice * l.quantity)}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="inline-flex h-9 items-center rounded-ctrl border border-line">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => setQty(l.productId, l.quantity - 1, l.variantId)}
                          className="grid h-full w-9 place-items-center text-ink hover:bg-surface"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">{l.quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => setQty(l.productId, l.quantity + 1, l.variantId)}
                          className="grid h-full w-9 place-items-center text-ink hover:bg-surface"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => remove(l.productId, l.variantId)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="rounded-card border border-line bg-band p-6 lg:sticky lg:top-32 lg:col-span-4">
            <h2 className="display-heading text-xl text-ink">Order Summary</h2>

            <form onSubmit={applyPromo} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                <input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (e.g. WELCOME5)"
                  className="h-10 w-full rounded-ctrl border border-line bg-canvas pl-9 pr-3 text-xs text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-10 rounded-ctrl bg-cta px-4 text-xs font-semibold text-white transition-colors hover:bg-cta-hover"
              >
                Apply
              </button>
            </form>
            {promoError && <p className="mt-1.5 text-xs text-red-700">{promoError}</p>}
            {appliedPromo && (
              <div className="mt-2 flex items-center justify-between rounded bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
                <span>
                  {appliedPromo} — {PROMOS[appliedPromo].label}
                </span>
                <button onClick={() => setAppliedPromo(null)} className="underline">
                  Remove
                </button>
              </div>
            )}

            <dl className="mt-5 space-y-2.5 border-y border-line py-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-2">Subtotal</dt>
                <dd className="font-medium text-ink tabular-nums">{formatNPR(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-success">
                  <dt>Discount ({appliedPromo})</dt>
                  <dd className="font-medium tabular-nums">−{formatNPR(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-ink-2">Kathmandu Valley Delivery</dt>
                <dd className="font-semibold text-success">Free</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-base font-semibold text-ink">Total (incl. VAT)</span>
              <span className="display-heading text-2xl font-semibold text-ink tabular-nums">{formatNPR(total)}</span>
            </div>
            <p className="mt-1 text-xs text-muted">
              Or 0% Bank EMI from {formatNPR(Math.round(total / 12))}/month
            </p>

            <ButtonLink
              href={appliedPromo ? `/checkout?promo=${appliedPromo}` : "/checkout"}
              size="lg"
              className="mt-6 w-full"
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </ButtonLink>

            <div className="mt-5 flex items-start gap-2.5 text-xs text-ink-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
              <span>Pay via Cash on Delivery, eSewa, Khalti, ConnectIPS, or 0% Bank EMI at the next step.</span>
            </div>
          </aside>
        </div>
      )}

      {recommended.length > 0 && (
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="display-heading mb-6 text-h2 text-ink">Complete Your Space</h2>
          <div className="-mx-2.5 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {recommended.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
