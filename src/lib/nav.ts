export interface NavLink {
  label: string;
  href: string;
  note?: string;
  accent?: boolean;
}

export interface MegaColumn {
  title: string;
  links: NavLink[];
}

export interface CategoryDropdown {
  columns: MegaColumn[];
  feature: {
    title: string;
    subtitle: string;
    href: string;
    image: string;
    cta: string;
  };
}

export interface CategoryNavItem extends NavLink {
  menu?: CategoryDropdown;
}

export const megaMenu: MegaColumn[] = [
  {
    title: "Living & Bedroom",
    links: [
      { label: "Sofas & Sectionals", href: "/sofas" },
      { label: "Armchairs & Accent Chairs", href: "/chairs" },
      { label: "Coffee & Side Tables", href: "/tables" },
      { label: "TV Units", href: "/tv-units" },
      { label: "Beds", href: "/beds" },
      { label: "Wardrobes", href: "/wardrobes" },
      { label: "Mattresses", href: "/mattresses" },
    ],
  },
  {
    title: "Dining & Storage",
    links: [
      { label: "Dining Sets", href: "/dining" },
      { label: "Dining Chairs", href: "/chairs?type=dining" },
      { label: "Sideboards & Cabinets", href: "/storage" },
      { label: "Shelves & Bookcases", href: "/storage?type=shelves" },
    ],
  },
  {
    title: "Office & Business",
    links: [
      { label: "Office Chairs", href: "/office-chairs" },
      { label: "Desks & Workstations", href: "/office-desks" },
      { label: "Metal Furniture", href: "/metal-furniture" },
      { label: "Safes & Security", href: "/safes" },
      { label: "Café & Hotel Projects", href: "/business", note: "Bulk pricing" },
    ],
  },
  {
    title: "Outdoor & Furnishing",
    links: [
      { label: "Outdoor Furniture", href: "/outdoor" },
      { label: "Decor & Lighting", href: "/decor" },
      { label: "Curtains & Blinds", href: "/curtains" },
      { label: "Flooring", href: "/flooring" },
    ],
  },
];

