import { ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import Link from "next/link";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

const metaById: Record<string, { initials: string; role: string; href: string }> = {
  t1: { initials: "PS", role: "Homeowner", href: "/product/lisbon-3-seater-leather-sofa" },
  t2: { initials: "RK", role: "Custom Order", href: "/product/kora-platform-bed" },
  t3: { initials: "HB", role: "Café Fit-Out", href: "/business" },
};

/**
 * Clean text-first customer testimonials (no staged client photos):
 * - 1 featured #081424 Midnight Navy card + 2 crisp pure-white cards on a soft #F1F5F9 band
 * - Monogram initials, verified buyer location, and direct link to the piece they bought
 */
export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="mt-16 border-t border-line bg-band py-16 md:mt-20 md:py-20" aria-labelledby="reviews-title">
      <div className="container-site">
        {/* Header + concise proof metrics */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 id="reviews-title" className="display-heading text-h2 text-ink">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-[0.95rem] text-ink-2">
              Honest feedback from homeowners, architects, and business owners across Kathmandu Valley.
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

        {/* 3-column editorial testimonial cards — zero photos, pure customer voice */}
        <div className="grid gap-5 lg:grid-cols-3">
          {items.map((t, idx) => {
            const featured = idx === 0;
            const m = metaById[t.id] ?? {
              initials: t.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase(),
              role: "Verified Buyer",
              href: "/bestsellers",
            };

            return (
              <article
                key={t.id}
                className={cn(
                  "group flex flex-col justify-between rounded-card p-7 transition-all duration-300 ease-out-soft hover:-translate-y-1 md:p-8",
                  featured
                    ? "bg-chrome text-white shadow-card hover:shadow-float"
                    : "border border-line bg-canvas text-ink hover:border-ink/25 hover:shadow-card",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Quote
                      className={cn(
                        "h-7 w-7",
                        featured ? "text-highlight" : "text-highlight/90",
                      )}
                    />
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.72rem] font-medium",
                        featured ? "bg-white/10 text-white/90" : "bg-surface text-ink-2",
                      )}
                    >
                      <CheckCircle2 className={cn("h-3.5 w-3.5", featured ? "text-highlight" : "text-success")} />
                      {m.role} · {t.location}
                    </span>
                  </div>

                  <blockquote
                    className={cn(
                      "mt-5 text-[1.02rem] leading-relaxed",
                      featured ? "font-medium text-white" : "text-ink",
                    )}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <div
                  className={cn(
                    "mt-7 flex items-center justify-between gap-2.5 border-t pt-5",
                    featured ? "border-white/12" : "border-line",
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold tracking-wider",
                        featured ? "bg-highlight text-ink" : "bg-accent-soft text-ink",
                      )}
                    >
                      {m.initials}
                    </span>
                    <div className="min-w-0">
                      <p className={cn("truncate text-sm font-semibold", featured ? "text-white" : "text-ink")}>{t.name}</p>
                      <p className={cn("truncate text-xs", featured ? "text-white/65" : "text-muted")}>{t.location}</p>
                    </div>
                  </div>

                  {t.productName && (
                    <Link
                      href={m.href}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-ctrl px-2.5 py-1.5 text-[0.72rem] font-medium transition-colors",
                        featured
                          ? "border border-white/20 bg-white/8 text-white hover:border-highlight hover:bg-highlight hover:text-ink"
                          : "bg-surface text-ink-2 hover:bg-ink hover:text-white",
                      )}
                    >
                      {t.productName} <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
