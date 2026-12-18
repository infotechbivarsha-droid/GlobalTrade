"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Heart, MapPin, Menu, Package, Phone, Search, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { HeaderSearch, type SearchData } from "@/components/layout/HeaderSearch";
import { useHydrated } from "@/components/ui/motion";
import { topNav, type TopNavItem } from "@/lib/nav";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useCart, useWishlist } from "@/store";

/**
 * Refined 2-row storefront header:
 * - Row 0: Minimal 1-line announcement bar (delivery + Track Order + Phone — zero duplicates)
 * - Row 1: True 3-column grid (Logo left · perfectly centered Live Search · uniform utility actions right)
 * - Row 2: Curated 9-item category bar with per-category mega menus
 */
export function Header({ searchData }: { searchData: SearchData }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("living");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const openCart = useCart((s) => s.open);
  const wishCount = useWishlist((s) => s.ids.length);

  const activeItem: TopNavItem | undefined = topNav.find((n) => n.key === activeKey && n.mega);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveKey(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const openMenu = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setSearchOpen(false);
    setActiveKey(key);
  };
  const keepMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveKey(null), 150);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Row 0: Minimal 1-line announcement bar (no duplicates) */}
      <div className="bg-chrome text-white">
        <div className="container-site flex h-9 items-center justify-between gap-4 text-xs">
          <p className="mx-auto text-center text-white/90 md:mx-0 md:text-left">
            Free delivery &amp; assembly in Kathmandu Valley
            <span className="mx-2 text-white/35">·</span>
            <span className="hidden sm:inline text-white/75">eSewa, Khalti, COD &amp; 0% EMI</span>
          </p>
          <div className="hidden items-center gap-5 text-white/80 md:flex">
            <Link href="/track" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Package className="h-3.5 w-3.5 text-highlight" /> Track Order
            </Link>
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Phone className="h-3.5 w-3.5 text-highlight" /> {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-canvas transition-shadow duration-300",
          scrolled || activeItem ? "shadow-[0_8px_28px_-18px_rgb(8_20_36/0.35)]" : "border-b border-line",
        )}
        onMouseLeave={scheduleClose}
      >
        {/* Row 1: True 3-column grid for perfectly centered search */}
        <div className="container-site grid h-[4.25rem] grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-[1fr_minmax(0,34rem)_1fr] lg:gap-6">
          {/* Left: Mobile menu + Stacked Logo */}
          <div className="flex items-center gap-2">
            <button
              className="-ml-2 rounded-ctrl p-2 text-ink transition-colors hover:bg-surface lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
              <Logo />
            </Link>
          </div>

          {/* Center: Live Typeahead Search */}
          <div className="hidden justify-center md:flex">
            <HeaderSearch
              data={searchData}
              open={searchOpen}
              onOpenChange={(next) => {
                setSearchOpen(next);
                if (next) setActiveKey(null);
              }}
            />
          </div>

          {/* Right: Consistent, balanced utility actions */}
          <div className="flex items-center justify-end gap-1 sm:gap-1.5">
            <Link href="/search" aria-label="Search" className="grid h-10 w-10 place-items-center rounded-ctrl text-ink transition-colors hover:bg-surface md:hidden">
              <Search className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </Link>

            <Link
              href="/visit"
              title="Kathmandu Showroom"
              className="hidden h-10 items-center gap-1.5 rounded-ctrl px-3 text-sm font-medium text-ink-2 transition-colors hover:bg-surface hover:text-ink xl:inline-flex"
            >
              <MapPin className="h-4 w-4 text-ink" strokeWidth={1.75} />
              <span>Showroom</span>
            </Link>

            <span className="mx-1 hidden h-4 w-px bg-line xl:block" aria-hidden />

            <Link
              href="/account"
              aria-label="Account"
              title="Account"
              className="hidden h-10 w-10 place-items-center rounded-ctrl text-ink transition-colors hover:bg-surface sm:grid"
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </Link>

            <Link
              href="/wishlist"
              aria-label={`Wishlist${hydrated && wishCount ? `, ${wishCount} items` : ""}`}
              title="Wishlist"
              className="relative grid h-10 w-10 place-items-center rounded-ctrl text-ink transition-colors hover:bg-surface"
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.75} />
              {hydrated && wishCount > 0 && <CountBadge>{wishCount}</CountBadge>}
            </Link>

            <button
              onClick={openCart}
              aria-label={`Cart${hydrated && cartCount ? `, ${cartCount} items` : ""}`}
              title="Shopping Cart"
              className="relative inline-flex h-10 items-center gap-2 rounded-ctrl px-3 text-sm font-medium text-ink transition-all duration-200 hover:bg-ink hover:text-white"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
              <span className="hidden sm:inline">Cart</span>
              {hydrated && cartCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[0.7rem] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Row 2: Curated 9-item Category Navigation Bar */}
        <div className="hidden border-t border-line bg-canvas lg:block">
          <nav aria-label="Primary categories" className="container-site flex h-11 items-center justify-center gap-1 xl:gap-2">
            {topNav.map((item) => {
              const isOpen = activeKey === item.key && Boolean(item.mega);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-expanded={item.mega ? isOpen : undefined}
                  aria-controls={item.mega ? `mega-${item.key}` : undefined}
                  onMouseEnter={() => (item.mega ? openMenu(item.key) : scheduleClose())}
                  onFocus={() => (item.mega ? openMenu(item.key) : setActiveKey(null))}
                  onClick={() => setActiveKey(null)}
                  className={cn(
                    "relative inline-flex h-11 items-center gap-1.5 whitespace-nowrap px-3.5 text-[0.88rem] font-medium transition-colors after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-[2px] after:origin-left after:bg-ink after:transition-transform after:duration-250",
                    isOpen ? "text-ink after:scale-x-100" : "text-ink-2 after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                    item.highlight && "text-ink",
                  )}
                >
                  {item.highlight && <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden />}
                  <span>{item.label}</span>
                  {item.mega && (
                    <ChevronDown className={cn("h-3.5 w-3.5 text-muted transition-transform duration-200", isOpen && "rotate-180 text-ink")} />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Per-category Mega Menu */}
        <AnimatePresence>
          {activeItem?.mega && (
            <motion.div
              id={`mega-${activeItem.key}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-canvas shadow-float lg:block"
              onMouseEnter={keepMenu}
            >
              <div className="container-site grid grid-cols-12 gap-8 py-8">
                {/* Tailored Subcategory Columns */}
                <div
                  className={cn(
                    "col-span-7 grid gap-8",
                    activeItem.mega.columns.length === 1
                      ? "grid-cols-1"
                      : activeItem.mega.columns.length === 2
                        ? "grid-cols-2"
                        : "grid-cols-3",
                  )}
                >
                  {activeItem.mega.columns.map((col) => (
                    <div key={col.title}>
                      <p className="mb-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-muted">{col.title}</p>
                      <ul className="space-y-2.5">
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              onClick={() => setActiveKey(null)}
                              className="link-underline text-sm text-ink-2 transition-colors hover:text-ink"
                            >
                              {l.label}
                            </Link>
                            {l.badge && (
                              <span className="ml-2 rounded bg-accent-soft px-1.5 py-0.5 text-[0.68rem] font-semibold text-ink">
                                {l.badge}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Featured Room / Category Visual Card */}
                <div className="col-span-5">
                  <Link
                    href={activeItem.mega.featured.href}
                    onClick={() => setActiveKey(null)}
                    className="group grid overflow-hidden rounded-card border border-line bg-surface transition-all duration-300 hover:border-ink/25 hover:shadow-card sm:grid-cols-12"
                  >
                    <div className="relative min-h-[180px] overflow-hidden sm:col-span-6">
                      <Image
                        src={activeItem.mega.featured.image}
                        alt={activeItem.mega.featured.title}
                        fill
                        sizes="22vw"
                        className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-between p-5 sm:col-span-6">
                      <div>
                        <p className="display-heading text-base text-ink">{activeItem.mega.featured.title}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{activeItem.mega.featured.subtitle}</p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                        {activeItem.mega.featured.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Clean bottom strip inside mega menu */}
              <div className="border-t border-line bg-surface/70">
                <div className="container-site flex h-11 items-center justify-between text-xs">
                  <Link
                    href={activeItem.mega.footerLink.href}
                    onClick={() => setActiveKey(null)}
                    className="group inline-flex items-center gap-1.5 font-semibold text-ink hover:text-accent-mid"
                  >
                    {activeItem.mega.footerLink.label}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                  <p className="text-muted">
                    Need sizing help? Visit our Kathmandu showroom or call{" "}
                    <a href={site.phoneHref} className="font-medium text-ink hover:underline">
                      {site.phone}
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer with Category Accordions */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 z-[61] flex w-[88%] max-w-sm flex-col overflow-y-auto bg-canvas"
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
                <HeaderSearch data={searchData} />
              </div>

              <div className="flex-1 divide-y divide-line px-4">
                {topNav.map((item) => {
                  const expanded = mobileExpanded === item.key;
                  if (!item.mega) {
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 py-3.5 text-base font-medium text-ink"
                      >
                        {item.highlight && <span className="h-1.5 w-1.5 rounded-full bg-highlight" />}
                        {item.label}
                      </Link>
                    );
                  }
                  return (
                    <div key={item.key} className="py-1">
                      <button
                        onClick={() => setMobileExpanded(expanded ? null : item.key)}
                        aria-expanded={expanded}
                        className="flex w-full items-center justify-between py-3 text-base font-medium text-ink"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className={cn("h-4 w-4 text-muted transition-transform", expanded && "rotate-180 text-ink")} />
                      </button>
                      {expanded && (
                        <div className="space-y-4 pb-4 pl-2">
                          {item.mega.columns.map((col) => (
                            <div key={col.title}>
                              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-muted">{col.title}</p>
                              <ul className="space-y-2">
                                {col.links.map((l) => (
                                  <li key={l.href}>
                                    <Link
                                      href={l.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="text-sm text-ink-2 hover:text-ink"
                                    >
                                      {l.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5 border-t border-line bg-surface p-4 text-sm text-ink-2">
                <Link href="/visit" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 font-medium text-ink">
                  <MapPin className="h-4 w-4" /> Kathmandu Showroom · {site.hours}
                </Link>
                <a href={site.phoneHref} className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {site.phone}
                </a>
                <Link href="/track" onClick={() => setMobileOpen(false)} className="flex items-center gap-2">
                  <Package className="h-4 w-4" /> Track Order
                </Link>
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
    <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[0.65rem] font-semibold text-white">
      {children}
    </span>
  );
}
