"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AuthUser,
  CartLine,
  Order,
  QuoteRecord,
  QuoteRequest,
  QuoteStatus,
  RepairTicket,
  RepairTicketRequest,
  RepairTicketStatus,
  SavedBranchAddress,
  ShowroomVisitRecord,
  ShowroomVisitRequest,
  ShowroomVisitStatus,
  StockStatus,
} from "@/lib/types";

/* ── Cart ────────────────────────────────────────────────── */

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  add: (line: Omit<CartLine, "quantity">, qty?: number, opts?: { openDrawer?: boolean }) => void;
  addMany: (items: CartLine[], opts?: { openDrawer?: boolean }) => void;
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
      add: (line, qty = 1, opts) =>
        set((s) => {
          const safeQty = Math.max(1, Math.min(9999, Math.floor(qty)));
          const existing = s.lines.find((l) => same(l, line.productId, line.variantId));
          const lines = existing
            ? s.lines.map((l) => (l === existing ? { ...l, quantity: Math.min(9999, l.quantity + safeQty) } : l))
            : [...s.lines, { ...line, quantity: safeQty }];
          return { lines, isOpen: opts?.openDrawer ?? false };
        }),
      addMany: (items, opts) =>
        set((s) => {
          let nextLines = [...s.lines];
          for (const item of items) {
            const safeQty = Math.max(1, Math.min(9999, Math.floor(item.quantity)));
            const idx = nextLines.findIndex((l) => same(l, item.productId, item.variantId));
            if (idx >= 0) {
              nextLines[idx] = { ...nextLines[idx], quantity: Math.min(9999, nextLines[idx].quantity + safeQty) };
            } else {
              nextLines = [...nextLines, { ...item, quantity: safeQty }];
            }
          }
          return { lines: nextLines, isOpen: opts?.openDrawer ?? true };
        }),
      remove: (productId, variantId) => set((s) => ({ lines: s.lines.filter((l) => !same(l, productId, variantId)) })),
      setQty: (productId, qty, variantId) =>
        set((s) => ({
          lines: s.lines
            .map((l) =>
              same(l, productId, variantId) ? { ...l, quantity: Math.min(9999, Math.max(0, Math.floor(qty))) } : l,
            )
            .filter((l) => l.quantity > 0),
        })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    { name: "gtc-cart", partialize: (s) => ({ lines: s.lines }) },
  ),
);

/* ── Wishlist / Shortlist ────────────────────────────────── */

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

/* ── Orders ──────────────────────────────────────────────── */

