import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogView } from "@/components/catalog/CatalogView";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllProductsFull, getCategories, getCategoryBySlug } from "@/lib/api";
import type { Product } from "@/lib/types";

interface VirtualCollection {
  title: string;
  description: string;
  cutout: { src: string; alt: string };
  filter: (items: Product[]) => Product[];
  showCategoryFilter: boolean;
}

const VIRTUAL_COLLECTIONS: Record<string, VirtualCollection> = {
  bestsellers: {
    title: "Best Sellers",
    description: "Our most-loved imported and Kathmandu-crafted sofas, beds, dining sets, and chairs.",
    cutout: { src: "/images/categories/sofas.jpg", alt: "Best selling modern sofa" },
    filter: (items) => items.filter((p) => p.badges.includes("bestseller") || p.badges.includes("sale") || p.badges.includes("new")),
    showCategoryFilter: true,
  },
  new: {
    title: "New Arrivals",
    description: "Fresh seasonal designs recently unpacked at our Imadol showroom and warehouse.",
    cutout: { src: "/images/categories/chairs.jpg", alt: "New arrival sculptural accent chair" },
    filter: (items) => [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    showCategoryFilter: true,
  },
  "ready-stock": {
    title: "Ready Stock — 2 to 4 Day Delivery",
    description: "In-stock furniture waiting in our Kathmandu Valley warehouse for fast delivery and assembly.",
    cutout: { src: "/images/categories/beds.jpg", alt: "Ready stock solid walnut bed" },
    filter: (items) => items.filter((p) => p.badges.includes("ready_stock") || p.badges.includes("custom")),
    showCategoryFilter: true,
  },
  offers: {
    title: "Special Offers & Value Picks",
    description: "Limited-time savings, seasonal markdowns, and best-value imported and solid wood furniture.",
    cutout: { src: "/images/categories/dining.jpg", alt: "Dining table set on special offer" },
    filter: (items) => items.filter((p) => Boolean(p.compareAtPrice) || p.badges.includes("sale") || p.price <= 60000),
    showCategoryFilter: true,
  },
  "metal-furniture": {
    title: "Metal Furniture & Commercial Storage",
    description: "Heavy-duty powder-coated steel cabinets, lockers, office racks, and institutional metal furniture.",
    cutout: { src: "/images/categories/safes.jpg", alt: "Steel storage and security furniture" },
    filter: (items) => items.filter((p) => p.materials.some((m) => m.toLowerCase().includes("steel"))),
    showCategoryFilter: false,
  },
};

export async function generateStaticParams() {
  const categories = await getCategories();
  return [
    ...categories.map((c) => ({ category: c.slug })),
    ...Object.keys(VIRTUAL_COLLECTIONS).map((slug) => ({ category: slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const virtual = VIRTUAL_COLLECTIONS[slug];
  if (virtual) {
    return { title: virtual.title, description: virtual.description };
  }
  const cat = await getCategoryBySlug(slug);
  if (!cat) return { title: "Collection Not Found" };
  return {
    title: cat.name,
    description: `Shop ${cat.name.toLowerCase()} in Kathmandu with transparent NPR pricing, free Valley delivery & 2-year warranty.`,
  };
}

async function CategoryContent({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const [categories, allProducts, cat] = await Promise.all([
    getCategories(),
    getAllProductsFull(),
    getCategoryBySlug(slug),
  ]);

  const virtual = VIRTUAL_COLLECTIONS[slug];
  if (!cat && !virtual) notFound();

  const title = virtual ? virtual.title : cat!.name;
  const description = virtual
    ? virtual.description
    : `Curated ${cat!.name.toLowerCase()} with transparent NPR pricing, real finish swatches, and free delivery & assembly inside Kathmandu Valley.`;
  const cutout = virtual ? virtual.cutout : { src: cat!.image.src, alt: cat!.image.alt };
  const items = virtual ? virtual.filter(allProducts) : allProducts.filter((p) => p.categorySlug === slug);

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        cutout={cutout}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <CatalogView
        products={items}
        fallbackProducts={allProducts}
        categories={categories}
        activeCategorySlug={virtual ? undefined : slug}
        collectionName={title}
        showCategoryFilter={virtual ? virtual.showCategoryFilter : false}
      />
    </>
  );
}

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  return (
    <Suspense fallback={<div className="container-site py-20 text-sm text-muted">Loading collection…</div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}
