import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/types";

/** IKEA-style quick category rail with thumbnails. */
export function CategoryRail({ categories }: { categories: Category[] }) {
  return (
    <section aria-label="Shop by category" className="mt-14 md:mt-20">
      <div className="container-site">
        <ul className="no-scrollbar -mx-[clamp(1.25rem,4vw,3rem)] flex snap-x gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] pb-2">
          {categories.map((c) => (
            <li key={c.id} className="snap-start">
              <Link
                href={`/${c.slug}`}
                className="group flex items-center gap-3 rounded-pill border border-line bg-white/50 py-1.5 pl-1.5 pr-5 transition-colors hover:border-ink/30 hover:bg-white"
              >
                <span className="relative h-11 w-11 overflow-hidden rounded-full bg-sand">
                  <Image src={c.image.src} alt="" fill sizes="44px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                </span>
                <span className="whitespace-nowrap text-[0.92rem] font-medium">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
