export type MarketCity = {
  name: string;
  slug: string;
  /** 300-500 word unique intro for this city. CONTENT NEEDED — do not template. */
  uniqueIntro: string;
  /** Real dispatch/transit time from the Delhi facility. CONTENT NEEDED. */
  transitTime: string;
  /** Product categories that move best in this market. CONTENT NEEDED. */
  topProducts: string[];
  /** City-specific FAQ pairs. CONTENT NEEDED. */
  localFaqs: { question: string; answer: string }[];
  /** Slugs of other surviving cities that are genuinely nearby/related markets. */
  nearbyCities: string[];
};

/**
 * Task 8: consolidated from 21 near-identical doorway pages down to 10
 * genuinely differentiated ones. The 11 retired slugs (chandigarh, patna,
 * surat, kochi, indore, bhubaneswar, guwahati, jammu-and-kashmir, raipur,
 * ranchi, bhopal) 301-redirect to /market-area — see next.config.ts.
 */
export const marketCities: MarketCity[] = [
  {
    name: "Delhi NCR",
    slug: "delhi-ncr",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["jaipur", "nepal"],
  },
  {
    name: "Mumbai",
    slug: "mumbai",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["pune", "ahmedabad"],
  },
  {
    name: "Nepal",
    slug: "nepal",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["delhi-ncr", "kolkata"],
  },
  {
    name: "Jaipur",
    slug: "jaipur",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["delhi-ncr", "ahmedabad"],
  },
  {
    name: "Bangalore",
    slug: "bangalore",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["chennai", "hyderabad"],
  },
  {
    name: "Kolkata",
    slug: "kolkata",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["nepal", "delhi-ncr"],
  },
  {
    name: "Chennai",
    slug: "chennai",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["bangalore", "hyderabad"],
  },
  {
    name: "Pune",
    slug: "pune",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["mumbai", "ahmedabad"],
  },
  {
    name: "Hyderabad",
    slug: "hyderabad",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["bangalore", "chennai"],
  },
  {
    name: "Ahmedabad",
    slug: "ahmedabad",
    uniqueIntro: "", // CONTENT NEEDED
    transitTime: "", // CONTENT NEEDED
    topProducts: [], // CONTENT NEEDED
    localFaqs: [], // CONTENT NEEDED
    nearbyCities: ["mumbai", "jaipur"],
  },
];

export function getMarketCity(slug: string) {
  return marketCities.find((c) => c.slug === slug);
}
