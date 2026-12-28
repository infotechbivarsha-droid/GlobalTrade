"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Banknote, Building2, CheckCircle2, CreditCard, FileText, MapPin, Smartphone, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { ButtonLink } from "@/components/ui/Button";
import { useHydrated } from "@/components/ui/motion";
import type { Order, PaymentMethod } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAuth, useCart, useOrders } from "@/store";

const VALLEY_DISTRICTS = ["Kathmandu", "Lalitpur", "Bhaktapur"];

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  companyName: z.string().optional(),
  panVat: z.string().optional(),
  phone: z.string().min(7, "Please enter a valid Nepal phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  province: z.string().min(2, "Select a province"),
  district: z.string().min(2, "Select a district"),
  city: z.string().min(2, "Enter your municipality or city"),
  area: z.string().min(2, "Enter your area / tole"),
  landmark: z.string().optional(),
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
  {
    key: "bank_transfer",
    title: "Bank Transfer / Corporate Cheque",
    desc: "Direct corporate bank deposit or account-payee cheque with official VAT bill.",
    badge: "VAT Bill",
    icon: CreditCard,
  },
  {
    key: "connectips",
    title: "ConnectIPS / Fonepay",
    desc: "Direct bank-to-bank transfer with zero wallet fee once quotation is confirmed.",
    icon: Building2,
  },
  {
    key: "cod",
    title: "Cash on Delivery (COD)",
    desc: "Inspect your furniture on delivery and settle in cash or QR.",
    icon: Banknote,
  },
  { key: "esewa", title: "eSewa Wallet", desc: "Fast digital settlement through eSewa Nepal.", icon: Smartphone },
  { key: "khalti", title: "Khalti Digital Wallet", desc: "Settle via Khalti wallet or linked bank.", icon: Smartphone },
];

function createOrderNumber() {
  const tail = String(Date.now()).slice(-4);
  return `GTC-2026-${tail}`;
}

/**
 * Quote-first B2B Purchase Order Checkout:
 * - Zero hidden Rs. prices or Rs. 0 bugs
 * - Auto-fills signed-in contact, company, PAN/VAT & saved branch addresses
 * - Logs confirmed PO request tied to the user's account
 */
