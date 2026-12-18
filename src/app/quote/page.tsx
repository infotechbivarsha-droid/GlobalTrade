import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { PageHeader } from "@/components/ui/PageHeader";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Get fast, transparent NPR pricing for custom furniture, bulk office seating, hotel rooms, or café fit-outs in Nepal.",
};

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Request a Quote"
        description="Fast, transparent NPR quotations for custom dimensions, bulk corporate orders, and hospitality projects."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
      />

      <section className="container-site py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading quote form…</div>}>
              <QuoteForm mode="quote" />
            </Suspense>
          </div>
          <aside className="space-y-4 rounded-card border border-line bg-band p-6 lg:col-span-4">
            <h2 className="display-heading text-lg font-semibold text-ink">Prefer to Talk Directly?</h2>
            <p className="text-sm text-ink-2">
              Share drawings, reference images, or BOQs straight with our Kathmandu sales desk on WhatsApp or phone.
            </p>
            <a
              href={whatsappLink("Hi Global Trade Concern! I'd like to request a furniture quotation.")}
              target="_blank"
              rel="noopener"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white hover:bg-[#197841]"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" /> Chat on WhatsApp
            </a>
            <div className="border-t border-line pt-4 text-xs text-ink-2 space-y-1.5">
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
