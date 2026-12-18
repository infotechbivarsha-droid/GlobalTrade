"use client";

import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Truck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import { formatNPR } from "@/lib/utils";
import { useCart } from "@/store";

export function CartDrawer() {
  const { lines, isOpen, close, setQty, remove } = useCart();
  const hydrated = useHydrated();
  const subtotal = lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  if (!hydrated) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-xs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-[71] flex w-full max-w-md flex-col bg-canvas shadow-float"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 34, stiffness: 320 }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="display-heading text-xl font-medium">Your Cart</p>
              <button onClick={close} aria-label="Close cart" className="rounded-ctrl p-2 hover:bg-surface">
                <X className="h-5 w-5" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
                <ShoppingBag className="h-10 w-10 text-muted" />
                <p className="display-heading text-xl font-medium">Your cart is empty</p>
                <p className="text-sm text-ink-2">Explore our sofas, beds, dining sets and more.</p>
                <ButtonLink href="/sofas" onClick={close}>Browse Sofas</ButtonLink>
              </div>
            ) : (
              <>
                <div className="mx-5 mt-4 flex items-center gap-2.5 rounded-ctrl bg-accent-soft px-3.5 py-2.5 text-xs font-medium text-accent">
                  <Truck className="h-4 w-4 shrink-0" /> Free delivery &amp; assembly inside Kathmandu Valley
                </div>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
                  {lines.map((l) => (
                    <li key={l.productId + (l.variantId ?? "")} className="flex gap-4 py-4">
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[6px] bg-[#ECEFF2]">
                        <Image src={l.image.src} alt={l.image.alt} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <Link href={`/product/${l.slug}`} onClick={close} className="text-sm font-medium leading-snug hover:underline">{l.name}</Link>
                        {l.swatchName && <p className="text-xs text-muted">{l.swatchName}</p>}
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center rounded-ctrl border border-line">
                            <button className="p-1.5" aria-label="Decrease quantity" onClick={() => setQty(l.productId, l.quantity - 1, l.variantId)}><Minus className="h-3.5 w-3.5" /></button>
                            <span className="w-6 text-center text-xs tabular-nums" aria-live="polite">{l.quantity}</span>
                            <button className="p-1.5" aria-label="Increase quantity" onClick={() => setQty(l.productId, l.quantity + 1, l.variantId)}><Plus className="h-3.5 w-3.5" /></button>
                          </div>
                          <p className="text-sm font-semibold tabular-nums">{formatNPR(l.unitPrice * l.quantity)}</p>
                        </div>
                        <button onClick={() => remove(l.productId, l.variantId)} className="mt-1.5 self-start text-xs text-muted hover:underline">Remove</button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="space-y-3 border-t border-line p-5">
                  <div className="flex justify-between text-base">
                    <span>Subtotal</span>
                    <span className="font-semibold tabular-nums">{formatNPR(subtotal)}</span>
                  </div>
                  <p className="text-xs text-muted">eSewa · Khalti · ConnectIPS · Cash on Delivery · 0% EMI at checkout</p>
                  <ButtonLink href="/checkout" onClick={close} size="lg" className="w-full">Proceed to Checkout</ButtonLink>
                  <ButtonLink href="/cart" onClick={close} className="w-full bg-accent-soft text-ink hover:bg-ink hover:text-white">View Cart</ButtonLink>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
