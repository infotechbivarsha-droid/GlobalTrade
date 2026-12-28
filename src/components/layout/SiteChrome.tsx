"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Routes that render their own full-viewport layout without public storefront header/footer */
const CHROMELESS_ROUTES = ["/login", "/register", "/forgot-password", "/admin"];

export function SiteChrome({
  header,
  footer,
  overlays,
  toast,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  overlays: ReactNode;
  toast: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isStandalone = CHROMELESS_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));

  if (isStandalone) {
    return (
      <>
        <main id="main" className="min-h-svh flex-1">
          {children}
        </main>
        {toast}
      </>
    );
  }

  return (
    <>
      {header}
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer}
      {overlays}
      {toast}
    </>
  );
}
