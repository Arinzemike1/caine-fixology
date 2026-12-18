/**
 * Site-wide settings. Update the contact details before going live.
 */
export const site = {
  name: "Caine Fixology",
  shortName: "Caine",
  tagline: "Repairs for everything in your home",
  description:
    "Phones, laptops, fridges, TVs, air conditioners and more. Tell Caine Fixology what's broken and we'll get it working again.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cainefixology.com",
  contact: {
    email: "Cainefixology@gmail.com",
    phone: "07014294023",
    secondaryPhone: "09169730373",
    location: "Lagos, Nigeria",
  },
  /** Leave a value empty to hide that icon in the footer. */
  social: {
    instagram: "",
    x: "",
    facebook: "",
    whatsapp: "",
  },
  legal: {
    companyName: "Caine Fixology",
    lastUpdated: "18 December 2026",
  },
} as const;
