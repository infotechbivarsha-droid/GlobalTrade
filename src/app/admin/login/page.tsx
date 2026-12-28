import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginClient } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
  title: "GTC Staff & Admin Sign In",
  description: "Internal operations sign in for Global Trade Concern Pvt. Ltd. staff to manage quotes, repair tickets, orders, and stock.",
};

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-canvas" />}>
      <LoginClient defaultPortal="staff" />
    </Suspense>
  );
}
