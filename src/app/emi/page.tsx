import type { Metadata } from "next";
import { PolicyLayout } from "@/components/support/PolicyLayout";

export const metadata: Metadata = { title: "0% EMI & Flexible Financing" };

export default function EmiPage() {
  return (
    <PolicyLayout
      title="0% Bank EMI & Flexible Payments"
      description="Furnish your home today and spread payments over 6 or 12 monthly installments at 0% interest."
      sections={[
        {
          heading: "How 0% EMI Works in Nepal",
          body: [
            "Orders above Rs. 25,000 can be split into 6 or 12 equal monthly installments at 0% interest using credit cards issued by partner Nepali banks.",
            "Select '0% Bank EMI / Card' during online checkout or complete the EMI slip directly at our Kathmandu showroom in under 5 minutes.",
          ],
        },
        {
          heading: "Digital Wallets & Cash on Delivery",
          body: [
            "We also accept instant payments via eSewa, Khalti, ConnectIPS, Fonepay QR, Visa/Mastercard, and Cash on Delivery across Kathmandu Valley.",
          ],
        },
      ]}
    />
  );
}