export const categoryNav: CategoryNavItem[] = [
  {
    label: "Sofas",
    href: "/sofas",
    menu: {
      columns: [
        {
          title: "By Style",
          links: [
            { label: "3-Seater Sofas", href: "/sofas?style=3-seater" },
            { label: "L-Shaped Sectionals", href: "/sofas?style=sectional" },
            { label: "2-Seater & Loveseats", href: "/sofas?style=2-seater" },
            { label: "Sofa-Cum-Beds", href: "/sofas?style=sofa-bed" },
            { label: "Recliners & Loungers", href: "/sofas?style=recliner" },
            { label: "Modular Sectionals", href: "/sofas?style=modular" },
          ],
        },
        {
          title: "By Upholstery",
          links: [
            { label: "Top-Grain Leather Sofas", href: "/sofas?material=leather" },
            { label: "Performance Velvet Sofas", href: "/sofas?material=velvet" },
            { label: "Bouclé & Textured Fabric", href: "/sofas?material=boucle" },
            { label: "Washable Slipcover Sofas", href: "/sofas?material=cotton" },
            { label: "Custom Size & Fabric", href: "/custom?category=sofas", note: "3–4 wks" },
          ],
        },
        {
          title: "Quick Shop",
          links: [
            { label: "Ready Stock (48h Delivery)", href: "/sofas?stock=ready" },
            { label: "Under Rs. 1,00,000", href: "/sofas?maxPrice=100000" },
            { label: "Best Selling Sofas", href: "/sofas?sort=popular" },
            { label: "Shop All Sofas", href: "/sofas" },
          ],
        },
      ],
      feature: {
        title: "Tailored Sofas & Sectionals",
        subtitle: "Pick exact length, corner side, foam firmness, and upholstery at our Kathmandu showroom.",
        href: "/sofas",
        image: "/images/hero-slide-3.jpg",
        cta: "Explore Sofas",
      },
    },
  },
  {
    label: "Living",
    href: "/rooms/living-room",
    menu: {
      columns: [
        {
          title: "Seating",
          links: [
            { label: "Sofas & Sectionals", href: "/sofas" },
            { label: "Armchairs & Accent Chairs", href: "/chairs" },
            { label: "Ottomans & Poufs", href: "/chairs?type=ottoman" },
            { label: "Lounge & Reading Chairs", href: "/chairs?type=lounge" },
          ],
        },
        {
          title: "Tables & Media",
          links: [
            { label: "Coffee & Center Tables", href: "/tables" },
            { label: "Side & Nesting Tables", href: "/tables?type=side" },
            { label: "TV Units & Media Consoles", href: "/tv-units" },
            { label: "Console & Entryway Tables", href: "/tables?type=console" },
          ],
        },
        {
          title: "Finishing Touches",
          links: [
            { label: "Decor & Lighting", href: "/decor" },
            { label: "Curtains & Blinds", href: "/curtains" },
            { label: "Shop Complete Living Sets", href: "/rooms/living-room" },
          ],
        },
      ],
      feature: {
        title: "Living Room Collections",
        subtitle: "Coordinated sofas, solid wood tables, and media consoles curated for airy modern lounges.",
        href: "/rooms/living-room",
        image: "/images/room-living.jpg",
        cta: "Shop Living Room",
      },
    },
  },
  {
    label: "Bedroom",
    href: "/rooms/bedroom",
    menu: {
      columns: [
        {
          title: "Beds",
          links: [
            { label: "King Size Beds", href: "/beds?size=king" },
            { label: "Queen Size Beds", href: "/beds?size=queen" },
            { label: "Hydraulic Storage Beds", href: "/beds?type=storage" },
            { label: "Upholstered Platform Beds", href: "/beds?type=upholstered" },
            { label: "Solid Wood Beds", href: "/beds?material=wood" },
          ],
        },
        {
          title: "Storage & Sleep",
          links: [
            { label: "Wardrobes & Armoires", href: "/wardrobes" },
            { label: "Orthopedic & Pocket Mattresses", href: "/mattresses" },
            { label: "Bedside Tables", href: "/tables?type=bedside" },
            { label: "Chests of Drawers & Dressers", href: "/storage?type=dressers" },
          ],
        },
      ],
      feature: {
        title: "Calm Bedroom Sanctuaries",
        subtitle: "Solid wood frames, quiet hydraulic storage, and supportive mattresses built for restful nights.",
        href: "/rooms/bedroom",
        image: "/images/room-bedroom.jpg",
        cta: "Shop Bedroom",
      },
    },
  },
  {
    label: "Dining",
    href: "/dining",
    menu: {
      columns: [
        {
          title: "Dining Sets",
          links: [
            { label: "4-Seater Dining Sets", href: "/dining?seats=4" },
            { label: "6-Seater Dining Sets", href: "/dining?seats=6" },
            { label: "8-Seater Dining Sets", href: "/dining?seats=8" },
            { label: "Round & Marble-Top Sets", href: "/dining?shape=round" },
          ],
        },
        {
          title: "Pieces & Storage",
          links: [
            { label: "Solid Wood Dining Tables", href: "/tables?type=dining" },
            { label: "Dining Chairs & Benches", href: "/chairs?type=dining" },
            { label: "Bar & Counter Stools", href: "/chairs?type=bar" },
            { label: "Crockery Units & Sideboards", href: "/storage?type=sideboards" },
          ],
        },
      ],
      feature: {
        title: "Built for Gathering",
        subtitle: "Teak, oak, and sintered-stone dining sets sized cleanly for Kathmandu apartments and family homes.",
        href: "/dining",
        image: "/images/room-dining.jpg",
        cta: "Shop Dining",
      },
    },
  },
  {
    label: "Chairs & Tables",
    href: "/chairs",
    menu: {
      columns: [
        {
          title: "Chairs",
          links: [
            { label: "Accent & Lounge Chairs", href: "/chairs" },
            { label: "Dining Chairs", href: "/chairs?type=dining" },
            { label: "Ergonomic Office Chairs", href: "/office-chairs" },
            { label: "Café & Bistro Seating", href: "/chairs?type=cafe" },
            { label: "Bar Stools", href: "/chairs?type=bar" },
          ],
        },
        {
          title: "Tables",
          links: [
            { label: "Coffee & Center Tables", href: "/tables" },
            { label: "Side & End Tables", href: "/tables?type=side" },
            { label: "Study & Work Desks", href: "/office-desks" },
            { label: "Console Tables", href: "/tables?type=console" },
          ],
        },
      ],
      feature: {
        title: "Sculptural Chairs & Tables",
        subtitle: "Statement silhouettes in walnut, bouclé, leather, and brushed steel — ready to anchor any corner.",
        href: "/chairs",
        image: "/images/moody-chair.jpg",
        cta: "Shop Chairs & Tables",
      },
    },
  },
  {
    label: "Storage",
    href: "/storage",
    menu: {
      columns: [
        {
          title: "Home Storage",
          links: [
            { label: "Wardrobes & Closets", href: "/wardrobes" },
            { label: "TV Units & Media Consoles", href: "/tv-units" },
            { label: "Sideboards & Credenzas", href: "/storage" },
            { label: "Bookshelves & Display Racks", href: "/storage?type=shelves" },
            { label: "Shoe Cabinets & Entryway", href: "/storage?type=shoe" },
          ],
        },
        {
          title: "Security & Utility",
          links: [
            { label: "Metal Cabinets & Filing", href: "/metal-furniture" },
            { label: "Digital & Fireproof Safes", href: "/safes" },
            { label: "Custom Built-In Wardrobes", href: "/custom?category=wardrobes", note: "Made to measure" },
          ],
        },
      ],
      feature: {
        title: "Clean, Clutter-Free Storage",
        subtitle: "Fluted walnut sideboards, modular wardrobes, and heavy-duty security safes for home or office.",
        href: "/storage",
        image: "/images/lifestyle-custom.jpg",
        cta: "Shop Storage",
      },
    },
  },
  {
    label: "Office",
    href: "/office-chairs",
    menu: {
      columns: [
        {
          title: "Workspaces",
          links: [
            { label: "Ergonomic Mesh Chairs", href: "/office-chairs?type=mesh" },
            { label: "Executive Leather Chairs", href: "/office-chairs?type=executive" },
            { label: "Executive & Study Desks", href: "/office-desks" },
            { label: "Multi-Seat Workstations", href: "/office-desks?type=workstation" },
            { label: "Conference Tables", href: "/office-desks?type=conference" },
          ],
        },
        {
          title: "Commercial & Bulk",
          links: [
            { label: "Metal Lockers & Filing", href: "/metal-furniture" },
            { label: "Office Safes & Security", href: "/safes" },
            { label: "Full Office Fit-Outs", href: "/business", note: "Bulk pricing" },
            { label: "Request a B2B Quote", href: "/quote?type=business" },
          ],
        },
      ],
      feature: {
        title: "Ergonomic Offices & Studios",
        subtitle: "Lumbar-certified seating, acoustic workstations, and turnkey corporate supply across Nepal.",
        href: "/rooms/office",
        image: "/images/room-office.jpg",
        cta: "Shop Office",
      },
    },
  },
  {
    label: "Outdoor",
    href: "/outdoor",
    menu: {
      columns: [
        {
          title: "Patio & Terrace",
          links: [
            { label: "Outdoor Lounge Sets", href: "/outdoor?type=lounge" },
            { label: "Balcony & Bistro Sets", href: "/outdoor?type=bistro" },
            { label: "Outdoor Dining Tables", href: "/outdoor?type=dining" },
            { label: "Swing & Resort Chairs", href: "/outdoor?type=swing" },
            { label: "Poolside & Garden Umbrellas", href: "/outdoor?type=shade" },
          ],
        },
      ],
      feature: {
        title: "Weather-Ready Outdoor Living",
        subtitle: "All-weather wicker, treated teak, and powder-coated aluminium built for Kathmandu sun and monsoon.",
        href: "/outdoor",
        image: "/images/room-outdoor.jpg",
        cta: "Shop Outdoor",
      },
    },
  },
  {
    label: "Flooring & Curtains",
    href: "/curtains",
    menu: {
      columns: [
        {
          title: "Window Treatments",
          links: [
            { label: "Blackout & Sheer Curtains", href: "/curtains" },
            { label: "Roller & Zebra Blinds", href: "/curtains?type=blinds" },
            { label: "Motorized Drapery Tracks", href: "/curtains?type=motorized" },
          ],
        },
        {
          title: "Flooring & Decor",
          links: [
            { label: "SPC & Laminate Wood Flooring", href: "/flooring" },
            { label: "Wall-to-Wall Carpets & Rugs", href: "/flooring?type=rugs" },
            { label: "Lighting & Mirrors", href: "/decor" },
            { label: "Book Free Home Measurement", href: "/visit", note: "Free visit" },
          ],
        },
      ],
      feature: {
        title: "Complete Interior Finishes",
        subtitle: "On-site measurement, swatch sampling, and neat installation for flooring, blinds, and drapery.",
        href: "/curtains",
        image: "/images/showroom-interior.jpg",
        cta: "Explore Finishes",
      },
    },
  },
  { label: "Custom Made", href: "/custom" },
  { label: "For Business", href: "/business" },
  { label: "Offers", href: "/offers", accent: true },
];

export const popularSearches = [
  "Leather Sofa",
  "Platform Bed",
  "Dining Chair",
  "Office Desk",
  "Wardrobe",
  "TV Unit",
];
