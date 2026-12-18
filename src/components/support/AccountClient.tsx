"use client";

import { ArrowRight, Heart, MapPin, Package, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import { formatNPR } from "@/lib/utils";
import { useCart, useOrders, useWishlist } from "@/store";

export function AccountClient() {
  const hydrated = useHydrated();
  const orders = useOrders((s) => s.orders);
  const wishCount = useWishlist((s) => s.ids.length);
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));

  if (!hydrated) {
    return <div className="container-site py-16 text-sm text-muted">Loading account…</div>;
  }

  return (
    <section className="container-site py-10 md:py-14">
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-card border border-line bg-canvas p-6">
          <Package className="h-5 w-5 text-ink" />
          <p className="display-heading mt-3 text-3xl font-semibold text-ink tabular-nums">{orders.length}</p>
          <p className="mt-1 text-sm text-ink-2">Recent orders tracked</p>
        </div>
        <Link href="/wishlist" className="group rounded-card border border-line bg-canvas p-6 transition-all hover:border-ink/25 hover:shadow-card">
          <Heart className="h-5 w-5 text-ink" />
          <p className="display-heading mt-3 text-3xl font-semibold text-ink tabular-nums">{wishCount}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-ink-2 group-hover:text-ink">
            Saved wishlist pieces <ArrowRight className="h-3.5 w-3.5" />
          </p>
        </Link>
        <Link href="/cart" className="group rounded-card border border-line bg-canvas p-6 transition-all hover:border-ink/25 hover:shadow-card">
          <ShoppingBag className="h-5 w-5 text-ink" />
          <p className="display-heading mt-3 text-3xl font-semibold text-ink tabular-nums">{cartCount}</p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-ink-2 group-hover:text-ink">
            Items in shopping cart <ArrowRight className="h-3.5 w-3.5" />
          </p>
        </Link>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Recent Orders */}
        <div className="lg:col-span-8">
          <h2 className="display-heading text-xl text-ink">Order History</h2>
          <div className="mt-4 divide-y divide-line rounded-card border border-line bg-canvas">
            {orders.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-mono text-sm font-semibold text-ink">{o.number}</p>
                  <p className="mt-0.5 text-xs text-ink-2">
                    {o.lines.map((l) => `${l.name} × ${l.quantity}`).join(", ")}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {o.shippingAddress.area}, {o.shippingAddress.district} ·{" "}
                    <span className="capitalize">{o.status.replaceAll("_", " ")}</span>
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-ink tabular-nums">{formatNPR(o.total)}</span>
                  <ButtonLink href={`/track?order=${encodeURIComponent(o.number)}`} size="sm" variant="outline">
                    Track
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile / Auth Readiness Card */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-card border border-line bg-band p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-chrome text-highlight">
                <User className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">Guest Account</p>
                <p className="text-xs text-muted">Orders &amp; wishlist saved in this browser</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-2">
              Phone/OTP &amp; email sign-in will connect directly to the Global Trade Concern Node.js backend at launch so your quotes, invoices, and warranty cards stay synced across devices.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <ButtonLink href="/custom" size="sm" className="w-full">
                Request Custom Furniture
              </ButtonLink>
              <ButtonLink href="/visit" variant="outline" size="sm" className="w-full">
                <MapPin className="h-3.5 w-3.5" /> Book Showroom Visit
              </ButtonLink>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
