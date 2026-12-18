import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionHeading({
  title,
  description,
  action,
  align = "left",
  tone = "dark",
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-7 flex flex-col gap-3 md:mb-9",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <h2 className={cn("display-heading text-h2 font-medium", tone === "dark" ? "text-ink" : "text-white")}>{title}</h2>
        {description && (
          <p className={cn("mt-2 text-[0.95rem]", tone === "dark" ? "text-ink-2" : "text-white/75", align === "center" && "mx-auto")}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
