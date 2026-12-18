import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Clean architectural embedded Google Map centered on Imadol, Lalitpur */
export function LocationMap({ className, heightClass = "h-[340px] md:h-[400px]" }: { className?: string; heightClass?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-card border border-line bg-canvas", className)}>
      <div className={cn("relative w-full bg-surface", heightClass)}>
        <iframe
          title={`${site.name} Showroom Location — ${site.address.street}`}
          src={site.address.mapEmbedUrl}
          width="100%"
          height="100%"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
          allowFullScreen
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-canvas px-5 py-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
          <span className="inline-flex items-center gap-2 font-semibold text-ink">
            <MapPin className="h-4 w-4 text-ink" />
            {site.name} · {site.address.street}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Clock className="h-3.5 w-3.5" /> {site.hours}
          </span>
        </div>
        <a
          href={site.address.mapUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex h-9 items-center gap-1.5 rounded-ctrl bg-cta px-4 text-xs font-semibold text-white transition-colors hover:bg-cta-hover"
        >
          Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
