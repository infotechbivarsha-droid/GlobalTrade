"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/lib/types";

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  add: (line: Omit<CartLine, "quantity">, qty?: number) => void;
  remove: (productId: string, variantId?: string) => void;
  setQty: (productId: string, qty: number, variantId?: string) => void;
  open: () => void;
  close: () => void;
}

const same = (l: CartLine, productId: string, variantId?: string) => l.productId === productId && l.variantId === variantId;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: (line, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => same(l, line.productId, line.variantId));
          const lines = existing
            ? s.lines.map((l) => (l === existing ? { ...l, quantity: l.quantity + qty } : l))
            : [...s.lines, { ...line, quantity: qty }];
          return { lines, isOpen: true };
        }),
      remove: (productId, variantId) => set((s) => ({ lines: s.lines.filter((l) => !same(l, productId, variantId)) })),
      setQty: (productId, qty, variantId) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (same(l, productId, variantId) ? { ...l, quantity: Math.max(0, qty) } : l))
            .filter((l) => l.quantity > 0),
        })),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    { name: "gtc-cart", partialize: (s) => ({ lines: s.lines }) },
  ),
);

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) => set((s) => ({ ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id] })),
    }),
    { name: "gtc-wishlist" },
  ),
);
