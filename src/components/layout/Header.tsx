"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Heart, MapPin, Menu, Phone, Search, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useHydrated } from "@/components/ui/motion";
import { megaMenu, primaryNav } from "@/lib/nav";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useCart, useWishlist } from "@/store";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const openCart = useCart((s) => s.open);
  const wishCount = useWishlist((s) => s.ids.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMegaOpen(false), setMobileOpen(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>

      {/* Announcement */}
      <div className="bg-espresso text-cream">
        <div className="container-site flex h-10 items-center justify-center gap-8 text-[0.8rem] md:justify-between">
          <p className="hidden items-center gap-2 text-cream/80 md:flex">
            <MapPin className="h-3.5 w-3.5" /> Showroom in Kathmandu · {site.hours}
          </p>
          <p className="text-center">
            Free delivery & assembly inside Kathmandu Valley <span className="mx-2 text-brass">✦</span>
            <span className="hidden sm:inline">Pay with eSewa, Khalti or Cash on Delivery</span>
          </p>
          <a href={site.phoneHref} className="hidden items-center gap-2 text-cream/80 hover:text-cream md:flex">
            <Phone className="h-3.5 w-3.5" /> {site.phone}
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500",
          scrolled || megaOpen ? "border-line bg-canvas/95 shadow-[0_8px_30px_-20px_rgb(30_26_22/0.4)] backdrop-blur-md" : "border-transparent bg-canvas",
        )}
        onMouseLeave={scheduleClose}
      >
        <div className={cn("container-site flex items-center gap-6 transition-[height] duration-500", scrolled ? "h-16" : "h-20")}>
          <button className="-ml-2 rounded-full p-2 lg:hidden" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>

          <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="ml-4 hidden flex-1 items-center gap-0.5 whitespace-nowrap lg:flex xl:ml-8">
            <button
              className={cn(
                "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors hover:bg-sand/70",
                megaOpen && "bg-sand/70",
              )}
              aria-expanded={megaOpen}
              aria-controls="mega-menu"
              onMouseEnter={openMega}
              onClick={() => setMegaOpen((v) => !v)}
            >
              Furniture <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", megaOpen && "rotate-180")} />
            </button>
            {primaryNav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onMouseEnter={scheduleClose}
                className={cn(
                  "rounded-full px-3 py-2 text-[0.92rem] font-medium transition-colors hover:bg-sand/70",
                  l.label === "Offers" && "text-rust",
                  (l.label === "Custom Made" || l.label === "Ready Stock") && "hidden xl:block",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <form action="/search" role="search" className="relative mr-2 hidden 2xl:block">
              <label htmlFor="q" className="sr-only">Search furniture</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="q"
                name="q"
                placeholder="Search sofas, beds, desks…"
                className="h-11 w-64 rounded-pill border border-line bg-white/60 pl-11 pr-4 text-sm placeholder:text-muted focus:w-80 focus:border-ink/40 focus:bg-white focus:outline-none transition-[width,background-color] duration-500"
              />
            </form>
            <Link href="/search" aria-label="Search" className="rounded-full p-2.5 hover:bg-sand/70 2xl:hidden">
              <Search className="h-5 w-5" />
            </Link>
            <Link href="/account" aria-label="Account" className="hidden rounded-full p-2.5 hover:bg-sand/70 sm:block">
              <User className="h-5 w-5" />
            </Link>
            <Link href="/wishlist" aria-label={`Wishlist${hydrated && wishCount ? `, ${wishCount} items` : ""}`} className="relative rounded-full p-2.5 hover:bg-sand/70">
              <Heart className="h-5 w-5" />
              {hydrated && wishCount > 0 && <Badge>{wishCount}</Badge>}
            </Link>
            <button onClick={openCart} aria-label={`Cart${hydrated && cartCount ? `, ${cartCount} items` : ""}`} className="relative rounded-full p-2.5 hover:bg-sand/70">
              <ShoppingBag className="h-5 w-5" />
              {hydrated && cartCount > 0 && <Badge>{cartCount}</Badge>}
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-canvas lg:block"
              onMouseEnter={openMega}
            >
              <div className="container-site grid grid-cols-12 gap-8 py-10">
                <div className="col-span-8 grid grid-cols-4 gap-8">
                  {megaMenu.map((col) => (
                    <div key={col.title}>
                      <p className="mb-4 text-sm font-medium text-muted">{col.title}</p>
                      <ul className="space-y-2.5">
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={() => setMegaOpen(false)} className="link-underline text-[0.95rem] text-ink-2 hover:text-ink">
                              {l.label}
                            </Link>
                            {l.note && <span className="ml-2 rounded-full bg-rust-soft px-2 py-0.5 text-[0.65rem] font-medium text-rust">{l.note}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link href="/custom" onClick={() => setMegaOpen(false)} className="group col-span-4 overflow-hidden rounded-card bg-sand">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src="/images/bedroom-calm.jpg" alt="" fill sizes="30vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <p className="serif-soft text-xl">Made to your measure</p>
                    <p className="mt-1 text-sm text-ink-2">Choose the size, wood and fabric. Crafted in 3–4 weeks.</p>
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.nav
              aria-label="Mobile"
              className="fixed inset-y-0 left-0 z-[61] flex w-[88%] max-w-sm flex-col overflow-y-auto bg-canvas"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
            >
              <div className="flex items-center justify-between border-b border-line p-5">
                <Logo />
                <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="rounded-full p-2 hover:bg-sand">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex-1 space-y-8 p-5">
                <ul className="space-y-1">
                  {primaryNav.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setMobileOpen(false)} className="serif-soft block py-2 text-2xl">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                {megaMenu.map((col) => (
                  <div key={col.title}>
                    <p className="mb-3 text-sm font-medium text-muted">{col.title}</p>
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                      {col.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} onClick={() => setMobileOpen(false)} className="text-[0.95rem] text-ink-2">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-line p-5 text-sm text-ink-2">
                <a href={site.phoneHref} className="flex items-center gap-2"><Phone className="h-4 w-4" /> {site.phone}</a>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {site.hours}</p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute right-0.5 top-0.5 grid h-[1.1rem] min-w-[1.1rem] place-items-center rounded-full bg-rust px-1 text-[0.65rem] font-semibold text-cream">
      {children}
    </span>
  );
}
