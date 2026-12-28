"use client";

import { ArrowRight, FileText, ShoppingBag, Truck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useHydrated } from "@/components/ui/motion";
import { useCart } from "@/store";

export function CartDrawer() {
  const { lines, isOpen, close, setQty, remove } = useCart();
  const hydrated = useHydrated();
  const totalUnits = lines.reduce((n, l) => n + l.quantity, 0);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  if (!hydrated || !isOpen) return null;

  return (
    <>
      <div className="animate-fade-in fixed inset-0 z-[70] bg-ink/40 backdrop-blur-xs" onClick={close} aria-hidden />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Cart and quotation list"
        className="animate-drawer-right fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col bg-canvas shadow-float"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="display-heading text-xl font-medium">Your Cart</p>
            {totalUnits > 0 && (
              <p className="text-xs text-muted">
                {lines.length} product(s) · {totalUnits} total units
              </p>
            )}
          </div>
          <button type="button" onClick={close} aria-label="Close cart" className="rounded-ctrl p-2 hover:bg-neutral-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
            <ShoppingBag className="h-10 w-10 text-muted" />
            <p className="display-heading text-xl font-medium">Your cart is empty</p>
            <p className="text-sm text-ink-2">
              Add steel daraz, office chairs, sofas, Godrej safes, padlocks or stationery to ask for a combined price quote.
            </p>
            <ButtonLink href="/steel-daraz" onClick={close}>
              Browse Steel &amp; Chairs
            </ButtonLink>
          </div>
        ) : (
          <>
            <div className="mx-5 mt-4 flex items-center gap-2.5 rounded-ctrl border border-line bg-canvas px-3.5 py-2.5 text-xs font-medium text-ink">
              <Truck className="h-4 w-4 shrink-0" /> Free delivery &amp; installation inside Kathmandu Valley
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={l.productId + (l.variantId ?? "")} className="flex gap-4 py-4">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[6px] bg-[#F4F5F6]">
                    <Image src={l.image.src} alt={l.image.alt} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link href={`/product/${l.slug}`} onClick={close} className="text-sm font-medium leading-snug hover:underline">
                      {l.name}
                    </Link>
                    {l.swatchName && <p className="text-xs text-muted">{l.swatchName}</p>}
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantityStepper
                        size="sm"
                        min={0}
                        value={l.quantity}
                        label={`quantity for ${l.name}`}
                        onChange={(next) => setQty(l.productId, next, l.variantId)}
                      />
                      <span className="rounded bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-2">Ask for Price</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(l.productId, l.variantId)}
                      className="mt-1.5 self-start text-xs text-muted hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-line p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-2">Total Selected</span>
                <span className="font-semibold tabular-nums text-ink">
                  {totalUnits} {totalUnits === 1 ? "unit" : "units"}
                </span>
              </div>
              <p className="text-xs text-muted">Send all items together for a VAT price quote and bulk discount.</p>
              <ButtonLink href="/quote?type=business&fromCart=1" onClick={close} size="lg" className="w-full">
                <FileText className="h-4 w-4 text-highlight" /> Request for Quotation <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/cart" onClick={close} className="w-full bg-accent-soft text-ink hover:bg-ink hover:text-white">
                View Full Cart
              </ButtonLink>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
