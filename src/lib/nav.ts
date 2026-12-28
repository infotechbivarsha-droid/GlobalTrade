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
}

export interface CategoryNavItem extends NavLink {
  menu?: CategoryDropdown;
}

export const megaMenu: MegaColumn[] = [
  {
    title: "Steel Furniture (Chandi & KKS)",
    links: [
      { label: "Steel Daraz & Almirahs", href: "/steel-daraz" },
      { label: "4-Drawer Filing Cabinets", href: "/filing-cabinets" },
      { label: "Personal & Staff Lockers", href: "/lockers" },
      { label: "Slotted Angle Racks", href: "/angle-racks" },
      { label: "Glass-Door Steel Bookcases", href: "/bookcases" },
      { label: "Custom-Made Steel Daraz", href: "/custom", note: "18G / 20G" },
    ],
  },
  {
    title: "Chairs (Nepal, India & China)",
    links: [
      { label: "All Office Chairs", href: "/office-chairs" },
      { label: "Nepal Chairs (NCE)", href: "/office-chairs?origin=Nepal" },
      { label: "India Executive Chairs", href: "/office-chairs?origin=India" },
      { label: "China Ergonomic Mesh Chairs", href: "/office-chairs?origin=China" },
      { label: "Visitor & Training Chairs", href: "/visitor-seating" },
      { label: "Office & Reception Sofas", href: "/office-sofas" },
      { label: "3-Seater Waiting Benches", href: "/visitor-seating?type=bench" },
    ],
  },
  {
    title: "Godrej Safes & Padlocks",
    links: [
      { label: "Godrej Digital Safes", href: "/godrej-safes?type=digital" },
      { label: "Fire-Resistant Bank Vaults", href: "/godrej-safes?type=fire" },
      { label: "KKS Cash Boxes & Coffers", href: "/godrej-safes?brand=kks" },
      { label: "Godrej Navtal & Padlocks", href: "/padlocks" },
      { label: "Cabinet & Drawer Locks", href: "/padlocks?type=drawer" },
    ],
  },
  {
    title: "Office, Sofas & Services",
    links: [
      { label: "Office & Conference Tables", href: "/office-tables" },
      { label: "Office & Reception Sofas", href: "/office-sofas" },
      { label: "Office Stationery (Bulk)", href: "/stationery" },
      { label: "Repair & Maintenance", href: "/repair", note: "On-site" },
      { label: "Bulk Office Orders", href: "/business", note: "VAT" },
    ],
  },
];

