"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Heart, MapPin, Menu, Package, Phone, Search, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useHydrated } from "@/components/ui/motion";
import { categoryNav, megaMenu } from "@/lib/nav";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useCart, useWishlist } from "@/store";

/**
 * Two-row storefront header (Wooden Street / HomeTown / Article / Jaya pattern):
 * Row 0: Slim dark utility strip (showroom, Valley delivery, phone, track order)
 * Row 1: Logo + wide always-visible search bar + Showroom / Account / Wishlist / Cart
 * Row 2: Dedicated category navigation bar + clean mega-menu
 */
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
    const onScroll = () => setScrolled(window.scrollY > 36);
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
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>

      {/* Utility bar */}
      <div className="bg-chrome text-white">
        <div className="container-site flex h-9 items-center justify-between gap-4 text-xs">
          <div className="hidden items-center gap-5 text-white/80 md:flex">
            <Link href="/visit" className="inline-flex items-center gap-1.5 hover:text-white">
              <MapPin className="h-3.5 w-3.5 text-highlight" /> Kathmandu Showroom · {site.hours}
            </Link>
            <Link href="/business" className="hover:text-white">Bulk &amp; Business Orders</Link>
          </div>
          <p className="mx-auto text-center text-white/95 md:mx-0">
            Free delivery &amp; assembly in Kathmandu Valley · eSewa, Khalti, COD &amp; 0% EMI
          </p>
          <div className="hidden items-center gap-5 text-white/80 lg:flex">
            <Link href="/track" className="inline-flex items-center gap-1.5 hover:text-white">
              <Package className="h-3.5 w-3.5" /> Track Order
            </Link>
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" /> {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-canvas transition-shadow duration-300",
          scrolled || megaOpen ? "shadow-[0_6px_24px_-16px_rgb(20_18_16/0.35)]" : "border-b border-line",
        )}
        onMouseLeave={scheduleClose}
      >
        {/* Row 1: Logo + Wide Search + Utility actions */}
        <div className="container-site flex h-[4.25rem] items-center gap-4 lg:gap-8">
          <button className="-ml-2 rounded-ctrl p-2 lg:hidden" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
            <Logo />
          </Link>

          {/* Prominent search bar — always visible on desktop (key pattern in 11/15 favorite sites) */}
          <form action="/search" role="search" className="relative mx-auto hidden max-w-xl flex-1 md:block">
            <label htmlFor="site-search" className="sr-only">Search furniture</label>
            <input
              id="site-search"
              name="q"
              placeholder="Search sofas, beds, dining tables, office chairs…"
              className="h-10 w-full rounded-ctrl border border-line bg-surface pl-4 pr-11 text-sm text-ink placeholder:text-muted transition-colors focus:border-ink/40 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-ctrl text-ink-2 transition-colors hover:bg-ink hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Right actions */}
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link href="/search" aria-label="Search" className="rounded-ctrl p-2 hover:bg-surface md:hidden">
              <Search className="h-5 w-5" />
            </Link>
            <Link
              href="/visit"
              className="hidden items-center gap-1.5 rounded-ctrl px-2.5 py-2 text-sm text-ink-2 transition-colors hover:bg-surface hover:text-ink xl:inline-flex"
            >
              <MapPin className="h-4 w-4 text-accent" /> Showroom
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="hidden items-center gap-1.5 rounded-ctrl px-2.5 py-2 text-sm text-ink-2 transition-colors hover:bg-surface hover:text-ink sm:inline-flex"
            >
              <User className="h-4 w-4" /> <span className="hidden xl:inline">Account</span>
            </Link>
            <Link
              href="/wishlist"
              aria-label={`Wishlist${hydrated && wishCount ? `, ${wishCount} items` : ""}`}
              className="relative rounded-ctrl p-2 text-ink-2 transition-colors hover:bg-surface hover:text-ink"
            >
              <Heart className="h-[19px] w-[19px]" />
              {hydrated && wishCount > 0 && <CountBadge>{wishCount}</CountBadge>}
            </Link>
            <button
              onClick={openCart}
              aria-label={`Cart${hydrated && cartCount ? `, ${cartCount} items` : ""}`}
              className="relative inline-flex items-center gap-2 rounded-ctrl border border-line bg-surface px-3 py-2 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline">Cart</span>
              {hydrated && cartCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[0.7rem] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Row 2: Dedicated category nav bar */}
        <div className="hidden border-t border-line bg-canvas lg:block">
          <div className="container-site flex h-11 items-center gap-1">
            <button
              className={cn(
                "mr-2 inline-flex items-center gap-1.5 rounded-ctrl px-3 py-1.5 text-sm font-medium transition-colors hover:bg-surface",
                megaOpen && "bg-surface text-accent",
              )}
              aria-expanded={megaOpen}
              aria-controls="mega-menu"
              onMouseEnter={openMega}
              onClick={() => setMegaOpen((v) => !v)}
            >
              All Categories <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", megaOpen && "rotate-180")} />
            </button>
            <span className="mr-2 h-4 w-px bg-line" aria-hidden />
            <nav aria-label="Furniture categories" className="no-scrollbar flex flex-1 items-center justify-between gap-1 overflow-x-auto">
              {categoryNav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onMouseEnter={scheduleClose}
                  className={cn(
                    "relative whitespace-nowrap rounded-ctrl px-2.5 py-1.5 text-[0.86rem] font-medium transition-colors after:absolute after:bottom-0.5 after:left-2.5 after:right-2.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-250 hover:bg-surface hover:after:scale-x-100",
                    l.accent ? "text-accent-mid after:bg-accent-mid" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-canvas shadow-float lg:block"
              onMouseEnter={openMega}
            >
              <div className="container-site grid grid-cols-12 gap-8 py-8">
                <div className="col-span-8 grid grid-cols-4 gap-6">
                  {megaMenu.map((col) => (
                    <div key={col.title}>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-muted">{col.title}</p>
                      <ul className="space-y-2">
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={() => setMegaOpen(false)} className="link-underline text-sm text-ink-2 hover:text-ink">
                              {l.label}
                            </Link>
                            {l.note && (
                              <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-[0.68rem] font-medium text-accent">{l.note}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link href="/custom" onClick={() => setMegaOpen(false)} className="group col-span-4 overflow-hidden rounded-card border border-line bg-band">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src="/images/bedroom-calm.jpg" alt="" fill sizes="30vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <p className="display-heading text-lg font-medium">Custom Made to Measure</p>
                    <p className="mt-1 text-sm text-ink-2">Pick size, solid wood and upholstery. Crafted in 3–4 weeks.</p>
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
            <motion.div className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-xs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.nav
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 z-[61] flex w-[86%] max-w-sm flex-col overflow-y-auto bg-canvas"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
            >
              <div className="flex items-center justify-between border-b border-line p-4">
                <Logo />
                <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="rounded-ctrl p-2 hover:bg-surface">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="border-b border-line p-4">
                <form action="/search" role="search" className="relative">
                  <input name="q" placeholder="Search furniture…" className="h-10 w-full rounded-ctrl border border-line bg-surface pl-3.5 pr-10 text-sm" />
                  <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                </form>
              </div>
              <div className="flex-1 space-y-6 p-4">
                <ul className="space-y-1">
                  {categoryNav.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={() => setMobileOpen(false)} className={cn("block rounded-ctrl px-2 py-2 text-base font-medium hover:bg-surface", l.accent && "text-accent")}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2 border-t border-line p-4 text-sm text-ink-2">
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

function CountBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[0.65rem] font-semibold text-white">
      {children}
    </span>
  );
}
