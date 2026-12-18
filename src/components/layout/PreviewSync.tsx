"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const THEMES = new Set(["rust", "terracotta", "obsidian", "green", "blue", "maroon"]);
const ROUTE_THEMES = new Set(["green", "blue", "maroon"]);

/** Keeps data-theme & data-font in sync across client-side route transitions. */
export function PreviewSync() {
  const pathname = usePathname();

  useEffect(() => {
    const d = document.documentElement;
    const params = new URLSearchParams(window.location.search);
    const seg = pathname.replace(/^\//, "").split("/")[0];

    const qTheme = params.get("theme");
    if (qTheme && THEMES.has(qTheme)) {
      d.dataset.theme = qTheme;
    } else if (ROUTE_THEMES.has(seg)) {
      d.dataset.theme = seg;
    } else {
      d.dataset.theme = "rust";
    }

    const qFont = params.get("font");
    if (qFont === "sans" || qFont === "serif") {
      d.dataset.font = qFont;
    } else if (seg === "sans" || ROUTE_THEMES.has(seg)) {
      d.dataset.font = "sans";
    } else {
      d.dataset.font = "serif";
    }
  }, [pathname]);

  return null;
}
