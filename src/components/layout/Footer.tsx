import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/Brand";
import { site } from "@/lib/site";

const cols = [
  {
    title: "Products",
    links: [
      ["Steel Daraz & Filing", "/steel-daraz"],
      ["Office Chairs", "/office-chairs"],
      ["Godrej Safes & Locks", "/godrej-safes"],
      ["Office Sofas & Tables", "/office-sofas"],
      ["Racks & Stationery", "/angle-racks"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Request Quotation", "/quote?type=business"],
      ["Repair & Maintenance", "/repair"],
      ["Custom Steel Daraz", "/custom"],
      ["Bulk & Office Orders", "/business"],
      ["Imadol Showroom", "/visit"],
    ],
  },
  {
    title: "Support",
    links: [
      ["My Account", "/account"],
      ["Track Order", "/track"],
      ["Delivery & Warranty", "/warranty"],
      ["FAQ", "/faq"],
      ["Contact Us", "/contact"],
    ],
  },
];

const socials = [
  { Icon: FacebookIcon, href: site.social.facebook, label: "Facebook" },
  { Icon: InstagramIcon, href: site.social.instagram, label: "Instagram" },
  { Icon: TikTokIcon, href: site.social.tiktok, label: "TikTok" },
];

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="bg-chrome text-white">
      <div className="container-site">
        <div className="grid gap-10 py-12 md:py-14 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-5 lg:pr-8">
            <Logo tone="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Steel furniture, office chairs, Godrej safes, padlocks, stationery, and on-site repair across Nepal.
            </p>

            <div className="mt-5 space-y-2 text-sm text-white/85">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-highlight" />
                <span>{site.address.street}, {site.address.country} · {site.hours}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                <a href={site.phoneHref} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-highlight" />
                  <span>{site.phone}</span>
                </a>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-highlight" />
                  <span>{site.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition-all duration-200 hover:border-white hover:bg-white hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* 3 Clean Balanced Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="mb-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
                  {c.title}
                </p>
                <ul className="space-y-2.5">
                  {c.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="link-underline text-sm text-white/85 transition-colors hover:text-white">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Quiet Single-Line Bottom Bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between lg:pr-16">
          <p>© <CopyrightYear /> {site.name} All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>VAT Billing · Bank Transfer · Digital Payments</span>
            <span className="hidden text-white/25 sm:inline">|</span>
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
