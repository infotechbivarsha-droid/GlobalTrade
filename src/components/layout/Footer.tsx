import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/Brand";
import { site } from "@/lib/site";

const cols = [
  {
    title: "Shop",
    links: [
      ["Sofas & Sectionals", "/sofas"],
      ["Beds & Mattresses", "/beds"],
      ["Dining Sets", "/dining"],
      ["Chairs & Tables", "/chairs"],
      ["Wardrobes & Storage", "/wardrobes"],
      ["Office Furniture", "/office-chairs"],
      ["Outdoor & Decor", "/outdoor"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Custom-made furniture", "/custom"],
      ["For Business & Projects", "/business"],
      ["Book a showroom visit", "/visit"],
      ["Free interior advice", "/consultation"],
      ["0% EMI & financing", "/emi"],
    ],
  },
  {
    title: "Customer Care",
    links: [
      ["Track your order", "/track"],
      ["Delivery & assembly", "/delivery"],
      ["Returns & 2-year warranty", "/warranty"],
      ["Furniture care guides", "/care"],
      ["FAQ", "/faq"],
      ["Contact us", "/contact"],
    ],
  },
];

const payments = ["eSewa", "Khalti", "ConnectIPS", "Fonepay", "Cash on Delivery", "0% Bank EMI", "Visa / Mastercard"];

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="bg-chrome text-white">
      <div className="container-site">
        {/* Newsletter band */}
        <div className="grid gap-6 border-b border-white/10 py-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="display-heading text-2xl font-medium md:text-3xl">Get new arrivals and showroom offers first.</h2>
            <p className="mt-1.5 text-sm text-white/65">One email a month — seasonal collections, Dashain &amp; Tihar offers, and custom-order slots.</p>
          </div>
          <form className="flex w-full max-w-md gap-2 md:ml-auto" action="/api/newsletter" method="post">
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="Enter your email address"
              className="h-11 flex-1 rounded-ctrl border border-white/20 bg-white/5 px-4 text-sm text-white placeholder:text-white/50 focus:border-white/50 focus:outline-none"
            />
            <button className="group/sub inline-flex h-11 items-center gap-1.5 rounded-ctrl bg-highlight px-5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d7b46e]">
              Subscribe <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/sub:translate-x-0.5" />
            </button>
          </form>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <Logo tone="light" />
            <p className="max-w-sm text-sm text-white/70">
              {site.tagline} Imported collections, custom-made solid wood pieces, and full residential &amp; commercial fit-outs.
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-highlight" /> {site.address.street}</li>
              <li className="flex gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-highlight" /> {site.hours}</li>
              <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-highlight" /> <a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
              <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-highlight" /> <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            </ul>
          </div>

          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title} className="lg:col-span-2">
              <p className="mb-4 text-sm font-semibold text-white">{c.title}</p>
              <ul className="space-y-2.5">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="link-underline text-sm text-white/70 hover:text-white">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-2">
            <p className="mb-4 text-sm font-semibold text-white">Follow us</p>
            <div className="flex gap-2">
              {[
                [InstagramIcon, site.social.instagram, "Instagram"],
                [FacebookIcon, site.social.facebook, "Facebook"],
                [TikTokIcon, site.social.tiktok, "TikTok"],
              ].map(([Icon, href, label]) => {
                const I = Icon as typeof InstagramIcon;
                return (
                  <a key={label as string} href={href as string} aria-label={label as string} className="grid h-10 w-10 place-items-center rounded-ctrl border border-white/20 transition-colors hover:bg-white hover:text-ink" target="_blank" rel="noopener">
                    <I className="h-[17px] w-[17px]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-1.5" aria-label="Accepted payments">
            {payments.map((p) => (
              <li key={p} className="rounded border border-white/15 px-2.5 py-1 text-white/75">{p}</li>
            ))}
          </ul>
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved. · <Link href="/privacy" className="hover:text-white">Privacy</Link> ·{" "}
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
