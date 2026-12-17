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
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  if (!hydrated) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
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
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <p className="serif-soft text-2xl">Your cart</p>
              <button onClick={close} aria-label="Close cart" className="rounded-full p-2 hover:bg-sand">
                <X className="h-5 w-5" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-10 text-center">
                <ShoppingBag className="h-10 w-10 text-muted" />
                <p className="serif-soft text-xl">Your cart is empty</p>
                <p className="text-sm text-ink-2">Find something you&apos;ll love living with.</p>
                <ButtonLink href="/sofas" onClick={close} variant="dark">Start with sofas</ButtonLink>
              </div>
            ) : (
              <>
                <div className="mx-6 mt-5 flex items-center gap-3 rounded-xl bg-rust-soft px-4 py-3 text-sm text-rust">
                  <Truck className="h-4 w-4 shrink-0" /> Free delivery & assembly inside Kathmandu Valley
                </div>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map((l) => (
                    <li key={l.productId + (l.variantId ?? "")} className="flex gap-4 py-5">
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image src={l.image.src} alt={l.image.alt} fill sizes="96px" className="object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <Link href={`/product/${l.slug}`} onClick={close} className="font-medium leading-snug hover:underline">{l.name}</Link>
                        {l.swatchName && <p className="text-sm text-muted">{l.swatchName}</p>}
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded-pill border border-line">
                            <button className="p-2" aria-label="Decrease quantity" onClick={() => setQty(l.productId, l.quantity - 1, l.variantId)}><Minus className="h-3.5 w-3.5" /></button>
                            <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">{l.quantity}</span>
                            <button className="p-2" aria-label="Increase quantity" onClick={() => setQty(l.productId, l.quantity + 1, l.variantId)}><Plus className="h-3.5 w-3.5" /></button>
                          </div>
                          <p className="font-medium tabular-nums">{formatNPR(l.unitPrice * l.quantity)}</p>
                        </div>
                        <button onClick={() => remove(l.productId, l.variantId)} className="mt-2 self-start text-xs text-muted underline-offset-2 hover:underline">Remove</button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="space-y-4 border-t border-line p-6">
                  <div className="flex justify-between text-lg">
                    <span>Subtotal</span>
                    <span className="font-medium tabular-nums">{formatNPR(subtotal)}</span>
                  </div>
                  <p className="text-xs text-muted">eSewa · Khalti · ConnectIPS · Cash on Delivery · EMI available at checkout</p>
                  <ButtonLink href="/checkout" onClick={close} size="lg" className="w-full">Checkout</ButtonLink>
                  <ButtonLink href="/cart" onClick={close} variant="outline" className="w-full">View cart</ButtonLink>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
