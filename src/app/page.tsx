import { CategoryRail } from "@/components/home/CategoryRail";
import { ForBusiness } from "@/components/home/ForBusiness";
import { Hero } from "@/components/home/Hero";
import { ProductTabs } from "@/components/home/ProductTabs";
import { ReadyOrCustom } from "@/components/home/ReadyOrCustom";
import { ShopByRoom } from "@/components/home/ShopByRoom";
import { ShopTheLook } from "@/components/home/ShopTheLook";
import { ShowroomVisit } from "@/components/home/ShowroomVisit";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WindowToTheWorld } from "@/components/home/WindowToTheWorld";
import { getCategories, getProducts, getProductsByIds, getRooms, getShopTheLook, getTestimonials } from "@/lib/api";
import { site } from "@/lib/site";

export default async function HomePage() {
  const [categories, rooms, bestsellers, newIn, ready, look, testimonials] = await Promise.all([
    getCategories(),
    getRooms(),
    getProducts({ badges: ["bestseller", "sale"], pageSize: 8 }),
    getProducts({ sort: "newest", pageSize: 8 }),
    getProducts({ badges: ["ready_stock"], pageSize: 8 }),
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
    image: `${site.url}/images/hero-living.jpg`,
    priceRange: "Rs. 7,900 – Rs. 2,50,000",
    address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: "Kathmandu", addressCountry: "NP" },
    openingHours: "Su-Fr 10:00-19:00",
    paymentAccepted: "Cash, eSewa, Khalti, ConnectIPS, Fonepay, Credit Card",
    areaServed: "Kathmandu Valley",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <CategoryRail categories={categories} />
      <ShopByRoom rooms={rooms} />
      <TrustStrip />
      <ProductTabs
        tabs={[
          { key: "best", label: "Bestsellers", products: bestsellers.items, href: "/bestsellers" },
          { key: "new", label: "New in", products: newIn.items, href: "/new" },
          { key: "ready", label: "Ready stock", products: ready.items, href: "/ready-stock" },
        ]}
      />
      <ReadyOrCustom />
      <ShopTheLook look={look} products={lookProducts} />
      <WindowToTheWorld />
      <ForBusiness />
      <Testimonials items={testimonials} />
      <ShowroomVisit />
    </>
  );
}
