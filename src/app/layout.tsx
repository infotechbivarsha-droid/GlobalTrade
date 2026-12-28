import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist } from "next/font/google";
import { Suspense } from "react";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ToastHost } from "@/components/ui/ToastHost";
import { getCategories, getProducts } from "@/lib/api";
import { site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — B2B Steel Furniture, Office Chairs, Godrej Safes & Repair`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "steel furniture Nepal",
    "Chandi steel daraz Kathmandu",
    "Godrej safe Nepal",
    "KKS steel furniture Nepal",
    "office chairs Kathmandu",
    "NCE office chairs Nepal",
    "office chair repair Kathmandu",
    "slotted angle rack Nepal",
    "office reception sofa Nepal",
    "office stationery B2B Kathmandu",
  ],
  openGraph: {
    type: "website",
    locale: "en_NP",
    siteName: site.name,
    title: `${site.name} — B2B Steel Furniture, Chairs, Safes & Repair`,
    description: site.description,
    images: [{ url: "/images/stock/cta-business.jpg", width: 1600, height: 1067, alt: "Corporate office furnished by Global Trade Concern Pvt. Ltd." }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [categories, productList] = await Promise.all([getCategories(), getProducts({ pageSize: 50 })]);

  return (
    <html lang="en-NP" className={`${dmSans.variable} ${geist.variable}`}>
      <body className="flex min-h-svh flex-col bg-canvas text-ink">
        <Suspense fallback={<main id="main" className="min-h-svh flex-1 bg-canvas">{children}</main>}>
          <SiteChrome
            header={<Header searchData={{ categories, products: productList.items }} />}
            footer={<Footer />}
            overlays={
              <>
                <CartDrawer />
                <FloatingContact />
              </>
            }
            toast={<ToastHost />}
          >
            {children}
          </SiteChrome>
        </Suspense>
      </body>
    </html>
  );
}
