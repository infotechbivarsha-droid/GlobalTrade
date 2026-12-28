import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request for Quotation",
  description:
    "Request a formal VAT quotation for Chandi & KKS steel daraz, office chairs, office sofas, Godrej safes, padlocks, racks, and office stationery.",
};

export default function QuotePage() {
  return (
    <section className="container-site pb-16 pt-8 md:pb-20 md:pt-10">
      <h1 className="display-heading text-center text-h2 text-ink">
        Request for Quotation
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <Suspense fallback={<div className="py-8 text-sm text-muted">Loading quotation form…</div>}>
            <QuoteForm mode="quote" defaultType="business" hideHeader />
          </Suspense>
        </div>

        <aside className="space-y-4 rounded-card border border-line bg-canvas p-6 lg:col-span-4 md:p-7">
          <h2 className="display-heading text-lg font-semibold text-ink">Need a Quick Rate?</h2>
          <p className="text-sm text-ink-2">
            Share your item list, dimensions, or bulk requirements directly with our Imadol sales team on WhatsApp or phone.
          </p>
          <a
            href={whatsappLink("Hi Global Trade Concern! I'd like to request a quotation.")}
            target="_blank"
            rel="noopener"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#197841]"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" /> Request on WhatsApp
          </a>
          <div className="space-y-1.5 border-t border-line pt-4 text-xs text-ink-2">
            <p><strong className="text-ink">Showroom:</strong> {site.address.street}</p>
            <p><strong className="text-ink">Phone:</strong> <a href={site.phoneHref} className="hover:text-ink hover:underline">{site.phone}</a></p>
            <p><strong className="text-ink">Email:</strong> <a href={`mailto:${site.email}`} className="hover:text-ink hover:underline">{site.email}</a></p>
            <p><strong className="text-ink">Hours:</strong> {site.hours}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