const SEED_ORDERS: Order[] = [
  {
    id: "GTC-2026-1042",
    number: "GTC-2026-1042",
    userEmail: "customer123@example.com.np",
    status: "out_for_delivery",
    lines: [
      {
        productId: "p1",
        variantId: "p1-s-steel-grey",
        slug: "chandi-storwel-2-door-steel-daraz",
        name: "Chandi Storwel 2-Door Steel Daraz",
        image: {
          src: "/images/products-studio/daraz-chandi.jpg",
          alt: "Chandi Storwel 2-Door Steel Daraz",
          width: 1200,
          height: 800,
        },
        swatchName: "Dove Grey Steel",
        unitPrice: 36500,
        quantity: 2,
      },
      {
        productId: "p3",
        variantId: "p3-s-steel-grey",
        slug: "chandi-4-drawer-vertical-filing-cabinet",
        name: "Chandi 4-Drawer Steel Filing Cabinet",
        image: {
          src: "/images/products-studio/filing-4drawer.jpg",
          alt: "Chandi 4-Drawer Steel Filing Cabinet",
          width: 1200,
          height: 800,
        },
        swatchName: "Dove Grey Steel",
        unitPrice: 28500,
        quantity: 2,
      },
    ],
    subtotal: 130000,
    deliveryFee: 0,
    discount: 0,
    total: 130000,
    paymentMethod: "bank_transfer",
    paymentStatus: "paid",
    shippingAddress: {
      fullName: "Ramesh Adhikari",
      companyName: "Lalitpur Saving & Credit Cooperative",
      panVat: "601234567",
      phone: "+977 9841000000",
      email: "customer123@example.com.np",
      province: "Bagmati Province",
      district: "Lalitpur",
      city: "Lalitpur Metropolitan",
      area: "Pulchowk",
      landmark: "Opposite Labim Mall",
    },
    createdAt: "2026-12-16T09:15:00.000Z",
  },
  {
    id: "GTC-2026-1039",
    number: "GTC-2026-1039",
    userEmail: "admin@meridianit.com.np",
    status: "confirmed",
    lines: [
      {
        productId: "p4",
        variantId: "p4-s-black",
        slug: "nce-ergomesh-high-back-office-chair",
        name: "NCE ErgoMesh High-Back Chair",
        image: {
          src: "/images/products-studio/chair-mesh-black.jpg",
          alt: "NCE ErgoMesh High-Back Chair",
          width: 1200,
          height: 800,
        },
        swatchName: "Jet Black Mesh",
        unitPrice: 18500,
        quantity: 12,
      },
    ],
    subtotal: 222000,
    deliveryFee: 0,
    discount: 11100,
    total: 210900,
    paymentMethod: "connectips",
    paymentStatus: "paid",
    shippingAddress: {
      fullName: "Sujata Karki",
      companyName: "Meridian IT Solutions Pvt. Ltd.",
      panVat: "604512389",
      phone: "+977 9851122334",
      email: "admin@meridianit.com.np",
      province: "Bagmati Province",
      district: "Kathmandu",
      city: "Kathmandu Metropolitan",
      area: "New Baneshwor",
      landmark: "Near Everest Bank Tower",
    },
    createdAt: "2026-12-18T11:30:00.000Z",
  },
];

interface OrdersState {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: SEED_ORDERS,
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      updateOrderStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
    }),
    { name: "gtc-orders-v4" },
  ),
);

/* ── Auth (Customers / Corporate Clients + GTC Staff/Admin) ─ */

interface StoredAccount extends AuthUser {
  password: string;
}

