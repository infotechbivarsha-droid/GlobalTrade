"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ModernHeroSlide {
  id: string;
  theme: "dark" | "light";
  bgSrc: string;
  bgAlt: string;
  logo?: {
    src: string;
    alt: string;
    placement: "inline" | "wave";
    width: number;
    height: number;
  };
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

const SLIDES: ModernHeroSlide[] = [
  {
    id: "m1",
    theme: "dark",
    bgSrc: "/images/hero-modern/godrej-podium.jpg",
    bgAlt: "Godrej fire-resistant safe, digital keypad safe, and brass padlocks on luxury navy and gold podium",
    logo: { src: "/images/brands/godrej.svg", alt: "Godrej", placement: "inline", width: 112, height: 42 },
    headlineTop: "TRUE",
    headlineAccent: "SECURITY.",
    subtitle: "Genuine Godrej fire-resistant vaults, digital safes, and 7-lever Navtal brass padlocks with official servicing.",
    ctaLabel: "Explore Godrej",
    ctaHref: "/shop?brand=godrej",
    secondaryLabel: "Request Quote",
    secondaryHref: "/quote?type=business&category=godrej-safes",
  },
  {
    id: "m2",
    theme: "light",
    bgSrc: "/images/hero-modern/godrej-luminous.jpg",
    bgAlt: "Godrej fire vault, electronic safe, and solid brass padlocks in luminous studio",
    logo: { src: "/images/brands/godrej.svg", alt: "Godrej", placement: "inline", width: 124, height: 48 },
    headlineTop: "TRUSTED",
    headlineAccent: "PROTECTION.",
    subtitle: "Official Godrej safes, fire vaults & Navtal padlocks — delivered, floor-anchored & VAT billed across Nepal.",
    ctaLabel: "Explore Godrej",
    ctaHref: "/shop?brand=godrej",
    secondaryLabel: "Request Quote",
    secondaryHref: "/quote?type=business&category=godrej-safes",
  },
  {
    id: "m3",
    theme: "light",
    bgSrc: "/images/hero-modern/brand-wave.jpg",
    bgAlt: "Luminous sculpted navy and gold silk wave backdrop for Godrej brand showcase",
    logo: { src: "/images/brands/godrej.svg", alt: "Godrej", placement: "wave", width: 280, height: 115 },
    headlineTop: "NEPAL TRUSTS",
    headlineAccent: "GODREJ.",
    subtitle: "Authentic Godrej Security Solutions for banks, cooperatives, offices & homes — supplied genuine by GTC.",
    ctaLabel: "Explore Godrej",
    ctaHref: "/shop?brand=godrej",
    secondaryLabel: "Request Quote",
    secondaryHref: "/quote?type=business&category=godrej-safes",
  },
  {
    id: "m5",
    theme: "light",
    bgSrc: "/images/hero-modern/chandi-luminous.jpg",
    bgAlt: "Chandi 2-door steel daraz, 4-drawer filing cabinet, and 4-door glass steel bookcase in luminous studio",
    logo: { src: "/images/brands/chandi.png", alt: "Chandi", placement: "inline", width: 114, height: 50 },
    headlineTop: "BUILT IN",
    headlineAccent: "STEEL.",
    subtitle: "Nepal's iconic Chandi 20G powder-coated steel daraz, 4-drawer filing cabinets, bookcases & lockers.",
    ctaLabel: "Explore Chandi",
    ctaHref: "/shop?brand=chandi",
    secondaryLabel: "Custom Steel",
    secondaryHref: "/custom",
  },
  {
    id: "m6",
    theme: "dark",
    bgSrc: "/images/hero-modern/chandi-dark.jpg",
    bgAlt: "Chandi steel daraz, 4-drawer filing cabinet, and glass bookcase in royal-navy studio",
    logo: { src: "/images/brands/chandi.png", alt: "Chandi", placement: "inline", width: 108, height: 46 },
    headlineTop: "MADE TO",
    headlineAccent: "ENDURE.",
    subtitle: "Heavy-duty Chandi 20G CRCA steel storage systems ready for corporate, bank & government bulk dispatch.",
    ctaLabel: "Explore Chandi",
    ctaHref: "/shop?brand=chandi",
    secondaryLabel: "Custom Steel",
    secondaryHref: "/custom",
  },
  {
    id: "m7",
    theme: "light",
    bgSrc: "/images/hero-modern/repair-luminous.jpg",
    bgAlt: "Ergonomic mesh chair with hydraulic gas lift, caster wheels, lock cylinder, and service tools on display plinth",
    headlineTop: "ZERO",
    headlineAccent: "DOWNTIME.",
    subtitle: "On-site chair hydraulics & wheels, Godrej safe & lock servicing, steel daraz repair, and annual office AMC.",
    ctaLabel: "Book Repair & AMC",
    ctaHref: "/repair",
    secondaryLabel: "Request AMC",
    secondaryHref: "/quote?type=business",
  },
];

/**
 * Flagship 6-slide commercial hero carousel (M1, M2, M3, M5, M6, M7):
 * - Auto-advances every 6.5s (pauses on hover) with clean minimal dots & Prev/Next controls
 * - Zero eyebrows, zero side lines, zero bottom clutter
 */
