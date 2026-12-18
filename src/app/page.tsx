import { BusinessBanner } from "@/components/home/BusinessBanner";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { DealsGrid } from "@/components/home/DealsGrid";
import { HeroBanner } from "@/components/home/HeroBanner";
import { OrderSteps } from "@/components/home/OrderSteps";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { PromoPair } from "@/components/home/PromoPair";
import { RoomGrid } from "@/components/home/RoomGrid";
import { ShopTheLook } from "@/components/home/ShopTheLook";
import { ShowroomSection } from "@/components/home/ShowroomSection";
import { Testimonials } from "@/components/home/Testimonials";
import { ValueStrip } from "@/components/home/ValueStrip";
import { getCategories, getProducts, getProductsByIds, getRooms, getShopTheLook, getTestimonials } from "@/lib/api";
import { site } from "@/lib/site";

export default async function HomePage() {
  const [categories, rooms, allProducts, bestsellers, newIn, ready, look, testimonials] = await Promise.all([
    getCategories(),
    getRooms(),
    getProducts({ pageSize: 16 }),
    getProducts({ badges: ["bestseller", "sale", "new"], pageSize: 8 }),
    getProducts({ sort: "newest", pageSize: 8 }),
    getProducts({ badges: ["ready_stock", "custom"], pageSize: 8 }),
    getShopTheLook(),
    getTestimonials(),
  ]);
  const lookProducts = await getProductsByIds(look.hotspots.map((h) => h.productId));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/images/hero-slide-3.jpg`,
    priceRange: "Rs. 7,900 – Rs. 2,50,000",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: "Kathmandu", addressCountry: "NP" },
    openingHours: "Su-Fr 10:00-19:00",
    paymentAccepted: "Cash, eSewa, Khalti, ConnectIPS, Fonepay, Credit Card",
    areaServed: "Kathmandu Valley",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroBanner />
      <ValueStrip />
      <CategoryGrid categories={categories} />
      <ProductShowcase
        tabs={[
          { key: "best", label: "Best Sellers", products: bestsellers.items, href: "/bestsellers" },
          { key: "new", label: "New Arrivals", products: newIn.items, href: "/new" },
          { key: "ready", label: "Ready Stock", products: ready.items, href: "/ready-stock" },
        ]}
      />
      <PromoPair />
      <RoomGrid rooms={rooms} />
      <DealsGrid products={allProducts.items} />
      <BusinessBanner />
      <ShopTheLook look={look} products={lookProducts} />
      <OrderSteps />
      <ShowroomSection />
      <Testimonials items={testimonials} />
    </>
  );
}
