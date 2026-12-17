import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";
import { IMAGES } from "@/lib/data/mock";

const steps = [
  { n: "01", title: "Choose your piece", body: "Start from any design in our catalogue, or bring a photo of your own idea." },
  { n: "02", title: "Pick size, wood & fabric", body: "See real swatches in the showroom, or let us bring samples to you." },
  { n: "03", title: "Crafted & delivered", body: "Made in 3–4 weeks, then delivered and assembled by our own team." },
];

/** "Ready vs Custom" fork + how-it-works. */
export function ReadyOrCustom() {
  return (
    <section className="container-site mt-24 md:mt-32" aria-labelledby="fork-title">
      <h2 id="fork-title" className="sr-only">Ready stock or custom made</h2>
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Ready stock */}
        <Reveal className="relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[1.75rem] text-cream">
          <Image src={IMAGES.bedroomCalm.src} alt={IMAGES.bedroomCalm.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
          <div className="relative p-8 md:p-12">
            <p className="eyebrow mb-4 text-cream/80">Ready stock</p>
            <p className="serif-soft max-w-md text-h2">In your home this week.</p>
            <ul className="mt-6 space-y-2 text-cream/90">
              {["300+ pieces in our Kathmandu warehouse", "Delivered & assembled in 2–4 days", "Try it in the showroom first"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Check className="h-4 w-4 text-brass" /> {t}</li>
              ))}
            </ul>
            <ButtonLink href="/ready-stock" variant="light" className="mt-8">
              Shop ready stock <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Reveal>

        {/* Custom */}
        <Reveal delay={0.08} className="flex flex-col overflow-hidden rounded-[1.75rem] bg-sand">
          <div className="grid flex-1 gap-0 sm:grid-cols-5">
            <div className="flex flex-col justify-between p-8 sm:col-span-3 md:p-12">
              <div>
                <p className="eyebrow mb-4 text-rust">Custom made</p>
                <p className="serif-soft text-h2">Made just for you.</p>
                <p className="mt-4 text-ink-2">The right size for your room, in the wood and fabric you love.</p>
              </div>
              <ol className="mt-10 space-y-6">
                {steps.map((s) => (
                  <li key={s.n} className="flex gap-5">
                    <span className="serif-soft text-2xl text-rust">{s.n}</span>
                    <div>
                      <p className="font-medium">{s.title}</p>
                      <p className="text-sm text-ink-2">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ButtonLink href="/custom" className="mt-10 self-start">
                Start a custom order <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </div>
            <div className="relative hidden sm:col-span-2 sm:block">
              <Image src={IMAGES.custom.src} alt={IMAGES.custom.alt} fill sizes="20vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
