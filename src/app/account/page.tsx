import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountClient } from "@/components/support/AccountClient";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage Global Trade Concern VAT quotations, orders, repair tickets, and company billing details.",
};

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="container-site py-20 text-sm text-muted">Loading your account…</div>}>
      <AccountClient />
    </Suspense>
  );
}
