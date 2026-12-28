import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogView } from "@/components/catalog/CatalogView";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllProductsFull, getCategories, getRoomBySlug, getRooms } from "@/lib/api";
import type { RoomSlug } from "@/lib/types";

const ROOM_CATEGORY_SLUGS: Record<RoomSlug, string[]> = {
  "corporate-office": ["office-chairs", "steel-daraz", "filing-cabinets", "office-tables", "stationery"],
  "executive-receptions": ["office-sofas", "visitor-seating", "office-tables", "office-chairs", "bookcases"],
  "banks-cooperatives": ["godrej-safes", "filing-cabinets", "steel-daraz", "office-chairs", "padlocks"],
  "government-ngo": ["steel-daraz", "filing-cabinets", "office-tables", "office-chairs", "stationery"],
  "warehouses-archives": ["angle-racks", "padlocks", "lockers", "bookcases", "steel-daraz"],
  "hospitals-clinics": ["visitor-seating", "lockers", "filing-cabinets", "godrej-safes", "office-chairs"],
};

export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((r) => ({ room: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ room: string }> }): Promise<Metadata> {
  const { room: slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) return { title: "Sector Not Found" };
  return {
    title: `${room.name} Furniture & Equipment`,
    description: `${room.tagline} — B2B steel furniture, chairs, safes and stationery with VAT billing across Nepal.`,
  };
}

async function RoomContent({ params }: { params: Promise<{ room: string }> }) {
  const { room: slug } = await params;
  const [room, categories, allProducts] = await Promise.all([
    getRoomBySlug(slug),
    getCategories(),
    getAllProductsFull(),
  ]);
  if (!room) notFound();

  const items = allProducts.filter((p) => p.rooms.includes(room.slug));
  const cutoutSlugs = ROOM_CATEGORY_SLUGS[room.slug] ?? [];
  const roomCutouts = cutoutSlugs
    .map((s) => categories.find((c) => c.slug === s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <PageHeader
        tone="photo"
        compact
        title={room.name}
        description={`${room.tagline}. Bulk pricing, VAT invoices, installation, and AMC maintenance across Kathmandu Valley.`}
        image={{ src: room.image.src, alt: room.image.alt }}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sectors", href: "/rooms" },
          { label: room.name },
        ]}
        actions={
          <ButtonLink href={`/quote?type=business&category=${encodeURIComponent(room.name)}`} variant="highlight" size="md">
            Request {room.name} Quote <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      <CatalogView
        products={items}
        fallbackProducts={allProducts}
        categories={categories}
        roomCutouts={roomCutouts}
        collectionName={room.name}
        showCategoryFilter={true}
      />
    </>
  );
}

export default function RoomDetailPage({ params }: { params: Promise<{ room: string }> }) {
  return (
    <Suspense fallback={<div className="container-site py-20 text-sm text-muted">Loading sector catalog…</div>}>
      <RoomContent params={params} />
    </Suspense>
  );
}
