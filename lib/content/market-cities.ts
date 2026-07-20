function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const marketCityNames = [
  "Delhi NCR",
  "Mumbai",
  "Nepal",
  "Jaipur",
  "Bangalore",
  "Chandigarh",
  "Kolkata",
  "Chennai",
  "Pune",
  "Patna",
  "Hyderabad",
  "Ahmedabad",
  "Surat",
  "Kochi",
  "Indore",
  "Bhubaneswar",
  "Guwahati",
  "Jammu and Kashmir",
  "Raipur",
  "Ranchi",
  "Bhopal",
] as const;

export type MarketCity = { name: string; slug: string };

export const marketCities: MarketCity[] = marketCityNames.map((name) => ({
  name,
  slug: slugify(name),
}));

export function getMarketCity(slug: string) {
  return marketCities.find((c) => c.slug === slug);
}
