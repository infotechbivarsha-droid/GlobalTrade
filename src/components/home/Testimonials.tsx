import { ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Testimonial } from "@/lib/types";

const storyMeta: Record<string, { photo: string; href: string; role: string }> = {
  t1: { photo: "/images/products/sofa-tan.jpg", href: "/product/lisbon-3-seater-leather-sofa", role: "Homeowner" },
  t2: { photo: "/images/products/bed-platform.jpg", href: "/product/kora-platform-bed", role: "Custom Order" },
  t3: { photo: "/images/business-cafe.jpg", href: "/business", role: "Commercial Project" },
};

/**
 * Editorial customer proof section (replaces bland white star boxes):
 * Asymmetric grid with real stats + photo-backed customer stories,
 * verified buyer tags, and clickable purchased-item links.
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [featured, ...others] = items;
  const featMeta = featured ? storyMeta[featured.id] : undefined;

  return (
    <section className="mt-16 border-t border-line bg-band py-16 md:mt-20 md:py-20" aria-labelledby="reviews-title">
      <div className="container-site">
        {/* Header + real proof metrics */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 id="reviews-title" className="display-heading text-h2 text-ink">
              Real Homes &amp; Spaces We&apos;ve Furnished
            </h2>
            <p className="mt-2 text-[0.95rem] text-ink-2">
              From family living rooms in Lalitpur to full café fit-outs in Jhamsikhel — what buyers say after delivery.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-6 border-t border-line pt-5 lg:border-t-0 lg:pt-0">
            {[
              ["1,200+", "Homes furnished"],
              ["45+", "Cafés & offices"],
              ["98%", "On-time delivery"],
            ].map(([num, label]) => (
              <div key={label}>
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="display-heading mt-0.5 text-2xl text-accent md:text-[1.75rem]">{num}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Asymmetric story grid: 1 dark-blue featured story + 2 clean photo-backed stories */}
        <div className="grid gap-5 lg:grid-cols-12">
          {featured && featMeta && (
            <article className="group flex flex-col overflow-hidden rounded-card bg-chrome text-white transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-float lg:col-span-6">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={featMeta.photo}
                  alt={featured.productName ?? "Customer living room"}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-ctrl bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
                  <CheckCircle2 className="h-3.5 w-3.5 text-highlight" /> Verified Buyer · {featured.location}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <div>
                  <Quote className="h-7 w-7 text-highlight/80" />
                  <blockquote className="mt-3 text-lg font-medium leading-snug text-white md:text-xl">
                    &ldquo;{featured.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
                  <div>
                    <p className="text-sm font-semibold text-white">{featured.name}</p>
                    <p className="text-xs text-white/65">{featMeta.role} · {featured.location}</p>
                  </div>
                  {featured.productName && (
                    <Link
                      href={featMeta.href}
                      className="inline-flex items-center gap-1.5 rounded-ctrl border border-white/20 bg-white/8 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-ink"
                    >
                      {featured.productName} <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          )}

          <div className="grid gap-5 lg:col-span-6">
            {others.map((t) => {
              const m = storyMeta[t.id];
              return (
                <article key={t.id} className="group grid overflow-hidden rounded-card border border-line bg-canvas transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-ink/25 hover:shadow-card sm:grid-cols-12">
                  {m && (
                    <div className="relative min-h-[170px] overflow-hidden sm:col-span-5">
                      <Image
                        src={m.photo}
                        alt={t.productName ?? "Customer furniture"}
                        fill
                        sizes="(min-width: 1024px) 22vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.05]"
                      />
                    </div>
                  )}
                  <div className="flex flex-col justify-between p-5 sm:col-span-7 md:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Verified · {t.location}
                        </span>
                        {m && <span className="rounded bg-surface px-2 py-0.5 text-[0.68rem] font-medium text-muted">{m.role}</span>}
                      </div>
                      <blockquote className="mt-3 text-[0.95rem] leading-relaxed text-ink">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                      <p className="text-sm font-semibold text-ink">{t.name}</p>
                      {t.productName && m && (
                        <Link href={m.href} className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline underline-offset-4">
                          {t.productName} <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
