import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/data/mock";

const cards = [
  {
    title: "Ready Stock — Delivered in 2–4 Days",
    body: "300+ sofas, beds, dining sets and chairs waiting in our Kathmandu warehouse.",
    cta: "Shop Ready Stock",
    href: "/ready-stock",
    image: IMAGES.bedroomCalm,
  },
  {
    title: "Custom Made to Your Measure",
    body: "Choose exact dimensions, solid sheesham or oak, and fabric swatches in 3–4 weeks.",
    cta: "Start Custom Order",
    href: "/custom",
    image: IMAGES.custom,
  },
];

/** 2-up promo split cards (Article / Wooden Street / FunFurnish pattern) */
export function PromoPair() {
  return (
    <section data-gsap-section="promo" aria-label="Ready stock and custom furniture" className="container-site mt-16 md:mt-20">
      <div className="grid gap-5 md:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            data-gsap-stagger
            className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-card bg-chrome p-7 text-white transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-float md:min-h-[340px] md:p-9"
          >
            <span data-gsap-parallax className="pointer-events-none absolute -inset-y-6 inset-x-0 block will-change-transform">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
              />
            </span>
            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/50 to-black/15" />
            <div className="relative max-w-md">
              <h3 className="display-heading text-2xl font-medium text-white md:text-[1.75rem]">{c.title}</h3>
              <p className="mt-2 text-sm text-white/85">{c.body}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 rounded-ctrl bg-highlight px-4 py-2 text-xs font-semibold text-ink transition-all duration-250 group-hover:bg-[#d7b46e]">
                {c.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
