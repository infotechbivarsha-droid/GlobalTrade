import { Building2, Ruler, ShieldCheck, Wrench } from "lucide-react";

const items = [
  { icon: ShieldCheck, label: "Authorized Dealer", note: "Godrej Safes, Chandi Steel, KKS & NCE" },
  { icon: Wrench, label: "On-Site Repair Service", note: "We fix chairs, safes, locks & steel daraz" },
  { icon: Ruler, label: "Custom Steel Daraz", note: "Built to your exact size and shelf layout" },
  { icon: Building2, label: "VAT Bill & Bulk Orders", note: "Office orders with Kathmandu Valley delivery" },
];

export function ValueStrip() {
  return (
    <section data-gsap-section="value" aria-label="Store highlights" className="container-site mt-10 md:mt-12">
      <ul className="grid gap-6 py-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {items.map(({ icon: Icon, label, note }) => (
          <li key={label} data-gsap-stagger className="group flex items-start gap-3.5">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:scale-110" strokeWidth={1.6} />
            <div className="min-w-0">
              <p className="text-[0.95rem] font-semibold tracking-[-0.01em] text-ink">{label}</p>
              <p className="mt-0.5 text-xs text-ink-2">{note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
