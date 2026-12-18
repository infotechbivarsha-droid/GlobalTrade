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

export const categoryNav: NavLink[] = [
  { label: "Sofas", href: "/sofas" },
  { label: "Living", href: "/rooms/living-room" },
  { label: "Bedroom", href: "/rooms/bedroom" },
  { label: "Dining", href: "/dining" },
  { label: "Chairs & Tables", href: "/chairs" },
  { label: "Storage", href: "/storage" },
  { label: "Office", href: "/office-chairs" },
  { label: "Outdoor", href: "/outdoor" },
  { label: "Flooring & Curtains", href: "/curtains" },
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
