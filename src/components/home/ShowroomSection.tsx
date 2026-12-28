"use client";

import { ArrowUpRight, CalendarDays, Clock, FileText, Image as ImageIcon, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { IMAGES } from "@/lib/data/mock";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Experience our Showroom block with interactive Showroom Photo / Imadol Map switcher */
export function ShowroomSection() {
  const [view, setView] = useState<"map" | "photo">("map");

  return (
    <section data-gsap-section="showroom" className="container-site my-16 md:my-20" aria-labelledby="visit-title">
      <div data-gsap-fade className="group/showroom grid overflow-hidden rounded-card border border-line bg-band transition-shadow duration-300 hover:shadow-card lg:grid-cols-12">
        <div className="relative min-h-[340px] overflow-hidden bg-surface lg:col-span-6 lg:min-h-[400px]">
          {view === "map" ? (
            <iframe
              title={`${site.name} Showroom Map — ${site.address.street}`}
              src={site.address.mapEmbedUrl}
              width="100%"
              height="100%"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
            />
          ) : (
            <Image
              src={IMAGES.showroom.src}
              alt={IMAGES.showroom.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out-soft group-hover/showroom:scale-[1.04]"
            />
          )}

          {/* Switcher pill: Location Map (Imadol) | Showroom Photo */}
          <div className="absolute bottom-4 left-4 z-10 inline-flex rounded-ctrl border border-line bg-white/95 p-1 text-xs shadow-sm backdrop-blur-xs">
            <button
              type="button"
              onClick={() => setView("map")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 font-semibold transition-colors",
                view === "map" ? "bg-cta text-white" : "text-ink-2 hover:text-ink",
              )}
            >
              <MapPin className="h-3.5 w-3.5" /> Imadol Map
            </button>
            <button
              type="button"
              onClick={() => setView("photo")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 font-semibold transition-colors",
                view === "photo" ? "bg-cta text-white" : "text-ink-2 hover:text-ink",
              )}
            >
              <ImageIcon className="h-3.5 w-3.5" /> Showroom
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 md:p-11 lg:col-span-6">
          <h2 id="visit-title" className="display-heading text-h2 font-medium text-ink">
            Visit Our Showroom &amp; Service Center in Imadol
          </h2>
          <p className="mt-3 text-[0.95rem] text-ink-2">
            Check Chandi &amp; KKS steel quality in person, try Nepal, India &amp; China office chairs, compare Godrej safes and padlocks, or talk to our team about bulk orders and repairs.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-ink">
            <li className="flex flex-wrap items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              <span>{site.address.street}, {site.address.country}</span>
              <a
                href={site.address.mapUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-0.5 text-xs font-semibold text-ink underline underline-offset-4 hover:text-accent-mid"
              >
                Directions <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li className="flex items-center gap-2.5"><Clock className="h-4 w-4 shrink-0 text-accent" /> {site.hours}</li>
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-accent" /> <a href={site.phoneHref} className="hover:underline">{site.phone}</a></li>
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/quote?type=business" size="md">
              <FileText className="h-4 w-4 text-highlight" /> Request for Quotation
            </ButtonLink>
            <ButtonLink href="/visit" variant="outline" size="md">
              <CalendarDays className="h-4 w-4" /> Book a Showroom Visit
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Hi Global Trade Concern! I'd like to request a quotation or visit your Imadol showroom.")}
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
