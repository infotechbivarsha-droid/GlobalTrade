import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Category } from "@/lib/types";

/**
 * Clean 6×2 visual Category Grid right under the value strip
 * (Wooden Street 5×2, Wakefit 6×2, SB Furniture 6×2, Jaya Furnishers, Ellementry).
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

      <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
        {top12.map((c) => (
          <li key={c.id}>
            <Link
              href={`/${c.slug}`}
              className="group flex flex-col overflow-hidden rounded-card border border-line bg-canvas transition-colors hover:border-ink/30"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 24vw, 48vw"
                  className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-105"
                />
              </div>
              <div className="px-3 py-2.5 text-center">
                <p className="truncate text-sm font-medium text-ink group-hover:text-accent">{c.name}</p>
                <p className="text-xs text-muted">{c.productCount} items</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
