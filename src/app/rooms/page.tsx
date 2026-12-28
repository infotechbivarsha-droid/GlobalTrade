import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllProductsFull, getRooms } from "@/lib/api";

export const metadata: Metadata = {
  title: "Furnish by Sector",
  description:
    "Steel furniture, office chairs, office sofas, Godrej safes, padlocks and stationery organized for Corporate Offices, Executive & Receptions, Banks & Cooperatives, Government & NGOs, Warehouses and Hospitals.",
};

export default async function RoomsIndexPage() {
  const [rooms, allProducts] = await Promise.all([getRooms(), getAllProductsFull()]);

  return (
    <>
      <PageHeader
        title="Furnish by Sector"
        description="Complete steel storage, seating, security safes, and stationery curated by institutional sector across Nepal."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sectors" }]}
      />

      <section className="container-site py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((r) => {
            const count = allProducts.filter((p) => p.rooms.includes(r.slug)).length;
            return (
              <Link
                key={r.slug}
                href={`/rooms/${r.slug}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-card bg-chrome p-6 text-white transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-float"
              >
                <Image
                  src={r.image.src}
                  alt={r.image.alt}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 96vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chrome/88 via-chrome/25 to-transparent" />
                <div className="relative">
                  <h2 className="display-heading text-2xl font-medium text-white">{r.name}</h2>
                  <p className="mt-1 text-sm text-white/80">{r.tagline}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3.5 text-xs font-medium text-white/90">
                    <span>{count > 0 ? `${count} institutional SKUs` : "Bulk & Tender Collection"}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-highlight px-3 py-1 font-semibold text-ink transition-colors group-hover:bg-[#d7b46e]">
                      Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
