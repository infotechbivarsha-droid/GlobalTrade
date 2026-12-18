import type { Metadata } from "next";
import { CartPageClient } from "@/components/commerce/CartPageClient";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your selected furniture pieces and proceed to Kathmandu checkout.",
};

export default async function CartPage() {
  const rec = await getProducts({ badges: ["bestseller", "ready_stock"], pageSize: 4 });

  return (
    <>
      <PageHeader
        title="Your Shopping Cart"
        description="Free delivery and assembly across Kathmandu Valley. Transparent NPR pricing with VAT included."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]}
      />
      <CartPageClient recommended={rec.items} />
    </>
  );
}
