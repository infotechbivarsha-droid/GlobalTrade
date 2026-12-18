import type { Metadata } from "next";
import { PolicyLayout } from "@/components/support/PolicyLayout";

export const metadata: Metadata = { title: "Furniture Care Guides" };

export default function CarePage() {
  return (
    <PolicyLayout
      title="Furniture Care Guides"
      description="Simple routines to keep solid wood, leather, velvet, and bouclé looking fresh for years in Nepal's climate."
      sections={[
        {
          heading: "Solid Wood & Veneer (Sheesham, Oak, Walnut, Teak)",
          body: [
            "Dust weekly with a soft dry microfiber cloth moving along the wood grain. Use coasters under hot mugs and wipe moisture promptly.",
            "Keep timber pieces slightly away from harsh direct window sun or room heaters to prevent seasonal hairline drying.",
          ],
        },
        {
          heading: "Top-Grain Leather Upholstery",
          body: [
            "Wipe gently with a soft dry cloth and condition every 6–9 months with a pH-neutral leather balm. Avoid harsh chemical sprays or alcohol wipes.",
          ],
        },
        {
          heading: "Velvet, Bouclé & Linen Fabrics",
          body: [
            "Vacuum gently using a soft brush attachment every two weeks. Blot liquid spills immediately with a clean absorbent cloth — never rub aggressively.",
          ],
        },
      ]}
    />
  );
}
