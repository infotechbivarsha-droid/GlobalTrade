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
  "living-room": ["sofas", "chairs", "tables", "tv-units", "decor"],
  bedroom: ["beds", "wardrobes", "mattresses", "tables", "chairs"],
  "dining-room": ["dining", "chairs", "tables", "storage", "decor"],
  office: ["office-chairs", "office-desks", "tables", "chairs", "safes"],
  outdoor: ["outdoor", "chairs", "tables", "decor", "dining"],
  hospitality: ["chairs", "dining", "sofas", "office-desks", "outdoor"],
};

export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((r) => ({ room: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ room: string }> }): Promise<Metadata> {
  const { room: slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) return { title: "Room Not Found" };
  return {
    title: `${room.name} Furniture`,
    description: `${room.tagline} — curated for modern Kathmandu interiors with free Valley delivery and 2-year warranty.`,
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
        description={`${room.tagline}. Delivered and assembled free across Kathmandu Valley.`}
        image={{ src: room.image.src, alt: room.image.alt }}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Rooms", href: "/rooms" },
          { label: room.name },
        ]}
        actions={
          <ButtonLink href="/custom" variant="highlight" size="md">
            Customise for Your {room.name} <ArrowRight className="h-4 w-4" />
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
    <Suspense fallback={<div className="container-site py-20 text-sm text-muted">Loading room collection…</div>}>
      <RoomContent params={params} />
    </Suspense>
  );
}
