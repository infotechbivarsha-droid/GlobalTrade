"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Banknote, Building2, CheckCircle2, CreditCard, Lock, Smartphone, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import type { Order, PaymentMethod } from "@/lib/types";
import { cn, formatNPR } from "@/lib/utils";
import { useCart, useOrders } from "@/store";

const VALLEY_DISTRICTS = ["Kathmandu", "Lalitpur", "Bhaktapur"];

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid Nepal phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  province: z.string().min(2, "Select a province"),
  district: z.string().min(2, "Select a district"),
  city: z.string().min(2, "Enter your municipality or city"),
  area: z.string().min(2, "Enter your area / tole"),
  landmark: z.string().optional(),
  notes: z.string().optional(),
  paymentMethod: z.enum(["cod", "esewa", "khalti", "connectips", "bank_transfer"]),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

const paymentOptions: {
  key: PaymentMethod;
  title: string;
  desc: string;
  badge?: string;
  icon: typeof Banknote;
}[] = [
  { key: "cod", title: "Cash on Delivery (COD)", desc: "Inspect your furniture on delivery and pay in cash or QR.", badge: "Popular", icon: Banknote },
  { key: "esewa", title: "eSewa Wallet", desc: "Fast digital payment through eSewa Nepal.", icon: Smartphone },
  { key: "khalti", title: "Khalti Digital Wallet", desc: "Pay instantly using Khalti wallet or linked bank.", icon: Smartphone },
  { key: "connectips", title: "ConnectIPS / Fonepay", desc: "Direct bank-to-bank transfer with zero wallet fee.", icon: Building2 },
  { key: "bank_transfer", title: "0% Bank EMI / Card", desc: "Split into 6–12 monthly installments via partner Nepali banks.", badge: "0% EMI", icon: CreditCard },
];

const PROMOS: Record<string, number> = { WELCOME5: 0.05, GTC10: 0.1 };

function createOrderNumber() {
  const tail = String(Date.now()).slice(-4);
  return `GTC-2026-${tail}`;
}

