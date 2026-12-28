import { FileText } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogView } from "@/components/catalog/CatalogView";
import { ButtonLink } from "@/components/ui/Button";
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
    description: "Our most-ordered Chandi steel daraz, NCE & imported office chairs, Godrej safes, racks, and padlocks.",
    cutout: { src: "/images/categories/steel-daraz.jpg", alt: "Best selling steel daraz" },
    filter: (items) => items.filter((p) => p.badges.includes("bestseller") || p.badges.includes("sale")),
    showCategoryFilter: true,
  },
  new: {
    title: "New Arrivals",
    description: "Latest office seating, office reception sofas, steel furniture, and security hardware stocked in Kathmandu.",
    cutout: { src: "/images/categories/office-chairs.jpg", alt: "New arrival ergonomic office chair" },
    filter: (items) => [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    showCategoryFilter: true,
  },
  "ready-stock": {
    title: "Ready Stock — Fast Kathmandu Valley Dispatch",
    description: "In-stock steel daraz, office chairs, Godrej safes, filing cabinets, and stationery ready for rapid delivery.",
    cutout: { src: "/images/categories/filing-cabinets.jpg", alt: "Ready stock 4-drawer steel filing cabinet" },
    filter: (items) => items.filter((p) => p.badges.includes("ready_stock")),
    showCategoryFilter: true,
  },
  offers: {
    title: "Special Offers & Institutional Value Packs",
    description: "Volume savings on Chandi cabinets, office chairs, slotted angle racks, and bulk stationery packs.",
    cutout: { src: "/images/categories/angle-racks.jpg", alt: "Heavy-duty slotted angle steel rack" },
    filter: (items) => items.filter((p) => Boolean(p.compareAtPrice) || p.badges.includes("sale") || p.price <= 20000),
    showCategoryFilter: true,
  },
  "steel-furniture": {
    title: "Steel Furniture (Chandi, KKS & Custom)",
    description: "Complete commercial steel daraz, filing cabinets, personal lockers, glass bookcases, slotted angle racks, and safes.",
    cutout: { src: "/images/categories/steel-daraz.jpg", alt: "Chandi and KKS steel daraz furniture" },
    filter: (items) =>
      items.filter((p) =>
        ["steel-daraz", "filing-cabinets", "godrej-safes", "lockers", "angle-racks", "bookcases"].includes(p.categorySlug),
      ),
    showCategoryFilter: true,
  },
  "metal-furniture": {
    title: "Steel & Metal Institutional Furniture",
    description: "Heavy-duty powder-coated CRCA steel daraz, lockers, filing cabinets, slotted angle racks, and safes.",
    cutout: { src: "/images/categories/lockers.jpg", alt: "Steel lockers and metal furniture" },
    filter: (items) => items.filter((p) => p.materials.some((m) => m.toLowerCase().includes("steel"))),
    showCategoryFilter: true,
  },
  chairs: {
    title: "All Chairs (Nepal, India & China)",
    description: "Executive, ergonomic mesh, visitor, training, and commercial waiting seating backed by on-site GTC spare parts & repair.",
    cutout: { src: "/images/categories/office-chairs.jpg", alt: "Office and visitor seating" },
    filter: (items) => items.filter((p) => p.categorySlug === "office-chairs" || p.categorySlug === "visitor-seating"),
    showCategoryFilter: true,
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
    description: `B2B and retail ${cat.name.toLowerCase()} supplied across Nepal with VAT invoicing, bulk quotes, and on-site repair support.`,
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
    : `Quality ${cat!.name.toLowerCase()} supplied across Nepal. Ask for a unit or bulk price quote with VAT bill and Kathmandu Valley delivery.`;
  const cutout = virtual ? virtual.cutout : { src: cat!.image.src, alt: cat!.image.alt };
  const items = virtual ? virtual.filter(allProducts) : allProducts.filter((p) => p.categorySlug === slug);

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        cutout={cutout}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
        actions={
          <ButtonLink href={`/quote?type=business&category=${encodeURIComponent(title)}`} size="sm">
            <FileText className="h-3.5 w-3.5 text-highlight" /> Request for Quotation
          </ButtonLink>
        }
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
