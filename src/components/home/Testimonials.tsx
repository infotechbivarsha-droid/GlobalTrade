"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

const metaById: Record<string, { initials: string; href: string }> = {
  t1: { initials: "RA", href: "/godrej-safes" },
  t2: { initials: "PT", href: "/office-sofas" },
  t3: { initials: "SK", href: "/repair" },
  t4: { initials: "BM", href: "/steel-daraz" },
  t5: { initials: "NK", href: "/angle-racks" },
};

/**
 * Stacked card deck testimonial slider:
 * - Displays one full testimonial prominently on top with the next two cards visibly
 *   stacked underneath for tactile depth
 * - Smooth animated deck rotation via Prev / Next buttons, indicator dots, or clicking a stacked card
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);

  const count = items.length;
  const next = useCallback(() => {
    setDir(1);
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setDir(-1);
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  if (count === 0) return null;

  const active = items[index];
  const nextOne = items[(index + 1) % count];
  const nextTwo = items[(index + 2) % count];

  const getMeta = (t: Testimonial) =>
    metaById[t.id] ?? {
      initials: t.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      href: "/bestsellers",
    };

  const activeMeta = getMeta(active);

  return (
    <section
      data-gsap-section="testimonials"
      className="mt-16 border-y border-line bg-surface/70 py-16 md:mt-20 md:py-20"
      aria-labelledby="reviews-title"
    >
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Section Heading, Stats & Deck Controls */}
          <div className="lg:col-span-5">
            <div data-gsap-heading>
              <h2 id="reviews-title" className="display-heading text-h2 text-ink">
                Trusted by Institutions Across Nepal
              </h2>
              <p className="mt-2.5 text-[0.95rem] text-ink-2">
                Feedback from banks, cooperatives, institutions, and corporate offices supplied and serviced by Global Trade Concern.
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-5 border-y border-line py-5">
              {[
                { count: 650, suffix: "+", display: "650+", label: "Offices & banks served" },
                { count: 12000, suffix: "+", display: "12,000+", label: "Chairs & units repaired" },
                { count: 98, suffix: "%", display: "98%", label: "On-time delivery" },
              ].map(({ count: num, suffix, display, label }) => (
                <div key={label}>
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd
                    data-gsap-count={num}
                    data-gsap-suffix={suffix}
                    className="display-heading mt-0.5 text-2xl tabular-nums text-cta md:text-[1.7rem]"
                  >
                    {display}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Slider Controls + Counter */}
            <div className="mt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-canvas text-ink transition-all hover:border-cta hover:bg-cta hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full bg-cta text-white transition-all hover:bg-cta-hover"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Testimonials">
                  {items.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Testimonial ${i + 1}: ${t.name}`}
                      onClick={() => {
                        setDir(i >= index ? 1 : -1);
                        setIndex(i);
                      }}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === index ? "w-7 bg-cta" : "w-2 bg-ink/20 hover:bg-ink/45",
                      )}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold tabular-nums text-muted">
                  0{index + 1} / 0{count}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Tactile Stacked Card Deck (1 Full Testimonial on Top + 2 Cards Peeking Behind) */}
          <div className="relative pb-10 lg:col-span-7">
            {/* Back Card #2 (Deepest in stack) */}
            {count >= 3 && (
              <div
                aria-hidden
                onClick={next}
                className="pointer-events-auto absolute inset-x-7 bottom-0 top-9 cursor-pointer rounded-2xl border border-line bg-canvas/85 shadow-sm transition-transform duration-300 hover:translate-y-0.5"
              >
                <div className="flex h-full flex-col justify-end p-6 opacity-45">
                  <p className="truncate text-xs font-medium text-muted">{nextTwo.name} · {nextTwo.location}</p>
                </div>
              </div>
            )}

            {/* Back Card #1 (Middle card peeking cleanly behind active card) */}
            {count >= 2 && (
              <div
                aria-hidden
                onClick={next}
                className="pointer-events-auto absolute inset-x-3.5 bottom-4 top-4 cursor-pointer rounded-2xl border border-line bg-canvas shadow-card transition-transform duration-300 hover:translate-y-0.5"
              >
                <div className="flex h-full flex-col justify-end p-6 opacity-65">
                  <p className="truncate text-xs font-medium text-ink-2">{nextOne.name} · {nextOne.location}</p>
                </div>
              </div>
            )}

            {/* Front Active Card — Full Testimonial */}
            <div className="relative z-10 min-h-[300px] sm:min-h-[310px]">
              <article
                key={active.id}
                className={cn(
                  "flex min-h-[300px] flex-col justify-between rounded-2xl bg-chrome p-7 text-white shadow-[0_26px_54px_-22px_rgba(8,20,36,0.55)] sm:min-h-[310px] sm:p-10",
                  dir === 1 ? "animate-card-next" : "animate-card-prev",
                )}
              >
                <div>
                  <Quote className="h-8 w-8 text-highlight" />
                  <blockquote className="mt-5 text-[1.08rem] font-medium leading-relaxed text-white sm:text-[1.18rem]">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-highlight text-xs font-bold tracking-wider text-ink"
                    >
                      {activeMeta.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">{active.name}</p>
                      <p className="truncate text-xs text-white/85">{active.location}</p>
                    </div>
                  </div>

                  {active.productName && (
                    <Link
                      href={activeMeta.href}
                      className="inline-flex shrink-0 items-center gap-1 rounded-ctrl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-highlight hover:bg-highlight hover:text-ink"
                    >
                      {active.productName} <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
