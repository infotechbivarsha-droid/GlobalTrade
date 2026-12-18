import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Testimonial } from "@/lib/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="container-site mb-16 mt-16 md:mb-20 md:mt-20" aria-labelledby="reviews-title">
      <SectionHeading
        align="center"
        title={<span id="reviews-title">Trusted by Homes &amp; Businesses in Nepal</span>}
        description="Rated 4.8 out of 5 across 1,200+ delivered orders in Kathmandu Valley."
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((t) => (
          <li key={t.id} className="flex flex-col rounded-card border border-line bg-canvas p-6">
            <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-highlight text-highlight" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <div className="mt-5 border-t border-line pt-4 text-xs">
              <p className="font-semibold text-ink">{t.name} · <span className="font-normal text-muted">{t.location}</span></p>
              {t.productName && <p className="mt-0.5 text-muted">Purchased: {t.productName}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
