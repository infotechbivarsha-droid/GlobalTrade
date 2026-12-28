import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Official Global Trade Concern Pvt. Ltd. logo (unaltered official mark from logo/logo.jpeg)
 * paired with the clean stacked GLOBAL / TRADE / CONCERN wordmark beside it.
 */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center transition-all duration-250",
          tone === "light" && "rounded-[6px] bg-white px-1 py-0.5 shadow-xs",
        )}
      >
        <Image
          src="/images/gtc-logo.jpeg"
          alt="Global Trade Concern Pvt. Ltd."
          width={120}
          height={118}
          priority
          className={cn("w-auto object-contain", tone === "light" ? "h-10" : "h-[46px]")}
        />
      </span>
      <span
        className={cn(
          "display-heading flex flex-col justify-between text-[0.74rem] font-bold uppercase leading-[1.16] tracking-[0.16em]",
          tone === "dark" ? "text-ink" : "text-white",
        )}
      >
        <span>Global</span>
        <span>Trade</span>
        <span>Concern</span>
      </span>
    </span>
  );
}
