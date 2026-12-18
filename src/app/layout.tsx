import type { Metadata, Viewport } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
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
    default: `${site.name} — Premium Furniture Store in Kathmandu`,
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
    title: `${site.name} — Premium Furniture in Kathmandu`,
    description: site.description,
    images: [{ url: "/images/hero-slide-3.jpg", width: 2200, height: 1160, alt: "Living room furnished by Global Trade Concern" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const bootScript = `
(function(){
  var d=document.documentElement;
  d.classList.add('js');
  var t=new URLSearchParams(location.search).get('theme');
  if(t==='rust'||t==='terracotta'||t==='obsidian'){d.dataset.theme=t;}
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NP" data-theme="rust" className={`${playfair.variable} ${geist.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="flex min-h-svh flex-col bg-canvas text-ink">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <FloatingContact />
      </body>
    </html>
  );
}
