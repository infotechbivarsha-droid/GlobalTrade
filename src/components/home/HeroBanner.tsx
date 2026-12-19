"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { IMAGES } from "@/lib/data/mock";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Contained hero banner with clean side margins, NO eyebrow/tag badge,
 * bottom-left editorial copy, and restrained GSAP slide entrance choreography.
 */
export function HeroBanner() {
  const slides = IMAGES.heroSlides;
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const scope = useRef<HTMLElement>(null);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-hero-item]",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
        gsap.fromTo(
          `[data-hero-slide="${idx}"] img`,
          { scale: 1.07 },
          { scale: 1, duration: 1.4, ease: "power2.out", clearProps: "transform" },
        );
      });
    },
    { scope, dependencies: [idx] },
  );

  const s = slides[idx];
  const prev = () => setIdx((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIdx((i) => (i + 1) % slides.length);

  return (
    <section
      ref={scope}
      aria-label="Featured collections"
      className="container-site pt-3 md:pt-[15px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[440px] overflow-hidden rounded-[4px] bg-chrome sm:h-[500px] lg:h-[550px]">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            data-hero-slide={i}
            aria-hidden={i !== idx}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out-soft",
              i === idx ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={slide.image.src}
              alt={slide.image.alt}
              fill
              priority={i === 0}
              quality={92}
              sizes="(min-width: 1280px) 1400px, 96vw"
              className="object-cover object-center will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chrome/82 via-chrome/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-chrome/55 via-chrome/15 to-transparent" />
          </div>
        ))}

        {/* Bottom-left content — no eyebrow badge */}
        <div className="relative z-10 flex h-full items-end p-6 sm:p-10 lg:p-14">
          <div className="max-w-2xl text-white">
            <h1 data-hero-item className="display-heading text-hero text-balance text-white">
              {s.title}
            </h1>
            <p data-hero-item className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-white/85 sm:text-base">
              {s.subtitle}
            </p>
            <div data-hero-item className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={s.ctaHref} variant="highlight" size="lg">
                {s.ctaLabel} <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={s.secondaryHref} variant="ghostLight" size="lg">
                {s.secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Slide controls — top-right on mobile (avoids stacked CTAs), bottom-right on tablet/desktop */}
        <div className="absolute right-4 top-4 z-10 flex items-center gap-3 sm:bottom-10 sm:right-10 sm:top-auto lg:bottom-12 lg:right-14">
          <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Hero slides">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                role="tab"
                aria-selected={i === idx}
                aria-label={`Slide ${i + 1}: ${slide.title}`}
                onClick={() => setIdx(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === idx ? "w-7 bg-white" : "w-2.5 bg-white/40 hover:bg-white/75",
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="grid h-9 w-9 place-items-center rounded-ctrl border border-white/25 bg-black/30 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-ink"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="grid h-9 w-9 place-items-center rounded-ctrl border border-white/25 bg-black/30 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-ink"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
