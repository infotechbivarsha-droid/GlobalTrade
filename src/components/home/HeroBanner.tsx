"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { IMAGES } from "@/lib/data/mock";
import { cn } from "@/lib/utils";

/**
 * Full-width compact landscape hero carousel (~500px desktop).
 * Matches the dominant pattern across all 15 reference sites:
 * strong interior photography, clean dark left scrim, disciplined serif headline,
 * immediate CTA — so categories start right below the fold.
 */
export function HeroBanner() {
  const slides = IMAGES.heroSlides;
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  const s = slides[idx];
  const prev = () => setIdx((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIdx((i) => (i + 1) % slides.length);

  return (
    <section
      aria-label="Featured collections"
      className="relative overflow-hidden bg-chrome"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[440px] sm:h-[490px] lg:h-[530px]">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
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
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/42 to-black/15" />
          </div>
        ))}

        {/* Content */}
        <div className="container-site relative z-10 flex h-full items-center">
          <div className="max-w-xl text-white">
            <span className="inline-block rounded-ctrl bg-accent px-3 py-1 text-xs font-medium text-white">
              {s.tag}
            </span>
            <h1 className="serif-heading mt-4 text-hero font-medium text-white">
              {s.title}
            </h1>
            <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-white/85">
              {s.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={s.ctaHref} variant="light" size="lg">
                {s.ctaLabel} <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={s.secondaryHref} variant="ghostLight" size="lg">
                {s.secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 hidden -translate-y-1/2 justify-between px-4 md:flex">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="pointer-events-auto grid h-10 w-10 place-items-center rounded-ctrl bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/65"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="pointer-events-auto grid h-10 w-10 place-items-center rounded-ctrl bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/65"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Slide bars */}
        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2" role="tablist" aria-label="Hero slides">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              role="tab"
              aria-selected={i === idx}
              aria-label={`Slide ${i + 1}: ${slide.tag}`}
              onClick={() => setIdx(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === idx ? "w-8 bg-white" : "w-3 bg-white/45 hover:bg-white/75",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
