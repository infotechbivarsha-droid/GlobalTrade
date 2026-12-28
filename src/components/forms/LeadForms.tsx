"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, MapPin, Printer, Send, Wrench } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { useHydrated } from "@/components/ui/motion";
import { whatsappLink } from "@/lib/site";
import type { QuoteRecord, RepairServiceType, RepairTicket, ShowroomVisitRecord } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAuth, useCart, useQuotes, useRepairs, useToast, useVisits } from "@/store";

/* ── Quote / Bulk RFQ / Custom Steel Form ────────────────── */

const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  companyName: z.string().optional(),
  panVat: z.string().optional(),
  phone: z.string().min(7, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  customerType: z.enum(["home", "business"]),
  category: z.string().min(1, "Select a category"),
  gauge: z.string().optional(),
  quantity: z.string().optional(),
  dimensions: z.string().optional(),
  message: z.string().min(10, "Please share a few details about your requirement"),
});

type QuoteValues = z.infer<typeof quoteSchema>;

const CATEGORY_BY_SLUG: Record<string, string> = {
  "steel-daraz": "Steel Daraz & Almirahs",
  "office-chairs": "Office Chairs (Nepal / India / China)",
  "filing-cabinets": "Filing Cabinets & Slotted Angle Racks",
  "godrej-safes": "Godrej Safes & Vaults",
  "office-tables": "Full Office / Bank / Corporate Supply",
  "office-sofas": "Office Sofas & Reception Seating",
  lockers: "Custom Steel Daraz & Lockers",
  "angle-racks": "Filing Cabinets & Slotted Angle Racks",
  bookcases: "Steel Daraz & Almirahs",
  padlocks: "Padlocks & Security Locks",
  stationery: "Corporate Office Stationery",
  "visitor-seating": "Office Chairs (Nepal / India / China)",
};

