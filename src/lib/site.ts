/** Business details — placeholders until the client confirms. */
export const site = {
  name: "Global Trade Concern",
  shortName: "GTC",
  tagline: "The world's finest furniture, brought home to Kathmandu.",
  description:
    "Global Trade Concern imports premium sofas, beds, dining, office and outdoor furniture from around the world, with custom-made options, free delivery in Kathmandu Valley and a showroom you can visit.",
  url: "https://globaltradeconcern.com.np",
  phone: "+977 1-4XXXXXX",
  phoneHref: "tel:+97714000000",
  whatsapp: "9779800000000",
  viber: "9779800000000",
  email: "hello@globaltradeconcern.com.np",
  address: {
    street: "Imadol, Lalitpur",
    city: "Lalitpur, Kathmandu Valley",
    country: "Nepal",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Imadol,Lalitpur,Nepal",
    mapEmbedUrl: "https://maps.google.com/maps?q=Imadol,Lalitpur,Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  hours: "Sun–Fri · 10:00–19:00",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
  },
  /** Which logo concept is live: "window" | "dovetail" | "route" */
  logoMark: "window" as "window" | "dovetail" | "route",
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
