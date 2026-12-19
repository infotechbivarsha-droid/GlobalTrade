import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { PageHeaderMotion } from "@/components/ui/PageHeaderMotion";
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
  cutout,
  compact = false,
  tone = "light",
  className,
}: {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  image?: { src: string; alt: string };
  cutout?: { src: string; alt: string };
  compact?: boolean;
  tone?: "light" | "navy" | "photo";
  className?: string;
}) {
  if (tone === "photo" && image) {
    return (
      <section className={cn("container-site pt-4 md:pt-5", className)}>
        <div className="relative overflow-hidden rounded-[4px] bg-chrome text-white">
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#081424]/90 via-[#081424]/65 to-[#081424]/30" />
          <div
            className={cn(
              "relative flex flex-col justify-end p-6 sm:p-9 lg:px-12",
              compact ? "min-h-[205px] md:min-h-[245px] lg:py-9" : "min-h-[260px] md:min-h-[320px] lg:py-12",
            )}
          >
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

  if (cutout) {
    return (
      <section className={cn("border-b border-line bg-canvas", className)}>
        <PageHeaderMotion className="container-site py-4 md:py-5">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:px-14">
            <div className="lg:col-span-7">
              {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" className="mb-2" />}
              <h1 data-ph-text className="display-heading text-h2 text-ink md:text-[2.2rem]">{title}</h1>
              {description && (
                <p data-ph-text className="mt-1.5 max-w-lg text-sm leading-relaxed text-ink-2">{description}</p>
              )}
              {actions && <div data-ph-text className="mt-4 flex flex-wrap gap-3">{actions}</div>}
            </div>
            <div data-ph-cutout className="relative mx-auto h-28 w-full max-w-xs sm:h-36 lg:col-span-5 lg:ml-auto lg:mr-0 lg:h-40 lg:max-w-[360px]">
              <Image
                src={cutout.src}
                alt={cutout.alt}
                fill
                priority
                sizes="(min-width: 1024px) 360px, 75vw"
                className="object-contain object-center mix-blend-multiply lg:object-right"
              />
            </div>
          </div>
        </PageHeaderMotion>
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
