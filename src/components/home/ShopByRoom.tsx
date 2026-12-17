import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Room } from "@/lib/types";
import { cn } from "@/lib/utils";

const layout = ["aspect-[4/3] md:aspect-auto md:min-h-[480px]", "aspect-[16/10]", "aspect-[16/10]", "aspect-[16/9]", "aspect-[16/9]"];

export function ShopByRoom({ rooms }: { rooms: Room[] }) {
  return (
    <section className="container-site mt-24 md:mt-32" aria-labelledby="rooms-title">
      <SectionHeading
        eyebrow="Shop by room"
        title={<span id="rooms-title">Make every room <em className="italic text-rust">yours</em></span>}
        description="Start where you live. Every room is curated with pieces that work together, from the sofa to the side table."
        action={
          <Link href="/rooms" className="link-underline inline-flex items-center gap-2 font-medium">
            All rooms <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />
      <div className="grid gap-x-5 gap-y-8 md:grid-cols-12 md:grid-rows-[auto_auto]">
        {rooms.map((r, i) => (
          <Reveal key={r.slug} delay={i * 0.06} className={cn("flex flex-col", i === 0 ? "md:col-span-7 md:row-span-2" : i < 3 ? "md:col-span-5" : "md:col-span-6")}>
            <Link href={`/rooms/${r.slug}`} className="group flex h-full flex-col">
              <div className={cn("relative overflow-hidden rounded-card bg-sand", layout[i], i === 0 && "md:flex-1")}>
                <Image
                  src={r.image.src}
                  alt={r.image.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
                  className="object-cover transition-transform duration-[1100ms] ease-out-soft group-hover:scale-[1.05]"
                />
              </div>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <h3 className="serif-soft text-h3">{r.name}</h3>
                  <p className="text-sm text-muted">{r.tagline}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
