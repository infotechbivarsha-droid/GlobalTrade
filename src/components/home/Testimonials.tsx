import { Star } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Testimonial } from "@/lib/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="container-site mt-24 md:mt-32" aria-labelledby="reviews-title">
      <SectionHeading
        align="center"
        description="Rated 4.8 out of 5 from more than 1,200 reviews."
        title={<span id="reviews-title">Homes we&apos;ve helped furnish</span>}
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((t, i) => (
          <Reveal as="li" key={t.id} delay={i * 0.08} className="flex h-full flex-col rounded-card border border-line bg-white/40 p-8">
              <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-brass text-brass" />
                ))}
              </div>
              <blockquote className="serif-soft mt-6 flex-1 text-xl leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="mt-8 border-t border-line pt-5 text-sm">
                <p className="font-medium">{t.name} · <span className="font-normal text-muted">{t.location}</span></p>
                {t.productName && <p className="text-muted">Bought: {t.productName}</p>}
              </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
