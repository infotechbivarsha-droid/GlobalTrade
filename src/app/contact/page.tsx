import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/LeadForms";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { LocationMap } from "@/components/ui/LocationMap";
import { PageHeader } from "@/components/ui/PageHeader";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach Global Trade Concern in Imadol, Lalitpur by phone, WhatsApp, email, or visit our flagship showroom.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Global Trade Concern"
        description="Questions about stock availability, custom dimensions, trade discounts, or delivery? Our team in Imadol responds quickly."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <section className="container-site py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            {[
              { icon: MapPin, label: "Flagship Showroom", value: `${site.address.street}, ${site.address.country}` },
              { icon: Phone, label: "Phone Desk", value: site.phone, href: site.phoneHref },
              { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
              { icon: Clock, label: "Showroom Hours", value: site.hours },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-3.5 rounded-card border border-line bg-canvas p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-ctrl bg-accent-soft text-ink">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="mt-0.5 block text-sm font-semibold text-ink hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-semibold text-ink">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={whatsappLink("Hi Global Trade Concern! I'd like to speak with your team.")}
              target="_blank"
              rel="noopener"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-ctrl bg-[#1f8f4e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#197841]"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" /> Message Us on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading form…</div>}>
              <QuoteForm mode="quote" />
            </Suspense>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-5">
            <h2 className="display-heading text-h2 text-ink">Showroom Location — Imadol, Lalitpur</h2>
            <p className="mt-1 text-sm text-ink-2">Visit us in person to sit-test furniture and review fabric &amp; solid wood swatches.</p>
          </div>
          <LocationMap />
        </div>
      </section>
    </>
  );
}
