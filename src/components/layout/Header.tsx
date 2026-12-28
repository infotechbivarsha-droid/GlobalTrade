"use client";

import {
  ArrowLeft,
  Building2,
  CalendarDays,
  ChevronDown,
  FileText,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Package,
  Phone,
  Search,
  Shield,
  ShoppingBag,
  Truck,
  User,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/Brand";
import { HeaderSearch, type SearchData } from "@/components/layout/HeaderSearch";
import { useHydrated } from "@/components/ui/motion";
import { categoryNav, megaMenu } from "@/lib/nav";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useAuth, useCart, useToast, useWishlist } from "@/store";

const socials = [
  { Icon: FacebookIcon, href: site.social.facebook, label: "Facebook" },
  { Icon: InstagramIcon, href: site.social.instagram, label: "Instagram" },
  { Icon: TikTokIcon, href: site.social.tiktok, label: "TikTok" },
];

/** Conversion funnel routes that use the focused slim 1-row (68px) navbar */
const COMPACT_HEADER_ROUTES = ["/quote", "/checkout", "/order-success"];

/**
 * Clean 2-row storefront header:
 * - Row 0: Minimal 1-line top bar (Socials left · B2B tagline centered · Showroom + Phone right)
 * - Row 1: Logo · Pure-white Live Search · Sign In · Wishlist · Cart · Request for Quotation
 * - Row 2: Localized, compact, text-only dropdown lists anchored beneath each hovered menu item (no full-page mega banners or promo images)
 */
