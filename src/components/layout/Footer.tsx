import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/Brand";
import { site } from "@/lib/site";

const cols = [
  {
    title: "Products",
    links: [
      ["Steel Daraz & Almirahs", "/steel-daraz"],
      ["Office Chairs (NP / IN / CN)", "/office-chairs"],
      ["Filing Cabinets & Lockers", "/filing-cabinets"],
      ["Godrej & KKS Safes", "/godrej-safes"],
      ["Slotted Angle Racks", "/angle-racks"],
      ["Office Sofas & Tables", "/office-sofas"],
      ["Padlocks & Stationery", "/padlocks"],
    ],
  },
  {
    title: "Services & Bulk",
    links: [
      ["Repair & Maintenance", "/repair"],
      ["Custom Steel Daraz", "/custom"],
      ["Office & Bulk Orders", "/business"],
      ["Ask for a Quote", "/quote?type=business"],
      ["Visit Imadol Showroom", "/visit"],
      ["Our Projects", "/projects"],
    ],
  },
  {
    title: "Account & Help",
    links: [
      ["Sign In", "/login"],
      ["Create Account", "/register"],
      ["My Account & Quotes", "/account"],
      ["Track My Order", "/track"],
      ["Delivery & Warranty", "/warranty"],
      ["Help & Contact", "/contact"],
    ],
  },
];

const payments = ["VAT Invoice / Cheque", "Bank Transfer", "ConnectIPS", "eSewa", "Khalti", "Fonepay", "Cash on Delivery"];

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="bg-chrome text-white">
      <div className="container-site">
        <div className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <Logo tone="light" />
            <p className="max-w-sm text-sm text-white/85">
              Authorized dealer for Godrej Safes, Chandi Steel, KKS, and NCE chairs across Nepal — steel daraz, office chairs, sofas, padlocks, stationery, and on-site repair.
            </p>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-highlight" /> {site.address.street}, {site.address.country}</li>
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
                    <Link href={href} className="link-underline text-sm text-white/85 hover:text-white">{label}</Link>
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

        <div className="flex flex-col gap-4 border-t border-white/15 py-6 text-xs text-white/80 md:flex-row md:items-center md:justify-between lg:pr-16">
          <ul className="flex flex-wrap gap-1.5" aria-label="Accepted payments">
            {payments.map((p) => (
              <li key={p} className="rounded border border-white/20 px-2.5 py-1 text-white/85">{p}</li>
            ))}
          </ul>
          <p>
            © <CopyrightYear /> {site.name} All rights reserved. · <Link href="/privacy" className="hover:text-white">Privacy</Link> ·{" "}
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