const SEED_ACCOUNTS: StoredAccount[] = [
  {
    id: "u-corp-1",
    name: "Ramesh Adhikari",
    email: "customer123@example.com.np",
    phone: "+977 9841000000",
    role: "corporate",
    companyName: "Lalitpur Saving & Credit Cooperative",
    panVat: "601234567",
    organizationType: "Bank / Cooperative",
    savedAddresses: [
      {
        id: "addr-1",
        label: "Pulchowk Head Office",
        province: "Bagmati Province",
        district: "Lalitpur",
        city: "Lalitpur Metropolitan",
        area: "Pulchowk",
        landmark: "Opposite Labim Mall",
      },
      {
        id: "addr-2",
        label: "Imadol Branch",
        province: "Bagmati Province",
        district: "Lalitpur",
        city: "Mahalaxmi Municipality",
        area: "Imadol Chowk",
        landmark: "2nd Floor, Ring Road",
      },
    ],
    password: "customer123",
    createdAt: "2026-10-12T08:00:00.000Z",
  },
  {
    id: "u-corp-2",
    name: "Sujata Karki",
    email: "admin@meridianit.com.np",
    phone: "+977 9851122334",
    role: "corporate",
    companyName: "Meridian IT Solutions Pvt. Ltd.",
    panVat: "604512389",
    organizationType: "Corporate Office",
    password: "customer123",
    createdAt: "2026-11-02T09:30:00.000Z",
  },
  {
    id: "u-staff-1",
    name: "GTC Operations Admin",
    email: "admin123@example.com.np",
    phone: "+977 9800000000",
    role: "admin",
    companyName: "Global Trade Concern Pvt. Ltd.",
    organizationType: "Corporate Office",
    password: "admin123",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];

function stripPassword(acc: StoredAccount): AuthUser {
  const { password: _pw, ...user } = acc;
  void _pw;
  return user;
}

interface AuthState {
  user: AuthUser | null;
  accounts: StoredAccount[];
  login: (identifier: string, password: string, portal: "any" | "client" | "staff") => { ok: boolean; error?: string; user?: AuthUser };
  register: (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
    accountType: "corporate" | "customer";
    companyName?: string;
    panVat?: string;
    organizationType?: AuthUser["organizationType"];
  }) => { ok: boolean; error?: string; user?: AuthUser };
  demoLogin: (portal: "client" | "staff") => AuthUser;
  hasAccount: (identifier: string) => boolean;
  resetPassword: (identifier: string, newPassword: string) => { ok: boolean; error?: string };
  updateProfile: (patch: {
    name: string;
    phone: string;
    companyName?: string;
    panVat?: string;
    organizationType?: AuthUser["organizationType"];
  }) => { ok: boolean; user?: AuthUser };
  addBranchAddress: (addr: Omit<SavedBranchAddress, "id">) => { ok: boolean };
  removeBranchAddress: (id: string) => void;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accounts: SEED_ACCOUNTS,
      login: (identifier, password, portal) => {
        const needle = identifier.trim().toLowerCase();
        const found = get().accounts.find(
          (a) =>
            (a.email.toLowerCase() === needle || a.phone.replace(/\s+/g, "") === needle.replace(/\s+/g, "")) &&
            a.password === password,
        );
        if (!found) {
          return { ok: false, error: "Invalid email/phone or password." };
        }
        const isStaff = found.role === "admin" || found.role === "staff";
        if (portal === "staff" && !isStaff) {
          return { ok: false, error: "This account is not a GTC staff account." };
        }
        if (portal === "client" && isStaff) {
          return { ok: false, error: "This is a GTC staff account. Please use GTC Staff Sign In." };
        }
        const clean = stripPassword(found);
        set({ user: clean });
        return { ok: true, user: clean };
      },
      register: (payload) => {
        const emailLower = payload.email.trim().toLowerCase();
        if (get().accounts.some((a) => a.email.toLowerCase() === emailLower)) {
          return { ok: false, error: "An account with this email already exists. Please sign in instead." };
        }
        const created: StoredAccount = {
          id: `u-${Date.now().toString(36)}`,
          name: payload.name.trim(),
          email: emailLower,
          phone: payload.phone.trim(),
          role: payload.accountType,
          companyName: payload.companyName?.trim() || undefined,
          panVat: payload.panVat?.trim() || undefined,
          organizationType: payload.organizationType ?? (payload.accountType === "corporate" ? "Corporate Office" : "Individual"),
          password: payload.password,
          createdAt: new Date().toISOString(),
        };
        const clean = stripPassword(created);
        set((s) => ({ accounts: [created, ...s.accounts], user: clean }));
        return { ok: true, user: clean };
      },
      demoLogin: (portal) => {
        const target =
          portal === "staff"
            ? get().accounts.find((a) => a.role === "admin") ?? SEED_ACCOUNTS[2]
            : get().accounts.find((a) => a.role === "corporate") ?? SEED_ACCOUNTS[0];
        const clean = stripPassword(target);
        set({ user: clean });
        return clean;
      },
      hasAccount: (identifier) => {
        const needle = identifier.trim().toLowerCase();
        const digits = needle.replace(/\s+/g, "");
        return get().accounts.some(
          (a) => a.email.toLowerCase() === needle || a.phone.replace(/\s+/g, "").toLowerCase() === digits,
        );
      },
      resetPassword: (identifier, newPassword) => {
        const needle = identifier.trim().toLowerCase();
        const digits = needle.replace(/\s+/g, "");
        const exists = get().accounts.some(
          (a) => a.email.toLowerCase() === needle || a.phone.replace(/\s+/g, "").toLowerCase() === digits,
        );
        if (!exists) {
          return { ok: false, error: "No account found matching that email or phone number." };
        }
        set((s) => ({
          accounts: s.accounts.map((a) =>
            a.email.toLowerCase() === needle || a.phone.replace(/\s+/g, "").toLowerCase() === digits
              ? { ...a, password: newPassword }
              : a,
          ),
        }));
        return { ok: true };
      },
      updateProfile: (patch) => {
        const current = get().user;
        if (!current) return { ok: false };
        const updatedUser: AuthUser = {
          ...current,
          name: patch.name.trim(),
          phone: patch.phone.trim(),
          companyName: patch.companyName?.trim() || undefined,
          panVat: patch.panVat?.trim() || undefined,
          organizationType: patch.organizationType ?? current.organizationType,
        };
        set((s) => ({
          user: updatedUser,
          accounts: s.accounts.map((a) => (a.id === current.id ? { ...a, ...updatedUser } : a)),
        }));
        return { ok: true, user: updatedUser };
      },
      addBranchAddress: (addr) => {
        const current = get().user;
        if (!current) return { ok: false };
        const nextAddr: SavedBranchAddress = {
          ...addr,
          id: `addr-${Date.now().toString(36)}`,
          label: addr.label.trim(),
          city: addr.city.trim(),
          area: addr.area.trim(),
          landmark: addr.landmark?.trim() || undefined,
        };
        const updatedUser: AuthUser = {
          ...current,
          savedAddresses: [...(current.savedAddresses ?? []), nextAddr],
        };
        set((s) => ({
          user: updatedUser,
          accounts: s.accounts.map((a) => (a.id === current.id ? { ...a, savedAddresses: updatedUser.savedAddresses } : a)),
        }));
        return { ok: true };
      },
      removeBranchAddress: (id) => {
        const current = get().user;
        if (!current) return;
        const nextList = (current.savedAddresses ?? []).filter((x) => x.id !== id);
        const updatedUser: AuthUser = { ...current, savedAddresses: nextList };
        set((s) => ({
          user: updatedUser,
          accounts: s.accounts.map((a) => (a.id === current.id ? { ...a, savedAddresses: nextList } : a)),
        }));
      },
      logout: () => set({ user: null }),
    }),
    { name: "gtc-auth-v3" },
  ),
);

