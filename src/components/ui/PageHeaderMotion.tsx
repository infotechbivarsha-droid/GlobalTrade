"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Crisp GSAP entrance for inner page headers (text glides up, cutout glides in from right) */
export function PageHeaderMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const text = el.querySelectorAll("[data-ph-text]");
        const cutout = el.querySelectorAll("[data-ph-cutout]");
        if (text.length) {
          gsap.from(text, {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
        if (cutout.length) {
          gsap.from(cutout, {
            x: 24,
            opacity: 0,
            scale: 0.96,
            duration: 0.7,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
