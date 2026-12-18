"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Order } from "@/lib/types";

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  add: (line: Omit<CartLine, "quantity">, qty?: number) => void;
  remove: (productId: string, variantId?: string) => void;
  setQty: (productId: string, qty: number, variantId?: string) => void;
  clear: () => void;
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
      clear: () => set({ lines: [] }),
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

const DEMO_ORDER: Order = {
  id: "GTC-2026-1042",
  number: "GTC-2026-1042",
  status: "out_for_delivery",
  lines: [
    {
      productId: "p1",
      variantId: "p1-s-caramel",
      slug: "lisbon-3-seater-leather-sofa",
      name: "Lisbon Leather Sofa",
      image: {
        src: "/images/products-studio/sofa-tan.jpg",
        alt: "Lisbon 3-seater sofa in caramel leather",
        width: 1200,
        height: 800,
      },
      swatchName: "Caramel leather",
      unitPrice: 189000,
      quantity: 1,
    },
  ],
  subtotal: 189000,
  deliveryFee: 0,
  discount: 0,
  total: 189000,
  paymentMethod: "esewa",
  paymentStatus: "paid",
  shippingAddress: {
    fullName: "Prakriti Shrestha",
    phone: "+977 9841000000",
    email: "prakriti@example.com",
    province: "Bagmati Province",
    district: "Lalitpur",
    city: "Lalitpur Metropolitan",
    area: "Jhamsikhel",
    landmark: "Near British School gate",
  },
  createdAt: "2026-12-16T09:15:00.000Z",
};

interface OrdersState {
  orders: Order[];
  addOrder: (order: Order) => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [DEMO_ORDER],
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
    }),
    { name: "gtc-orders" },
  ),
);

interface ToastState {
  message: string | null;
  action?: { label: string; href: string };
  show: (message: string, action?: { label: string; href: string }) => void;
  dismiss: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useToast = create<ToastState>()((set) => ({
  message: null,
  action: undefined,
  show: (message, action) => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ message, action });
    toastTimer = setTimeout(() => set({ message: null, action: undefined }), 2800);
  },
  dismiss: () => {
    if (toastTimer) clearTimeout(toastTimer);
    set({ message: null, action: undefined });
  },
}));
