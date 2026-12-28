import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getAllProductsFull, getBrands } from "@/lib/api";

export const metadata: Metadata = {
  title: "GTC Staff Operations & Admin Portal",
  description: "Internal Global Trade Concern dashboard for bulk quotations, repair tickets, orders, inventory, and B2B clients.",
};

export default async function AdminPage() {
  const [products, brands] = await Promise.all([getAllProductsFull(), getBrands()]);
  return <AdminDashboardClient products={products} brands={brands} />;
}
