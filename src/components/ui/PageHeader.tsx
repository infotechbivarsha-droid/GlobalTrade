import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { cn } from "@/lib/utils";

/**
 * Architectural page header consistent with the Global Trade Concern design system:
 * - Pure white or #081424 Midnight Navy / photo hero banner
 * - No eyebrows, no italics — DM Sans display heading + Geist subtitle
 */
export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  image,
  tone = "light",
  className,
}: {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  image?: { src: string; alt: string };
  tone?: "light" | "navy" | "photo";
  className?: string;
}) {
  if (tone === "photo" && image) {
    return (
      <section className={cn("container-site pt-4 md:pt-5", className)}>
        <div className="relative overflow-hidden rounded-[4px] bg-chrome text-white">
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081424]/90 via-[#081424]/65 to-[#081424]/30" />
          <div className="relative flex min-h-[260px] flex-col justify-end p-6 sm:p-10 md:min-h-[320px] lg:p-12">
            {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-4" />}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="display-heading text-hero text-white">{title}</h1>
                {description && <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-white/85">{description}</p>}
              </div>
              {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (tone === "navy") {
    return (
      <section className={cn("bg-chrome text-white", className)}>
        <div className="container-site py-10 md:py-14">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-4" />}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="display-heading text-h2 text-white md:text-[2.4rem]">{title}</h1>
              {description && <p className="mt-2.5 max-w-xl text-[0.95rem] leading-relaxed text-white/75">{description}</p>}
            </div>
            {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={cn("border-b border-line bg-band/70", className)}>
      <div className="container-site py-8 md:py-11">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" className="mb-3.5" />}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="display-heading text-h2 text-ink md:text-[2.25rem]">{title}</h1>
            {description && <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-2">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
