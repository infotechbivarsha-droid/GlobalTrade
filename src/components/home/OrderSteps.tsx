import { CheckCircle2, CreditCard, Search, Truck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { n: "01", icon: Search, title: "Browse or Visit Us", body: "Explore online or test sofas, beds and chairs in person at our Kathmandu showroom." },
  { n: "02", icon: CheckCircle2, title: "Choose Ready or Custom", body: "Pick in-stock pieces for fast delivery, or customise size, wood and fabric swatches." },
  { n: "03", icon: CreditCard, title: "Pay Your Way", body: "Checkout securely via eSewa, Khalti, ConnectIPS, Cash on Delivery, or 0% Bank EMI." },
  { n: "04", icon: Truck, title: "Free Valley Delivery", body: "Delivered right to your room and assembled by our own trained team inside the Valley." },
];

/** 4-step ordering clarity bar (SB Furniture / Wooden Street pattern) */
export function OrderSteps() {
  return (
    <section className="container-site mt-16 md:mt-20" aria-labelledby="steps-title">
      <SectionHeading
        align="center"
        title={<span id="steps-title">Simple From Showroom to Your Home</span>}
        description="Transparent pricing, local payment support, and zero-hassle installation."
      />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ n, icon: Icon, title, body }) => (
          <li key={n} className="group relative rounded-card border border-line bg-surface p-6 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-accent/35 hover:bg-canvas hover:shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-ctrl bg-accent-soft text-accent transition-colors duration-250 group-hover:bg-accent group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <span className="display-heading text-2xl font-medium text-ink/20 transition-colors duration-250 group-hover:text-accent/55">{n}</span>
            </div>
            <h3 className="text-base font-semibold text-ink">{title}</h3>
            <p className="mt-1.5 text-sm text-ink-2">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
