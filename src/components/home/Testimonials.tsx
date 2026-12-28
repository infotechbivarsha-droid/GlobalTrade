"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

const initialsById: Record<string, string> = {
  t1: "RA",
  t2: "PT",
  t3: "SK",
  t4: "BM",
  t5: "NK",
};

/**
 * Interactive stacked testimonial card deck:
 * - Centered heading and card deck with zero extra stat/link clutter
 * - Smooth physical front-to-back & back-to-front card shuffle animation
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [flight, setFlight] = useState<{ dir: 1 | -1; cardIdx: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const count = items.length;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      if (count <= 1 || flight) return;
      if (dir === 1) {
        // Front card lifts and glides out to the right, then tucks smoothly to the back of the stack
        setFlight({ dir: 1, cardIdx: index });
        timerRef.current = setTimeout(() => {
          setIndex((i) => (i + 1) % count);
          setFlight(null);
        }, 230);
      } else {
        // Back card swings out from behind to the left, then lands cleanly on top of the deck
        const incoming = (index - 1 + count) % count;
        setFlight({ dir: -1, cardIdx: incoming });
        timerRef.current = setTimeout(() => {
          setIndex(incoming);
          setFlight(null);
        }, 230);
      }
    },
    [count, flight, index],
  );

  const jumpTo = useCallback(
    (target: number) => {
      if (target === index || flight) return;
      const dir: 1 | -1 = target > index ? 1 : -1;
      setFlight({ dir, cardIdx: dir === 1 ? index : target });
      timerRef.current = setTimeout(() => {
        setIndex(target);
        setFlight(null);
      }, 220);
    },
    [flight, index],
  );

  if (count === 0) return null;

  const getInitials = (t: Testimonial) =>
    initialsById[t.id] ??
    t.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <section
      data-gsap-section="testimonials"
      className="mt-24 bg-canvas py-12 md:mt-28 md:py-16"
      aria-labelledby="reviews-title"
    >
      <div className="container-site">
        <div data-gsap-heading className="text-center">
          <h2 id="reviews-title" className="display-heading text-h2 text-ink">
            Trusted by Institutions Across Nepal
          </h2>
        </div>

        {/* Centered Interactive Card Deck */}
        <div className="mx-auto mt-10 max-w-3xl md:mt-12">
          <div className="relative h-[340px] sm:h-[330px]">
            {items.map((item, i) => {
              const slot = (i - index + count) % count;
              const isFlyingOut = flight?.dir === 1 && flight.cardIdx === i;
              const isFlyingIn = flight?.dir === -1 && flight.cardIdx === i;
              const isFront = slot === 0 && !isFlyingOut;
              const isMiddle = slot === 1 || (flight?.dir === -1 && slot === 0);
              const isBack = slot === 2;

              // Determine physical 3D deck transform for each card
              let transformClass = "z-0 translate-y-11 scale-[0.87] opacity-0 pointer-events-none";
              let surfaceClass = "border border-line bg-canvas text-ink shadow-none";

              if (isFlyingOut) {
                // Card sweeping off the front to tuck behind the deck
                transformClass =
                  "z-40 translate-x-24 -translate-y-4 rotate-[3.5deg] scale-[0.95] opacity-0 pointer-events-none sm:translate-x-36";
                surfaceClass = "bg-chrome text-white shadow-[0_28px_60px_-20px_rgba(8,20,36,0.55)]";
              } else if (isFlyingIn) {
                // Card swinging out from the back to land on top of the deck
                transformClass =
                  "z-40 -translate-x-24 -translate-y-3 -rotate-[3deg] scale-[0.97] opacity-100 pointer-events-none sm:-translate-x-32";
                surfaceClass = "bg-chrome text-white shadow-[0_28px_60px_-20px_rgba(8,20,36,0.55)]";
              } else if (isFront) {
                transformClass = "z-30 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100 cursor-pointer";
                surfaceClass = "bg-chrome text-white shadow-[0_26px_54px_-22px_rgba(8,20,36,0.55)]";
              } else if (slot === 1) {
                // Immediately starts gliding upward into front position when front card flies out
                transformClass =
                  flight?.dir === 1
                    ? "z-20 translate-y-1 scale-[0.99] opacity-100 cursor-pointer"
                    : "z-20 translate-y-4 scale-[0.955] opacity-100 cursor-pointer hover:translate-y-3.5";
                surfaceClass = "border border-line bg-canvas text-ink shadow-card";
              } else if (isBack) {
                transformClass =
                  flight?.dir === 1
                    ? "z-10 translate-y-5 scale-[0.94] opacity-95 pointer-events-none"
                    : "z-10 translate-y-8 scale-[0.91] opacity-85 pointer-events-none";
                surfaceClass = "border border-line bg-canvas text-ink shadow-xs";
              } else if (isMiddle) {
                transformClass = "z-20 translate-y-4 scale-[0.955] opacity-100 pointer-events-none";
                surfaceClass = "border border-line bg-canvas text-ink shadow-card";
              }

              const showDarkStyle = isFront || isFlyingOut || isFlyingIn;

              return (
                <article
                  key={item.id}
                  aria-hidden={!isFront}
                  onClick={() => {
                    if (slot === 0 || slot === 1) step(1);
                  }}
                  className={cn(
                    "absolute inset-x-0 top-0 flex h-[296px] flex-col justify-between rounded-2xl p-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:h-[290px] sm:p-10",
                    transformClass,
                    surfaceClass,
                  )}
                >
                  <div className={cn("transition-opacity duration-300", !showDarkStyle && "opacity-0")}>
                    <Quote className="h-8 w-8 text-highlight" />
                    <blockquote className="mt-5 text-[1.06rem] font-medium leading-relaxed text-white sm:text-[1.16rem]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div
                    className={cn(
                      "flex items-center gap-3 pt-5 transition-colors duration-300",
                      showDarkStyle ? "border-t border-white/15" : "border-t border-line/60 opacity-70",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold tracking-wider",
                        showDarkStyle ? "bg-highlight text-ink" : "bg-neutral-100 text-ink",
                      )}
                    >
                      {getInitials(item)}
                    </span>
                    <div className="min-w-0">
                      <p className={cn("truncate text-sm font-semibold", showDarkStyle ? "text-white" : "text-ink")}>
                        {item.name}
                      </p>
                      <p className={cn("truncate text-xs", showDarkStyle ? "text-white/80" : "text-muted")}>
                        {item.location}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Centered Slider Controls + Dots */}
          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous testimonial"
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-canvas text-ink transition-all hover:border-cta hover:bg-cta hover:text-white active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
              {items.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}: ${t.name}`}
                  onClick={() => jumpTo(i)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index ? "w-7 bg-cta" : "w-2 bg-ink/20 hover:bg-ink/45",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next testimonial"
              className="grid h-10 w-10 place-items-center rounded-full bg-cta text-white transition-all hover:bg-cta-hover active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
