import type { Metadata } from "next";
import { PolicyLayout } from "@/components/support/PolicyLayout";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      description="How Global Trade Concern handles your contact, delivery, and order information."
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "When you place an order, request a custom quote, or book a showroom appointment, we collect only the details required to serve you — your name, phone number, email (optional), and delivery address.",
          ],
        },
        {
          heading: "How We Use Your Details",
          body: [
            "We use your contact details strictly to coordinate delivery, assembly, VAT invoicing, warranty support, and — only if you subscribe — occasional showroom collection updates.",
            "We never sell or rent customer details to third parties.",
          ],
        },
      ]}
    />
  );
}