export const categoryNav: CategoryNavItem[] = [
  {
    label: "Steel Daraz",
    href: "/steel-daraz",
    menu: {
      columns: [
        {
          title: "By Brand & Type",
          links: [
            { label: "Chandi Storwel Daraz", href: "/steel-daraz?brand=chandi" },
            { label: "KKS Heavy-Duty Almirahs", href: "/steel-daraz?brand=kks" },
            { label: "Glass-Door Steel Bookcases", href: "/bookcases" },
            { label: "Personal & Staff Lockers", href: "/lockers" },
            { label: "Custom-Made Steel Daraz", href: "/custom", note: "18G / 20G" },
          ],
        },
        {
          title: "Storage & Filing",
          links: [
            { label: "2, 3 & 4-Drawer Filing Cabinets", href: "/filing-cabinets" },
            { label: "Slotted Angle Steel Racks", href: "/angle-racks" },
            { label: "Cash Boxes & Coffers", href: "/godrej-safes?brand=kks" },
            { label: "All Steel Furniture", href: "/steel-furniture" },
          ],
        },
      ],
    },
  },
  {
    label: "Office Chairs",
    href: "/office-chairs",
    menu: {
      columns: [
        {
          title: "By Origin",
          links: [
            { label: "Nepal Chairs (NCE Supply)", href: "/office-chairs?origin=Nepal" },
            { label: "India Executive Chairs", href: "/office-chairs?origin=India" },
            { label: "China Ergonomic Mesh Chairs", href: "/office-chairs?origin=China" },
          ],
        },
        {
          title: "By Type",
          links: [
            { label: "High-Back Executive Chairs", href: "/office-chairs?type=executive" },
            { label: "Workstation Mesh Chairs", href: "/office-chairs?type=mesh" },
            { label: "Visitor & Training Chairs", href: "/visitor-seating" },
            { label: "3-Seater Waiting Benches", href: "/visitor-seating?type=bench" },
          ],
        },
      ],
    },
  },
  {
    label: "Safes & Locks",
    href: "/godrej-safes",
    menu: {
      columns: [
        {
          title: "Godrej & KKS Safes",
          links: [
            { label: "Godrej Fire-Resistant Vaults", href: "/godrej-safes?type=fire" },
            { label: "Godrej Digital Electronic Safes", href: "/godrej-safes?type=digital" },
            { label: "KKS Steel Safes & Cash Boxes", href: "/godrej-safes?brand=kks" },
            { label: "Bank & Cooperative Vault Quotes", href: "/quote?type=business&category=Godrej%20Safes" },
          ],
        },
        {
          title: "Padlocks & Hardware",
          links: [
            { label: "Godrej Navtal Brass Padlocks", href: "/padlocks" },
            { label: "Shutter & Heavy Security Locks", href: "/padlocks?type=shutter" },
            { label: "Cabinet & Drawer Locks", href: "/padlocks?type=drawer" },
            { label: "Safe & Lock Repair Service", href: "/repair?service=godrej_safe_lock", note: "Urgent" },
          ],
        },
      ],
    },
  },
  {
    label: "Filing & Racks",
    href: "/filing-cabinets",
    menu: {
      columns: [
        {
          title: "Filing & Cabinets",
          links: [
            { label: "4-Drawer Steel Filing Cabinets", href: "/filing-cabinets" },
            { label: "Glass-Door Steel Bookcases", href: "/bookcases" },
            { label: "6-Door Personal Staff Lockers", href: "/lockers" },
          ],
        },
        {
          title: "Warehouse & Archives",
          links: [
            { label: "Slotted Angle Steel Racks", href: "/angle-racks" },
            { label: "Bulk Archive Setup", href: "/rooms/warehouses-archives" },
            { label: "Custom Rack Dimensions", href: "/custom" },
          ],
        },
      ],
    },
  },
  {
    label: "Office Sofas",
    href: "/office-sofas",
    menu: {
      columns: [
        {
          title: "Office & Reception Seating",
          links: [
            { label: "3-Seater Reception Sofas", href: "/office-sofas?type=3-seater" },
            { label: "Executive Cabin Leatherette Sofas", href: "/office-sofas?type=executive" },
            { label: "3-Seater Steel Waiting Benches", href: "/visitor-seating?type=bench" },
            { label: "Visitor & Conference Chairs", href: "/visitor-seating" },
          ],
        },
        {
          title: "Office Desking",
          links: [
            { label: "Steel & Pedestal Office Tables", href: "/office-tables" },
            { label: "Conference & Director Tables", href: "/office-tables?type=conference" },
            { label: "Executive & Reception Sector", href: "/rooms/executive-receptions" },
            { label: "Corporate Offices Sector", href: "/rooms/corporate-office" },
          ],
        },
      ],
    },
  },
  { label: "Padlocks", href: "/padlocks" },
  { label: "Stationery", href: "/stationery" },
  { label: "Custom Steel", href: "/custom" },
  { label: "Repair & AMC", href: "/repair", accent: true },
  { label: "For Business", href: "/business" },
];

export const popularSearches = [
  "Steel Daraz",
  "Godrej Safe",
  "Office Chairs",
  "Chandi Filing Cabinet",
  "KKS Angle Rack",
  "Office Sofa",
  "Padlocks",
  "Office Stationery",
];
