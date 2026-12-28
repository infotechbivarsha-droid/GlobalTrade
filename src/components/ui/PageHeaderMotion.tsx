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
            y: 10,
            opacity: 0,
            duration: 0.36,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        }
        if (cutout.length) {
          gsap.from(cutout, {
            x: 14,
            opacity: 0,
            scale: 0.98,
            duration: 0.42,
            ease: "power2.out",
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
