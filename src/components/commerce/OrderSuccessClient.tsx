"use client";

import { ArrowRight, CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import { whatsappLink } from "@/lib/site";
import { formatNPR } from "@/lib/utils";
import { useOrders } from "@/store";

const paymentLabels: Record<string, string> = {
  cod: "Cash on Delivery",
  esewa: "eSewa",
  khalti: "Khalti",
  connectips: "ConnectIPS / Fonepay",
  bank_transfer: "Bank Transfer / Corporate Cheque",
};

export function OrderSuccessClient() {
  const params = useParams<{ id: string }>();
  const id = decodeURIComponent(params.id ?? "");
  const hydrated = useHydrated();
  const order = useOrders((s) => s.orders.find((o) => o.id === id || o.number === id));

  if (!hydrated) {
    return <div className="container-site py-20 text-sm text-muted">Loading order confirmation…</div>;
  }

  return (
    <div className="container-site py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-card border border-line bg-chrome p-8 text-white md:p-10">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-highlight text-ink">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="display-heading mt-5 text-h2 text-white md:text-[2.2rem]">
            Thank you — your order is confirmed!
          </h1>
          <p className="mt-2 max-w-xl text-sm text-white/80">
            Order <strong className="font-mono text-highlight">{order?.number ?? id}</strong> has been received by our Kathmandu dispatch team. We will call you shortly to confirm your delivery window.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={`/track?order=${encodeURIComponent(order?.number ?? id)}`} variant="highlight" size="md">
              <Package className="h-4 w-4" /> Track This Order
            </ButtonLink>
            <ButtonLink href="/account?tab=orders" variant="ghostLight" size="md">
              View in My Account
            </ButtonLink>
            <a
              href={whatsappLink(`Hi Global Trade Concern! I just placed order ${order?.number ?? id}. Sharing here for delivery coordination.`)}
              target="_blank"
              rel="noopener"
              className="inline-flex h-11 items-center gap-2 rounded-ctrl bg-[#1f8f4e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#197841]"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" /> Share on WhatsApp
            </a>
          </div>
        </div>

        {order && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-card border border-line bg-canvas p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                <MapPin className="h-3.5 w-3.5" /> Delivery Address
              </p>
              <p className="mt-3 text-sm font-semibold text-ink">{order.shippingAddress.fullName}</p>
              <p className="mt-1 text-sm text-ink-2">
                {order.shippingAddress.area}, {order.shippingAddress.city}
                <br />
                {order.shippingAddress.district}, {order.shippingAddress.province}
              </p>
              {order.shippingAddress.landmark && (
                <p className="mt-1 text-xs text-muted">Landmark: {order.shippingAddress.landmark}</p>
              )}
              <p className="mt-2 text-xs font-medium text-ink">{order.shippingAddress.phone}</p>
            </div>

            <div className="rounded-card border border-line bg-canvas p-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                <Truck className="h-3.5 w-3.5" /> Payment &amp; Totals
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-2">Method</dt>
                  <dd className="font-medium text-ink">{paymentLabels[order.paymentMethod] ?? order.paymentMethod}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-2">Delivery</dt>
                  <dd className="font-semibold text-success">{order.deliveryFee === 0 ? "Free" : formatNPR(order.deliveryFee)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-2 font-semibold text-ink">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{order.total > 0 ? formatNPR(order.total) : "Confirmed on VAT Invoice"}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-card border border-line bg-canvas p-6 md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">Items Ordered</p>
              <ul className="mt-4 divide-y divide-line">
                {order.lines.map((l) => (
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
                    <p className="text-sm font-semibold text-ink tabular-nums">
                      {order.total > 0 && l.unitPrice > 0 ? formatNPR(l.unitPrice * l.quantity) : "On VAT Bill"}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-8 text-center">
          <ButtonLink href="/" variant="outline" size="md">
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
