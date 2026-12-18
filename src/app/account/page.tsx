import type { Metadata } from "next";
import { AccountClient } from "@/components/support/AccountClient";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "My Account",
  description: "View your Global Trade Concern orders, wishlist, and showroom appointments.",
};

export default function AccountPage() {
  return (
    <>
      <PageHeader
        title="My Account"
        description="Track recent deliveries, manage saved pieces, and reach our Kathmandu showroom team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Account" }]}
      />
      <AccountClient />
    </>
  );
}
