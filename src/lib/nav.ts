export interface NavLink {
  label: string;
  href: string;
  badge?: string;
}

export interface MegaColumn {
  title: string;
  links: NavLink[];
}

export interface MegaFeatured {
  title: string;
  subtitle: string;
  href: string;
  image: string;
  cta: string;
}

export interface TopNavItem {
  key: string;
  label: string;
  href: string;
  highlight?: boolean;
  mega?: {
    columns: MegaColumn[];
    featured: MegaFeatured;
    footerLink: NavLink;
  };
}

/**
 * Curated 9-item primary navigation with tailored per-category mega menus.
 * Zero duplicates with the top utility bar.
 */
export const topNav: TopNavItem[] = [
  {
    key: "living",
    label: "Living",
    href: "/rooms/living-room",
    mega: {
      columns: [
        {
          title: "Sofas & Seating",
          links: [
            { label: "Sofas & Sectionals", href: "/sofas" },
            { label: "2-Seater Loveseats", href: "/sofas?seats=2" },
            { label: "Armchairs & Accent Chairs", href: "/chairs" },
            { label: "Lounge Chairs", href: "/chairs?type=lounge" },
          ],
        },
        {
          title: "Tables & Media",
          links: [
            { label: "Coffee & Center Tables", href: "/tables" },
            { label: "Side & Console Tables", href: "/tables?type=side" },
            { label: "TV Units & Media Consoles", href: "/tv-units" },
            { label: "Cabinets & Shelving", href: "/storage" },
          ],
        },
        {
          title: "Shop by Feature",
          links: [
            { label: "Ready Stock (2–4 Days)", href: "/ready-stock", badge: "Fast" },
            { label: "Custom-Made Sofas", href: "/custom" },
            { label: "Top-Grain Leather", href: "/sofas?material=leather" },
            { label: "Performance Velvet", href: "/sofas?material=velvet" },
          ],
        },
      ],
      featured: {
        title: "The Sunday Living Room",
        subtitle: "Sofas, oak coffee tables and floating media units curated to work together.",
        href: "/rooms/living-room",
        image: "/images/room-living.jpg",
        cta: "Explore Living Room",
      },
      footerLink: { label: "View all Living Room furniture", href: "/rooms/living-room" },
    },
  },
  {
    key: "bedroom",
    label: "Bedroom",
    href: "/rooms/bedroom",
    mega: {
      columns: [
        {
          title: "Beds & Sleep",
          links: [
            { label: "Queen & King Beds", href: "/beds" },
            { label: "Solid Wood Platform Beds", href: "/beds?style=platform" },
            { label: "Upholstered Beds", href: "/beds?style=upholstered" },
            { label: "Orthopaedic Mattresses", href: "/mattresses" },
          ],
        },
        {
          title: "Storage & Dressing",
          links: [
            { label: "Wardrobes & Armoires", href: "/wardrobes" },
            { label: "Chests of Drawers", href: "/storage" },
            { label: "Bedside Tables", href: "/tables?type=bedside" },
            { label: "Custom Bed Sizing", href: "/custom", badge: "Bespoke" },
          ],
        },
      ],
      featured: {
        title: "Calm Bedroom Retreats",
        subtitle: "Solid sheesham & walnut beds paired with tailored mattresses and wardrobes.",
        href: "/rooms/bedroom",
        image: "/images/bedroom-calm.jpg",
        cta: "Explore Bedroom",
      },
      footerLink: { label: "View all Bedroom furniture", href: "/rooms/bedroom" },
    },
  },
  {
    key: "dining",
    label: "Dining",
    href: "/dining",
    mega: {
      columns: [
        {
          title: "Dining Furniture",
          links: [
            { label: "4 & 6-Seater Dining Sets", href: "/dining" },
            { label: "Solid Wood Dining Tables", href: "/tables?type=dining" },
            { label: "Dining Chairs", href: "/chairs?type=dining" },
            { label: "Counter & Bar Stools", href: "/chairs?type=bar" },
          ],
        },
        {
          title: "Storage & Serving",
          links: [
            { label: "Sideboards & Buffets", href: "/storage?type=sideboard" },
            { label: "Crockery Cabinets", href: "/storage?type=cabinet" },
            { label: "Custom Table Lengths", href: "/custom" },
          ],
        },
      ],
      featured: {
        title: "Built for Gathering",
        subtitle: "Solid oak and ash tables made for everyday meals and Dashain feasts.",
        href: "/dining",
        image: "/images/room-dining.jpg",
        cta: "Explore Dining",
      },
      footerLink: { label: "View all Dining furniture", href: "/dining" },
    },
  },
  {
    key: "office",
    label: "Office",
    href: "/office-chairs",
    mega: {
      columns: [
        {
          title: "Chairs & Desks",
          links: [
            { label: "Ergonomic Office Chairs", href: "/office-chairs" },
            { label: "Study & Writing Desks", href: "/office-desks" },
            { label: "Executive Workstations", href: "/office-desks?type=executive" },
            { label: "Conference Tables", href: "/business" },
          ],
        },
        {
          title: "Storage & Security",
          links: [
            { label: "Bookcases & Shelving", href: "/storage?type=shelves" },
            { label: "Metal Office Furniture", href: "/metal-furniture" },
            { label: "Digital Safes & Security", href: "/safes" },
            { label: "Bulk Office Fit-Outs", href: "/business", badge: "B2B" },
          ],
        },
      ],
      featured: {
        title: "Workspaces That Last",
        subtitle: "Ergonomic seating and solid oak desks for home studies and full offices.",
        href: "/rooms/office",
        image: "/images/room-office.jpg",
        cta: "Explore Study & Office",
      },
      footerLink: { label: "View all Office furniture", href: "/rooms/office" },
    },
  },
  {
    key: "outdoor",
    label: "Outdoor",
    href: "/outdoor",
    mega: {
      columns: [
        {
          title: "Patio & Terrace",
          links: [
            { label: "Outdoor Lounge Chairs", href: "/outdoor" },
            { label: "Patio Sofa Sets", href: "/outdoor?type=sofas" },
            { label: "Garden Dining Tables", href: "/outdoor?type=dining" },
            { label: "Resort & Café Seating", href: "/business", badge: "Contract" },
          ],
        },
      ],
      featured: {
        title: "Weather-Ready Teak & Rope",
        subtitle: "Designed for Kathmandu rooftops, gardens, and hospitality terraces.",
        href: "/outdoor",
        image: "/images/room-outdoor.jpg",
        cta: "Explore Outdoor",
      },
      footerLink: { label: "View all Outdoor furniture", href: "/outdoor" },
    },
  },
  {
    key: "furnishings",
    label: "Furnishings",
    href: "/decor",
    mega: {
      columns: [
        {
          title: "Finishing Touches",
          links: [
            { label: "Decor & Lighting", href: "/decor" },
            { label: "Curtains & Blinds", href: "/curtains" },
            { label: "Engineered Wood Flooring", href: "/flooring" },
          ],
        },
      ],
      featured: {
        title: "Complete Your Interior",
        subtitle: "Lighting, tailored drapery, and engineered wood flooring under one roof.",
        href: "/decor",
        image: "/images/showroom-interior.jpg",
        cta: "Explore Furnishings",
      },
      footerLink: { label: "View all Decor & Furnishings", href: "/decor" },
    },
  },
  { key: "custom", label: "Custom Made", href: "/custom" },
  { key: "business", label: "For Business", href: "/business" },
  { key: "offers", label: "Offers", href: "/offers", highlight: true },
];

export const popularSearches = [
  "Leather Sofa",
  "Platform Bed",
  "Dining Chair",
  "Office Desk",
  "Wardrobe",
  "TV Unit",
];
