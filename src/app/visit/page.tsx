import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ShowroomVisitForm } from "@/components/forms/LeadForms";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { LocationMap } from "@/components/ui/LocationMap";
import { PageHeader } from "@/components/ui/PageHeader";
import { IMAGES } from "@/lib/data/mock";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit Our Imadol Showroom",
  description: "Experience Global Trade Concern's flagship furniture showroom in Imadol, Lalitpur — test sofas, compare fabric & wood swatches, and get free interior advice.",
};

export default function VisitPage() {
  return (
    <>
      <PageHeader
        tone="photo"
        title="Visit Our Imadol Flagship Showroom"
        description="Sit on our sofas, inspect solid sheesham and oak joinery up close, and compare over 120 real fabric and leather swatches with zero sales pressure."
        image={{ src: IMAGES.showroom.src, alt: IMAGES.showroom.alt }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Showroom" }]}
      />

      <section className="container-site py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-card border border-line bg-band p-6">
              <h2 className="display-heading text-xl text-ink">Showroom Details</h2>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <span>{site.address.street}, {site.address.country}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <span>{site.hours} (Saturday by appointment)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <a href={site.phoneHref} className="hover:underline">{site.phone}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                  <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
                </li>
              </ul>
              <a
                href={whatsappLink("Hi Global Trade Concern! Could you share directions to your Imadol showroom?")}
                target="_blank"
                rel="noopener"
                className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white hover:bg-[#197841]"
              >
                <WhatsAppIcon className="h-4 w-4 text-white" /> Get Directions on WhatsApp
              </a>
            </div>

            <div className="rounded-card border border-line bg-canvas p-6">
              <h3 className="display-heading text-base font-semibold text-ink">What You Can Do In-Store</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-2">
                {[
                  "Test seat depth, cushion firmness, and ergonomic support in person",
                  "Bring room photos or floor plans for free layout advice",
                  "Compare real solid wood polishes, velvets, bouclé, and leather hides",
                  "Reserve in-stock warehouse pieces for 2–4 day delivery",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ShowroomVisitForm />
          </div>
        </div>

        {/* Interactive Location Map — Imadol, Lalitpur */}
        <div className="mt-14">
          <div className="mb-5">
            <h2 className="display-heading text-h2 text-ink">Find Us in Imadol, Lalitpur</h2>
            <p className="mt-1 text-sm text-ink-2">Easy parking available right outside our showroom in Imadol, Kathmandu Valley.</p>
          </div>
          <LocationMap />
        </div>
      </section>
    </>
  );
}
