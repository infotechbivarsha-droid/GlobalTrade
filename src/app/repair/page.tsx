import { ArrowRight, Check, KeyRound, ShieldCheck, Wrench, ClipboardCheck } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { RepairBookingForm } from "@/components/forms/LeadForms";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { IMAGES } from "@/lib/data/mock";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Repair, Spare Parts & Annual Maintenance (AMC)",
  description:
    "On-site office chair repair (gas lifts, wheels, tilt mechanisms), Godrej safe & lock servicing, steel daraz repair, and institutional AMC across Kathmandu Valley.",
};

const services = [
  {
    icon: Wrench,
    title: "Office Chair Repair & Spare Parts",
    desc: "Extend the life of your China, India, or Nepal office chairs on-site instead of replacing entire fleets.",
    points: [
      "BIFMA Class-4 hydraulic gas-lift replacement",
      "Heavy-duty PU / nylon castor wheels & 5-star bases",
      "Tilt-lock mechanisms, armrests & seat re-upholstery",
    ],
  },
  {
    icon: KeyRound,
    title: "Godrej Safe & Lock Servicing",
    desc: "Trained vault and lock technicians serving banks, cooperatives, offices, and residences.",
    points: [
      "Digital keypad & battery override servicing",
      "Combination resets, key duplication & bolt alignment",
      "Emergency safe unlocking & padlock/cabinet lock swaps",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Steel Daraz & Cabinet Repair",
    desc: "Restore Chandi, KKS, and custom steel furniture to smooth daily institutional operation.",
    points: [
      "3-way shooting bolt locks, handles & hinge realignment",
      "Filing cabinet telescopic ball-bearing channel swaps",
      "Dent removal & industrial epoxy powder-coat touch-ups",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Institutional Annual Maintenance (AMC)",
    desc: "Scheduled preventive care for corporate offices, banks, schools, colleges, and NGOs.",
    points: [
      "Quarterly or half-yearly full-floor inspection visits",
      "Priority same-day dispatch across Kathmandu Valley",
      "Consolidated VAT billing & stocked genuine spare parts",
    ],
  },
];

export default function RepairPage() {
  return (
    <>
      <PageHeader
        tone="photo"
        title="Furniture, Chair & Safe Repair & Maintenance"
        description="One of Global Trade Concern's core strengths — skilled technicians dispatched right to your office, bank, or school with genuine spare parts and transparent AMC plans."
        image={{ src: IMAGES.repair.src, alt: IMAGES.repair.alt }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Repair & AMC" }]}
        actions={
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#book-repair" variant="highlight" size="lg">
              Book Technician Visit <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hi Global Trade Concern! I need urgent chair/safe/steel furniture repair service.")}
              target="_blank"
              rel="noopener"
              size="lg"
              className="bg-[#1f8f4e] text-white hover:bg-[#197841]"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" /> Urgent WhatsApp Desk
            </ButtonLink>
          </div>
        }
      />

      {/* 4 Core Repair Services */}
      <section className="container-site mt-14 md:mt-16">
        <div className="max-w-2xl">
          <h2 className="display-heading text-h2 text-ink">What Our Service Team Handles</h2>
          <p className="mt-2 text-[0.95rem] text-ink-2">
            Whether it is 1 jammed Godrej safe or 60 office chairs needing new hydraulics, our Imadol workshop stocks ready parts so your workspace never stalls.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {services.map(({ icon: Icon, title, desc, points }) => (
            <div key={title} className="rounded-card border border-line bg-canvas p-6 transition-all hover:border-ink/25 hover:shadow-card md:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-ctrl bg-chrome text-highlight">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="display-heading mt-4 text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm text-ink-2">{desc}</p>
              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-ink">
                {points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Form + AMC Assurance */}
      <section id="book-repair" className="container-site py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="display-heading text-h2 text-ink">Schedule On-Site Service</h2>
              <p className="mt-2.5 text-[0.95rem] text-ink-2">
                Submit a ticket online—your request lands directly on our GTC technician dispatch board with an instant ticket number (`REP-2026-XXXX`).
              </p>
            </div>

            <div className="rounded-card border border-line bg-band p-6">
              <p className="text-sm font-semibold text-ink">Why B2B Teams Keep GTC on AMC</p>
              <ul className="mt-3.5 space-y-2.5 text-sm text-ink-2">
                <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> Cuts chair replacement costs by up to 70%</li>
                <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> Genuine hydraulic lifts, castors, Godrej locks &amp; slides stocked in Imadol</li>
                <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> Services Nepal, India &amp; China chairs even if purchased elsewhere</li>
                <li className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> Formal VAT invoicing for corporate accounts &amp; schools</li>
              </ul>
              <p className="mt-4 border-t border-line pt-3 text-xs text-muted">
                Direct Service Line: <a href={site.phoneHref} className="font-semibold text-ink hover:underline">{site.phone}</a> · {site.hours}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<div className="p-8 text-sm text-muted">Loading repair booking form…</div>}>
              <RepairBookingForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
