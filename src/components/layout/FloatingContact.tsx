"use client";

import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";
import { ViberIcon, WhatsAppIcon } from "@/components/icons/Brand";
import { site, whatsappLink } from "@/lib/site";

/** Call-first market: WhatsApp, Viber and phone always one tap away. */
export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const items = [
    { label: "WhatsApp us", href: whatsappLink("Hi Global Trade Concern, I'd like some help choosing furniture."), icon: WhatsAppIcon, bg: "bg-[#1f8f4e]" },
    { label: "Viber", href: `viber://chat?number=%2B${site.viber}`, icon: ViberIcon, bg: "bg-[#6f4fb3]" },
    { label: "Call the showroom", href: site.phoneHref, icon: Phone, bg: "bg-ink" },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open &&
          items.map((it, i) => (
            <motion.a
              key={it.label}
              href={it.href}
              target={it.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ delay: (items.length - i) * 0.04, duration: 0.25 }}
              className="flex items-center gap-3 rounded-pill bg-canvas py-1.5 pl-4 pr-1.5 text-sm font-medium shadow-float"
            >
              {it.label}
              <span className={`grid h-10 w-10 place-items-center rounded-full text-white ${it.bg}`}>
                <it.icon className="h-5 w-5" />
              </span>
            </motion.a>
          ))}
      </AnimatePresence>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Talk to us"}
        className="group flex h-14 items-center gap-2 rounded-pill bg-rust pl-5 pr-5 text-cream shadow-float transition-colors hover:bg-rust-2"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden text-sm font-medium sm:inline">{open ? "Close" : "Talk to us"}</span>
      </button>
    </div>
  );
}
