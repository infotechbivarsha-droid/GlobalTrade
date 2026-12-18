"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/store";

export function ToastHost() {
  const { message, action, dismiss } = useToast();

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[75] flex justify-center px-4 lg:bottom-6">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-chrome px-4 py-2.5 text-xs font-medium text-white shadow-float"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-highlight" />
            <span>{message}</span>
            {action && (
              <Link
                href={action.href}
                onClick={dismiss}
                className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-1 text-[0.72rem] font-semibold text-highlight transition-colors hover:bg-highlight hover:text-ink"
              >
                {action.label} <ArrowRight className="h-3 w-3" />
              </Link>
            )}
            <button onClick={dismiss} aria-label="Dismiss notification" className="text-white/60 hover:text-white">
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
