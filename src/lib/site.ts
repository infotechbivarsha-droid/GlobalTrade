/** Business details — placeholders for live phone/email until client confirms final numbers. */
export const site = {
  name: "Global Trade Concern Pvt. Ltd.",
  shortName: "GTC",
  tagline: "Nepal's trusted supplier of steel furniture, office chairs, Godrej safes, locks, stationery & repair.",
  description:
    "Authorized dealer for Godrej Safes, Chandi Steel, KKS, and NCE office seating in Nepal — steel daraz, filing cabinets, office chairs, office sofas, padlocks, stationery, custom steel daraz, and on-site repair.",
  url: "https://globaltradeconcern.com.np",
  phone: "+977 1-4XXXXXX",
  phoneHref: "tel:+97714000000",
  whatsapp: "9779800000000",
  email: "sales@globaltradeconcern.com.np",
  address: {
    street: "Imadol, Lalitpur",
    city: "Lalitpur, Kathmandu Valley",
    country: "Nepal",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Imadol,Lalitpur,Nepal",
    mapEmbedUrl: "https://maps.google.com/maps?q=Imadol,Lalitpur,Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  hours: "Sun–Fri · 09:30–18:30",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
