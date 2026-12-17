import { ArrowUpRight, ShieldCheck, Star, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { IMAGES } from "@/lib/data/mock";
import { formatNPR } from "@/lib/utils";

export function Hero() {
  return (
    <section className="container-site pt-6 md:pt-10" aria-labelledby="hero-title">
      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Copy */}
        <div className="flex flex-col justify-center py-4 lg:col-span-5 lg:py-10">
          <div className="rise" style={{ "--d": "0s" } as React.CSSProperties}>
            <p className="eyebrow mb-6 flex items-center gap-3 text-rust">
              <span className="h-px w-8 bg-rust" /> Imported · Custom-made · Since day one
            </p>
          </div>
          <div className="rise" style={{ "--d": "0.08s" } as React.CSSProperties}>
            <h1 id="hero-title" className="serif-soft text-display font-light">
              The world&apos;s finest furniture, <em className="font-normal italic text-rust">brought home</em> to Kathmandu.
            </h1>
          </div>
          <div className="rise" style={{ "--d": "0.16s" } as React.CSSProperties}>
            <p className="mt-7 max-w-md text-lg text-ink-2">
              Sofas, beds, dining and office pieces sourced from Italy to Malaysia, or made to your exact measure. Delivered and assembled free across the Valley.
            </p>
          </div>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--d": "0.24s" } as React.CSSProperties}>
            <ButtonLink href="/rooms" size="lg">
              Shop furniture
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/visit" size="lg" variant="outline">Book a showroom visit</ButtonLink>
          </div>
          <div className="rise" style={{ "--d": "0.32s" } as React.CSSProperties}>
            <ul className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6 text-sm text-ink-2">
              <li>
                <span className="flex items-center gap-1 text-lg font-medium text-ink"><Star className="h-4 w-4 fill-brass text-brass" /> 4.8</span>
                1,200+ happy homes
              </li>
              <li>
                <span className="flex items-center gap-1.5 text-lg font-medium text-ink"><Truck className="h-4 w-4 text-rust" /> Free</span>
                Valley delivery
              </li>
              <li>
                <span className="flex items-center gap-1.5 text-lg font-medium text-ink"><ShieldCheck className="h-4 w-4 text-rust" /> 2 yrs</span>
                Warranty
              </li>
            </ul>
          </div>
        </div>

        {/* Image */}
        <div className="rise relative lg:col-span-7" style={{ "--d": "0s" } as React.CSSProperties}>
          <div className="relative h-[62svh] min-h-[420px] overflow-hidden rounded-[1.75rem] lg:h-[min(80svh,760px)]">
            <Image
              src={IMAGES.hero.src}
              alt={IMAGES.hero.alt}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-[50%_60%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
          </div>

          {/* Floating product card */}
          <Link
            href="/product/lisbon-3-seater-leather-sofa"
            className="group absolute bottom-5 left-5 flex items-center gap-4 rounded-2xl bg-canvas/95 p-3 pr-5 shadow-float backdrop-blur transition-transform duration-500 hover:-translate-y-1 md:bottom-8 md:left-8"
          >
            <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-sand">
              <Image src="/images/products/sofa-tan.jpg" alt="" fill sizes="64px" className="object-cover" />
            </div>
            <div>
              <p className="text-xs text-muted">In this room</p>
              <p className="font-medium">Lisbon Leather Sofa</p>
              <p className="text-sm text-ink-2 tabular-nums">{formatNPR(189000)}</p>
            </div>
            <ArrowUpRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <div className="absolute right-5 top-5 hidden rounded-pill bg-ink/70 px-4 py-2 text-xs font-medium tracking-wide text-cream backdrop-blur sm:block md:right-8 md:top-8">
            New season · Winter 2026
          </div>
        </div>
      </div>
    </section>
  );
}
