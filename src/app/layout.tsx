import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist } from "next/font/google";
import { Suspense } from "react";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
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
    default: `${site.name} — Modern Furniture Store in Kathmandu`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "furniture Kathmandu",
    "sofa Nepal",
    "bed Nepal",
    "office furniture Kathmandu",
    "custom furniture Nepal",
    "dining table Nepal",
  ],
  openGraph: {
    type: "website",
    locale: "en_NP",
    siteName: site.name,
    title: `${site.name} — Modern Furniture in Kathmandu`,
    description: site.description,
    images: [{ url: "/images/hero-slide-3.jpg", width: 2200, height: 1160, alt: "Living room furnished by Global Trade Concern" }],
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
    <html lang="en-NP" className={`${dmSans.variable} ${geist.variable}`} suppressHydrationWarning>
      <body className="flex min-h-svh flex-col bg-canvas text-ink">
        <Header searchData={{ categories, products: productList.items }} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <ToastHost />
        <Suspense fallback={null}>
          <FloatingContact />
        </Suspense>
      </body>
    </html>
  );
}
