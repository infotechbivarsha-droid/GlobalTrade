import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { IMAGES } from "@/lib/data/mock";

export const metadata: Metadata = {
  title: "Completed Projects",
  description: "Explore residential, café, hotel, and corporate office spaces furnished by Global Trade Concern across Nepal.",
};

const portfolio = [
  {
    title: "Himalayan Brew Co.",
    category: "Café & Roastery",
    location: "Jhamsikhel, Lalitpur",
    summary: "Furnished a 90-seat specialty coffee space with 60 Como Moulded Chairs, solid oak café tables, and a custom leather booth lounge on a 3-week handover schedule.",
    image: IMAGES.business.src,
  },
  {
    title: "Meridian Tech Headquarters",
    category: "Corporate Office",
    location: "Sanepa, Lalitpur",
    summary: "Supplied 45 ergonomic mesh chairs, modular steel-and-walnut workstations, acoustic lounge seating, and a 14-seat executive boardroom table.",
    image: "/images/room-office.jpg",
  },
  {
    title: "Summit Courtyard Boutique Hotel",
    category: "Hospitality",
    location: "Lazimpat, Kathmandu",
    summary: "Delivered 28 custom king & queen platform beds, walnut wardrobes, lobby armchairs, blackout curtains, and restaurant dining suites.",
    image: "/images/room-hospitality.jpg",
  },
  {
    title: "Budhanilkantha Family Residence",
    category: "Residential",
    location: "Budhanilkantha, Kathmandu",
    summary: "Full-home furnishing including a custom-length caramel leather sectional, solid sheesham dining set, master suite bed, and outdoor terrace seating.",
    image: IMAGES.heroSlides[0].image.src,
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Spaces We Have Furnished"
        description="A glimpse at homes, cafés, offices, and hotels brought to life across Kathmandu Valley and beyond."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "For Business", href: "/business" },
          { label: "Projects" },
        ]}
        actions={
          <ButtonLink href="/quote?type=business" size="md">
            Discuss Your Project <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        }
      />

      <section className="container-site py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          {portfolio.map((p) => (
            <article key={p.title} className="overflow-hidden rounded-card border border-line bg-canvas transition-shadow hover:shadow-card">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" />
                <span className="absolute left-3.5 top-3.5 rounded bg-chrome/90 px-2.5 py-1 text-xs font-medium text-white">
                  {p.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs font-medium text-muted">{p.location}</p>
                <h2 className="display-heading mt-1 text-2xl font-medium text-ink">{p.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">{p.summary}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-card bg-chrome p-8 text-white md:flex md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h2 className="display-heading text-h2 text-white">Planning a Home or Commercial Fit-Out?</h2>
            <p className="mt-2 text-sm text-white/80">Send your floor plan or quantity list and our Kathmandu project team will prepare a tailored quote.</p>
          </div>
          <ButtonLink href="/quote?type=business" variant="highlight" size="lg" className="mt-6 md:mt-0">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
