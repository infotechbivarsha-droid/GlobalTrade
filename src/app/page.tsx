import { AuthorizedBrands } from "@/components/home/AuthorizedBrands";
import { BusinessBanner } from "@/components/home/BusinessBanner";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { HeroBanner } from "@/components/home/HeroBanner";
import { HomeMotion } from "@/components/home/HomeMotion";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { PromoPair } from "@/components/home/PromoPair";
import { RoomGrid } from "@/components/home/RoomGrid";
import { ShowroomSection } from "@/components/home/ShowroomSection";
import { Testimonials } from "@/components/home/Testimonials";
import { ValueStrip } from "@/components/home/ValueStrip";
import { getCategories, getProducts, getRooms, getTestimonials } from "@/lib/api";
import { site } from "@/lib/site";

export default async function HomePage() {
  const [categories, rooms, allProducts, bestsellers, officeChairs, steelAndSafes, ready, testimonials] = await Promise.all([
    getCategories(),
    getRooms(),
    getProducts({ pageSize: 24 }),
    getProducts({ badges: ["bestseller", "sale"], pageSize: 8 }),
    getProducts({ category: "office-chairs", pageSize: 8 }),
    getProducts({ badges: ["custom", "bestseller"], pageSize: 8 }),
    getProducts({ badges: ["ready_stock"], pageSize: 8 }),
    getTestimonials(),
  ]);
  const bestSellerRow = ["p1", "p4", "p7", "p3", "p8", "p12", "p15", "p17"]
    .map((id) => allProducts.items.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const steelSafeList = allProducts.items
    .filter((p) => ["steel-daraz", "filing-cabinets", "godrej-safes", "lockers", "angle-racks", "bookcases"].includes(p.categorySlug))
    .slice(0, 8);
  const chairsCombined = allProducts.items
    .filter((p) => ["office-chairs", "office-sofas", "visitor-seating"].includes(p.categorySlug))
    .slice(0, 8);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/images/stock/cta-business.jpg`,
    priceRange: "Rs. 2,450 – Rs. 1,80,000",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: "Lalitpur", addressCountry: "NP" },
    openingHours: "Su-Fr 09:30-18:30",
    paymentAccepted: "VAT Invoice, Bank Transfer, Cheque, ConnectIPS, eSewa, Khalti, Cash",
    areaServed: "Nepal",
  };

  return (
    <HomeMotion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroBanner />
      <ValueStrip />
      <CategoryGrid categories={categories} />
      <AuthorizedBrands />
      <ProductShowcase
        tabs={[
          { key: "best", label: "Best Sellers", products: bestSellerRow.length ? bestSellerRow : bestsellers.items, href: "/bestsellers" },
          { key: "steel", label: "Steel & Safes", products: steelSafeList.length ? steelSafeList : steelAndSafes.items, href: "/steel-furniture" },
          { key: "chairs", label: "Chairs & Sofas", products: chairsCombined.length ? chairsCombined : officeChairs.items, href: "/office-chairs" },
          { key: "ready", label: "Ready Stock", products: ready.items, href: "/ready-stock" },
        ]}
      />
      <PromoPair />
      <RoomGrid rooms={rooms} />
      <BusinessBanner />
      <Testimonials items={testimonials} />
      <ShowroomSection />
    </HomeMotion>
  );
}
