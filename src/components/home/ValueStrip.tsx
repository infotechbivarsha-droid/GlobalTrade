import { CreditCard, Ruler, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: Truck, title: "Free Valley Delivery & Assembly", body: "Delivered & set up by our own team" },
  { icon: ShieldCheck, title: "2-Year Warranty", body: "Guaranteed on frames & mechanisms" },
  { icon: Ruler, title: "Custom Sizes & Finishes", body: "Solid wood & upholstery to order" },
  { icon: CreditCard, title: "eSewa, Khalti, COD & 0% EMI", body: "Flexible payment & bank EMI" },
];

/** Slim trust & payment strip directly beneath the hero (HomeTown / Wooden Street / Wakefit pattern) */
export function ValueStrip() {
  return (
    <section aria-label="Store highlights" className="border-b border-line bg-surface">
      <div className="container-site">
        <ul className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-center gap-3.5 py-4 lg:px-5 lg:first:pl-0 lg:last:pr-0">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-ctrl bg-accent-soft text-accent">
                <Icon className="h-[19px] w-[19px]" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="text-xs text-muted">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
