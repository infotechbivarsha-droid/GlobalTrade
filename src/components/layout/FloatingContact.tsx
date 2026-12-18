"use client";

import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";
import { ViberIcon, WhatsAppIcon } from "@/components/icons/Brand";
import { site, whatsappLink } from "@/lib/site";

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const items = [
    { label: "WhatsApp", href: whatsappLink("Hi Global Trade Concern, I'd like help choosing furniture."), icon: WhatsAppIcon, bg: "bg-[#1f8f4e]" },
    { label: "Viber", href: `viber://chat?number=%2B${site.viber}`, icon: ViberIcon, bg: "bg-[#6f4fb3]" },
    { label: "Call Showroom", href: site.phoneHref, icon: Phone, bg: "bg-ink" },
  ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {open &&
          items.map((it, i) => (
            <motion.a
              key={it.label}
              href={it.href}
              target={it.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              transition={{ delay: (items.length - i) * 0.03, duration: 0.2 }}
              className="flex items-center gap-2.5 rounded-ctrl border border-line bg-canvas py-1.5 pl-3.5 pr-1.5 text-sm font-medium shadow-float"
            >
              {it.label}
              <span className={`grid h-9 w-9 place-items-center rounded-ctrl text-white ${it.bg}`}>
                <it.icon className="h-4 w-4" />
              </span>
            </motion.a>
          ))}
      </AnimatePresence>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Chat with us"}
        className="flex h-12 items-center gap-2 rounded-ctrl bg-cta px-4 text-sm font-medium text-white shadow-float transition-colors hover:bg-cta-hover"
      >
        {open ? <X className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}
        <span className="hidden sm:inline">{open ? "Close" : "Need Help?"}</span>
      </button>
    </div>
  );
}
