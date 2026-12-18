import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";

/**
 * Clean 6×2 Shop by Category grid with isolated studio furniture cutouts
 * floating directly on pure white — no card boxes, borders, or room clutter.
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  const top12 = categories.slice(0, 12);

  return (
    <section className="container-site mt-14 md:mt-16" aria-labelledby="cat-title">
      <SectionHeading
        title={<span id="cat-title">Shop by Category</span>}
        description="Everything for your home, office and hospitality spaces."
        action={
          <Link href="/sofas" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4">
            View All ({categories.length}) <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-10">
        {top12.map((c) => (
          <li key={c.id}>
            <Link href={`/${c.slug}`} className="group flex flex-col items-center text-center">
              <div className="relative aspect-[5/4] w-full">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 24vw, 48vw"
                  className="object-contain transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-2.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">{c.name}</p>
              <p className="mt-0.5 text-xs text-muted">{c.productCount} items</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
