import { SITE } from "@/lib/site-config";

export const site = {
  name: SITE.name,
  legalName: SITE.legalName,
  tagline: "Fitness Equipment Manufacturer in India",
  foundedYear: 1984,
  yearsExperience: `${SITE.yearsExperience}+`,
  certification: "ISO 9001:2008 Certified",
  address: {
    line1: SITE.address.street,
    line2: `${SITE.address.locality} - ${SITE.address.postalCode}`,
    full: `${SITE.address.street}, ${SITE.address.locality} - ${SITE.address.postalCode}`,
  },
  phones: [SITE.phoneDisplay],
  email: SITE.email,
  whatsapp: SITE.whatsapp,
  whatsappLink: `https://wa.me/${SITE.whatsapp}`,
  paymentLink: "https://razorpay.me/@arthfit",
  social: {
    facebook: SITE.social[0],
    youtube: SITE.social[1],
    instagram: SITE.social[2],
    linkedin: SITE.social[3],
  },
  mapEmbedSrc: "https://www.google.com/maps?cid=10791704556606436046&output=embed",
  brandTiers: [
    {
      name: "Forever",
      tier: "Premium",
      description:
        "Our flagship premium range: stylish, high-performance equipment engineered for commercial gyms and serious training environments.",
    },
    {
      name: "Grab & Fit",
      tier: "Mid-Market",
      description:
        "Reliable, affordable equipment built for everyday training, a favourite among growing gyms and fitness studios.",
    },
    {
      name: "Fiton",
      tier: "Value",
      description:
        "Our entry-level flagship brand, designed for value-conscious buyers who still expect durability and safety.",
    },
  ],
  stats: [
    { label: "Years of Experience", value: 40, suffix: "+" },
    { label: "Product Lines", value: 20, suffix: "+" },
    { label: "Cities Served", value: 21, suffix: "+" },
    { label: "Happy Clients", value: 500, suffix: "+" },
  ],
} as const;
