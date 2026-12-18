import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Room } from "@/lib/types";

/** Compact 6-column equal-height Shop by Room row (Article / Orange Tree / Wakefit pattern) */
export function RoomGrid({ rooms }: { rooms: Room[] }) {
  return (
    <section className="container-site mt-16 md:mt-20" aria-labelledby="rooms-title">
      <SectionHeading
        title={<span id="rooms-title">Shop by Room</span>}
        description="Coordinated furniture curated for every space."
        action={
          <Link href="/rooms" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline underline-offset-4">
            All Rooms <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {rooms.map((r) => (
          <li key={r.slug}>
            <Link href={`/rooms/${r.slug}`} className="group block transition-transform duration-300 ease-out-soft hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface transition-shadow duration-300 group-hover:shadow-card">
                <Image
                  src={r.image.src}
                  alt={r.image.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 32vw, 48vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.07]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1 rounded-ctrl bg-white/95 px-2.5 py-1 text-xs font-medium text-ink opacity-0 shadow-xs transition-all duration-300 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </div>
              <h3 className="mt-2.5 text-[0.95rem] font-semibold text-ink transition-colors group-hover:text-accent-mid">{r.name}</h3>
              <p className="text-xs text-muted">{r.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
