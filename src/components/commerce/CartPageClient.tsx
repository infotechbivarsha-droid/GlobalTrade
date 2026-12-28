"use client";

import { ArrowRight, FileText, Printer, ShieldCheck, ShoppingBag, Trash2, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useHydrated } from "@/components/ui/motion";
import { whatsappLink } from "@/lib/site";
import type { ProductSummary } from "@/lib/types";
import { useCart } from "@/store";

export function CartPageClient({ recommended }: { recommended: ProductSummary[] }) {
  const hydrated = useHydrated();
  const { lines, setQty, remove, clear } = useCart();

  if (!hydrated) {
    return <div className="container-site py-20 text-sm text-muted">Loading cart…</div>;
  }

  const totalUnits = lines.reduce((n, l) => n + l.quantity, 0);
  const waSummary = lines
    .map((l, i) => `${i + 1}. ${l.name}${l.swatchName ? ` (${l.swatchName})` : ""} × ${l.quantity}`)
    .join("\n");

  return (
    <div className="container-site py-10 md:py-14">
      {lines.length === 0 ? (
        <div className="rounded-card border border-line bg-band px-6 py-16 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-canvas text-ink shadow-xs">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h2 className="display-heading mt-5 text-2xl text-ink">Your cart is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
            Add steel daraz, office chairs, office sofas, Godrej safes, filing cabinets, padlocks, or corporate stationery to request a combined VAT quotation.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/steel-daraz" size="lg">
              Browse Steel Daraz <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/quote?type=business" variant="outline" size="lg">
              Request for Quotation
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-ctrl border border-line bg-accent-soft px-4 py-3 text-xs font-medium text-ink">
              <span className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-ink" />
                Free delivery &amp; installation inside Kathmandu Valley on institutional orders.
              </span>
              <button onClick={clear} className="text-ink-2 underline underline-offset-4 hover:text-ink">
                Clear Cart
              </button>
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
                      </div>
                      <span className="shrink-0 rounded bg-surface px-2.5 py-1 text-xs font-semibold text-ink-2">
                        Ask for Price
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-4">
                      <QuantityStepper
                        size="md"
                        min={0}
                        value={l.quantity}
                        label={`quantity for ${l.name}`}
                        onChange={(next) => setQty(l.productId, next, l.variantId)}
                      />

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

          {/* B2B Quotation Summary Sidebar */}
          <aside className="rounded-card border border-line bg-band p-6 lg:sticky lg:top-32 lg:col-span-4">
            <h2 className="display-heading text-xl text-ink">Your Quote Summary</h2>
            <p className="mt-1 text-xs text-ink-2">
              Send all items together to get our best price and VAT bill.
            </p>

            <dl className="mt-5 space-y-2.5 border-y border-line py-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-2">Distinct Products</dt>
                <dd className="font-semibold text-ink tabular-nums">{lines.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-2">Total Units</dt>
                <dd className="font-semibold text-ink tabular-nums">{totalUnits}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-2">Kathmandu Valley Delivery</dt>
                <dd className="font-semibold text-success">Free</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-2">Pricing</dt>
                <dd className="font-semibold text-accent">VAT Quotation</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2.5 print:hidden">
              <ButtonLink href="/quote?type=business&fromCart=1" size="lg" className="w-full">
                <FileText className="h-4 w-4 text-highlight" /> Request for Quotation <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <a
                href={whatsappLink(`Hi Global Trade Concern! I'd like a quotation for these cart items:\n${waSummary}`)}
                target="_blank"
                rel="noopener"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white transition-all hover:bg-[#197841]"
              >
                <WhatsAppIcon className="h-4 w-4 text-white" /> Send Cart on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-ctrl border border-line bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-surface"
              >
                <Printer className="h-3.5 w-3.5" /> Print Item List
              </button>
            </div>

            <div className="mt-5 flex items-start gap-2.5 text-xs text-ink-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
              <span>VAT invoice, bank transfer, cheque, ConnectIPS, eSewa &amp; Khalti accepted once quoted.</span>
            </div>
          </aside>
        </div>
      )}

      {recommended.length > 0 && (
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="display-heading mb-6 text-h2 text-ink">Frequently Quoted Together</h2>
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
