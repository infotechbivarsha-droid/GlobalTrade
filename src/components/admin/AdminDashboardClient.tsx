"use client";

import {
  ArrowUpRight,
  Boxes,
  Building2,
  CalendarDays,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  Shield,
  Users,
  Wrench,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import type { Brand, Order, Product, QuoteStatus, RepairTicketStatus, ShowroomVisitStatus, StockStatus } from "@/lib/types";
import { cn, formatNPR } from "@/lib/utils";
import {
  useAdminInventory,
  useAuth,
  useOrders,
  useQuotes,
  useRepairs,
  useToast,
  useVisits,
} from "@/store";

type AdminSection = "overview" | "quotes" | "repairs" | "orders" | "visits" | "catalog" | "customers";

const TECHNICIANS = ["Unassigned", "Bikash Tamang", "Dipak Shrestha", "Suman Magar", "Raju Karki"];
const QUOTE_STATUSES: QuoteStatus[] = ["new", "quoted", "approved", "completed"];
const REPAIR_STATUSES: RepairTicketStatus[] = ["new", "scheduled", "in_progress", "completed"];
const VISIT_STATUSES: ShowroomVisitStatus[] = ["requested", "confirmed", "completed", "cancelled"];
const ORDER_STATUSES: Order["status"][] = [
  "pending",
  "confirmed",
  "processing",
  "out_for_delivery",
  "delivered",
  "cancelled",
];
const STOCK_STATUSES: { value: StockStatus; label: string }[] = [
  { value: "in_stock", label: "In Stock" },
  { value: "low_stock", label: "Low Stock" },
  { value: "made_to_order", label: "Made to Order" },
  { value: "out_of_stock", label: "Out of Stock" },
];

export function AdminDashboardClient({ products, brands }: { products: Product[]; brands: Brand[] }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const [section, setSection] = useState<AdminSection>("overview");
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const authUser = useAuth((s) => s.user);
  const accounts = useAuth((s) => s.accounts);
  const logout = useAuth((s) => s.logout);
  const quotes = useQuotes((s) => s.quotes);
  const updateQuoteStatus = useQuotes((s) => s.updateStatus);
  const tickets = useRepairs((s) => s.tickets);
  const updateTicket = useRepairs((s) => s.updateTicket);
  const orders = useOrders((s) => s.orders);
  const updateOrderStatus = useOrders((s) => s.updateOrderStatus);
  const visits = useVisits((s) => s.visits);
  const updateVisitStatus = useVisits((s) => s.updateVisitStatus);
  const stockOverrides = useAdminInventory((s) => s.stockOverrides);
  const setStock = useAdminInventory((s) => s.setStock);
  const showToast = useToast((s) => s.show);

  if (!hydrated) {
    return (
      <div className="grid min-h-svh place-items-center bg-[#F4F6F9] text-sm text-muted">
        Loading GTC Admin workspace…
      </div>
    );
  }

  const isStaff = authUser?.role === "admin" || authUser?.role === "staff";

  if (!isStaff) {
    return (
      <div className="grid min-h-svh place-items-center bg-[#F4F6F9] px-6 py-16">
        <div className="w-full max-w-md rounded-card border border-line bg-canvas p-8 text-center shadow-sm">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-chrome text-highlight">
            <Shield className="h-5 w-5" />
          </span>
          <h1 className="display-heading mt-4 text-2xl font-semibold text-ink">Staff Sign In Required</h1>
          <p className="mt-2 text-sm text-muted">
            Sign in with your Global Trade Concern staff email and password.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <ButtonLink href="/admin/login" size="md" className="w-full">
              Go to Staff Sign In
            </ButtonLink>
            <Link href="/" className="text-xs font-medium text-muted hover:text-ink">
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const brandById = Object.fromEntries(brands.map((b) => [b.id, b.name]));
  const openQuotes = quotes.filter((q) => q.status === "new" || q.status === "quoted").length;
  const openRepairs = tickets.filter((t) => t.status !== "completed").length;
  const activeOrders = orders.filter((o) => o.status !== "delivered" && o.status !== "cancelled").length;
  const upcomingVisits = visits.filter((v) => v.status === "requested" || v.status === "confirmed").length;
  const clientAccounts = accounts.filter((a) => a.role === "corporate" || a.role === "customer");

  const qLower = query.trim().toLowerCase();
  const filteredQuotes = qLower
    ? quotes.filter((q) =>
        [q.reference, q.name, q.companyName, q.category, q.message, q.phone]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(qLower)),
      )
    : quotes;
  const filteredTickets = qLower
    ? tickets.filter((t) =>
        [t.ticketNumber, t.customerName, t.companyName, t.location, t.itemDetails, t.assignedTechnician]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(qLower)),
      )
    : tickets;
  const filteredOrders = qLower
    ? orders.filter((o) =>
        [o.number, o.shippingAddress.fullName, o.shippingAddress.companyName, o.shippingAddress.area]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(qLower)),
      )
    : orders;
  const filteredProducts = qLower
    ? products.filter((p) =>
        [p.name, p.categorySlug, p.origin, p.brandId ? brandById[p.brandId] : ""]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(qLower)),
      )
    : products;
  const filteredClients = qLower
    ? clientAccounts.filter((c) =>
        [c.name, c.companyName, c.email, c.phone, c.panVat]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(qLower)),
      )
    : clientAccounts;
  const filteredVisits = qLower
    ? visits.filter((v) =>
        [v.reference, v.name, v.companyName, v.phone, v.interest, v.preferredDate]
          .filter(Boolean)
          .some((val) => String(val).toLowerCase().includes(qLower)),
      )
    : visits;

  const navItems: { key: AdminSection; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "quotes", label: "Quote Requests", icon: FileText, count: openQuotes },
    { key: "repairs", label: "Repair Requests", icon: Wrench, count: openRepairs },
    { key: "orders", label: "Orders", icon: Package, count: activeOrders },
    { key: "visits", label: "Showroom Visits", icon: CalendarDays, count: upcomingVisits },
    { key: "catalog", label: "Products & Stock", icon: Boxes },
    { key: "customers", label: "Customers", icon: Users },
  ];

  const sectionTitle = navItems.find((n) => n.key === section)?.label ?? "Overview";

  const selectSection = (next: AdminSection) => {
    setSection(next);
    setQuery("");
    setSidebarOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-chrome text-white">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center rounded-[4px] bg-white px-1.5 py-1">
            <Image
              src="/images/gtc-logo.jpeg"
              alt="Global Trade Concern"
              width={32}
              height={26}
              className="h-6 w-auto object-contain"
            />
          </span>
          <div className="leading-none">
            <p className="display-heading text-xs font-semibold tracking-[0.12em] text-white">GTC ADMIN</p>
            <p className="mt-1 text-[0.65rem] text-white/55">Admin Panel</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="rounded p-1.5 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav aria-label="Admin sections" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map(({ key, label, icon: Icon, count }) => {
          const active = section === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => selectSection(key)}
              className={cn(
                "flex w-full items-center justify-between rounded-ctrl px-3 py-2.5 text-left text-xs font-medium transition-colors",
                active ? "bg-white/12 text-white" : "text-white/70 hover:bg-white/6 hover:text-white",
              )}
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon className={cn("h-4 w-4", active ? "text-highlight" : "text-white/55")} />
                <span>{label}</span>
              </span>
              {typeof count === "number" && count > 0 && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums",
                    active ? "bg-highlight text-ink" : "bg-white/12 text-white/85",
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Staff profile & storefront exit */}
      <div className="space-y-2 border-t border-white/10 p-4">
        <div className="px-1 pb-1">
          <p className="truncate text-xs font-semibold text-white">{authUser.name}</p>
          <p className="truncate text-[0.7rem] text-white/55">{authUser.email}</p>
        </div>
        <Link
          href="/"
          className="flex h-9 w-full items-center justify-between rounded-ctrl border border-white/15 px-3 text-xs font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
        >
          <span>View Storefront</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-highlight" />
        </Link>
        <button
          type="button"
          onClick={() => {
            logout();
            showToast("Signed out of GTC Admin");
            router.push("/admin/login");
          }}
          className="flex h-9 w-full items-center gap-2 rounded-ctrl px-3 text-xs font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-svh bg-[#F4F6F9] text-ink">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:sticky lg:top-0 lg:block lg:h-svh">{sidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-ink/50" onClick={() => setSidebarOpen(false)} aria-hidden />
          <aside className="relative z-10 w-64 max-w-[80vw]">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Dedicated Admin Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-canvas px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-ctrl p-2 text-ink hover:bg-surface lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="display-heading text-lg font-semibold text-ink">{sectionTitle}</h1>
          </div>

          {section !== "overview" && (
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Filter ${sectionTitle.toLowerCase()}…`}
                className="h-9 w-full rounded-ctrl border border-line bg-surface pl-8 pr-3 text-xs text-ink placeholder:text-muted focus:border-cta focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </header>

        {/* Main Content Canvas */}
        <div className="flex-1 p-5 lg:p-8">
          {/* OVERVIEW */}
          {section === "overview" && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Open Quotes", value: openQuotes, sub: `${quotes.length} total quotes`, target: "quotes" as const, icon: FileText },
                  { label: "Open Repairs", value: openRepairs, sub: `${tickets.length} total requests`, target: "repairs" as const, icon: Wrench },
                  { label: "Active Orders", value: activeOrders, sub: `${orders.length} total orders`, target: "orders" as const, icon: Package },
                  { label: "Total Products", value: products.length, sub: `${clientAccounts.length} registered customers`, target: "catalog" as const, icon: Boxes },
                ].map(({ label, value, sub, target, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => selectSection(target)}
                    className="rounded-card border border-line bg-canvas p-5 text-left transition-all hover:border-cta/40 hover:shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted">{label}</span>
                      <Icon className="h-4 w-4 text-accent" />
                    </div>
                    <p className="display-heading mt-2.5 text-3xl font-semibold tabular-nums text-ink">{value}</p>
                    <p className="mt-1 text-xs text-muted">{sub}</p>
                  </button>
                ))}
              </div>

              <div className="grid gap-6 xl:grid-cols-2">
                {/* Latest RFQs */}
                <div className="rounded-card border border-line bg-canvas">
                  <div className="flex items-center justify-between border-b border-line px-5 py-4">
                    <h2 className="text-sm font-semibold text-ink">Recent Quote Requests</h2>
                    <button
                      type="button"
                      onClick={() => selectSection("quotes")}
                      className="text-xs font-semibold text-accent hover:underline"
                    >
                      View all
                    </button>
                  </div>
                  <div className="divide-y divide-line">
                    {quotes.slice(0, 4).map((q) => (
                      <div key={q.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-ink">
                            <span className="font-mono">{q.reference}</span> · {q.companyName ?? q.name}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-muted">{q.category ?? "General B2B"} · {q.phone}</p>
                        </div>
                        <span className="shrink-0 rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold capitalize text-accent">
                          {q.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Active Repair Queue */}
                <div className="rounded-card border border-line bg-canvas">
                  <div className="flex items-center justify-between border-b border-line px-5 py-4">
                    <h2 className="text-sm font-semibold text-ink">Recent Repair Requests</h2>
                    <button
                      type="button"
                      onClick={() => selectSection("repairs")}
                      className="text-xs font-semibold text-accent hover:underline"
                    >
                      View all
                    </button>
                  </div>
                  <div className="divide-y divide-line">
                    {tickets.slice(0, 4).map((t) => (
                      <div key={t.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-ink">
                            <span className="font-mono">{t.ticketNumber}</span> · {t.companyName ?? t.customerName}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-muted">
                            {t.location} · {t.assignedTechnician ?? "Unassigned"}
                          </p>
                        </div>
                        <span className="shrink-0 rounded bg-surface px-2 py-0.5 text-[11px] font-semibold capitalize text-ink-2">
                          {t.status.replaceAll("_", " ")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* QUOTATIONS / RFQS */}
          {section === "quotes" && (
            <div className="space-y-4">
              {filteredQuotes.map((q) => (
                <div key={q.id} className="rounded-card border border-line bg-canvas p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-ink">{q.reference}</span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                          {q.category ?? "General B2B"}
                        </span>
                        {q.panVat && (
                          <span className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-ink-2">
                            PAN/VAT: {q.panVat}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-ink">
                        {q.companyName ? `${q.companyName} — ${q.name}` : q.name}
                      </p>
                      <p className="text-xs text-muted">
                        {q.phone} {q.email ? `· ${q.email}` : ""}
                        {q.quantity ? ` · Qty: ${q.quantity}` : ""}
                        {q.gauge ? ` · ${q.gauge}` : ""}
                        {q.dimensions ? ` · ${q.dimensions}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <label htmlFor={`qs-${q.id}`} className="text-xs text-muted">Status</label>
                      <select
                        id={`qs-${q.id}`}
                        value={q.status}
                        onChange={(e) => {
                          updateQuoteStatus(q.id, e.target.value as QuoteStatus);
                          showToast(`${q.reference} marked as ${e.target.value}`);
                        }}
                        className="h-9 rounded-ctrl border border-line bg-surface px-3 text-xs font-semibold capitalize text-ink focus:border-cta focus:bg-white focus:outline-none"
                      >
                        {QUOTE_STATUSES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <p className="mt-3 rounded-ctrl bg-surface/80 p-3 text-xs leading-relaxed text-ink-2">{q.message}</p>
                </div>
              ))}
              {filteredQuotes.length === 0 && (
                <p className="rounded-card border border-line bg-canvas p-8 text-center text-sm text-muted">
                  No quotations match your filter.
                </p>
              )}
            </div>
          )}

          {/* REPAIR & AMC DISPATCH */}
          {section === "repairs" && (
            <div className="space-y-4">
              {filteredTickets.map((t) => (
                <div key={t.id} className="rounded-card border border-line bg-canvas p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-ink">{t.ticketNumber}</span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold capitalize text-accent">
                          {t.serviceType.replaceAll("_", " ")}
                        </span>
                        {t.urgency === "urgent" && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                            Urgent
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-ink">
                        {t.companyName ? `${t.companyName} — ${t.customerName}` : t.customerName}
                      </p>
                      <p className="text-xs text-muted">
                        {t.location} · {t.phone}
                        {t.preferredDate ? ` · Preferred: ${t.preferredDate}` : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <label htmlFor={`rt-tech-${t.id}`} className="text-xs text-muted">Technician</label>
                        <select
                          id={`rt-tech-${t.id}`}
                          value={t.assignedTechnician ?? "Unassigned"}
                          onChange={(e) => {
                            const tech = e.target.value === "Unassigned" ? undefined : e.target.value;
                            updateTicket(t.id, { assignedTechnician: tech });
                            showToast(`Assigned ${e.target.value} to ${t.ticketNumber}`);
                          }}
                          className="h-9 rounded-ctrl border border-line bg-surface px-2.5 text-xs font-medium text-ink focus:border-cta focus:bg-white focus:outline-none"
                        >
                          {TECHNICIANS.map((tech) => (
                            <option key={tech} value={tech}>{tech}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <label htmlFor={`rt-st-${t.id}`} className="text-xs text-muted">Status</label>
                        <select
                          id={`rt-st-${t.id}`}
                          value={t.status}
                          onChange={(e) => {
                            updateTicket(t.id, { status: e.target.value as RepairTicketStatus });
                            showToast(`${t.ticketNumber} updated to ${e.target.value.replaceAll("_", " ")}`);
                          }}
                          className="h-9 rounded-ctrl border border-line bg-surface px-2.5 text-xs font-semibold capitalize text-ink focus:border-cta focus:bg-white focus:outline-none"
                        >
                          {REPAIR_STATUSES.map((st) => (
                            <option key={st} value={st}>{st.replaceAll("_", " ")}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-ink">{t.itemDetails}</p>
                  <p className="mt-1 rounded-ctrl bg-surface/80 p-3 text-xs leading-relaxed text-ink-2">{t.issueDescription}</p>
                </div>
              ))}
              {filteredTickets.length === 0 && (
                <p className="rounded-card border border-line bg-canvas p-8 text-center text-sm text-muted">
                  No repair tickets match your filter.
                </p>
              )}
            </div>
          )}

          {/* ORDERS */}
          {section === "orders" && (
            <div className="space-y-4">
              {filteredOrders.map((o) => (
                <div key={o.id} className="rounded-card border border-line bg-canvas p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-ink">{o.number}</span>
                        <span className="rounded bg-surface px-2 py-0.5 text-[11px] font-medium uppercase text-ink-2">
                          {o.paymentMethod.replaceAll("_", " ")} · {o.paymentStatus}
                        </span>
                        {o.shippingAddress.panVat && (
                          <span className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-ink-2">
                            PAN/VAT: {o.shippingAddress.panVat}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-semibold text-ink">
                        {o.shippingAddress.companyName
                          ? `${o.shippingAddress.companyName} (${o.shippingAddress.fullName})`
                          : o.shippingAddress.fullName}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {o.shippingAddress.phone} · {o.shippingAddress.area}, {o.shippingAddress.district}
                      </p>
                      <p className="mt-2 text-xs text-ink-2">
                        {o.lines.map((l) => `${l.name} × ${l.quantity}`).join(" · ")}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className="text-base font-bold tabular-nums text-ink">{formatNPR(o.total)}</span>
                      <select
                        aria-label={`Order status for ${o.number}`}
                        value={o.status}
                        onChange={(e) => {
                          updateOrderStatus(o.id, e.target.value as Order["status"]);
                          showToast(`Order ${o.number} → ${e.target.value.replaceAll("_", " ")}`);
                        }}
                        className="h-9 rounded-ctrl border border-line bg-surface px-3 text-xs font-semibold capitalize text-ink focus:border-cta focus:bg-white focus:outline-none"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>{st.replaceAll("_", " ")}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              {filteredOrders.length === 0 && (
                <p className="rounded-card border border-line bg-canvas p-8 text-center text-sm text-muted">
                  No orders match your filter.
                </p>
              )}
            </div>
          )}

          {/* SHOWROOM VISITS */}
          {section === "visits" && (
            <div className="space-y-4">
              {filteredVisits.map((v) => (
                <div key={v.id} className="rounded-card border border-line bg-canvas p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-ink">{v.reference}</span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
                          {v.preferredDate} · {v.preferredSlot}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-ink">
                        {v.companyName ? `${v.companyName} — ${v.name}` : v.name}
                      </p>
                      <p className="text-xs text-muted">
                        {v.phone}
                        {v.interest ? ` · Focus: ${v.interest}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label htmlFor={`vs-${v.id}`} className="text-xs text-muted">Status</label>
                      <select
                        id={`vs-${v.id}`}
                        value={v.status}
                        onChange={(e) => {
                          updateVisitStatus(v.id, e.target.value as ShowroomVisitStatus);
                          showToast(`${v.reference} marked as ${e.target.value}`);
                        }}
                        className="h-9 rounded-ctrl border border-line bg-surface px-3 text-xs font-semibold capitalize text-ink focus:border-cta focus:bg-white focus:outline-none"
                      >
                        {VISIT_STATUSES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              {filteredVisits.length === 0 && (
                <p className="rounded-card border border-line bg-canvas p-8 text-center text-sm text-muted">
                  No showroom visit bookings match your filter.
                </p>
              )}
            </div>
          )}

          {/* CATALOG & STOCK */}
          {section === "catalog" && (
            <div className="overflow-x-auto rounded-card border border-line bg-canvas">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-line bg-surface text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Brand</th>
                    <th className="px-4 py-3">Chair Origin</th>
                    <th className="px-4 py-3">Pricing Mode</th>
                    <th className="px-4 py-3">Stock Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filteredProducts.map((p) => {
                    const currentStock: StockStatus =
                      stockOverrides[p.id] ?? (p.badges.includes("ready_stock") ? "in_stock" : "made_to_order");
                    return (
                      <tr key={p.id} className="hover:bg-surface/50">
                        <td className="px-4 py-3">
                          <Link href={`/product/${p.slug}`} className="font-semibold text-ink hover:underline">
                            {p.name}
                          </Link>
                          <p className="text-[11px] text-muted">{p.categorySlug}</p>
                        </td>
                        <td className="px-4 py-3 text-ink-2">{p.brandId ? brandById[p.brandId] : "GTC"}</td>
                        <td className="px-4 py-3 font-medium text-ink">{p.origin ?? "—"}</td>
                        <td className="px-4 py-3 font-semibold text-accent">Request Quotation</td>
                        <td className="px-4 py-3">
                          <select
                            aria-label={`Stock status for ${p.name}`}
                            value={currentStock}
                            onChange={(e) => {
                              setStock(p.id, e.target.value as StockStatus);
                              showToast(`Stock updated for ${p.name}`);
                            }}
                            className="h-8 rounded-ctrl border border-line bg-surface px-2.5 text-xs font-medium text-ink focus:border-cta focus:bg-white focus:outline-none"
                          >
                            {STOCK_STATUSES.map((s) => (
                              <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* B2B CLIENTS */}
          {section === "customers" && (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredClients.map((c) => (
                <div key={c.id} className="rounded-card border border-line bg-canvas p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{c.companyName ?? c.name}</p>
                      <p className="truncate text-xs text-muted">{c.organizationType ?? c.role}</p>
                    </div>
                  </div>
                  <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted">Contact</dt>
                      <dd className="font-medium text-ink">{c.name}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted">Phone</dt>
                      <dd className="font-medium text-ink">{c.phone}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted">Email</dt>
                      <dd className="truncate font-medium text-ink">{c.email}</dd>
                    </div>
                    {c.panVat && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted">PAN / VAT</dt>
                        <dd className="font-mono font-semibold text-ink">{c.panVat}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
