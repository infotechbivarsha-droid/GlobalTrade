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
  align = "left",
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
  align?: "left" | "center";
  tone?: "light" | "navy" | "photo";
  className?: string;
}) {
  if (tone === "photo" && image) {
    return (
      <section className={cn("container-site pt-4 md:pt-5", className)}>
        <div className="relative overflow-hidden rounded-[4px] bg-chrome text-white">
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-chrome/90 via-chrome/65 to-chrome/30" />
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
        <PageHeaderMotion className="container-site py-3.5 md:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" className="mb-1" />}
              <h1 data-ph-text className="display-heading text-2xl font-medium text-ink md:text-[1.85rem] md:leading-tight">
                {title}
              </h1>
              {description && (
                <p data-ph-text className="mt-1 max-w-xl text-sm text-ink-2">
                  {description}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-4">
              {actions && <div data-ph-text className="flex flex-wrap gap-2.5">{actions}</div>}
              <div data-ph-cutout className="relative hidden h-16 w-24 shrink-0 sm:block md:h-20 md:w-28">
                <Image
                  src={cutout.src}
                  alt={cutout.alt}
                  fill
                  priority
                  sizes="112px"
                  className="object-contain object-right mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </PageHeaderMotion>
      </section>
    );
  }

  return (
    <section className={cn("bg-canvas", className)}>
      <div className="container-site pb-3 pt-4 md:pb-4 md:pt-5">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone="light" className="mb-2" />}
        <div
          className={cn(
            "flex flex-col gap-3",
            align === "center" ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
          )}
        >
          <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
            <h1 className="display-heading text-2xl font-medium text-ink md:text-[2rem]">{title}</h1>
            {description && (
              <p className={cn("mt-1 max-w-xl text-sm leading-relaxed text-ink-2", align === "center" && "mx-auto")}>
                {description}
              </p>
            )}
          </div>
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