export function QuoteForm({
  defaultType = "business",
  mode = "quote",
  className,
}: {
  defaultType?: "home" | "business";
  mode?: "quote" | "custom" | "business";
  className?: string;
}) {
  const sp = useSearchParams();
  const urlType = sp.get("type") === "home" ? "home" : defaultType;
  const rawCat = sp.get("category") ?? "";
  const urlCat = CATEGORY_BY_SLUG[rawCat] ?? rawCat;
  const urlProduct = sp.get("product") ?? "";
  const urlFinish = sp.get("finish") ?? "";
  const urlQty = sp.get("qty") ?? "";
  const fromCart = sp.get("fromCart") === "1";

  const hydrated = useHydrated();
  const authUser = useAuth((s) => s.user);
  const cartLines = useCart((s) => s.lines);
  const clearCart = useCart((s) => s.clear);
  const addQuote = useQuotes((s) => s.addQuote);
  const showToast = useToast((s) => s.show);
  const [submitted, setSubmitted] = useState<QuoteRecord | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, dirtyFields },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      companyName: "",
      panVat: "",
      phone: "",
      email: "",
      customerType: mode === "business" ? "business" : urlType,
      category:
        urlCat ||
        (fromCart
          ? "Full Office / Bank / Corporate Supply"
          : mode === "custom"
            ? "Custom Steel Daraz & Lockers"
            : mode === "business"
              ? "Full Office / Bank / Corporate Supply"
              : "Steel Daraz & Almirahs"),
      gauge: mode === "custom" ? "20 Gauge CRCA Steel (Standard Heavy)" : "",
      quantity: urlQty,
      message: urlProduct
        ? `Requesting quotation for: ${urlProduct}${urlFinish ? ` (${urlFinish})` : ""}${urlQty ? ` — Qty: ${urlQty}` : ""}. `
        : "",
    },
  });

  // Sync hydrated authUser into untouched form fields
  useEffect(() => {
    if (!hydrated || !authUser) return;
    if (!dirtyFields.name && !getValues("name") && authUser.name) setValue("name", authUser.name);
    if (!dirtyFields.companyName && !getValues("companyName") && authUser.companyName) {
      setValue("companyName", authUser.companyName);
    }
    if (!dirtyFields.panVat && !getValues("panVat") && authUser.panVat) setValue("panVat", authUser.panVat);
    if (!dirtyFields.phone && !getValues("phone") && authUser.phone) setValue("phone", authUser.phone);
    if (!dirtyFields.email && !getValues("email") && authUser.email) setValue("email", authUser.email);
  }, [hydrated, authUser, dirtyFields, getValues, setValue]);

  // Sync hydrated cart lines when arriving via ?fromCart=1
  useEffect(() => {
    if (!hydrated || !fromCart || cartLines.length === 0) return;
    const units = cartLines.reduce((n, l) => n + l.quantity, 0);
    if (!dirtyFields.quantity && !getValues("quantity")) {
      setValue("quantity", String(units));
    }
    if (!dirtyFields.message && !getValues("message")) {
      const summary = `Requesting combined VAT quotation for cart items:\n${cartLines
        .map((l, i) => `${i + 1}. ${l.name}${l.swatchName ? ` (${l.swatchName})` : ""} × ${l.quantity}`)
        .join("\n")}`;
      setValue("message", summary);
    }
  }, [hydrated, fromCart, cartLines, dirtyFields, getValues, setValue]);

  const customerType = useWatch({ control, name: "customerType" });

  const onSubmit = (vals: QuoteValues) => {
    const qtyNum = vals.quantity ? Number.parseInt(vals.quantity, 10) : undefined;
    const saved = addQuote({
      userEmail: authUser?.email ?? (vals.email || undefined),
      name: vals.name,
      companyName: vals.companyName || undefined,
      panVat: vals.panVat || undefined,
      phone: vals.phone,
      email: vals.email || undefined,
      customerType: vals.customerType,
      category: vals.category,
      gauge: vals.gauge || undefined,
      dimensions: vals.dimensions || undefined,
      quantity: Number.isFinite(qtyNum) ? qtyNum : undefined,
      items: fromCart && cartLines.length > 0 ? cartLines : undefined,
      message: vals.message,
    });
    setSubmitted(saved);
    if (fromCart) clearCart();
    showToast(`Quotation ${saved.reference} logged`, { label: "View Account", href: "/account?tab=quotes" });
  };

  if (submitted) {
    return (
      <div className={cn("rounded-card border border-line bg-chrome p-7 text-white md:p-9", className)}>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-highlight text-ink">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="display-heading mt-4 text-2xl text-white">Quote Request Sent</h3>
        <p className="mt-1 font-mono text-xs text-highlight">Reference: {submitted.reference}</p>
        <p className="mt-2.5 text-sm text-white/80">
          Thank you, <strong className="text-white">{submitted.name}</strong>
          {submitted.companyName ? ` (${submitted.companyName})` : ""}. Our Imadol sales team will call you on{" "}
          <strong className="text-highlight">{submitted.phone}</strong> within 2–4 working hours with your price quote and VAT bill details.
        </p>

        {submitted.items && submitted.items.length > 0 && (
          <ul className="mt-4 space-y-1.5 rounded-ctrl border border-white/15 bg-white/8 p-3.5 text-xs text-white/90">
            {submitted.items.map((item) => (
              <li key={item.productId + (item.variantId ?? "")} className="flex justify-between gap-3">
                <span>
                  {item.name}
                  {item.swatchName ? ` (${item.swatchName})` : ""}
                </span>
                <span className="font-mono font-semibold text-highlight">× {item.quantity}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <Link
            href="/account?tab=quotes"
            className="inline-flex h-10 items-center gap-1.5 rounded-ctrl bg-highlight px-4 text-xs font-semibold text-ink hover:bg-[#d7b46e]"
          >
            View in My Account <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={whatsappLink(
              `Hi Global Trade Concern! I submitted quotation ${submitted.reference} for ${submitted.category}. Name: ${submitted.name}, Phone: ${submitted.phone}.`,
            )}
            target="_blank"
            rel="noopener"
            className="inline-flex h-10 items-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white hover:bg-[#197841]"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" /> Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-1.5 rounded-ctrl border border-white/25 px-4 text-xs font-medium text-white hover:bg-white/10"
          >
            <Printer className="h-3.5 w-3.5" /> Print
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex h-10 items-center rounded-ctrl border border-white/25 px-4 text-xs font-medium text-white hover:bg-white/10"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn("rounded-card border border-line bg-canvas p-6 shadow-xs md:p-8", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="display-heading text-xl text-ink">
          {mode === "custom"
            ? "Order Custom-Size Steel Daraz"
            : "Ask for a Price Quote"}
        </h3>
        <div className="inline-flex rounded-ctrl border border-line bg-surface p-0.5 text-xs">
          {(["business", "home"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setValue("customerType", t)}
              className={cn(
                "rounded-[4px] px-3 py-1 font-medium transition-colors",
                customerType === t ? "bg-cta text-white" : "text-ink-2 hover:text-ink",
              )}
            >
              {t === "business" ? "Office / Business" : "Personal"}
            </button>
          ))}
        </div>
      </div>

      {/* Show attached cart items cleanly when coming from /cart */}
      {hydrated && fromCart && cartLines.length > 0 && (
        <div className="mt-5 rounded-ctrl border border-accent/20 bg-accent-soft/50 p-4">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-ink">
              Attached from Cart ({cartLines.length} {cartLines.length === 1 ? "item" : "items"} ·{" "}
              {cartLines.reduce((n, l) => n + l.quantity, 0)} units)
            </span>
            <Link href="/cart" className="font-semibold text-accent hover:underline">
              Edit Cart
            </Link>
          </div>
          <ul className="mt-2 space-y-1 text-xs text-ink-2">
            {cartLines.map((l) => (
              <li key={l.productId + (l.variantId ?? "")} className="flex justify-between gap-2">
                <span className="truncate">
                  {l.name}
                  {l.swatchName ? ` · ${l.swatchName}` : ""}
                </span>
                <span className="shrink-0 font-mono font-semibold text-ink">× {l.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className="block text-xs font-semibold text-ink">
            Contact Person Name *
          </label>
          <input
            id="q-name"
            {...register("name")}
            placeholder="Full name"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="q-phone" className="block text-xs font-semibold text-ink">
            Phone / WhatsApp *
          </label>
          <input
            id="q-phone"
            {...register("phone")}
            placeholder="+977 98XXXXXXXX"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>

        {customerType === "business" && (
          <>
            <div>
              <label htmlFor="q-company" className="block text-xs font-semibold text-ink">
                Company / Organization / Bank Name
              </label>
              <input
                id="q-company"
                {...register("companyName")}
                placeholder="e.g. Lalitpur Saving & Credit Cooperative"
                className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="q-pan" className="block text-xs font-semibold text-ink">
                PAN / VAT Number (optional)
              </label>
              <input
                id="q-pan"
                {...register("panVat")}
                placeholder="9-digit PAN / VAT for formal invoice"
                className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
              />
            </div>
          </>
        )}

        <div>
          <label htmlFor="q-email" className="block text-xs font-semibold text-ink">
            Email (for PDF Quotation)
          </label>
          <input
            id="q-email"
            type="email"
            {...register("email")}
            placeholder="procurement@company.com.np"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="q-cat" className="block text-xs font-semibold text-ink">
            Product / Supply Category *
          </label>
          <select
            id="q-cat"
            {...register("category")}
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          >
            <option>Steel Daraz &amp; Almirahs</option>
            <option>Custom Steel Daraz &amp; Lockers</option>
            <option>Office Chairs (Nepal / India / China)</option>
            <option>Godrej Safes &amp; Vaults</option>
            <option>Filing Cabinets &amp; Slotted Angle Racks</option>
            <option>Office Sofas &amp; Reception Seating</option>
            <option>Padlocks &amp; Security Locks</option>
            <option>Corporate Office Stationery</option>
            <option>Full Office / Bank / Corporate Supply</option>
          </select>
        </div>

        {mode === "custom" ? (
          <>
            <div>
              <label htmlFor="q-gauge" className="block text-xs font-semibold text-ink">
                Steel Sheet Gauge
              </label>
              <select
                id="q-gauge"
                {...register("gauge")}
                className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
              >
                <option>22 Gauge CRCA Steel (Light / Economy)</option>
                <option>20 Gauge CRCA Steel (Standard Heavy)</option>
                <option>18 Gauge CRCA Steel (Bank / Industrial)</option>
                <option>Advise me based on load</option>
              </select>
            </div>
            <div>
              <label htmlFor="q-dims" className="block text-xs font-semibold text-ink">
                Target Dimensions &amp; Quantity
              </label>
              <input
                id="q-dims"
                {...register("dimensions")}
                placeholder="e.g. 3ft × 6.5ft × 18in · 10 units · Dove Grey"
                className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
              />
            </div>
          </>
        ) : (
          <div className="sm:col-span-2">
            <label htmlFor="q-qty" className="block text-xs font-semibold text-ink">
              Estimated Quantity &amp; Delivery Location
            </label>
            <input
              id="q-qty"
              {...register("quantity")}
              placeholder="e.g. 25 NCE chairs + 6 Chandi filing cabinets · Lalitpur"
              className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="q-msg" className="block text-xs font-semibold text-ink">
            What do you need? (Details) *
          </label>
          <textarea
            id="q-msg"
            rows={4}
            {...register("message")}
            placeholder="Tell us the product names (Godrej, Chandi, KKS, chairs), quantity, color, or when you need delivery…"
            className="mt-1.5 w-full rounded-ctrl border border-line bg-surface p-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_24px_-10px_rgb(21_46_82/0.55)]"
        >
          <Send className="h-4 w-4 text-highlight" /> Submit Quotation Request
        </button>
        <span className="text-xs text-muted">VAT quotation delivered within 2–4 business hours (Sun–Fri).</span>
      </div>
    </form>
  );
}

/* ── Repair & Maintenance / AMC Booking Form ─────────────── */

const repairSchema = z.object({
  serviceType: z.enum(["office_chair", "godrej_safe_lock", "steel_daraz_cabinet", "office_amc", "other"]),
  urgency: z.enum(["standard", "urgent"]),
  customerName: z.string().min(2, "Please enter your name"),
  companyName: z.string().optional(),
  phone: z.string().min(7, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  location: z.string().min(2, "Enter your office or site location"),
  quantity: z.string().optional(),
  itemDetails: z.string().min(3, "Tell us what items need servicing"),
  issueDescription: z.string().min(8, "Describe the issue briefly"),
  preferredDate: z.string().optional(),
});

type RepairValues = z.infer<typeof repairSchema>;

const serviceOptions: { key: RepairServiceType; label: string; hint: string }[] = [
  { key: "office_chair", label: "Office Chair Repair", hint: "Gas lift, wheels, base, tilt, upholstery" },
  { key: "godrej_safe_lock", label: "Godrej Safe & Lock Service", hint: "Keypad, combination, keys, emergency unlock" },
  { key: "steel_daraz_cabinet", label: "Steel Daraz & Cabinet", hint: "Hinges, drawer channels, locks, repainting" },
  { key: "office_amc", label: "Annual Maintenance (AMC)", hint: "Scheduled corporate, bank & institutional contract" },
  { key: "other", label: "Other Spare Parts / Service", hint: "Desks, waiting benches, racks, padlocks" },
];

export function RepairBookingForm() {
  const sp = useSearchParams();
  const initialService = sp.get("service") as RepairServiceType | null;
  const validInitial = serviceOptions.some((o) => o.key === initialService) ? initialService! : "office_chair";

  const hydrated = useHydrated();
  const authUser = useAuth((s) => s.user);
  const addTicket = useRepairs((s) => s.addTicket);
  const showToast = useToast((s) => s.show);
  const [ticket, setTicket] = useState<RepairTicket | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, dirtyFields },
  } = useForm<RepairValues>({
    resolver: zodResolver(repairSchema),
    defaultValues: {
      serviceType: validInitial,
      urgency: "standard",
      customerName: "",
      companyName: "",
      phone: "",
      email: "",
      location: "",
    },
  });

  useEffect(() => {
    if (!hydrated || !authUser) return;
    if (!dirtyFields.customerName && !getValues("customerName") && authUser.name) {
      setValue("customerName", authUser.name);
    }
    if (!dirtyFields.companyName && !getValues("companyName") && authUser.companyName) {
      setValue("companyName", authUser.companyName);
    }
    if (!dirtyFields.phone && !getValues("phone") && authUser.phone) setValue("phone", authUser.phone);
    if (!dirtyFields.email && !getValues("email") && authUser.email) setValue("email", authUser.email);
    if (!dirtyFields.location && !getValues("location") && authUser.savedAddresses?.[0]) {
      const a = authUser.savedAddresses[0];
      setValue("location", `${a.area}, ${a.district}`);
    }
  }, [hydrated, authUser, dirtyFields, getValues, setValue]);

  const serviceType = useWatch({ control, name: "serviceType" });
  const urgency = useWatch({ control, name: "urgency" });

  const onSubmit = (vals: RepairValues) => {
    const qtyNum = vals.quantity ? Number.parseInt(vals.quantity, 10) : undefined;
    const saved = addTicket({
      userEmail: authUser?.email ?? (vals.email || undefined),
      serviceType: vals.serviceType,
      urgency: vals.urgency,
      customerName: vals.customerName,
      companyName: vals.companyName || undefined,
      phone: vals.phone,
      email: vals.email || undefined,
      location: vals.location,
      quantity: Number.isFinite(qtyNum) ? qtyNum : undefined,
      itemDetails: vals.itemDetails,
      issueDescription: vals.issueDescription,
      preferredDate: vals.preferredDate || undefined,
    });
    setTicket(saved);
    showToast(`Repair ticket ${saved.ticketNumber} created`, { label: "View Account", href: "/account?tab=repairs" });
  };

  if (ticket) {
    return (
      <div className="rounded-card border border-line bg-chrome p-7 text-white md:p-9">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-highlight text-ink">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="display-heading mt-4 text-2xl text-white">Service Ticket Booked</h3>
        <p className="mt-1 font-mono text-xs text-highlight">Ticket #: {ticket.ticketNumber}</p>
        <p className="mt-2.5 text-sm text-white/80">
          Our GTC technician dispatch desk has received your request for <strong className="text-white">{ticket.itemDetails}</strong> at{" "}
          <strong className="text-white">{ticket.location}</strong>. We will call{" "}
          <strong className="text-highlight">{ticket.phone}</strong> shortly to confirm the technician visit window and spare part estimate.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/account?tab=repairs"
            className="inline-flex h-10 items-center gap-1.5 rounded-ctrl bg-highlight px-4 text-xs font-semibold text-ink hover:bg-[#d7b46e]"
          >
            View in My Account <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={whatsappLink(
              `Hi Global Trade Concern Repair Desk! Ticket ${ticket.ticketNumber} (${ticket.itemDetails}, ${ticket.location}). Sending a quick photo of the issue.`,
            )}
            target="_blank"
            rel="noopener"
            className="inline-flex h-10 items-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white hover:bg-[#197841]"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" /> Send Issue Photo on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setTicket(null)}
            className="inline-flex h-10 items-center rounded-ctrl border border-white/25 px-4 text-xs font-medium text-white hover:bg-white/10"
          >
            Log Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-card border border-line bg-canvas p-6 shadow-xs md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="display-heading text-xl text-ink">Book a Repair Visit</h3>
        <div className="inline-flex rounded-ctrl border border-line bg-surface p-0.5 text-xs">
          {(
            [
              ["standard", "Standard (24–48h)"],
              ["urgent", "Urgent Same-Day"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setValue("urgency", key)}
              className={cn(
                "rounded-[4px] px-3 py-1 font-medium transition-colors",
                urgency === key ? "bg-cta text-white" : "text-ink-2 hover:text-ink",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-xs font-semibold text-ink">Select Service Type *</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {serviceOptions.map((opt) => {
            const active = serviceType === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setValue("serviceType", opt.key)}
                className={cn(
                  "rounded-ctrl border p-3 text-left transition-all",
                  active ? "border-cta bg-cta text-white" : "border-line bg-surface text-ink hover:border-ink/40",
                )}
              >
                <span className="block text-xs font-semibold">{opt.label}</span>
                <span className={cn("mt-0.5 block text-[0.7rem]", active ? "text-white/80" : "text-muted")}>{opt.hint}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="r-name" className="block text-xs font-semibold text-ink">Contact Name *</label>
          <input
            id="r-name"
            {...register("customerName")}
            placeholder="Full name"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.customerName && <p className="mt-1 text-xs text-red-700">{errors.customerName.message}</p>}
        </div>

        <div>
          <label htmlFor="r-company" className="block text-xs font-semibold text-ink">Company / Bank / Organization (optional)</label>
          <input
            id="r-company"
            {...register("companyName")}
            placeholder="Organization name"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="r-phone" className="block text-xs font-semibold text-ink">Phone / WhatsApp *</label>
          <input
            id="r-phone"
            {...register("phone")}
            placeholder="+977 98XXXXXXXX"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="r-loc" className="block text-xs font-semibold text-ink">Office / Site Location *</label>
          <input
            id="r-loc"
            {...register("location")}
            placeholder="e.g. New Baneshwor, Kathmandu / Pulchowk"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {hydrated && authUser?.savedAddresses && authUser.savedAddresses.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {authUser.savedAddresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => setValue("location", `${addr.area}, ${addr.district}`, { shouldDirty: true })}
                  className="inline-flex items-center gap-1 rounded bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent hover:bg-cta hover:text-white"
                >
                  <MapPin className="h-3 w-3" /> {addr.label}
                </button>
              ))}
            </div>
          )}
          {errors.location && <p className="mt-1 text-xs text-red-700">{errors.location.message}</p>}
        </div>

        <div>
          <label htmlFor="r-item" className="block text-xs font-semibold text-ink">Items to Service *</label>
          <input
            id="r-item"
            {...register("itemDetails")}
            placeholder="e.g. 10 Mesh Office Chairs / Godrej Digital Safe"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.itemDetails && <p className="mt-1 text-xs text-red-700">{errors.itemDetails.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="r-qty" className="block text-xs font-semibold text-ink">Unit Count</label>
            <input
              id="r-qty"
              type="number"
              min={1}
              {...register("quantity")}
              placeholder="e.g. 10"
              className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="r-date" className="block text-xs font-semibold text-ink">Preferred Date</label>
            <input
              id="r-date"
              type="date"
              {...register("preferredDate")}
              className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="r-issue" className="block text-xs font-semibold text-ink">Describe the Fault / Requirement *</label>
          <textarea
            id="r-issue"
            rows={3}
            {...register("issueDescription")}
            placeholder="e.g. Hydraulic lifts sinking on 6 chairs, 4 castors broken, or safe keypad locked out…"
            className="mt-1.5 w-full rounded-ctrl border border-line bg-surface p-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.issueDescription && <p className="mt-1 text-xs text-red-700">{errors.issueDescription.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cta-hover"
        >
          <Wrench className="h-4 w-4 text-highlight" /> Book Repair Visit <ArrowRight className="h-4 w-4" />
        </button>
        <span className="text-xs text-muted">On-site repair across Kathmandu, Lalitpur &amp; Bhaktapur.</span>
      </div>
    </form>
  );
}

/* ── Showroom Visit Form (Persisted to Account & Admin) ─── */

const visitSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  preferredDate: z.string().min(1, "Pick a preferred date"),
  preferredSlot: z.enum(["morning", "afternoon", "evening"]),
  interest: z.string().optional(),
});

type VisitValues = z.infer<typeof visitSchema>;

const slots: { key: VisitValues["preferredSlot"]; label: string; time: string }[] = [
  { key: "morning", label: "Morning", time: "09:30 – 12:30" },
  { key: "afternoon", label: "Afternoon", time: "12:30 – 15:30" },
  { key: "evening", label: "Late Afternoon", time: "15:30 – 18:30" },
];

export function ShowroomVisitForm({ title = "Book an Imadol Showroom Visit" }: { title?: string }) {
  const hydrated = useHydrated();
  const authUser = useAuth((s) => s.user);
  const addVisit = useVisits((s) => s.addVisit);
  const showToast = useToast((s) => s.show);
  const [booked, setBooked] = useState<ShowroomVisitRecord | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, dirtyFields },
  } = useForm<VisitValues>({
    resolver: zodResolver(visitSchema),
    defaultValues: {
      name: "",
      phone: "",
      preferredSlot: "afternoon",
      interest: "Steel Daraz (Chandi / KKS / Custom)",
    },
  });

  useEffect(() => {
    if (!hydrated || !authUser) return;
    if (!dirtyFields.name && !getValues("name") && authUser.name) setValue("name", authUser.name);
    if (!dirtyFields.phone && !getValues("phone") && authUser.phone) setValue("phone", authUser.phone);
  }, [hydrated, authUser, dirtyFields, getValues, setValue]);

  const preferredSlot = useWatch({ control, name: "preferredSlot" });

  const onSubmit = (vals: VisitValues) => {
    const saved = addVisit({
      userEmail: authUser?.email,
      name: vals.name,
      companyName: authUser?.companyName,
      phone: vals.phone,
      email: authUser?.email,
      preferredDate: vals.preferredDate,
      preferredSlot: vals.preferredSlot,
      interest: vals.interest,
    });
    setBooked(saved);
    showToast(`Showroom visit ${saved.reference} reserved`, { label: "View Account", href: "/account?tab=visits" });
  };

  if (booked) {
    return (
      <div className="rounded-card border border-line bg-chrome p-7 text-white md:p-9">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-highlight text-ink">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="display-heading mt-4 text-2xl text-white">Visit Reserved</h3>
        <p className="mt-1 font-mono text-xs text-highlight">Reference: {booked.reference}</p>
        <p className="mt-2 text-sm text-white/80">
          We look forward to welcoming you at our Imadol showroom on <strong className="text-highlight">{booked.preferredDate}</strong> (
          {slots.find((s) => s.key === booked.preferredSlot)?.time}). Our B2B advisor will confirm on{" "}
          <strong className="text-white">{booked.phone}</strong>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {authUser && (
            <Link
              href="/account?tab=visits"
              className="inline-flex h-10 items-center gap-1.5 rounded-ctrl bg-highlight px-4 text-xs font-semibold text-ink hover:bg-[#d7b46e]"
            >
              View in My Account <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setBooked(null)}
            className="inline-flex h-10 items-center rounded-ctrl border border-white/25 px-4 text-xs font-medium text-white hover:bg-white/10"
          >
            Book Another Slot
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-card border border-line bg-canvas p-6 shadow-xs md:p-8">
      <h3 className="display-heading text-xl text-ink">{title}</h3>
      <p className="mt-1 text-xs text-ink-2">Inspect steel sheet gauges, chair ergonomics, and Godrej safes in person at Imadol, Lalitpur.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="v-name" className="block text-xs font-semibold text-ink">Full Name / Company *</label>
          <input
            id="v-name"
            {...register("name")}
            placeholder="Your name or organization"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="v-phone" className="block text-xs font-semibold text-ink">Phone / WhatsApp *</label>
          <input
            id="v-phone"
            {...register("phone")}
            placeholder="+977 98XXXXXXXX"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="v-date" className="block text-xs font-semibold text-ink">Preferred Date *</label>
          <input
            id="v-date"
            type="date"
            {...register("preferredDate")}
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.preferredDate && <p className="mt-1 text-xs text-red-700">{errors.preferredDate.message}</p>}
        </div>

        <div>
          <label htmlFor="v-interest" className="block text-xs font-semibold text-ink">Looking For</label>
          <select
            id="v-interest"
            {...register("interest")}
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          >
            <option>Steel Daraz (Chandi / KKS / Custom)</option>
            <option>Office Chairs (Nepal / India / China)</option>
            <option>Godrej Safes &amp; Padlocks</option>
            <option>Filing Cabinets, Lockers &amp; Angle Racks</option>
            <option>Office Sofas &amp; Executive Receptions</option>
            <option>Repair, Spare Parts &amp; Office AMC</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <p className="text-xs font-semibold text-ink">Preferred Time Slot</p>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {slots.map((s) => {
              const active = preferredSlot === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setValue("preferredSlot", s.key)}
                  className={cn(
                    "rounded-ctrl border p-3 text-left transition-all",
                    active ? "border-ink bg-cta text-white" : "border-line bg-surface text-ink hover:border-ink/40",
                  )}
                >
                  <span className="flex items-center gap-1.5 text-xs font-semibold">
                    <Clock className="h-3.5 w-3.5" /> {s.label}
                  </span>
                  <span className={cn("mt-0.5 block text-[0.72rem]", active ? "text-white/80" : "text-muted")}>
                    {s.time}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cta-hover sm:w-auto"
      >
        <CalendarDays className="h-4 w-4 text-highlight" /> Confirm Showroom Appointment <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
