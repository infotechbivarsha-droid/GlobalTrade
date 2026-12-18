"use client";

import { CheckCircle2, Package, Search, Truck } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useHydrated } from "@/components/ui/motion";
import type { Order } from "@/lib/types";
import { cn, formatNPR } from "@/lib/utils";
import { useOrders } from "@/store";

const STAGES: { key: Order["status"]; label: string; desc: string }[] = [
  { key: "confirmed", label: "Order Confirmed", desc: "Received and verified by our Kathmandu desk" },
  { key: "processing", label: "Quality Check & Packing", desc: "Inspected & wrapped at our Valley warehouse" },
  { key: "out_for_delivery", label: "Out for Delivery", desc: "On our truck with trained assembly crew" },
  { key: "delivered", label: "Delivered & Assembled", desc: "Installed in your room and signed off" },
];

const stageIndex = (status: Order["status"]) => {
  const idx = STAGES.findIndex((s) => s.key === status);
  return idx === -1 ? 0 : idx;
};

export function TrackClient() {
  const sp = useSearchParams();
  const initialOrder = sp.get("order") ?? "";
  const [query, setQuery] = useState(initialOrder || "GTC-2026-1042");
  const [searched, setSearched] = useState(initialOrder || "GTC-2026-1042");
  const orders = useOrders((s) => s.orders);
  const hydrated = useHydrated();

  if (!hydrated) {
    return <div className="container-site py-16 text-sm text-muted">Loading order tracker…</div>;
  }

  const found = orders.find(
    (o) =>
      o.number.toLowerCase() === searched.trim().toLowerCase() ||
      o.id.toLowerCase() === searched.trim().toLowerCase(),
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(query);
  };

  return (
    <section className="container-site py-10 md:py-14">
      <div className="mx-auto max-w-3xl">
        <form onSubmit={onSubmit} className="flex flex-col gap-3 rounded-card border border-line bg-band p-5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. GTC-2026-1042)"
              className="h-11 w-full rounded-ctrl border border-line bg-canvas pl-10 pr-4 text-sm font-medium text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-11 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-colors hover:bg-cta-hover"
          >
            Track Order
          </button>
        </form>

        <p className="mt-2.5 text-xs text-muted">
          Demo order to preview: <button onClick={() => { setQuery("GTC-2026-1042"); setSearched("GTC-2026-1042"); }} className="font-mono font-semibold text-ink underline underline-offset-2">GTC-2026-1042</button>
          {orders.length > 1 && (
            <>
              {" "}· Your recent order:{" "}
              <button
                onClick={() => { setQuery(orders[0].number); setSearched(orders[0].number); }}
                className="font-mono font-semibold text-ink underline underline-offset-2"
              >
                {orders[0].number}
              </button>
            </>
          )}
        </p>

        {!found ? (
          <div className="mt-8 rounded-card border border-line bg-canvas p-10 text-center">
            <Package className="mx-auto h-8 w-8 text-muted" />
            <h2 className="display-heading mt-3 text-xl text-ink">No order found for &ldquo;{searched}&rdquo;</h2>
            <p className="mt-1.5 text-sm text-ink-2">Double-check the order number from your SMS/receipt, or try demo order GTC-2026-1042.</p>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="rounded-card border border-line bg-canvas p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="text-xs font-medium text-muted">Order Number</p>
                  <p className="display-heading font-mono text-xl font-semibold text-ink">{found.number}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-ink">
                  <Truck className="h-3.5 w-3.5" />
                  {STAGES[stageIndex(found.status)]?.label}
                </span>
              </div>

              {/* 4-Stage Timeline */}
              <ol className="mt-6 grid gap-5 sm:grid-cols-4">
                {STAGES.map((st, idx) => {
                  const done = idx <= stageIndex(found.status);
                  return (
                    <li key={st.key} className="relative flex flex-col">
                      <span
                        className={cn(
                          "grid h-8 w-8 place-items-center rounded-full border text-xs font-semibold",
                          done ? "border-ink bg-cta text-white" : "border-line bg-surface text-muted",
                        )}
                      >
                        {done ? <CheckCircle2 className="h-4 w-4 text-highlight" /> : idx + 1}
                      </span>
                      <p className={cn("mt-3 text-sm font-semibold", done ? "text-ink" : "text-muted")}>{st.label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-2">{st.desc}</p>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="rounded-card border border-line bg-canvas p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">Items &amp; Destination</p>
              <ul className="mt-4 divide-y divide-line">
                {found.lines.map((l) => (
                  <li key={l.productId + (l.variantId ?? "")} className="flex items-center gap-4 py-3">
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[4px] bg-[#ECEFF2]">
                      <Image src={l.image.src} alt={l.image.alt} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-ink">{l.name}</p>
                      <p className="text-xs text-muted">
                        {l.swatchName ? `${l.swatchName} · ` : ""}Qty {l.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-ink tabular-nums">{formatNPR(l.unitPrice * l.quantity)}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-xs text-ink-2">
                <span>
                  Delivering to: <strong className="text-ink">{found.shippingAddress.area}, {found.shippingAddress.district}</strong>
                </span>
                <span className="text-sm font-semibold text-ink tabular-nums">Total: {formatNPR(found.total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
