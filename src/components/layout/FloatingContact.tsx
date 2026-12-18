"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/icons/Brand";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Direct floating WhatsApp action with hover slide-out label & smooth lift. */
export function FloatingContact() {
  const pathname = usePathname();
  const isProductPage = pathname.startsWith("/product/");

  return (
    <a
      href={whatsappLink("Hi Global Trade Concern, I'd like help choosing furniture.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Global Trade Concern on WhatsApp"
      className={cn(
        "group fixed bottom-4 right-4 z-40 items-center gap-2.5 sm:bottom-5 sm:right-5",
        isProductPage ? "hidden lg:flex" : "flex",
      )}
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-ctrl bg-chrome px-3 py-2 text-xs font-medium text-white opacity-0 shadow-float transition-all duration-300 ease-out-soft group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
      <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#22A858] text-white shadow-[0_14px_30px_-10px_rgb(34_168_88/0.65)] transition-all duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-[#1B8E49] group-hover:shadow-[0_18px_36px_-10px_rgb(34_168_88/0.8)] active:scale-95 sm:h-13 sm:w-13">
        <WhatsAppIcon className="h-5 w-5 transition-transform duration-300 ease-out-soft group-hover:scale-110 sm:h-6 sm:w-6" />
      </span>
    </a>
  );
}