export function CheckoutClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const promoCode = (sp.get("promo") ?? "").toUpperCase();

  const { lines, clear } = useCart();
  const addOrder = useOrders((s) => s.addOrder);
  const hydrated = useHydrated();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      province: "Bagmati Province",
      district: "Kathmandu",
      city: "Kathmandu Metropolitan",
      paymentMethod: "cod",
    },
  });

  const district = useWatch({ control, name: "district" });
  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  if (!hydrated) {
    return <div className="container-site py-20 text-sm text-muted">Loading checkout…</div>;
  }

  if (lines.length === 0) {
    return (
      <div className="container-site py-16">
        <div className="rounded-card border border-line bg-band px-6 py-14 text-center">
          <h2 className="display-heading text-2xl text-ink">Your cart is empty</h2>
          <p className="mt-2 text-sm text-ink-2">Add furniture to your cart before checking out.</p>
          <ButtonLink href="/sofas" size="lg" className="mt-6">
            Browse Furniture <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    );
  }

  const subtotal = lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);
  const discount = PROMOS[promoCode] ? Math.round(subtotal * PROMOS[promoCode]) : 0;
  const isValley = VALLEY_DISTRICTS.includes(district);
  const deliveryFee = isValley ? 0 : 3500;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const onSubmit = (data: CheckoutValues) => {
    const num = createOrderNumber();
    const order: Order = {
      id: num,
      number: num,
      status: "confirmed",
      lines,
      subtotal,
      deliveryFee,
      discount,
      total,
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentMethod === "cod" ? "unpaid" : "paid",
      shippingAddress: {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || undefined,
        province: data.province,
        district: data.district,
        city: data.city,
        area: data.area,
        landmark: data.landmark || undefined,
      },
      createdAt: new Date().toISOString(),
    };
    addOrder(order);
    clear();
    router.push(`/order-success/${encodeURIComponent(num)}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="container-site py-10 md:py-14">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Shipping + Payment */}
        <div className="space-y-8 lg:col-span-7">
          {/* Step 1: Delivery Address */}
          <div className="rounded-card border border-line bg-canvas p-6 md:p-8">
            <h2 className="display-heading text-xl text-ink">1. Delivery &amp; Contact Details</h2>
            <p className="mt-1 text-xs text-ink-2">Our Kathmandu crew calls 2 hours before arrival to coordinate assembly.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-semibold text-ink">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  {...register("fullName")}
                  placeholder="e.g. Aarav Shrestha"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-ink">
                  Phone Number (Nepal) *
                </label>
                <input
                  id="phone"
                  {...register("phone")}
                  placeholder="+977 98XXXXXXXX"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-ink">
                  Email (optional, for receipt)
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="province" className="block text-xs font-semibold text-ink">
                  Province *
                </label>
                <select
                  id="province"
                  {...register("province")}
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                >
                  <option>Bagmati Province</option>
                  <option>Gandaki Province</option>
                  <option>Koshi Province</option>
                  <option>Madhesh Province</option>
                  <option>Lumbini Province</option>
                  <option>Karnali Province</option>
                  <option>Sudurpashchim Province</option>
                </select>
              </div>

              <div>
                <label htmlFor="district" className="block text-xs font-semibold text-ink">
                  District *
                </label>
                <select
                  id="district"
                  {...register("district")}
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                >
                  <option value="Kathmandu">Kathmandu (Free Delivery)</option>
                  <option value="Lalitpur">Lalitpur (Free Delivery)</option>
                  <option value="Bhaktapur">Bhaktapur (Free Delivery)</option>
                  <option value="Kaski">Kaski / Pokhara</option>
                  <option value="Chitwan">Chitwan</option>
                  <option value="Morang">Morang / Biratnagar</option>
                  <option value="Rupandehi">Rupandehi / Butwal</option>
                  <option value="Other">Other District</option>
                </select>
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-semibold text-ink">
                  City / Municipality *
                </label>
                <input
                  id="city"
                  {...register("city")}
                  placeholder="e.g. Lalitpur Metropolitan"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
                {errors.city && <p className="mt-1 text-xs text-red-700">{errors.city.message}</p>}
              </div>

              <div>
                <label htmlFor="area" className="block text-xs font-semibold text-ink">
                  Area / Tole / Street *
                </label>
                <input
                  id="area"
                  {...register("area")}
                  placeholder="e.g. Sanepa, Ward 2"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
                {errors.area && <p className="mt-1 text-xs text-red-700">{errors.area.message}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="landmark" className="block text-xs font-semibold text-ink">
                  Nearby Landmark &amp; Floor / Lift Note (optional)
                </label>
                <input
                  id="landmark"
                  {...register("landmark")}
                  placeholder="e.g. Opposite Himalayan Java, 3rd floor with lift"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Payment Method */}
          <div className="rounded-card border border-line bg-canvas p-6 md:p-8">
            <h2 className="display-heading text-xl text-ink">2. Choose Payment Method</h2>
            <p className="mt-1 text-xs text-ink-2">All Nepal payment gateways &amp; Cash on Delivery supported.</p>

            <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Payment method">
              {paymentOptions.map(({ key, title, desc, badge, icon: Icon }) => {
                const active = paymentMethod === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setValue("paymentMethod", key)}
                    className={cn(
                      "flex w-full items-start gap-3.5 rounded-ctrl border p-4 text-left transition-all",
                      active ? "border-ink bg-accent-soft/60 ring-1 ring-ink" : "border-line bg-canvas hover:border-ink/35",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-ctrl",
                        active ? "bg-cta text-white" : "bg-surface text-ink",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-ink">{title}</span>
                        {badge && (
                          <span className="rounded bg-highlight/25 px-2 py-0.5 text-[0.68rem] font-semibold text-ink">
                            {badge}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-2">{desc}</span>
                    </span>
                    {active && <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-ink" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="rounded-card border border-line bg-band p-6 lg:sticky lg:top-32 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="display-heading text-xl text-ink">Order Summary</h2>
            <Link href="/cart" className="text-xs font-medium text-ink underline underline-offset-4">
              Edit Cart
            </Link>
          </div>

          <ul className="mt-5 divide-y divide-line">
            {lines.map((l) => (
              <li key={l.productId + (l.variantId ?? "")} className="flex items-center gap-3.5 py-3">
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-[4px] bg-[#ECEFF2]">
                  <Image src={l.image.src} alt={l.image.alt} fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{l.name}</p>
                  <p className="text-xs text-muted">
                    {l.swatchName ? `${l.swatchName} · ` : ""}Qty {l.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-ink tabular-nums">
                  {formatNPR(l.unitPrice * l.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-y border-line py-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-2">Subtotal</dt>
              <dd className="font-medium text-ink tabular-nums">{formatNPR(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-success">
                <dt>Promo ({promoCode})</dt>
                <dd className="font-medium tabular-nums">−{formatNPR(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-2">Delivery ({isValley ? "Kathmandu Valley" : district})</dt>
              <dd className={cn("font-semibold tabular-nums", isValley ? "text-success" : "text-ink")}>
                {isValley ? "Free" : formatNPR(deliveryFee)}
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-base font-semibold text-ink">Total Payable</span>
            <span className="display-heading text-2xl font-semibold text-ink tabular-nums">{formatNPR(total)}</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_24px_-10px_rgb(8_20_36/0.55)] disabled:opacity-50"
          >
            <Lock className="h-4 w-4 text-highlight" />
            Place Order · {formatNPR(total)}
          </button>

          <div className="mt-4 flex items-center gap-2 text-xs text-ink-2">
            <Truck className="h-4 w-4 shrink-0 text-ink" />
            <span>Free assembly &amp; packaging removal included across Kathmandu Valley.</span>
          </div>
        </aside>
      </div>
    </form>
  );
}