/* ── Bulk Quotes / Custom Steel RFQs ─────────────────────── */

const SEED_QUOTES: QuoteRecord[] = [
  {
    id: "q-301",
    reference: "RFQ-2026-301",
    userEmail: "admin@himalayanventure.com.np",
    status: "new",
    customerType: "business",
    name: "Prakash Thapa",
    companyName: "Himalayan Venture Group Pvt. Ltd.",
    panVat: "302145879",
    phone: "+977 9851099887",
    email: "admin@himalayanventure.com.np",
    category: "Office Sofas & Reception Seating",
    quantity: 6,
    gauge: "20 Gauge CRCA Steel",
    dimensions: "192 × 78 × 80 cm (3-Seater Reception Sofas)",
    message: "Need 6 executive leatherette office reception sofas + 10 Chandi steel daraz with VAT invoice for our Lazimpat headquarters.",
    createdAt: "2026-12-20T07:45:00.000Z",
  },
  {
    id: "q-302",
    reference: "RFQ-2026-302",
    userEmail: "customer123@example.com.np",
    status: "quoted",
    customerType: "business",
    name: "Ramesh Adhikari",
    companyName: "Lalitpur Saving & Credit Cooperative",
    panVat: "601234567",
    phone: "+977 9841000000",
    email: "customer123@example.com.np",
    category: "Godrej Safes & Vaults",
    quantity: 2,
    items: [
      {
        productId: "p7",
        variantId: "p7-s-charcoal-steel",
        slug: "godrej-centiguard-fire-resistant-safe",
        name: "Godrej Centiguard Fire-Resistant Safe",
        image: { src: "/images/products-studio/safe-godrej-fire.jpg", alt: "Godrej Centiguard Fire-Resistant Safe", width: 1200, height: 800 },
        swatchName: "Charcoal Matte",
        unitPrice: 0,
        quantity: 2,
      },
      {
        productId: "p3",
        variantId: "p3-s-steel-grey",
        slug: "chandi-4-drawer-vertical-filing-cabinet",
        name: "Chandi 4-Drawer Steel Filing Cabinet",
        image: { src: "/images/products-studio/filing-4drawer.jpg", alt: "Chandi 4-Drawer Steel Filing Cabinet", width: 1200, height: 800 },
        swatchName: "Dove Grey Steel",
        unitPrice: 28500,
        quantity: 4,
      },
    ],
    message: "Quotation needed for 2 Godrej Centiguard Fire-Resistant Safes + 4 Chandi 4-Drawer Filing Cabinets for our Imadol branch.",
    createdAt: "2026-12-19T10:20:00.000Z",
  },
  {
    id: "q-303",
    reference: "RFQ-2026-303",
    userEmail: "procurement@patanpolyclinic.com.np",
    status: "approved",
    customerType: "business",
    name: "Dr. Binita Maharjan",
    companyName: "Patan Polyclinic & Diagnostics",
    panVat: "607788991",
    phone: "+977 9841665544",
    category: "Custom Steel Daraz & Lockers",
    quantity: 8,
    gauge: "18 Gauge Heavy-Duty Steel",
    dimensions: "90 × 45 × 198 cm (6-Door Staff Lockers)",
    message: "Custom 6-door staff lockers in dove grey powder-coat + 3 airport stainless steel waiting benches.",
    createdAt: "2026-12-17T14:10:00.000Z",
  },
];

