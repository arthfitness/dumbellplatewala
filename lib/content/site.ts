export const site = {
  name: "Arth Fitness",
  legalName: "Arth Fitness Private Limited",
  tagline: "Fitness Equipment Manufacturer in India",
  foundedYear: 1984,
  yearsExperience: "40+",
  certification: "ISO 9001:2008 Certified",
  address: {
    line1: "B-41, Naresh Park Extn. Industrial Area",
    line2: "Nangloi, New Delhi - 110041",
    full: "B-41, Naresh Park Extn. Industrial Area, Nangloi, New Delhi - 110041",
  },
  phones: ["+91 98106 18425"],
  email: "arthfitness@gmail.com",
  whatsapp: "919810618425",
  whatsappLink: "https://wa.me/919810618425",
  paymentLink: "https://razorpay.me/@arthfit",
  social: {
    facebook: "https://www.facebook.com/arthfitness/",
    youtube: "https://www.youtube.com/@arthfitnessprivatelimited9337",
    instagram: "https://www.instagram.com/arthfitness/?hl=en",
    linkedin: "https://www.linkedin.com/company/arthfit/",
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
