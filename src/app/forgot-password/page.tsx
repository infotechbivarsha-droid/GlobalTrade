import type { Metadata } from "next";
import { ForgotPasswordClient } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
  title: "Forgot Password — Account Recovery",
  description: "Reset your Global Trade Concern Pvt. Ltd. customer or corporate account password.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />;
}
