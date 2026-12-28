"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Architectural GSAP ScrollTrigger orchestrator for the homepage:
 * - Always starts fresh at the top of the homepage on reload
 * - Early, crisp reveals (top 98%, short distance & fast stagger) so sections never fade in late
 * - Fully respects prefers-reduced-motion via gsap.matchMedia()
 */
export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const prevRestoration = "scrollRestoration" in window.history ? window.history.scrollRestoration : undefined;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      if (prevRestoration && "scrollRestoration" in window.history) {
        window.history.scrollRestoration = prevRestoration;
      }
    };
  }, []);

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
              y: 12,
              opacity: 0,
              duration: 0.38,
              stagger: 0.04,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 98%", once: true },
            });
          }

          const fades = sec.querySelectorAll("[data-gsap-fade]");
          if (fades.length) {
            gsap.from(fades, {
              y: 14,
              opacity: 0,
              duration: 0.42,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 98%", once: true },
            });
          }

          const staggers = sec.querySelectorAll("[data-gsap-stagger]");
          if (staggers.length) {
            gsap.from(staggers, {
              y: 12,
              opacity: 0,
              duration: 0.36,
              stagger: 0.03,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 98%", once: true },
            });
          }

          const staggersX = sec.querySelectorAll("[data-gsap-stagger-x]");
          if (staggersX.length) {
            gsap.from(staggersX, {
              x: 14,
              opacity: 0,
              duration: 0.36,
              stagger: 0.03,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: sec, start: "top 98%", once: true },
            });
          }
        });

        // Subtle scrubbed parallax on editorial campaign photos
        gsap.utils.toArray<HTMLElement>("[data-gsap-parallax]", container).forEach((el) => {
          const trigger = el.closest("section") ?? el;
          gsap.fromTo(
            el,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
