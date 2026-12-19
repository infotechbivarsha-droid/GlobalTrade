"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Architectural GSAP ScrollTrigger orchestrator for the homepage:
 * - Subtle power3.out reveals, staggered waves, scrubbed image parallax, and proof counters
 * - Fully respects prefers-reduced-motion via gsap.matchMedia()
 * - Clears inline transforms onComplete so Tailwind hover lifts stay 100% responsive
 */
export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = root.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const sections = gsap.utils.toArray<HTMLElement>("[data-gsap-section]", container);

        sections.forEach((sec) => {
          const headings = sec.querySelectorAll("[data-gsap-heading]");
          if (headings.length) {
            gsap.from(headings, {
              y: 18,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 88%", once: true },
            });
          }

          const fades = sec.querySelectorAll("[data-gsap-fade]");
          if (fades.length) {
            gsap.from(fades, {
              y: 22,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 86%", once: true },
            });
          }

          const staggers = sec.querySelectorAll("[data-gsap-stagger]");
          if (staggers.length) {
            gsap.from(staggers, {
              y: 22,
              opacity: 0,
              duration: 0.6,
              stagger: staggers.length > 8 ? 0.04 : 0.07,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 86%", once: true },
            });
          }

          const staggersX = sec.querySelectorAll("[data-gsap-stagger-x]");
          if (staggersX.length) {
            gsap.from(staggersX, {
              x: 24,
              opacity: 0,
              duration: 0.6,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 86%", once: true },
            });
          }

          const left = sec.querySelectorAll("[data-gsap-split-left]");
          const right = sec.querySelectorAll("[data-gsap-split-right]");
          if (left.length) {
            gsap.from(left, {
              x: -22,
              opacity: 0,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 85%", once: true },
            });
          }
          if (right.length) {
            gsap.from(right, {
              x: 22,
              opacity: 0,
              duration: 0.72,
              delay: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 85%", once: true },
            });
          }
        });

        // Subtle scrubbed parallax on editorial campaign photos
        gsap.utils.toArray<HTMLElement>("[data-gsap-parallax]", container).forEach((el) => {
          const trigger = el.closest("section") ?? el;
          gsap.fromTo(
            el,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            },
          );
        });

        // Proof metric counters (e.g. 1,200+, 45+, 98%)
        gsap.utils.toArray<HTMLElement>("[data-gsap-count]", container).forEach((el) => {
          const target = Number(el.dataset.gsapCount ?? "0");
          const suffix = el.dataset.gsapSuffix ?? "";
          if (!Number.isFinite(target) || target <= 0) return;

          const state = { val: 0 };
          gsap.to(state, {
            val: target,
            duration: 1.35,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(state.val).toLocaleString("en-US")}${suffix}`;
            },
          });
        });
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
