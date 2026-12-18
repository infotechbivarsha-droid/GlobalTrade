"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Keeps data-theme & data-font in sync across client-side route transitions. */
export function PreviewSync() {
  const pathname = usePathname();

  useEffect(() => {
    const d = document.documentElement;
    const params = new URLSearchParams(window.location.search);
    const theme = params.get("theme");
    if (theme === "rust" || theme === "terracotta" || theme === "obsidian") {
      d.dataset.theme = theme;
    }
    const font = params.get("font");
    if (font === "sans" || pathname.startsWith("/sans")) {
      d.dataset.font = "sans";
    } else if (font === "serif" || !pathname.startsWith("/sans")) {
      d.dataset.font = "serif";
    }
  }, [pathname]);

  return null;
}
