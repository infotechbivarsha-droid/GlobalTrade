"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Heart, MapPin, Menu, Package, Phone, Search, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/Brand";
import { HeaderSearch, type SearchData } from "@/components/layout/HeaderSearch";
import { useHydrated } from "@/components/ui/motion";
import { categoryNav, megaMenu } from "@/lib/nav";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useCart, useWishlist } from "@/store";

const socials = [
  { Icon: FacebookIcon, href: site.social.facebook, label: "Facebook" },
  { Icon: InstagramIcon, href: site.social.instagram, label: "Instagram" },
  { Icon: TikTokIcon, href: site.social.tiktok, label: "TikTok" },
];

/**
 * Refined 2-row storefront header:
 * - Row 0: Minimal 1-line announcement bar with Facebook/Instagram/TikTok + delivery + Track Order + Phone
 * - Row 1: True 3-column grid (Stacked Logo left · centered Live Search · balanced utility icons right)
 * - Row 2: "All Categories" 4-column mega menu + direct furniture category links
 */
export function Header({ searchData }: { searchData: SearchData }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"all" | string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const openCart = useCart((s) => s.open);
  const wishCount = useWishlist((s) => s.ids.length);

  const activeCategory =
    activeMenu && activeMenu !== "all" ? categoryNav.find((item) => item.href === activeMenu && item.menu) : undefined;
  const menuOpen = activeMenu === "all" || Boolean(activeCategory);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const openMenu = (key: "all" | string) => {
    cancelClose();
    setSearchOpen(false);
    setActiveMenu(key);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setActiveMenu(null), 140);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Row 0: Minimal 1-line announcement bar in #081424 — socials left · delivery centered · support right */}
      <div className="bg-chrome text-white">
        <div className="container-site flex h-10 items-center justify-center text-xs md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4">
          <div className="hidden items-center gap-3.5 justify-self-start md:flex" aria-label="Social media">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                className="text-white/80 transition-all duration-200 hover:-translate-y-0.5 hover:text-highlight"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>

          <p className="hidden justify-self-center text-center text-white/90 md:block">
            Free delivery &amp; assembly in Kathmandu Valley
            <span className="mx-2 hidden text-white/35 lg:inline">·</span>
            <span className="hidden text-white/75 lg:inline">eSewa, Khalti, COD &amp; 0% EMI</span>
          </p>

          <p className="text-center text-white/90 md:hidden">
            Free Kathmandu Valley delivery · eSewa, Khalti &amp; COD
          </p>

          <div className="hidden items-center gap-5 justify-self-end text-white/80 md:flex">
            <Link href="/track" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Package className="h-3.5 w-3.5 text-highlight" /> Track Order
            </Link>
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Phone className="h-3.5 w-3.5 text-highlight" /> {site.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky header — crisp white at top, smoothly turns Midnight Navy (#081424) when sticky activates */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-[background-color,color,box-shadow] duration-300",
          scrolled
            ? "bg-chrome text-white shadow-[0_14px_34px_-12px_rgb(3_10_20/0.65)]"
            : cn("bg-canvas text-ink", menuOpen ? "shadow-[0_8px_28px_-18px_rgb(8_20_36/0.35)]" : "border-b border-line"),
        )}
        onMouseLeave={scheduleClose}
      >
        {/* Row 1: True 3-column grid for mathematically centered live search */}
        <div className="container-site grid h-[4.5rem] grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-[1fr_minmax(0,34rem)_1fr] lg:gap-6">
          <div className="flex items-center gap-2">
            <button
              className={cn(
                "-ml-2 rounded-ctrl p-2 transition-colors lg:hidden",
                scrolled ? "text-white hover:bg-white/10" : "text-ink hover:bg-surface",
              )}
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
              <Logo tone={scrolled ? "light" : "dark"} />
            </Link>
          </div>

          <div className="hidden justify-center md:flex">
            <HeaderSearch
              data={searchData}
              variant={scrolled ? "dark" : "light"}
              open={searchOpen}
              onOpenChange={(next) => {
                setSearchOpen(next);
                if (next) setActiveMenu(null);
              }}
            />
          </div>

          <div className="flex items-center justify-end gap-1 sm:gap-1.5">
            <Link
              href="/search"
              aria-label="Search"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-ctrl transition-colors md:hidden",
                scrolled ? "text-white hover:bg-white/10" : "text-ink hover:bg-surface",
              )}
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </Link>

            <Link
              href="/visit"
              title="Imadol, Lalitpur Showroom"
              className={cn(
                "hidden h-10 items-center gap-1.5 rounded-ctrl px-3 text-sm font-medium transition-colors xl:inline-flex",
                scrolled ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-ink-2 hover:bg-surface hover:text-ink",
              )}
            >
              <MapPin className={cn("h-4 w-4 transition-colors", scrolled ? "text-highlight" : "text-ink")} strokeWidth={1.75} />
              <span>Showroom</span>
            </Link>

            <span className={cn("mx-1 hidden h-4 w-px transition-colors xl:block", scrolled ? "bg-white/15" : "bg-line")} aria-hidden />

            <Link
              href="/account"
              aria-label="Account"
              title="Account"
              className={cn(
                "hidden h-10 w-10 place-items-center rounded-ctrl transition-colors sm:grid",
                scrolled ? "text-white/90 hover:bg-white/10 hover:text-white" : "text-ink hover:bg-surface",
              )}
            >
              <User className="h-[19px] w-[19px]" strokeWidth={1.75} />
            </Link>

            <Link
              href="/wishlist"
              aria-label={`Wishlist${hydrated && wishCount ? `, ${wishCount} items` : ""}`}
              title="Wishlist"
              className={cn(
                "relative grid h-10 w-10 place-items-center rounded-ctrl transition-colors",
                scrolled ? "text-white/90 hover:bg-white/10 hover:text-white" : "text-ink hover:bg-surface",
              )}
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.75} />
              {hydrated && wishCount > 0 && <CountBadge dark={scrolled}>{wishCount}</CountBadge>}
            </Link>

            <button
              onClick={openCart}
              aria-label={`Cart${hydrated && cartCount ? `, ${cartCount} items` : ""}`}
              title="Shopping Cart"
              className={cn(
                "relative inline-flex h-10 items-center gap-2 rounded-ctrl px-3.5 text-sm font-medium transition-all duration-200",
                scrolled
                  ? "bg-white/10 text-white hover:bg-highlight hover:text-ink"
                  : "text-ink hover:bg-ink hover:text-white",
              )}
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
              <span className="hidden sm:inline">Cart</span>
              {hydrated && cartCount > 0 && (
                <span
                  className={cn(
                    "grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[0.7rem] font-semibold",
                    scrolled ? "bg-highlight text-ink" : "bg-accent text-white",
                  )}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Row 2: All Categories mega trigger + direct category links with contextual hover panels */}
        <div
          className={cn(
            "hidden border-t transition-colors duration-300 lg:block",
            scrolled ? "border-white/12 bg-chrome" : "border-line bg-canvas",
          )}
        >
          <div className="container-site flex h-11 items-center gap-1">
            <button
              className={cn(
                "mr-2 inline-flex items-center gap-1.5 rounded-ctrl px-3 py-1.5 text-sm font-medium transition-colors",
                scrolled
                  ? cn("text-white hover:bg-white/10", activeMenu === "all" && "bg-white/12")
                  : cn("text-ink hover:bg-surface", activeMenu === "all" && "bg-surface"),
              )}
              aria-expanded={activeMenu === "all"}
              aria-controls="nav-mega-panel"
              onMouseEnter={() => openMenu("all")}
              onClick={() => setActiveMenu((v) => (v === "all" ? null : "all"))}
            >
              All Categories <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", activeMenu === "all" && "rotate-180")} />
            </button>
            <span className={cn("mr-2 h-4 w-px transition-colors", scrolled ? "bg-white/15" : "bg-line")} aria-hidden />
            <nav aria-label="Furniture categories" className="no-scrollbar flex flex-1 items-center justify-between gap-1 overflow-x-auto">
              {categoryNav.map((l) => {
                const isActive = activeMenu === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onMouseEnter={() => (l.menu ? openMenu(l.href) : scheduleClose())}
                    onClick={() => setActiveMenu(null)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-ctrl px-2.5 py-1.5 text-[0.86rem] font-medium transition-colors after:absolute after:bottom-0.5 after:left-2.5 after:right-2.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:transition-transform after:duration-250 hover:after:scale-x-100",
                      scrolled
                        ? cn(
                            "after:bg-highlight hover:bg-white/10 hover:text-white",
                            l.accent ? "text-white" : "text-white/80",
                            isActive && "bg-white/12 text-white after:scale-x-100",
                          )
                        : cn(
                            "after:bg-ink hover:bg-surface hover:text-ink",
                            l.accent ? "text-ink" : "text-ink-2",
                            isActive && "bg-surface text-ink after:scale-x-100",
                          ),
                    )}
                  >
                    {l.accent && <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden />}
                    {l.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Unified Mega / Category Hover Panel */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="nav-mega-panel"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-canvas text-ink shadow-float lg:block"
              onMouseEnter={cancelClose}
            >
              {activeMenu === "all" ? (
                <div className="container-site grid grid-cols-12 gap-8 py-8">
                  <div className="col-span-8 grid grid-cols-4 gap-6">
                    {megaMenu.map((col) => (
                      <div key={col.title}>
                        <p className="mb-3 border-b border-line pb-2 text-xs font-bold uppercase tracking-[0.09em] text-ink">{col.title}</p>
                        <ul className="space-y-2">
                          {col.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} onClick={() => setActiveMenu(null)} className="link-underline text-sm text-ink-2 hover:text-ink">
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
                  <Link href="/custom" onClick={() => setActiveMenu(null)} className="group col-span-4 overflow-hidden rounded-card border border-line bg-band transition-shadow hover:shadow-card">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image src="/images/bedroom-calm.jpg" alt="" fill sizes="30vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-4">
                      <p className="display-heading text-lg font-medium">Custom Made to Measure</p>
                      <p className="mt-1 text-sm text-ink-2">Pick size, solid wood and upholstery. Crafted in 3–4 weeks.</p>
                    </div>
                  </Link>
                </div>
              ) : activeCategory?.menu ? (
                <div className="container-site grid grid-cols-12 gap-8 py-7">
                  <div
                    className={cn(
                      "col-span-8 grid gap-8",
                      activeCategory.menu.columns.length === 3
                        ? "grid-cols-3"
                        : activeCategory.menu.columns.length === 2
                          ? "grid-cols-2"
                          : "grid-cols-1",
                    )}
                  >
                    {activeCategory.menu.columns.map((col) => (
                      <div key={col.title}>
                        <p className="mb-3 border-b border-line pb-2 text-xs font-bold uppercase tracking-[0.09em] text-ink">{col.title}</p>
                        <ul className="space-y-2">
                          {col.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={() => setActiveMenu(null)}
                                className="link-underline text-sm text-ink-2 transition-colors hover:text-ink"
                              >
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

                  <Link
                    href={activeCategory.menu.feature.href}
                    onClick={() => setActiveMenu(null)}
                    className="group col-span-4 overflow-hidden rounded-card border border-line bg-band transition-all duration-300 hover:border-ink/20 hover:shadow-card"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={activeCategory.menu.feature.image}
                        alt=""
                        fill
                        sizes="30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="display-heading text-base font-medium text-ink">{activeCategory.menu.feature.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-2">{activeCategory.menu.feature.subtitle}</p>
                      <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                        {activeCategory.menu.feature.cta}{" "}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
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
                <HeaderSearch data={searchData} />
              </div>
              <div className="flex-1 space-y-6 p-4">
                <ul className="space-y-1">
                  {categoryNav.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 rounded-ctrl px-2 py-2 text-base font-medium text-ink hover:bg-surface"
                      >
                        {l.accent && <span className="h-1.5 w-1.5 rounded-full bg-highlight" />}
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3 border-t border-line bg-surface p-4 text-sm text-ink-2">
                <Link href="/visit" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 font-medium text-ink">
                  <MapPin className="h-4 w-4" /> Imadol Showroom · {site.hours}
                </Link>
                <a href={site.phoneHref} className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {site.phone}
                </a>
                <div className="flex items-center gap-3 pt-1">
                  {socials.map(({ Icon, href, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} className="grid h-8 w-8 place-items-center rounded-ctrl border border-line bg-canvas text-ink">
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function CountBadge({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[0.65rem] font-semibold",
        dark ? "bg-highlight text-ink" : "bg-accent text-white",
      )}
    >
      {children}
    </span>
  );
}
