"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  customerType: z.enum(["home", "business"]),
  category: z.string().min(1, "Select a furniture type"),
  quantity: z.string().optional(),
  dimensions: z.string().optional(),
  message: z.string().min(10, "Please share a few details about what you need"),
});

type QuoteValues = z.infer<typeof quoteSchema>;

export function QuoteForm({
  defaultType = "home",
  mode = "quote",
  className,
}: {
  defaultType?: "home" | "business";
  mode?: "quote" | "custom" | "business";
  className?: string;
}) {
  const sp = useSearchParams();
  const urlType = sp.get("type") === "business" ? "business" : defaultType;
  const urlCat = sp.get("category") ?? "";
  const urlProduct = sp.get("product") ?? "";

  const [submitted, setSubmitted] = useState<QuoteValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      customerType: mode === "business" ? "business" : urlType,
      category: urlCat || (mode === "business" ? "Full Office / Café Fit-Out" : "Sofas & Sectionals"),
      message: urlProduct ? `Interested in a quote for product: ${urlProduct}. ` : "",
    },
  });

  const customerType = useWatch({ control, name: "customerType" });

  if (submitted) {
    return (
      <div className={cn("rounded-card border border-line bg-chrome p-7 text-white md:p-9", className)}>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-highlight text-ink">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="display-heading mt-4 text-2xl text-white">Request Received</h3>
        <p className="mt-2 text-sm text-white/80">
          Thank you, <strong className="text-white">{submitted.name}</strong>. Our Kathmandu{" "}
          {submitted.customerType === "business" ? "projects & trade" : "custom design"} advisor will reach out on{" "}
          <strong className="text-highlight">{submitted.phone}</strong> within 1 business day with pricing and material samples.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappLink(
              `Hi Global Trade Concern! I just submitted a ${mode} request for ${submitted.category}. Name: ${submitted.name}, Phone: ${submitted.phone}.`,
            )}
            target="_blank"
            rel="noopener"
            className="inline-flex h-10 items-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white hover:bg-[#197841]"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" /> Send Reference Photo on WhatsApp
          </a>
          <button
            onClick={() => setSubmitted(null)}
            className="inline-flex h-10 items-center rounded-ctrl border border-white/25 px-4 text-xs font-medium text-white hover:bg-white/10"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit((vals) => setSubmitted(vals))}
      className={cn("rounded-card border border-line bg-canvas p-6 shadow-xs md:p-8", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="display-heading text-xl text-ink">
          {mode === "custom"
            ? "Describe Your Custom Piece"
            : mode === "business"
              ? "Request a Commercial Project Quote"
              : "Tell Us What You Need"}
        </h3>
        <div className="inline-flex rounded-ctrl border border-line bg-surface p-0.5 text-xs">
          {(["home", "business"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setValue("customerType", t)}
              className={cn(
                "rounded-[4px] px-3 py-1 font-medium capitalize transition-colors",
                customerType === t ? "bg-cta text-white" : "text-ink-2 hover:text-ink",
              )}
            >
              {t === "home" ? "Home" : "Business / Bulk"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className="block text-xs font-semibold text-ink">
            Your Name *
          </label>
          <input
            id="q-name"
            {...register("name")}
            placeholder="Full name or company"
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

        <div>
          <label htmlFor="q-email" className="block text-xs font-semibold text-ink">
            Email (optional)
          </label>
          <input
            id="q-email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="q-cat" className="block text-xs font-semibold text-ink">
            Furniture Category *
          </label>
          <select
            id="q-cat"
            {...register("category")}
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          >
            <option>Sofas &amp; Sectionals</option>
            <option>Beds &amp; Wardrobes</option>
            <option>Dining Tables &amp; Chairs</option>
            <option>Office Chairs &amp; Workstations</option>
            <option>Café &amp; Restaurant Furniture</option>
            <option>Hotel &amp; Resort Rooms</option>
            <option>Curtains, Blinds &amp; Flooring</option>
            <option>Full Office / Café Fit-Out</option>
          </select>
        </div>

        {mode === "custom" ? (
          <div className="sm:col-span-2">
            <label htmlFor="q-dims" className="block text-xs font-semibold text-ink">
              Approximate Size / Wood / Fabric Preference (optional)
            </label>
            <input
              id="q-dims"
              {...register("dimensions")}
              placeholder="e.g. L-shaped sofa 9ft × 6ft, solid sheesham legs, emerald velvet or oat linen"
              className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
        ) : (
          <div className="sm:col-span-2">
            <label htmlFor="q-qty" className="block text-xs font-semibold text-ink">
              Estimated Quantity / Project Timeline (optional)
            </label>
            <input
              id="q-qty"
              {...register("quantity")}
              placeholder="e.g. 40 café chairs + 12 tables, needed within 3 weeks"
              className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="q-msg" className="block text-xs font-semibold text-ink">
            Project Details / Requirements *
          </label>
          <textarea
            id="q-msg"
            rows={4}
            {...register("message")}
            placeholder="Share room dimensions, finish ideas, budget range, or delivery location in Nepal…"
            className="mt-1.5 w-full rounded-ctrl border border-line bg-surface p-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-ctrl bg-cta px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_24px_-10px_rgb(8_20_36/0.55)]"
        >
          <Send className="h-4 w-4 text-highlight" /> Submit Request
        </button>
        <span className="text-xs text-muted">Typical reply within 2–4 business hours (Sun–Fri).</span>
      </div>
    </form>
  );
}

const visitSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  preferredDate: z.string().min(1, "Pick a preferred date"),
  preferredSlot: z.enum(["morning", "afternoon", "evening"]),
  interest: z.string().optional(),
});

type VisitValues = z.infer<typeof visitSchema>;

const slots: { key: VisitValues["preferredSlot"]; label: string; time: string }[] = [
  { key: "morning", label: "Morning", time: "10:00 – 13:00" },
  { key: "afternoon", label: "Afternoon", time: "13:00 – 16:30" },
  { key: "evening", label: "Late Afternoon", time: "16:30 – 19:00" },
];

export function ShowroomVisitForm({ title = "Book a Showroom Visit" }: { title?: string }) {
  const [booked, setBooked] = useState<VisitValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<VisitValues>({
    resolver: zodResolver(visitSchema),
    defaultValues: {
      preferredSlot: "afternoon",
      interest: "Sofas & Living Room",
    },
  });

  const preferredSlot = useWatch({ control, name: "preferredSlot" });

  if (booked) {
    return (
      <div className="rounded-card border border-line bg-chrome p-7 text-white md:p-9">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-highlight text-ink">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="display-heading mt-4 text-2xl text-white">Visit Reserved</h3>
        <p className="mt-2 text-sm text-white/80">
          We look forward to welcoming you on <strong className="text-highlight">{booked.preferredDate}</strong> (
          {slots.find((s) => s.key === booked.preferredSlot)?.time}). Our showroom advisor will confirm via phone on{" "}
          <strong className="text-white">{booked.phone}</strong>.
        </p>
        <button
          onClick={() => setBooked(null)}
          className="mt-6 inline-flex h-10 items-center rounded-ctrl border border-white/25 px-4 text-xs font-medium text-white hover:bg-white/10"
        >
          Book Another Slot
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit((v) => setBooked(v))} className="rounded-card border border-line bg-canvas p-6 shadow-xs md:p-8">
      <h3 className="display-heading text-xl text-ink">{title}</h3>
      <p className="mt-1 text-xs text-ink-2">Walk-ins are always welcome, or reserve a dedicated advisor with swatches ready.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="v-name" className="block text-xs font-semibold text-ink">
            Full Name *
          </label>
          <input
            id="v-name"
            {...register("name")}
            placeholder="Your name"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="v-phone" className="block text-xs font-semibold text-ink">
            Phone / WhatsApp *
          </label>
          <input
            id="v-phone"
            {...register("phone")}
            placeholder="+977 98XXXXXXXX"
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="v-date" className="block text-xs font-semibold text-ink">
            Preferred Date *
          </label>
          <input
            id="v-date"
            type="date"
            {...register("preferredDate")}
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
          {errors.preferredDate && <p className="mt-1 text-xs text-red-700">{errors.preferredDate.message}</p>}
        </div>

        <div>
          <label htmlFor="v-interest" className="block text-xs font-semibold text-ink">
            Looking For
          </label>
          <select
            id="v-interest"
            {...register("interest")}
            className="mt-1.5 h-11 w-full rounded-ctrl border border-line bg-surface px-3.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          >
            <option>Sofas &amp; Living Room</option>
            <option>Bedroom &amp; Wardrobes</option>
            <option>Dining Room Sets</option>
            <option>Custom-Made Furniture</option>
            <option>Office / Café / Hotel Project</option>
            <option>Free Room Layout Consultation</option>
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