export function HeroBanner() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length), []);
  const next = useCallback(() => setIdx((i) => (i + 1) % SLIDES.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  const s = SLIDES[idx];
  const isDark = s.theme === "dark";

  return (
    <section
      aria-label="Featured collections"
      className="container-site pt-4 md:pt-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[440px] overflow-hidden rounded-[6px] bg-chrome sm:h-[500px] lg:h-[560px]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            aria-hidden={i !== idx}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out-soft",
              i === idx ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={slide.bgSrc}
              alt={slide.bgAlt}
              fill
              priority={i === 0}
              quality={92}
              sizes="(min-width: 1280px) 1400px, 96vw"
              className="object-cover object-center"
            />
          </div>
        ))}

        {/* Pure Brand Ad Stage Placement — Godrej floating over Silk Wave (M3) */}
        {s.logo?.placement === "wave" && (
          <div className="pointer-events-none absolute right-[8%] top-1/2 z-10 hidden -translate-y-1/2 lg:block">
            <div className="rounded-2xl border border-white/70 bg-white/94 px-11 py-8 shadow-[0_28px_64px_-20px_rgba(13,31,56,0.34)] backdrop-blur-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.logo.src}
                alt={s.logo.alt}
                width={s.logo.width}
                height={s.logo.height}
                className="h-auto w-[265px] object-contain"
              />
            </div>
          </div>
        )}

        {/* Left Expressive Display Copy — Zero Eyebrows */}
        <div className="relative z-10 flex h-full items-center px-7 sm:px-12 lg:px-16">
          <div className="max-w-[490px]">
            {s.logo?.placement === "inline" && (
              <div className="mb-5">
                {isDark ? (
                  <span className="inline-flex items-center rounded-xl bg-white px-4 py-2 shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.logo.src}
                      alt={s.logo.alt}
                      width={s.logo.width}
                      height={s.logo.height}
                      className="h-8 w-auto object-contain sm:h-9"
                    />
                  </span>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={s.logo.src}
                    alt={s.logo.alt}
                    width={s.logo.width}
                    height={s.logo.height}
                    className="h-11 w-auto object-contain sm:h-12"
                  />
                )}
              </div>
            )}

            <h1 className="display-heading tracking-[-0.035em] leading-[0.98]">
              <span
                className={cn(
                  "block text-[2.35rem] font-semibold sm:text-[3rem] lg:text-[3.6rem]",
                  isDark ? "text-white" : "text-ink",
                )}
              >
                {s.headlineTop}
              </span>
              <span
                className={cn(
                  "block text-[2.65rem] font-extrabold sm:text-[3.4rem] lg:text-[4.15rem]",
                  isDark ? "text-highlight" : "text-cta",
                )}
              >
                {s.headlineAccent}
              </span>
            </h1>

            <p
              className={cn(
                "mt-4 max-w-md text-[0.95rem] leading-relaxed sm:text-base",
                isDark ? "text-white/80" : "text-ink-2",
              )}
            >
              {s.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={s.ctaHref}
                className={cn(
                  "inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
                  isDark
                    ? "bg-highlight text-ink shadow-[0_14px_28px_-12px_rgba(201,164,92,0.7)] hover:bg-[#d8b670]"
                    : "bg-cta text-white shadow-[0_14px_28px_-12px_rgba(21,46,82,0.55)] hover:bg-cta-hover",
                )}
              >
                <span>{s.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={s.secondaryHref}
                className={cn(
                  "inline-flex h-12 items-center rounded-full border px-6 text-sm font-semibold transition-all duration-200",
                  isDark
                    ? "border-white/30 bg-white/8 text-white backdrop-blur-xs hover:bg-white hover:text-ink"
                    : "border-ink/20 bg-white/85 text-ink backdrop-blur-xs hover:border-ink hover:bg-ink hover:text-white",
                )}
              >
                {s.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Slide Dots + Prev / Next Controls */}
        <div className="absolute bottom-5 right-5 z-20 flex items-center gap-3 sm:bottom-7 sm:right-7">
          <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Hero slides">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={i === idx}
                aria-label={`Slide ${i + 1}: ${slide.headlineTop} ${slide.headlineAccent}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === idx
                    ? isDark
                      ? "w-7 bg-highlight"
                      : "w-7 bg-cta"
                    : isDark
                      ? "w-2 bg-white/35 hover:bg-white/70"
                      : "w-2 bg-ink/25 hover:bg-ink/55",
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous hero slide"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border transition-colors",
                isDark
                  ? "border-white/25 bg-black/30 text-white backdrop-blur-xs hover:bg-white hover:text-ink"
                  : "border-ink/15 bg-white/85 text-ink shadow-xs backdrop-blur-xs hover:bg-cta hover:text-white",
              )}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next hero slide"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border transition-colors",
                isDark
                  ? "border-highlight bg-highlight text-ink hover:bg-[#d8b670]"
                  : "border-cta bg-cta text-white shadow-xs hover:bg-cta-hover",
              )}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