export function CheckoutClient() {
  const router = useRouter();
  const authUser = useAuth((s) => s.user);
  const { lines, clear } = useCart();
  const addOrder = useOrders((s) => s.addOrder);
  const hydrated = useHydrated();

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      panVat: "",
      phone: "",
      email: "",
      province: "Bagmati Province",
      district: "Kathmandu",
      city: "Kathmandu Metropolitan",
      area: "",
      landmark: "",
      paymentMethod: "bank_transfer",
    },
  });

  useEffect(() => {
    if (!hydrated || !authUser) return;
    if (!dirtyFields.fullName && !getValues("fullName") && authUser.name) setValue("fullName", authUser.name);
    if (!dirtyFields.companyName && !getValues("companyName") && authUser.companyName) {
      setValue("companyName", authUser.companyName);
    }
    if (!dirtyFields.panVat && !getValues("panVat") && authUser.panVat) setValue("panVat", authUser.panVat);
    if (!dirtyFields.phone && !getValues("phone") && authUser.phone) setValue("phone", authUser.phone);
    if (!dirtyFields.email && !getValues("email") && authUser.email) setValue("email", authUser.email);
    const firstBranch = authUser.savedAddresses?.[0];
    if (firstBranch && !dirtyFields.area && !getValues("area")) {
      setValue("province", firstBranch.province);
      setValue("district", firstBranch.district);
      setValue("city", firstBranch.city);
      setValue("area", firstBranch.area);
      if (firstBranch.landmark) setValue("landmark", firstBranch.landmark);
    }
  }, [hydrated, authUser, dirtyFields, getValues, setValue]);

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
          <p className="mt-2 text-sm text-ink-2">Add products to your cart before submitting an order request.</p>
          <ButtonLink href="/steel-daraz" size="lg" className="mt-6">
            Browse Products <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    );
  }

  const totalUnits = lines.reduce((n, l) => n + l.quantity, 0);
  const isValley = VALLEY_DISTRICTS.includes(district);

  const onSubmit = (data: CheckoutValues) => {
    const num = createOrderNumber();
    const order: Order = {
      id: num,
      number: num,
      userEmail: authUser?.email ?? (data.email || undefined),
      status: "pending",
      lines,
      subtotal: 0,
      deliveryFee: 0,
      discount: 0,
      total: 0,
      paymentMethod: data.paymentMethod,
      paymentStatus: "unpaid",
      shippingAddress: {
        fullName: data.fullName,
        companyName: data.companyName || undefined,
        panVat: data.panVat || undefined,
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
        {/* Left: Delivery + Preferred Payment */}
        <div className="space-y-8 lg:col-span-7">
          <div className="rounded-card border border-line bg-canvas p-6 md:p-8">
            <h2 className="display-heading text-xl text-ink">1. Delivery &amp; Billing Details</h2>
            <p className="mt-1 text-xs text-ink-2">
              Our Imadol team confirms final VAT invoice rates and calls 2 hours before delivery &amp; assembly.
            </p>

            {/* Saved Branch Addresses Quick Fill */}
            {authUser?.savedAddresses && authUser.savedAddresses.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted">Saved branches:</span>
                {authUser.savedAddresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => {
                      setValue("province", addr.province, { shouldDirty: true });
                      setValue("district", addr.district, { shouldDirty: true });
                      setValue("city", addr.city, { shouldDirty: true });
                      setValue("area", addr.area, { shouldDirty: true });
                      setValue("landmark", addr.landmark ?? "", { shouldDirty: true });
                    }}
                    className="inline-flex items-center gap-1 rounded-ctrl border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-cta hover:bg-accent-soft"
                  >
                    <MapPin className="h-3 w-3 text-accent" /> {addr.label}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold text-ink">
                  Contact Full Name *
                </label>
                <input
                  id="fullName"
                  {...register("fullName")}
                  placeholder="e.g. Ramesh Adhikari"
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
                <label htmlFor="companyName" className="block text-xs font-semibold text-ink">
                  Company / Organization (optional)
                </label>
                <input
                  id="companyName"
                  {...register("companyName")}
                  placeholder="Legal entity for VAT bill"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="panVat" className="block text-xs font-semibold text-ink">
                  PAN / VAT Number (optional)
                </label>
                <input
                  id="panVat"
                  {...register("panVat")}
                  placeholder="9-digit PAN / VAT number"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 font-mono text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="email" className="block text-xs font-semibold text-ink">
                  Email (for formal VAT invoice &amp; updates)
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="you@company.com.np"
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
                  placeholder="e.g. Pulchowk, Ward 3"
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
                  placeholder="e.g. Opposite Labim Mall, 3rd floor with lift"
                  className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-card border border-line bg-canvas p-6 md:p-8">
            <h2 className="display-heading text-xl text-ink">2. How Would You Like to Pay?</h2>
            <p className="mt-1 text-xs text-ink-2">You only pay after our team confirms the final price and VAT bill.</p>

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

        {/* Right: Order Request Summary (Quote-First, zero Rs. 0 leaks) */}
        <aside className="rounded-card border border-line bg-band p-6 lg:sticky lg:top-32 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="display-heading text-xl text-ink">Order Request Summary</h2>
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
                <span className="shrink-0 rounded bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-2">
                  On VAT Bill
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-y border-line py-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-2">Total Units</dt>
              <dd className="font-semibold tabular-nums text-ink">{totalUnits}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-2">Delivery ({isValley ? "Kathmandu Valley" : district})</dt>
              <dd className={cn("font-semibold", isValley ? "text-success" : "text-ink")}>
                {isValley ? "Free" : "Freight Quoted"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-2">Billing</dt>
              <dd className="font-semibold text-accent">Confirmed on VAT Quotation</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_24px_-10px_rgb(8_20_36/0.55)] disabled:opacity-50"
          >
            <FileText className="h-4 w-4 text-highlight" />
            Submit Order &amp; Request VAT Invoice
          </button>

          <div className="mt-4 flex items-center gap-2 text-xs text-ink-2">
            <Truck className="h-4 w-4 shrink-0 text-ink" />
            <span>Free delivery &amp; on-site installation across Kathmandu Valley.</span>
          </div>
        </aside>
      </div>
    </form>
  );
}