interface QuotesState {
  quotes: QuoteRecord[];
  addQuote: (req: QuoteRequest) => QuoteRecord;
  updateStatus: (id: string, status: QuoteStatus) => void;
}

export const useQuotes = create<QuotesState>()(
  persist(
    (set) => ({
      quotes: SEED_QUOTES,
      addQuote: (req) => {
        const suffix = String(Date.now()).slice(-4);
        const record: QuoteRecord = {
          ...req,
          id: `q-${suffix}`,
          reference: `RFQ-2026-${suffix}`,
          status: "new",
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ quotes: [record, ...s.quotes] }));
        return record;
      },
      updateStatus: (id, status) =>
        set((s) => ({
          quotes: s.quotes.map((q) => (q.id === id ? { ...q, status } : q)),
        })),
    }),
    { name: "gtc-quotes-v3" },
  ),
);

/* ── Repair & Maintenance Tickets ────────────────────────── */

const SEED_REPAIRS: RepairTicket[] = [
  {
    id: "rep-108",
    ticketNumber: "REP-2026-108",
    userEmail: "admin@meridianit.com.np",
    status: "scheduled",
    serviceType: "office_chair",
    urgency: "urgent",
    customerName: "Sujata Karki",
    companyName: "Meridian IT Solutions Pvt. Ltd.",
    phone: "+977 9851122334",
    email: "admin@meridianit.com.np",
    location: "New Baneshwor, Kathmandu",
    quantity: 14,
    itemDetails: "14 High-Back Ergonomic Mesh Office Chairs",
    issueDescription: "8 chairs have sinking hydraulic gas lifts and 6 need heavy-duty PU castor wheel replacement.",
    preferredDate: "2026-12-23",
    assignedTechnician: "Bikash Tamang",
    createdAt: "2026-12-20T06:20:00.000Z",
  },
  {
    id: "rep-109",
    ticketNumber: "REP-2026-109",
    userEmail: "customer123@example.com.np",
    status: "in_progress",
    serviceType: "godrej_safe_lock",
    urgency: "urgent",
    customerName: "Ramesh Adhikari",
    companyName: "Lalitpur Saving & Credit Cooperative",
    phone: "+977 9841000000",
    email: "customer123@example.com.np",
    location: "Pulchowk, Lalitpur",
    quantity: 1,
    itemDetails: "Godrej Centiguard Digital Fire-Resistant Safe",
    issueDescription: "Electronic keypad override service, new battery terminal check, and spare master key alignment.",
    preferredDate: "2026-12-21",
    assignedTechnician: "Dipak Shrestha",
    createdAt: "2026-12-19T12:15:00.000Z",
  },
  {
    id: "rep-110",
    ticketNumber: "REP-2026-110",
    userEmail: "ops@himalayandevbank.com.np",
    status: "new",
    serviceType: "office_amc",
    urgency: "standard",
    customerName: "Anil Gurung",
    companyName: "Himalayan Development Bank",
    phone: "+977 9801122445",
    location: "Mid-Baneshwor, Kathmandu",
    quantity: 65,
    itemDetails: "65 Office Chairs + 18 Steel Filing Cabinets",
    issueDescription: "Annual Maintenance Contract (AMC) inquiry for quarterly preventive inspection, lock servicing, and chair parts.",
    preferredDate: "2026-12-26",
    createdAt: "2026-12-18T15:00:00.000Z",
  },
];

