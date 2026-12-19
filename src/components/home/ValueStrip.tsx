import { CreditCard, Ruler, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: Truck, label: "Free Valley Delivery", note: "Delivered & assembled by our team" },
  { icon: ShieldCheck, label: "2-Year Warranty", note: "On solid wood frames & hardware" },
  { icon: Ruler, label: "Custom Made to Fit", note: "Tailored sizes, woods & upholstery" },
  { icon: CreditCard, label: "Flexible Local Payment", note: "eSewa, Khalti, COD & 0% Bank EMI" },
];

/**
 * Clean architectural trust strip on pure white — hairline rules,
 * fine unboxed stroke icons, crisp typography (no boxy AI-template icon tiles).
 */
export function ValueStrip() {
  return (
    <section data-gsap-section="value" aria-label="Store highlights" className="container-site mt-7 md:mt-8">
      <ul className="grid divide-y divide-line border-y border-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map(({ icon: Icon, label, note }) => (
          <li key={label} data-gsap-stagger className="group flex items-start gap-3.5 py-5 transition-colors duration-250 hover:bg-surface/65 sm:px-5 lg:first:pl-3 lg:last:pr-3">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-mid transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-ink" strokeWidth={1.6} />
            <div className="min-w-0">
              <p className="text-[0.9rem] font-semibold tracking-[-0.01em] text-ink">{label}</p>
              <p className="mt-0.5 text-xs text-muted">{note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
