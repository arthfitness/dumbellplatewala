export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const productCategories = [
  { label: "Dumbbell", slug: "dumbbell" },
  { label: "Hex Dumbbell", slug: "hex-dumbbell" },
  { label: "Weight Plate", slug: "weight-plate" },
  { label: "Rubber Mat", slug: "rubber-mat" },
  { label: "Kettlebell", slug: "kettlebell" },
] as const;

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Products",
    href: "/products",
    children: productCategories.map((c) => ({
      label: c.label,
      href: `/products/${c.slug}`,
    })),
  },
  { label: "Market Area", href: "/market-area" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const footerLegalNav: NavLink[] = [
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Sitemap", href: "/sitemap" },
];
