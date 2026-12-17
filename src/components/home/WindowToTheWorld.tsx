import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";
import { IMAGES } from "@/lib/data/mock";

const origins = [
  { country: "Italy", what: "Upholstery & leather" },
  { country: "Denmark", what: "Modern chairs & tables" },
  { country: "Malaysia", what: "Solid wood sofas" },
  { country: "Vietnam", what: "Oak & rattan" },
  { country: "China", what: "Office & ergonomic" },
  { country: "Nepal", what: "Custom-made in sheesham & sal" },
];

/** Brand story — ties directly to the tikijhyal "window to the world" mark. */
export function WindowToTheWorld() {
  return (
    <section className="relative mt-24 overflow-hidden bg-espresso text-cream md:mt-32" aria-labelledby="story-title">
      <div className="container-site relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]">
            <Image src={IMAGES.moody.src} alt={IMAGES.moody.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow mb-5 text-brass">Our story</p>
            <h2 id="story-title" className="serif-soft text-h1 font-light">
              A window to the world, <em className="italic text-brass">framed in Kathmandu.</em>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-cream/75">
              Our name says it plainly: we trade globally so you don&apos;t have to. Our buyers visit makers across Asia and Europe, choose
              what lasts, and bring it home. Our mark is the carved Newari window, because every piece you see here comes to you through
              a frame that is unmistakably ours.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-y border-cream/10 py-8">
              {[
                ["12", "Countries we source from"],
                ["2,000+", "Pieces in our catalogue"],
                ["1", "Showroom you can walk into"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="serif-soft text-4xl md:text-5xl">{n}</dd>
                  <dd className="mt-2 text-sm text-cream/60">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {origins.map((o) => (
                <li key={o.country} className="flex items-baseline justify-between gap-4 border-b border-cream/10 pb-3">
                  <span className="serif-soft text-xl">{o.country}</span>
                  <span className="text-right text-sm text-cream/60">{o.what}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" variant="ghostLight" className="mt-10">Read our story</ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
