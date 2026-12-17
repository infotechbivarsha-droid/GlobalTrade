import { CreditCard, Ruler, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: Truck, title: "Free delivery & assembly", body: "Anywhere inside Kathmandu Valley, by our own team." },
  { icon: ShieldCheck, title: "2-year warranty", body: "On frames and mechanisms, with real after-sales care." },
  { icon: Ruler, title: "Made to your measure", body: "Custom sizes, woods and fabrics on most pieces." },
  { icon: CreditCard, title: "Pay your way", body: "eSewa, Khalti, ConnectIPS, COD and 0% EMI." },
];

export function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className="container-site mt-24 md:mt-32">
      <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex gap-4 bg-canvas p-6 md:p-8">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rust-soft text-rust">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-medium">{title}</p>
              <p className="mt-1 text-sm text-ink-2">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
