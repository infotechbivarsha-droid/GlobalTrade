import type { Metadata } from "next";
import { FaqAccordion, type FaqItem } from "@/components/support/FaqAccordion";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers on Kathmandu Valley delivery, assembly, custom furniture timelines, eSewa/Khalti/EMI payments, and 2-year warranty.",
};

const faqs: FaqItem[] = [
  {
    group: "Delivery & Assembly",
    q: "Is delivery and assembly really free inside Kathmandu Valley?",
    a: "Yes. Every order delivered inside Kathmandu, Lalitpur, and Bhaktapur includes free doorstep transport, carry-in, full assembly by our own trained team, and packaging removal.",
  },
  {
    group: "Delivery & Assembly",
    q: "How fast do I receive my furniture?",
    a: "In-stock Ready Stock items deliver within 2–4 business days inside Kathmandu Valley. Custom-made solid wood and tailored upholstery orders take 3–4 weeks.",
  },
  {
    group: "Delivery & Assembly",
    q: "Do you deliver outside Kathmandu Valley (Pokhara, Chitwan, Biratnagar)?",
    a: "Yes — we crate furniture carefully and dispatch nationwide via insured transport partners. Exact freight charges are confirmed transparently before dispatch.",
  },
  {
    group: "Payments & 0% EMI",
    q: "Which payment methods do you accept?",
    a: "We accept Cash on Delivery (COD), eSewa, Khalti, ConnectIPS, Fonepay QR, Visa/Mastercard, and 0% Bank EMI through partner Nepali banks.",
  },
  {
    group: "Payments & 0% EMI",
    q: "How does 0% Bank EMI work?",
    a: "Credit card holders of partner Nepali banks can split purchases above Rs. 25,000 into 6 or 12 monthly installments at 0% interest. Choose '0% Bank EMI' at checkout or at our showroom.",
  },
  {
    group: "Custom Orders & Warranty",
    q: "Can I change the size, color, or fabric of a sofa or bed?",
    a: "Yes. Over 120 fabric, velvet, bouclé, leather, and wood stain swatches are available at our Kathmandu showroom. We tailor lengths, L-shape orientations, and storage options to fit your room.",
  },
  {
    group: "Custom Orders & Warranty",
    q: "What does the 2-year structural warranty cover?",
    a: "Our 2-year structural warranty covers solid wood framing, internal joinery, hydraulic bed lifts, and metal hardware against manufacturing defects under normal home or office use.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        description="Straight answers on delivery, assembly, custom sizing, payment methods, and after-sales care."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />
      <section className="container-site py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <FaqAccordion items={faqs} />

          <div className="mt-12 rounded-card bg-chrome p-7 text-white md:flex md:items-center md:justify-between">
            <div>
              <h2 className="display-heading text-xl text-white">Still have a question?</h2>
              <p className="mt-1 text-sm text-white/75">Talk directly with our Kathmandu showroom desk.</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5 md:mt-0">
              <a
                href={whatsappLink("Hi Global Trade Concern! I have a quick question.")}
                target="_blank"
                rel="noopener"
                className="inline-flex h-10 items-center gap-2 rounded-ctrl bg-[#1f8f4e] px-4 text-xs font-semibold text-white hover:bg-[#197841]"
              >
                <WhatsAppIcon className="h-4 w-4 text-white" /> WhatsApp Us
              </a>
              <ButtonLink href="/contact" variant="highlight" size="sm">
                Contact Page
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
