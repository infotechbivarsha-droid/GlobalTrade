import { CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";
import { IMAGES } from "@/lib/data/mock";
import { site, whatsappLink } from "@/lib/site";

export function ShowroomVisit() {
  return (
    <section className="container-site mb-24 mt-24 md:mb-32 md:mt-32" aria-labelledby="visit-title">
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="relative min-h-[360px] overflow-hidden rounded-[1.75rem] lg:col-span-7">
          <Image src={IMAGES.diningGarden.src} alt={IMAGES.diningGarden.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          <div className="absolute bottom-6 left-6 rounded-pill bg-canvas/95 px-4 py-2 text-sm font-medium shadow-float backdrop-blur">
            Sit on it before you buy it
          </div>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col justify-between rounded-[1.75rem] bg-rust p-8 text-cream md:p-12 lg:col-span-5">
          <div>
            <p className="eyebrow mb-4 text-cream/70">Visit the showroom</p>
            <h2 id="visit-title" className="serif-soft text-h2">Come and feel the difference.</h2>
            <p className="mt-4 text-cream/80">
              Book a time and a design advisor will have your shortlist ready, with fabric swatches, wood samples and tea.
            </p>
            <ul className="mt-8 space-y-3 text-cream/90">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0" /> {site.address.street}</li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0" /> {site.hours}</li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0" /> <a href={site.phoneHref} className="underline-offset-4 hover:underline">{site.phone}</a></li>
            </ul>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/visit" variant="light">
              <CalendarDays className="h-4 w-4" /> Book a visit
            </ButtonLink>
            <ButtonLink href={whatsappLink("Hi! I'd like to visit the showroom.")} target="_blank" rel="noopener" variant="ghostLight">
              <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