export function Header({ searchData }: { searchData: SearchData }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"all" | "account" | string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const openCart = useCart((s) => s.open);
  const wishCount = useWishlist((s) => s.ids.length);
  const authUser = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const showToast = useToast((s) => s.show);
  const isStaff = authUser?.role === "admin" || authUser?.role === "staff";
  const isCompact = COMPACT_HEADER_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
  const isDarkBar = !isCompact && scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setActiveMenu((cur) => (cur === "account" ? null : cur));
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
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
    closeTimer.current = setTimeout(() => setActiveMenu(null), 130);
  };

  const nextParam =
    pathname && pathname !== "/" && !pathname.startsWith("/login") && !pathname.startsWith("/register") && !pathname.startsWith("/forgot-password")
      ? `?next=${encodeURIComponent(pathname)}`
      : "";
  const accountHref = hydrated && authUser ? (isStaff ? "/admin" : "/account") : `/login${nextParam}`;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Row 0: Clean 1-line announcement bar (browsing pages only) */}
      {!isCompact && (
        <div className="bg-chrome text-white">
          <div className="container-site flex h-[38px] items-center justify-center text-xs md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4">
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

            <p className="hidden justify-self-center whitespace-nowrap text-center text-white/90 md:block">
              Office Steel Furniture, Chairs &amp; Godrej Safes
              <span className="mx-2 hidden text-white/35 lg:inline">·</span>
              <span className="hidden text-white/75 lg:inline">VAT Bill &amp; Kathmandu Valley Delivery</span>
            </p>

            <p className="text-center text-white/90 md:hidden">
              Steel Furniture, Office Chairs &amp; Godrej Safes
            </p>

            <div className="hidden items-center gap-3.5 justify-self-end whitespace-nowrap text-white/85 md:flex">
              <Link href="/visit" className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-highlight" /> Imadol
              </Link>
              <span className="h-3 w-px bg-white/20" aria-hidden />
              <a href={site.phoneHref} className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white">
                <Phone className="h-3.5 w-3.5 shrink-0 text-highlight" /> {site.phone}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main sticky header — full browsing bar turns Deep Navy on scroll; task pages stay a calm slim white row */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-[background-color,color,box-shadow] duration-300",
          isDarkBar
            ? "bg-chrome text-white shadow-[0_14px_34px_-12px_rgb(3_10_20/0.65)]"
            : cn("border-b border-line bg-canvas text-ink", scrolled && "shadow-xs"),
        )}
        onMouseLeave={scheduleClose}
      >
        {/* Row 1: Logo · Search (or slim task links) · Account · Saved · Cart · Request for Quotation */}
        <div
          className={cn(
            "container-site grid h-[68px] grid-cols-[auto_1fr_auto] items-center gap-3 lg:gap-4 xl:gap-5",
            !isCompact && "lg:grid-cols-[auto_minmax(0,26rem)_auto] xl:grid-cols-[1fr_minmax(0,28rem)_1fr]",
          )}
        >
          <div className="flex items-center gap-2">
            <button
              className={cn(
                "-ml-2 rounded-ctrl p-2 transition-colors lg:hidden",
                isDarkBar ? "text-white hover:bg-white/10" : "text-ink hover:bg-neutral-100",
              )}
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
              <Logo tone={isDarkBar ? "light" : "dark"} />
            </Link>
          </div>

          {isCompact ? (
            <nav aria-label="Funnel navigation" className="hidden items-center justify-center gap-6 text-sm md:flex">
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-ink-2 transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4 text-accent" />
                <span>Back to Shop</span>
              </Link>
              <span className="h-3.5 w-px bg-line" aria-hidden />
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                <Phone className="h-3.5 w-3.5 text-accent" />
                <span>Need help? {site.phone}</span>
              </a>
            </nav>
          ) : (
            <div className="hidden justify-center md:flex">
              <HeaderSearch
                data={searchData}
                variant={isDarkBar ? "dark" : "light"}
                open={searchOpen}
                onOpenChange={(next) => {
                  setSearchOpen(next);
                  if (next) setActiveMenu(null);
                }}
              />
            </div>
          )}

          <div className="flex items-center justify-end gap-1 sm:gap-1.5">
            {!isCompact && (
              <Link
                href="/search"
                aria-label="Search"
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-ctrl transition-colors md:hidden",
                  isDarkBar ? "text-white hover:bg-white/10" : "text-ink hover:bg-neutral-100",
                )}
              >
                <Search className="h-[19px] w-[19px]" strokeWidth={1.75} />
              </Link>
            )}

            {/* Account Dropdown (Guest · Customer/B2B · GTC Staff) */}
            <div
              ref={accountRef}
              className="relative hidden sm:block"
              onMouseEnter={() => openMenu("account")}
              onMouseLeave={scheduleClose}
            >
              <Link
                href={accountHref}
                aria-expanded={activeMenu === "account"}
                aria-haspopup="menu"
                aria-label={hydrated && authUser ? (isStaff ? "Admin Panel" : "My Account") : "Account & Sign In"}
                onClick={() => setActiveMenu(null)}
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-ctrl px-2.5 text-sm font-medium transition-colors",
                  hydrated && isStaff
                    ? "bg-highlight text-ink hover:bg-[#d7b46e]"
                    : isDarkBar
                      ? cn("text-white/90 hover:bg-white/10 hover:text-white", activeMenu === "account" && "bg-white/12 text-white")
                      : cn("text-ink hover:bg-neutral-100", activeMenu === "account" && "bg-neutral-100"),
                )}
              >
                {hydrated && isStaff ? (
                  <>
                    <Shield className="h-4 w-4" strokeWidth={1.8} />
                    <span className="hidden xl:inline">Admin</span>
                  </>
                ) : (
                  <>
                    <User className="h-[19px] w-[19px]" strokeWidth={1.75} />
                    <span className="hidden xl:inline">
                      {hydrated && authUser ? authUser.name.split(" ")[0] : "Account"}
                    </span>
                  </>
                )}
                <ChevronDown
                  className={cn(
                    "hidden h-3.5 w-3.5 opacity-75 transition-transform duration-200 xl:inline",
                    activeMenu === "account" && "rotate-180",
                  )}
                />
              </Link>

              {activeMenu === "account" && (
                <div
                  role="menu"
                  onMouseEnter={cancelClose}
                  className="animate-dropdown absolute right-0 top-[calc(100%+6px)] z-50 w-64 rounded-card border border-line bg-canvas p-2 text-ink shadow-float"
                >
                    {hydrated && authUser ? (
                      <>
                        {/* Signed-in identity summary */}
                        <div className="border-b border-line px-3 py-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-xs font-semibold text-ink">{authUser.name}</p>
                            {isStaff && (
                              <span className="shrink-0 rounded bg-highlight/90 px-1.5 py-0.5 text-[10px] font-bold text-ink">
                                Staff
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-[11px] text-muted">
                            {authUser.companyName ?? authUser.email}
                          </p>
                        </div>

                        {/* Signed-in navigation options */}
                        <ul className="py-1.5 text-[13px]">
                          {isStaff && (
                            <li>
                              <Link
                                href="/admin"
                                role="menuitem"
                                onClick={() => setActiveMenu(null)}
                                className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 font-semibold text-ink transition-colors hover:bg-neutral-100"
                              >
                                <LayoutDashboard className="h-4 w-4 text-accent" />
                                <span>Admin Panel</span>
                              </Link>
                            </li>
                          )}
                          <li>
                            <Link
                              href="/account?tab=quotes"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <FileText className="h-4 w-4 text-muted" />
                              <span>My Quotes</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/account?tab=orders"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <Package className="h-4 w-4 text-muted" />
                              <span>My Orders</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/account?tab=repairs"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <Wrench className="h-4 w-4 text-muted" />
                              <span>Repair Requests</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/account?tab=visits"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <CalendarDays className="h-4 w-4 text-muted" />
                              <span>Showroom Visits</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/account?tab=profile"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <Building2 className="h-4 w-4 text-muted" />
                              <span>My Profile &amp; PAN</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/wishlist"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center justify-between rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <Heart className="h-4 w-4 text-muted" />
                                <span>Saved Items</span>
                              </span>
                              {wishCount > 0 && (
                                <span className="text-[11px] font-medium tabular-nums text-muted">{wishCount}</span>
                              )}
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/track"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <Truck className="h-4 w-4 text-muted" />
                              <span>Track My Order</span>
                            </Link>
                          </li>
                        </ul>

                        <div className="border-t border-line pt-1.5">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              logout();
                              setActiveMenu(null);
                              showToast("Signed out cleanly");
                              if (pathname.startsWith("/account") || pathname.startsWith("/admin")) {
                                router.push("/");
                              }
                            }}
                            className="flex w-full items-center gap-2.5 rounded-ctrl px-3 py-2 text-left text-[13px] font-medium text-ink-2 transition-colors hover:bg-red-50 hover:text-red-700"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Guest primary actions */}
                        <div className="space-y-2 border-b border-line p-2 pb-3">
                          <Link
                            href={`/login${nextParam}`}
                            role="menuitem"
                            onClick={() => setActiveMenu(null)}
                            className="inline-flex h-9 w-full items-center justify-center rounded-ctrl bg-cta text-xs font-semibold text-white transition-colors hover:bg-cta-hover"
                          >
                            Sign In
                          </Link>
                          <Link
                            href={`/register${nextParam}`}
                            role="menuitem"
                            onClick={() => setActiveMenu(null)}
                            className="inline-flex h-9 w-full items-center justify-center rounded-ctrl border border-line bg-surface text-xs font-semibold text-ink transition-colors hover:border-ink/30"
                          >
                            Create Account
                          </Link>
                        </div>

                        {/* Quick links */}
                        <ul className="py-1.5 text-[13px]">
                          <li>
                            <Link
                              href="/quote?type=business"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <FileText className="h-4 w-4 text-muted" />
                              <span>Ask for a Quote</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/track"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <Truck className="h-4 w-4 text-muted" />
                              <span>Track My Order</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/repair"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <Wrench className="h-4 w-4 text-muted" />
                              <span>Book a Repair</span>
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/wishlist"
                              role="menuitem"
                              onClick={() => setActiveMenu(null)}
                              className="flex items-center justify-between rounded-ctrl px-3 py-2 text-ink-2 transition-colors hover:bg-neutral-100 hover:text-ink"
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <Heart className="h-4 w-4 text-muted" />
                                <span>Saved Items</span>
                              </span>
                              {wishCount > 0 && (
                                <span className="text-[11px] font-medium tabular-nums text-muted">{wishCount}</span>
                              )}
                            </Link>
                          </li>
                        </ul>

                        <div className="border-t border-line pt-1.5">
                          <Link
                            href="/admin/login"
                            role="menuitem"
                            onClick={() => setActiveMenu(null)}
                            className="flex items-center gap-2.5 rounded-ctrl px-3 py-2 text-xs font-medium text-muted transition-colors hover:bg-neutral-100 hover:text-ink"
                          >
                            <Shield className="h-3.5 w-3.5" />
                            <span>Staff Login</span>
                          </Link>
                        </div>
                      </>
                    )}
                </div>
              )}
            </div>

            <Link
              href="/wishlist"
              aria-label={`Saved items${hydrated && wishCount ? `, ${wishCount} items` : ""}`}
              title="Saved Items"
              className={cn(
                "relative grid h-10 w-9 shrink-0 place-items-center rounded-ctrl transition-colors",
                isDarkBar ? "text-white/90 hover:bg-white/10 hover:text-white" : "text-ink hover:bg-neutral-100",
              )}
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.75} />
              {hydrated && wishCount > 0 && <CountBadge dark={isDarkBar}>{wishCount}</CountBadge>}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Cart${hydrated && cartCount ? `, ${cartCount} items` : ""}`}
              title="Cart & Multi-Item Quote Bag"
              className={cn(
                "relative grid h-10 w-9 shrink-0 place-items-center rounded-ctrl transition-colors",
                isDarkBar ? "text-white/90 hover:bg-white/10 hover:text-white" : "text-ink hover:bg-neutral-100",
              )}
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.75} />
              {hydrated && cartCount > 0 && <CountBadge dark={isDarkBar}>{cartCount}</CountBadge>}
            </button>

            {!isCompact && (
              <Link
                href="/quote?type=business"
                title="Request for Quotation (B2B & Bulk)"
                className={cn(
                  "ml-0.5 inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-ctrl px-3 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 xl:px-3.5 xl:text-sm",
                  isDarkBar
                    ? "bg-highlight text-white hover:bg-[#b89249]"
                    : "bg-cta text-white hover:bg-cta-hover hover:shadow-[0_10px_20px_-10px_rgb(15_35_64/0.6)]",
                )}
              >
                <FileText className={cn("h-4 w-4 shrink-0", isDarkBar ? "text-white" : "text-highlight")} strokeWidth={1.9} />
                <span className="hidden sm:inline">Request for Quotation</span>
                <span className="sm:hidden">Quote</span>
              </Link>
            )}
          </div>
        </div>

        {/* Row 2: Compact anchored dropdowns beneath each hovered item (browsing pages only) */}
        {!isCompact && (
        <div
          className={cn(
            "hidden border-t transition-colors duration-300 lg:block",
            isDarkBar ? "border-white/12 bg-chrome" : "border-line bg-canvas",
          )}
        >
          <div className="container-site flex h-[42px] items-center gap-1">
            {/* Anchored All Categories Trigger + Compact Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenu("all")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                className={cn(
                  "mr-1.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-ctrl px-2.5 py-1.5 text-[0.875rem] font-medium transition-colors",
                  scrolled
                    ? cn("text-white hover:bg-white/10", activeMenu === "all" && "bg-white/12")
                    : cn("text-ink hover:bg-neutral-100", activeMenu === "all" && "bg-surface"),
                )}
                aria-expanded={activeMenu === "all"}
                onClick={() => setActiveMenu((v) => (v === "all" ? null : "all"))}
              >
                All Categories <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", activeMenu === "all" && "rotate-180")} />
              </button>

              {activeMenu === "all" && (
                <div
                  onMouseEnter={cancelClose}
                  className="animate-dropdown absolute left-0 top-[calc(100%+4px)] z-50 w-[560px] rounded-card border border-line bg-canvas p-5 text-ink shadow-float"
                >
                  <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                    {megaMenu.map((col) => (
                      <div key={col.title}>
                        <p className="mb-2 border-b border-line pb-1.5 text-[11px] font-bold uppercase tracking-[0.07em] text-ink">
                          {col.title}
                        </p>
                        <ul className="space-y-1.5">
                          {col.links.map((l) => (
                            <li key={`${l.href}-${l.label}`}>
                              <Link
                                href={l.href}
                                onClick={() => setActiveMenu(null)}
                                className="inline-flex items-center gap-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink"
                              >
                                <span>{l.label}</span>
                                {l.note && (
                                  <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                                    {l.note}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <span className={cn("mr-1.5 h-4 w-px shrink-0 transition-colors", scrolled ? "bg-white/15" : "bg-line")} aria-hidden />

            {/* Direct Category Links with Compact Anchored Text-Only Dropdowns */}
            <nav aria-label="B2B categories" className="flex flex-1 items-center justify-between gap-0.5">
              {categoryNav.map((l, idx) => {
                const isActive = activeMenu === l.href;
                const alignRight = idx >= 4;
                return (
                  <div
                    key={l.href}
                    className="relative"
                    onMouseEnter={() => (l.menu ? openMenu(l.href) : scheduleClose())}
                    onMouseLeave={scheduleClose}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setActiveMenu(null)}
                      className={cn(
                        "relative inline-flex items-center gap-1 whitespace-nowrap rounded-ctrl px-1.5 py-1.5 text-[0.8125rem] font-medium transition-colors after:absolute after:bottom-0.5 after:left-1.5 after:right-1.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:transition-transform after:duration-250 hover:after:scale-x-100 xl:px-2 xl:text-[0.875rem] xl:after:left-2 xl:after:right-2",
                        scrolled
                          ? cn(
                              "after:bg-highlight hover:bg-white/10 hover:text-white",
                              l.accent ? "text-white" : "text-white/80",
                              isActive && "bg-white/12 text-white after:scale-x-100",
                            )
                          : cn(
                              "after:bg-ink hover:bg-neutral-100 hover:text-ink",
                              l.accent ? "text-ink" : "text-ink-2",
                              isActive && "bg-surface text-ink after:scale-x-100",
                            ),
                      )}
                    >
                      {l.accent && <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden />}
                      {l.label}
                    </Link>

                    {isActive && l.menu && (
                      <div
                        onMouseEnter={cancelClose}
                        className={cn(
                          "animate-dropdown absolute top-[calc(100%+4px)] z-50 rounded-card border border-line bg-canvas p-5 text-ink shadow-float",
                          l.menu.columns.length > 1 ? "w-[440px]" : "w-[240px]",
                          alignRight ? "right-0" : "left-0",
                        )}
                      >
                        <div
                          className={cn(
                            "grid gap-6",
                            l.menu.columns.length > 1 ? "grid-cols-2" : "grid-cols-1",
                          )}
                        >
                          {l.menu.columns.map((col) => (
                            <div key={col.title}>
                              <p className="mb-2 border-b border-line pb-1.5 text-[11px] font-bold uppercase tracking-[0.07em] text-ink">
                                {col.title}
                              </p>
                              <ul className="space-y-1.5">
                                {col.links.map((item) => (
                                  <li key={`${item.href}-${item.label}`}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setActiveMenu(null)}
                                      className="inline-flex items-center gap-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink"
                                    >
                                      <span>{item.label}</span>
                                      {item.note && (
                                        <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                                          {item.note}
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>
        )}
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            className="animate-fade-in fixed inset-0 z-[60] bg-ink/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <nav
            aria-label="Mobile navigation"
            className="animate-drawer-left fixed inset-y-0 left-0 z-[61] flex w-[86%] max-w-sm flex-col overflow-y-auto bg-canvas"
          >
              <div className="flex items-center justify-between border-b border-line p-4">
                <Logo />
                <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="rounded-ctrl p-2 hover:bg-neutral-100">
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
                        className="flex items-center gap-2 rounded-ctrl px-2 py-2 text-base font-medium text-ink hover:bg-neutral-100"
                      >
                        {l.accent && <span className="h-1.5 w-1.5 rounded-full bg-highlight" />}
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3 border-t border-line bg-surface p-4 text-sm text-ink-2">
                <Link
                  href="/quote?type=business"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-ctrl bg-highlight px-3 text-xs font-semibold text-ink"
                >
                  <FileText className="h-4 w-4" /> Request for Quotation
                </Link>
                <Link
                  href={hydrated && authUser ? (isStaff ? "/admin" : "/account") : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-ctrl bg-cta px-3 text-xs font-semibold text-white"
                >
                  {hydrated && isStaff ? <Shield className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                  {hydrated && authUser ? (isStaff ? "Admin Panel" : "My Account") : "Sign In / Register"}
                </Link>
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
          </nav>
        </>
      )}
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
