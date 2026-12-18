import { CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { IMAGES } from "@/lib/data/mock";
import { site, whatsappLink } from "@/lib/site";

/** Experience our Kathmandu Showroom block (Wooden Street / Pepperfry / HomeTown / Guchaa pattern) */
export function ShowroomSection() {
  return (
    <section className="container-site mt-16 md:mt-20" aria-labelledby="visit-title">
      <div className="group/showroom grid overflow-hidden rounded-card border border-line bg-band transition-shadow duration-300 hover:shadow-card lg:grid-cols-12">
        <div className="relative min-h-[280px] overflow-hidden lg:col-span-6">
          <Image
            src={IMAGES.showroom.src}
            alt={IMAGES.showroom.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-soft group-hover/showroom:scale-[1.04]"
          />
          <span className="absolute bottom-4 left-4 rounded-ctrl bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-xs">
            Kathmandu Flagship Showroom
          </span>
        </div>

        <div className="flex flex-col justify-center p-7 md:p-11 lg:col-span-6">
          <h2 id="visit-title" className="display-heading text-h2 font-medium text-ink">
            Experience Our Kathmandu Showroom
          </h2>
          <p className="mt-3 text-[0.95rem] text-ink-2">
            Sit on our sofas, inspect solid wood grain, compare real upholstery swatches, and get free layout advice from our team.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-ink">
            <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 shrink-0 text-accent" /> {site.address.street}</li>
            <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 shrink-0 text-accent" /> {site.hours}</li>
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-accent" /> <a href={site.phoneHref} className="hover:underline">{site.phone}</a></li>
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/visit" size="md">
              <CalendarDays className="h-4 w-4" /> Book a Showroom Visit
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hi Global Trade Concern! I'd like to visit the showroom.")}
              target="_blank"
              rel="noopener"
              size="md"
              className="bg-[#1f8f4e] text-white hover:bg-[#197841] hover:shadow-[0_12px_24px_-10px_rgb(31_143_78/0.55)]"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" /> Ask on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
