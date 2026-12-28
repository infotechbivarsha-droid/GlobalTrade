"use client";

import {
  Building2,
  CalendarDays,
  Check,
  FileText,
  Heart,
  LogIn,
  LogOut,
  MapPin,
  Package,
  Plus,
  Printer,
  RotateCcw,
  Search,
  Shield,
  Trash2,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import type { AuthUser, Order, QuoteRecord } from "@/lib/types";
import { cn, formatNPR, matchesUserEmail } from "@/lib/utils";
import { useAuth, useCart, useOrders, useQuotes, useRepairs, useToast, useVisits, useWishlist } from "@/store";

type SectionKey = "quotes" | "orders" | "repairs" | "visits" | "profile";
const VALID_TABS: SectionKey[] = ["quotes", "orders", "repairs", "visits", "profile"];

const SLOT_LABELS: Record<string, string> = {
  morning: "Morning (09:30 – 12:30)",
  afternoon: "Afternoon (12:30 – 15:30)",
  evening: "Late Afternoon (15:30 – 18:30)",
};

/**
 * Clean Customer / B2B Account Hub:
 * - Strictly scoped to the signed-in user's own records (zero cross-client data leak)
 * - Search + status filters, 1-click Reorder / Repeat Quote, Print/PDF RFQ sheet
 * - Persisted Showroom Visits + Multi-Branch Delivery Address manager
 */
export function AccountClient() {
  const hydrated = useHydrated();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as SectionKey | null;
  const section: SectionKey = tabParam && VALID_TABS.includes(tabParam) ? tabParam : "quotes";
  const setSection = (next: SectionKey) => {
    setFilterQuery("");
    setStatusFilter("all");
    router.replace(`/account?tab=${next}`, { scroll: false });
  };

  const [filterQuery, setFilterQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const authUser = useAuth((s) => s.user);
  const updateProfile = useAuth((s) => s.updateProfile);
  const addBranchAddress = useAuth((s) => s.addBranchAddress);
  const removeBranchAddress = useAuth((s) => s.removeBranchAddress);
  const logout = useAuth((s) => s.logout);
  const addManyToCart = useCart((s) => s.addMany);
  const allOrders = useOrders((s) => s.orders);
  const allQuotes = useQuotes((s) => s.quotes);
  const allRepairs = useRepairs((s) => s.tickets);
  const allVisits = useVisits((s) => s.visits);
  const wishCount = useWishlist((s) => s.ids.length);
  const showToast = useToast((s) => s.show);

  if (!hydrated) {
    return <div className="container-site py-20 text-sm text-muted">Loading your account…</div>;
  }

  if (!authUser) {
    return (
      <section className="container-site py-16 md:py-24">
        <div className="mx-auto max-w-md rounded-card border border-line bg-canvas p-8 text-center">
          <h1 className="display-heading text-2xl font-semibold text-ink">Sign in to your account</h1>
          <p className="mt-2 text-sm text-muted">
            View your VAT quotations, track deliveries, manage repair tickets, and save your company PAN/VAT details.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <ButtonLink href="/login?next=/account" size="md" className="w-full">
              <LogIn className="h-4 w-4" /> Sign In
            </ButtonLink>
            <ButtonLink href="/register?next=/account" variant="outline" size="md" className="w-full">
              Create Corporate or Personal Account
            </ButtonLink>
          </div>
        </div>
      </section>
    );
  }

  const orders = allOrders.filter((o) => matchesUserEmail(authUser.email, o.userEmail, o.shippingAddress.email));
  const quotes = allQuotes.filter((q) => matchesUserEmail(authUser.email, q.userEmail, q.email));
  const repairs = allRepairs.filter((r) => matchesUserEmail(authUser.email, r.userEmail, r.email));
  const visits = allVisits.filter((v) => matchesUserEmail(authUser.email, v.userEmail, v.email));

  const qLower = filterQuery.trim().toLowerCase();
  const visibleQuotes = quotes.filter((q) => {
    if (statusFilter !== "all" && q.status !== statusFilter) return false;
    if (!qLower) return true;
    return [q.reference, q.category, q.companyName, q.message]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(qLower));
  });
  const visibleOrders = orders.filter((o) => {
    if (statusFilter !== "all" && o.status !== statusFilter) return false;
    if (!qLower) return true;
    return [o.number, o.shippingAddress.area, o.shippingAddress.district, ...o.lines.map((l) => l.name)]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(qLower));
  });
  const visibleRepairs = repairs.filter((r) => {
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    if (!qLower) return true;
    return [r.ticketNumber, r.itemDetails, r.location, r.issueDescription, r.assignedTechnician]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(qLower));
  });

  const handleReorder = (order: Order) => {
    addManyToCart(order.lines, { openDrawer: true });
    showToast(`Added ${order.lines.length} ${order.lines.length === 1 ? "item" : "items"} from ${order.number} to cart`);
  };

  const handleRepeatQuote = (quote: QuoteRecord) => {
    if (quote.items && quote.items.length > 0) {
      addManyToCart(quote.items, { openDrawer: false });
      showToast(`Loaded ${quote.reference} items for repeat quotation`);
      router.push("/quote?type=business&fromCart=1");
      return;
    }
    const params = new URLSearchParams({ type: "business" });
    if (quote.category) params.set("category", quote.category);
    if (quote.quantity) params.set("qty", String(quote.quantity));
    router.push(`/quote?${params.toString()}`);
  };

  const isStaff = authUser.role === "admin" || authUser.role === "staff";
  const initials = authUser.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navItems: { key: SectionKey; label: string; icon: typeof FileText; count?: number }[] = [
    { key: "quotes", label: "My Quotes", icon: FileText, count: quotes.length },
    { key: "orders", label: "My Orders", icon: Package, count: orders.length },
    { key: "repairs", label: "Repair Requests", icon: Wrench, count: repairs.length },
    { key: "visits", label: "Showroom Visits", icon: CalendarDays, count: visits.length },
    { key: "profile", label: "My Profile", icon: Building2 },
  ];

  return (
    <section className="container-site py-10 md:py-14">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Navigation Rail */}
        <aside className="rounded-card border border-line bg-canvas p-5 print:hidden lg:sticky lg:top-32 lg:col-span-3">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-chrome text-xs font-bold tracking-wider text-highlight">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{authUser.name}</p>
              <p className="truncate text-xs text-muted">{authUser.companyName ?? authUser.email}</p>
            </div>
          </div>

          <nav aria-label="Account sections" className="mt-3 space-y-1">
            {navItems.map(({ key, label, icon: Icon, count }) => {
              const active = section === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSection(key)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-ctrl px-3 py-2.5 text-left text-xs font-medium transition-colors",
                    active ? "bg-cta text-white" : "text-ink-2 hover:bg-neutral-100 hover:text-ink",
                  )}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className={cn("h-4 w-4", active ? "text-highlight" : "text-muted")} />
                    <span>{label}</span>
                  </span>
                  {typeof count === "number" && count > 0 && (
                    <span className={cn("text-[11px] tabular-nums", active ? "text-white/80" : "text-muted")}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}

            <Link
              href="/wishlist"
              className="flex w-full items-center justify-between rounded-ctrl px-3 py-2.5 text-xs font-medium text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
            >
              <span className="inline-flex items-center gap-2.5">
                <Heart className="h-4 w-4 text-muted" />
                <span>Saved Items</span>
              </span>
              {wishCount > 0 && <span className="text-[11px] tabular-nums text-muted">{wishCount}</span>}
            </Link>
          </nav>

          <div className="mt-4 space-y-2 border-t border-line pt-4">
            {isStaff && (
              <Link
                href="/admin"
                className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-highlight text-xs font-semibold text-ink hover:bg-[#d7b46e]"
              >
                <Shield className="h-3.5 w-3.5" /> Open Admin Panel
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                showToast("Signed out cleanly");
              }}
              className="flex h-9 w-full items-center gap-2 rounded-ctrl px-3 text-xs font-medium text-muted transition-colors hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Right Focused Content Area */}
        <div className="lg:col-span-9 print:col-span-12">
          {/* QUOTATIONS (RFQS) */}
          {section === "quotes" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="display-heading text-2xl font-semibold text-ink">My Quotes</h1>
                  <p className="mt-1 text-sm text-muted">Price quotes you have requested from Global Trade Concern.</p>
                </div>
                <div className="flex items-center gap-2 print:hidden">
                  {quotes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink hover:border-ink/40 hover:bg-neutral-100"
                    >
                      <Printer className="h-3.5 w-3.5" /> Print
                    </button>
                  )}
                  <ButtonLink href="/quote?type=business" size="sm">
                    <Plus className="h-3.5 w-3.5" /> New Quote
                  </ButtonLink>
                </div>
              </div>

              {quotes.length > 3 && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
                  <div className="flex flex-wrap gap-1.5">
                    {["all", "new", "quoted", "approved", "completed"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
                          statusFilter === st ? "bg-cta text-white" : "border border-line bg-canvas text-ink-2 hover:text-ink",
                        )}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                    <input
                      type="search"
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      placeholder="Search quotes…"
                      className="h-9 w-full rounded-ctrl border border-line bg-canvas pl-8 pr-3 text-xs text-ink focus:border-cta focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="mt-5 divide-y divide-line rounded-card border border-line bg-canvas">
                {visibleQuotes.map((q) => (
                  <div key={q.id} className="space-y-3 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-ink">{q.reference}</span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold capitalize text-ink">
                          {q.status}
                        </span>
                        {q.panVat && (
                          <span className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                            PAN: {q.panVat}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted">{q.category ?? "Office Furniture"}</span>
                    </div>

                    <p className="text-xs font-medium text-ink">
                      {q.companyName ? `${q.companyName} (${q.name})` : q.name}
                      {q.quantity ? ` · Qty: ${q.quantity}` : ""}
                      {q.gauge ? ` · ${q.gauge}` : ""}
                    </p>

                    {q.items && q.items.length > 0 && (
                      <ul className="space-y-1 rounded-ctrl border border-line/80 bg-surface/60 px-3.5 py-2.5 text-xs">
                        {q.items.map((item) => (
                          <li key={item.productId + (item.variantId ?? "")} className="flex justify-between gap-3">
                            <span className="text-ink">
                              {item.name}
                              {item.swatchName ? ` (${item.swatchName})` : ""}
                            </span>
                            <span className="font-mono font-semibold text-ink-2">× {item.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="text-xs leading-relaxed text-ink-2">{q.message}</p>

                    <div className="flex flex-wrap items-center gap-2 pt-1 print:hidden">
                      <button
                        type="button"
                        onClick={() => handleRepeatQuote(q)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-semibold text-ink transition-colors hover:border-cta hover:bg-cta hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Ask Again
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 text-xs font-medium text-ink-2 hover:border-ink/40 hover:text-ink"
                      >
                        <Printer className="h-3.5 w-3.5" /> Print
                      </button>
                    </div>
                  </div>
                ))}

                {visibleQuotes.length === 0 && (
                  <div className="p-10 text-center">
                    <p className="text-sm font-medium text-ink">
                      {quotes.length === 0 ? "No quotation requests yet" : "No quotations match your filter"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {quotes.length === 0
                        ? "Ask for a price quote on any product and it will appear right here."
                        : "Try clearing the search box or switching status filter."}
                    </p>
                    {quotes.length === 0 && (
                      <ButtonLink href="/quote?type=business" size="sm" className="mt-4">
                        <Plus className="h-3.5 w-3.5" /> Ask for a Quote
                      </ButtonLink>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ORDERS & DELIVERIES */}
          {section === "orders" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="display-heading text-2xl font-semibold text-ink">My Orders</h1>
                  <p className="mt-1 text-sm text-muted">Track your deliveries or order the same items again.</p>
                </div>
                <ButtonLink href="/bestsellers" variant="outline" size="sm">
                  Browse Products
                </ButtonLink>
              </div>

              {orders.length > 3 && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {["all", "pending", "confirmed", "out_for_delivery", "delivered"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
                          statusFilter === st ? "bg-cta text-white" : "border border-line bg-canvas text-ink-2 hover:text-ink",
                        )}
                      >
                        {st.replaceAll("_", " ")}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                    <input
                      type="search"
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      placeholder="Search orders…"
                      className="h-9 w-full rounded-ctrl border border-line bg-canvas pl-8 pr-3 text-xs text-ink focus:border-cta focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="mt-5 divide-y divide-line rounded-card border border-line bg-canvas">
                {visibleOrders.map((o) => (
                  <div key={o.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-ink">{o.number}</span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold capitalize text-ink">
                          {o.status.replaceAll("_", " ")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-ink-2">
                        {o.lines.map((l) => `${l.name} × ${l.quantity}`).join(" · ")}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {o.shippingAddress.area}, {o.shippingAddress.district}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="mr-1 text-xs font-semibold tabular-nums text-ink">
                        {o.total > 0 ? formatNPR(o.total) : "VAT Invoice"}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleReorder(o)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-cta hover:bg-cta hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Order Again
                      </button>
                      <ButtonLink href={`/track?order=${encodeURIComponent(o.number)}`} size="sm" variant="outline">
                        Track
                      </ButtonLink>
                    </div>
                  </div>
                ))}
                {visibleOrders.length === 0 && (
                  <div className="p-10 text-center">
                    <p className="text-sm font-medium text-ink">
                      {orders.length === 0 ? "No orders yet" : "No orders match your filter"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Confirmed purchases and delivery updates linked to your account will appear here.
                    </p>
                    {orders.length === 0 && (
                      <ButtonLink href="/steel-daraz" size="sm" className="mt-4">
                        Explore Catalog
                      </ButtonLink>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* REPAIR & AMC */}
          {section === "repairs" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="display-heading text-2xl font-semibold text-ink">Repair Requests</h1>
                  <p className="mt-1 text-sm text-muted">On-site repair visits for office chairs, Godrej safes, and steel daraz.</p>
                </div>
                <ButtonLink href="/repair" size="sm">
                  <Wrench className="h-3.5 w-3.5" /> Book a Repair
                </ButtonLink>
              </div>

              {repairs.length > 3 && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {["all", "new", "scheduled", "in_progress", "completed"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
                          statusFilter === st ? "bg-cta text-white" : "border border-line bg-canvas text-ink-2 hover:text-ink",
                        )}
                      >
                        {st.replaceAll("_", " ")}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-56">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                    <input
                      type="search"
                      value={filterQuery}
                      onChange={(e) => setFilterQuery(e.target.value)}
                      placeholder="Search tickets…"
                      className="h-9 w-full rounded-ctrl border border-line bg-canvas pl-8 pr-3 text-xs text-ink focus:border-cta focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="mt-5 divide-y divide-line rounded-card border border-line bg-canvas">
                {visibleRepairs.map((r) => (
                  <div key={r.id} className="space-y-1.5 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-ink">{r.ticketNumber}</span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold capitalize text-ink">
                          {r.status.replaceAll("_", " ")}
                        </span>
                        {r.urgency === "urgent" && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                            Urgent
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-muted">{r.location}</span>
                    </div>
                    <p className="text-xs font-semibold text-ink">{r.itemDetails}</p>
                    <p className="text-xs text-ink-2">{r.issueDescription}</p>
                    {r.assignedTechnician && (
                      <p className="text-xs text-muted">
                        Technician: <span className="font-medium text-ink">{r.assignedTechnician}</span>
                      </p>
                    )}
                  </div>
                ))}
                {visibleRepairs.length === 0 && (
                  <div className="p-10 text-center">
                    <p className="text-sm font-medium text-ink">
                      {repairs.length === 0 ? "No active repair or AMC tickets" : "No tickets match your filter"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Book on-site hydraulic lift, castor wheel, steel lock, or Godrej safe servicing anytime.
                    </p>
                    {repairs.length === 0 && (
                      <ButtonLink href="/repair" size="sm" className="mt-4">
                        <Wrench className="h-3.5 w-3.5" /> Book Technician
                      </ButtonLink>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SHOWROOM VISITS */}
          {section === "visits" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="display-heading text-2xl font-semibold text-ink">Showroom Visits</h1>
                  <p className="mt-1 text-sm text-muted">Your scheduled Imadol, Lalitpur showroom appointments.</p>
                </div>
                <ButtonLink href="/visit" size="sm">
                  <CalendarDays className="h-3.5 w-3.5" /> Book Visit
                </ButtonLink>
              </div>

              <div className="mt-6 divide-y divide-line rounded-card border border-line bg-canvas">
                {visits.map((v) => (
                  <div key={v.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-ink">{v.reference}</span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold capitalize text-ink">
                          {v.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-ink">
                        {v.preferredDate} · {SLOT_LABELS[v.preferredSlot] ?? v.preferredSlot}
                      </p>
                      {v.interest && <p className="mt-0.5 text-xs text-muted">Focus: {v.interest}</p>}
                    </div>
                    <span className="text-xs font-medium text-ink-2">Imadol, Lalitpur</span>
                  </div>
                ))}
                {visits.length === 0 && (
                  <div className="p-10 text-center">
                    <p className="text-sm font-medium text-ink">No showroom visits scheduled</p>
                    <p className="mt-1 text-xs text-muted">
                      Reserve a slot to inspect Chandi/KKS steel gauges, test chairs, and compare Godrej safes in person.
                    </p>
                    <ButtonLink href="/visit" size="sm" className="mt-4">
                      <CalendarDays className="h-3.5 w-3.5" /> Book Imadol Visit
                    </ButtonLink>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* COMPANY & BILLING PROFILE + MULTI-BRANCH ADDRESSES */}
          {section === "profile" && (
            <ProfileEditor
              user={authUser}
              onSave={(patch) => {
                updateProfile(patch);
                showToast("Company & billing details saved");
              }}
              onAddBranch={(addr) => {
                addBranchAddress(addr);
                showToast(`Saved branch "${addr.label}"`);
              }}
              onRemoveBranch={(id) => {
                removeBranchAddress(id);
                showToast("Branch address removed");
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function ProfileEditor({
  user,
  onSave,
  onAddBranch,
  onRemoveBranch,
}: {
  user: AuthUser;
  onSave: (patch: {
    name: string;
    phone: string;
    companyName?: string;
    panVat?: string;
    organizationType?: AuthUser["organizationType"];
  }) => void;
  onAddBranch: (addr: {
    label: string;
    province: string;
    district: string;
    city: string;
    area: string;
    landmark?: string;
  }) => void;
  onRemoveBranch: (id: string) => void;
}) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [companyName, setCompanyName] = useState(user.companyName ?? "");
  const [panVat, setPanVat] = useState(user.panVat ?? "");
  const [orgType, setOrgType] = useState<NonNullable<AuthUser["organizationType"]>>(
    user.organizationType ?? "Corporate Office",
  );
  const [saved, setSaved] = useState(false);

  const [addingBranch, setAddingBranch] = useState(false);
  const [bLabel, setBLabel] = useState("");
  const [bDistrict, setBDistrict] = useState("Kathmandu");
  const [bCity, setBCity] = useState("Kathmandu Metropolitan");
  const [bArea, setBArea] = useState("");
  const [bLandmark, setBLandmark] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onSave({ name, phone, companyName, panVat, organizationType: orgType });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleBranchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bLabel.trim() || !bArea.trim() || !bCity.trim()) return;
    onAddBranch({
      label: bLabel,
      province: "Bagmati Province",
      district: bDistrict,
      city: bCity,
      area: bArea,
      landmark: bLandmark || undefined,
    });
    setBLabel("");
    setBArea("");
    setBLandmark("");
    setAddingBranch(false);
  };

  const branches = user.savedAddresses ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="display-heading text-2xl font-semibold text-ink">My Profile</h1>
        <p className="mt-1 text-sm text-muted">
          Your saved contact and PAN/VAT details fill in automatically when you ask for a quote or repair.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 rounded-card border border-line bg-canvas p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-medium text-ink">
                Contact Person Name
              </label>
              <input
                id="prof-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink focus:border-cta focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-phone" className="block text-xs font-medium text-ink">
                Phone / WhatsApp
              </label>
              <input
                id="prof-phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink focus:border-cta focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-company" className="block text-xs font-medium text-ink">
                Company / Organization
              </label>
              <input
                id="prof-company"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Your company or office name"
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 text-sm text-ink focus:border-cta focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-sector" className="block text-xs font-medium text-ink">
                Sector
              </label>
              <select
                id="prof-sector"
                value={orgType}
                onChange={(e) => setOrgType(e.target.value as NonNullable<AuthUser["organizationType"]>)}
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3 text-sm text-ink focus:border-cta focus:outline-none"
              >
                <option>Corporate Office</option>
                <option>Bank / Cooperative</option>
                <option>Government / NGO</option>
                <option>Hospital / Clinic</option>
                <option>Individual</option>
              </select>
            </div>

            <div>
              <label htmlFor="prof-pan" className="block text-xs font-medium text-ink">
                PAN / VAT Registration Number
              </label>
              <input
                id="prof-pan"
                value={panVat}
                onChange={(e) => setPanVat(e.target.value)}
                placeholder="9-digit PAN / VAT number"
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-white px-3.5 font-mono text-sm text-ink focus:border-cta focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-ink">
                Email Address
              </label>
              <input
                id="prof-email"
                value={user.email}
                disabled
                className="mt-1.5 h-10.5 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-muted"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <Link href="/forgot-password" className="text-xs font-medium text-ink hover:underline">
              Change password
            </Link>
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-cta px-6 text-xs font-semibold text-white transition-colors hover:bg-cta-hover"
            >
              {saved ? (
                <>
                  <Check className="h-3.5 w-3.5 text-highlight" /> Saved
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Multi-Branch Delivery Addresses */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="display-heading text-lg font-semibold text-ink">Saved Office &amp; Branch Locations</h2>
            <p className="mt-0.5 text-xs text-muted">
              1-click selection on repair bookings and delivery checkouts.
            </p>
          </div>
          {!addingBranch && (
            <button
              type="button"
              onClick={() => setAddingBranch(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink hover:border-cta hover:bg-neutral-100"
            >
              <Plus className="h-3.5 w-3.5" /> Add Branch
            </button>
          )}
        </div>

        {addingBranch && (
          <form onSubmit={handleBranchSubmit} className="mt-4 rounded-card border border-line bg-surface/60 p-5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="br-label" className="block text-xs font-medium text-ink">Branch Label *</label>
                <input
                  id="br-label"
                  required
                  value={bLabel}
                  onChange={(e) => setBLabel(e.target.value)}
                  placeholder="e.g. New Baneshwor Branch"
                  className="mt-1 h-10 w-full rounded-ctrl border border-line bg-white px-3 text-sm text-ink focus:border-cta focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="br-dist" className="block text-xs font-medium text-ink">District *</label>
                <select
                  id="br-dist"
                  value={bDistrict}
                  onChange={(e) => setBDistrict(e.target.value)}
                  className="mt-1 h-10 w-full rounded-ctrl border border-line bg-white px-3 text-sm text-ink focus:border-cta focus:outline-none"
                >
                  <option>Kathmandu</option>
                  <option>Lalitpur</option>
                  <option>Bhaktapur</option>
                  <option>Kaski</option>
                  <option>Chitwan</option>
                  <option>Morang</option>
                  <option>Rupandehi</option>
                </select>
              </div>
              <div>
                <label htmlFor="br-city" className="block text-xs font-medium text-ink">Municipality / City *</label>
                <input
                  id="br-city"
                  required
                  value={bCity}
                  onChange={(e) => setBCity(e.target.value)}
                  className="mt-1 h-10 w-full rounded-ctrl border border-line bg-white px-3 text-sm text-ink focus:border-cta focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="br-area" className="block text-xs font-medium text-ink">Area / Tole *</label>
                <input
                  id="br-area"
                  required
                  value={bArea}
                  onChange={(e) => setBArea(e.target.value)}
                  placeholder="e.g. Baneshwor Chowk, Ward 10"
                  className="mt-1 h-10 w-full rounded-ctrl border border-line bg-white px-3 text-sm text-ink focus:border-cta focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="br-land" className="block text-xs font-medium text-ink">Landmark (optional)</label>
                <input
                  id="br-land"
                  value={bLandmark}
                  onChange={(e) => setBLandmark(e.target.value)}
                  placeholder="e.g. Next to Everest Bank Tower, 4th floor"
                  className="mt-1 h-10 w-full rounded-ctrl border border-line bg-white px-3 text-sm text-ink focus:border-cta focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddingBranch(false)}
                className="h-9 rounded-full border border-line bg-canvas px-4 text-xs font-medium text-ink-2 hover:text-ink"
              >
                Cancel
              </button>
              <button type="submit" className="h-9 rounded-full bg-cta px-5 text-xs font-semibold text-white hover:bg-cta-hover">
                Save Branch
              </button>
            </div>
          </form>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {branches.map((b) => (
            <div key={b.id} className="flex items-start justify-between gap-3 rounded-card border border-line bg-canvas p-4">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-ink">{b.label}</p>
                  <p className="mt-0.5 text-xs text-ink-2">
                    {b.area}, {b.city} · {b.district}
                  </p>
                  {b.landmark && <p className="mt-0.5 text-[11px] text-muted">{b.landmark}</p>}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRemoveBranch(b.id)}
                aria-label={`Remove ${b.label}`}
                className="rounded p-1.5 text-muted hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          {branches.length === 0 && !addingBranch && (
            <p className="rounded-card border border-dashed border-line p-5 text-xs text-muted sm:col-span-2">
              No saved office or branch addresses yet. Add your head office or branch locations for 1-click repair and delivery checkout.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
