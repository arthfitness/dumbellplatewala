/**
 * Canonical site-wide constants for SEO/schema code (metadata, JSON-LD,
 * sitemap, robots). `lib/content/site.ts` is the pre-existing UI-facing
 * config (used by Header/Footer/ContactForm/etc.) and derives its
 * overlapping fields (phones, email, whatsapp, social, address) from this
 * module so the domain, phone and address strings each live in exactly
 * one place.
 */
export const SITE = {
  domain: "https://www.dumbbellplatewala.in",
  name: "Arth Fitness",
  legalName: "Arth Fitness Private Limited",
  founded: "1984",
  yearsExperience: 40,
  phone: "+919810618425",
  phoneDisplay: "+91 98106 18425",
  email: "arthfitness@gmail.com",
  whatsapp: "919810618425",
  gst: "07AANCA2503Q1ZE",
  address: {
    street: "B-41, Naresh Park Extn. Industrial Area, Nangloi",
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110041",
    country: "IN",
  },
  geo: { lat: null as number | null, lng: null as number | null }, // TODO: fill from Google Business Profile
  googleMapsUrl: "https://www.google.com/maps?cid=10791704556606436046",
  social: [
    "https://www.facebook.com/arthfitness/",
    "https://www.youtube.com/@arthfitnessprivatelimited9337",
    "https://www.instagram.com/arthfitness/?hl=en",
    "https://www.linkedin.com/company/arthfit/",
  ],
  /**
   * Gates Product/Offer JSON-LD price data (Task 6d / 11B). Flip to true
   * only once a human has verified the price table data against the
   * legacy site / current reality. See lib/schema/builders.ts.
   */
  PRICES_VERIFIED: false,
} as const;