import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo, LogoMark } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/Brand";
import { site } from "@/lib/site";

const cols = [
  {
    title: "Shop",
    links: [
      ["Sofas", "/sofas"],
      ["Beds", "/beds"],
      ["Dining", "/dining"],
      ["Chairs", "/chairs"],
      ["Wardrobes", "/wardrobes"],
      ["Office", "/office-chairs"],
      ["Outdoor", "/outdoor"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Custom-made furniture", "/custom"],
      ["For Business & Projects", "/business"],
      ["Book a showroom visit", "/visit"],
      ["Interior consultation", "/consultation"],
      ["EMI & financing", "/emi"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Track your order", "/track"],
      ["Delivery & assembly", "/delivery"],
      ["Returns & warranty", "/warranty"],
      ["Care guides", "/care"],
      ["FAQ", "/faq"],
      ["Contact us", "/contact"],
    ],
  },
];

const payments = ["eSewa", "Khalti", "ConnectIPS", "Fonepay", "Cash on Delivery", "Visa / Mastercard"];

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      {/* Oversized tikijhyal mark as a quiet watermark */}
      <LogoMark mark="window" className="pointer-events-none absolute -right-24 -top-10 h-[34rem] w-[34rem] text-cream/[0.035]" />

      <div className="container-site relative">
        {/* Newsletter */}
        <div className="grid gap-8 border-b border-cream/10 py-16 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow mb-4 text-brass">The GTC Letter</p>
            <h2 className="serif-soft max-w-md text-h2">New arrivals and private offers, once a month.</h2>
          </div>
          <form className="flex w-full max-w-lg gap-2 md:ml-auto" action="/api/newsletter" method="post">
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input
              id="nl-email"
              type="email"
              required
              placeholder="Your email address"
              className="h-14 flex-1 rounded-pill border border-cream/20 bg-transparent px-6 text-cream placeholder:text-cream/50 focus:border-cream/60 focus:outline-none"
            />
            <button className="grid h-14 w-14 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-brass" aria-label="Subscribe">
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>

        <div className="grid gap-12 py-16 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Logo tone="light" />
            <p className="max-w-sm text-cream/70">{site.tagline} Imported collections, custom-made pieces and honest service since day one.</p>
            <ul className="space-y-3 text-sm text-cream/80">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> {site.address.street}</li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> {site.hours}</li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> <a href={site.phoneHref} className="hover:text-cream">{site.phone}</a></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" /> <a href={`mailto:${site.email}`} className="hover:text-cream">{site.email}</a></li>
            </ul>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title} className="lg:col-span-2 lg:col-start-auto">
              <p className="eyebrow mb-5 text-cream/50">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="link-underline text-[0.95rem] text-cream/80 hover:text-cream">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="lg:col-span-2">
            <p className="eyebrow mb-5 text-cream/50">Follow</p>
            <div className="flex gap-2">
              {[
                [InstagramIcon, site.social.instagram, "Instagram"],
                [FacebookIcon, site.social.facebook, "Facebook"],
                [TikTokIcon, site.social.tiktok, "TikTok"],
              ].map(([Icon, href, label]) => {
                const I = Icon as typeof InstagramIcon;
                return (
                  <a key={label as string} href={href as string} aria-label={label as string} className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream hover:text-ink" target="_blank" rel="noopener">
                    <I className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-cream/10 py-8 text-sm text-cream/60 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Accepted payments">
            {payments.map((p) => (
              <li key={p} className="rounded-md border border-cream/15 px-2.5 py-1 text-xs text-cream/75">{p}</li>
            ))}
          </ul>
          <p>© <CopyrightYear /> {site.name}. All rights reserved. · <Link href="/privacy" className="hover:text-cream">Privacy</Link> · <Link href="/terms" className="hover:text-cream">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}