interface RepairsState {
  tickets: RepairTicket[];
  addTicket: (req: RepairTicketRequest) => RepairTicket;
  updateTicket: (id: string, patch: { status?: RepairTicketStatus; assignedTechnician?: string }) => void;
}

export const useRepairs = create<RepairsState>()(
  persist(
    (set) => ({
      tickets: SEED_REPAIRS,
      addTicket: (req) => {
        const suffix = String(Date.now()).slice(-4);
        const ticket: RepairTicket = {
          ...req,
          id: `rep-${suffix}`,
          ticketNumber: `REP-2026-${suffix}`,
          status: "new",
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ tickets: [ticket, ...s.tickets] }));
        return ticket;
      },
      updateTicket: (id, patch) =>
        set((s) => ({
          tickets: s.tickets.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),
    }),
    { name: "gtc-repairs-v3" },
  ),
);

/* ── Showroom Visit Appointments ─────────────────────────── */

const SEED_VISITS: ShowroomVisitRecord[] = [
  {
    id: "vis-201",
    reference: "VIS-2026-201",
    userEmail: "customer123@example.com.np",
    status: "confirmed",
    name: "Ramesh Adhikari",
    companyName: "Lalitpur Saving & Credit Cooperative",
    phone: "+977 9841000000",
    email: "customer123@example.com.np",
    preferredDate: "2026-12-29",
    preferredSlot: "afternoon",
    interest: "Godrej Safes & Padlocks",
    createdAt: "2026-12-20T08:30:00.000Z",
  },
];

interface VisitsState {
  visits: ShowroomVisitRecord[];
  addVisit: (req: ShowroomVisitRequest) => ShowroomVisitRecord;
  updateVisitStatus: (id: string, status: ShowroomVisitStatus) => void;
}

export const useVisits = create<VisitsState>()(
  persist(
    (set) => ({
      visits: SEED_VISITS,
      addVisit: (req) => {
        const suffix = String(Date.now()).slice(-4);
        const record: ShowroomVisitRecord = {
          ...req,
          id: `vis-${suffix}`,
          reference: `VIS-2026-${suffix}`,
          status: "requested",
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ visits: [record, ...s.visits] }));
        return record;
      },
      updateVisitStatus: (id, status) =>
        set((s) => ({
          visits: s.visits.map((v) => (v.id === id ? { ...v, status } : v)),
        })),
    }),
    { name: "gtc-visits-v2" },
  ),
);

/* ── Admin Inventory Stock Status Overrides ──────────────── */

interface InventoryState {
  stockOverrides: Record<string, StockStatus>;
  setStock: (productId: string, status: StockStatus) => void;
}

export const useAdminInventory = create<InventoryState>()(
  persist(
    (set) => ({
      stockOverrides: {},
      setStock: (productId, status) =>
        set((s) => ({ stockOverrides: { ...s.stockOverrides, [productId]: status } })),
    }),
    { name: "gtc-inventory-v1" },
  ),
);

/* ── Toast ───────────────────────────────────────────────── */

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
