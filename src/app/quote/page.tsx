import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { PageHeader } from "@/components/ui/PageHeader";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request for Quotation (RFQ)",
  description:
    "Request a formal VAT quotation for Chandi & KKS steel daraz, office chairs (Nepal/India/China), office sofas, Godrej safes, padlocks, racks, and bulk stationery.",
};

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Request for Quotation"
        description="Get fast unit or bulk VAT quotations for steel furniture, office chairs, office sofas, Godrej safes, padlocks, stationery, and custom fabrication."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request for Quotation" }]}
      />

      <section className="container-site py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading quotation form…</div>}>
              <QuoteForm mode="quote" defaultType="business" />
            </Suspense>
          </div>
          <aside className="space-y-4 rounded-card border border-line bg-band p-6 lg:col-span-4">
            <h2 className="display-heading text-lg font-semibold text-ink">Need a Quick BOQ or Tender Rate?</h2>
            <p className="text-sm text-ink-2">
              Share your item list, dimensions, or tender documents directly with our Imadol B2B sales desk on WhatsApp or phone.
            </p>
            <a
              href={whatsappLink("Hi Global Trade Concern! I'd like to request a quotation.")}
              target="_blank"
              rel="noopener"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white hover:bg-[#197841]"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" /> Request on WhatsApp
            </a>
            <div className="space-y-1.5 border-t border-line pt-4 text-xs text-ink-2">
              <p><strong className="text-ink">Showroom:</strong> {site.address.street}</p>
              <p><strong className="text-ink">Phone:</strong> {site.phone}</p>
              <p><strong className="text-ink">Email:</strong> {site.email}</p>
              <p><strong className="text-ink">Hours:</strong> {site.hours}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
