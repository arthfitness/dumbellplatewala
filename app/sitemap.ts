import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site-config";
import { productCategories } from "@/lib/content/products";
import { marketCities } from "@/lib/content/market-cities";
import { blogPosts } from "@/lib/content/blog";

// Real per-page "last updated" date pulled from the legal pages' own
// content (see the `updated` prop in app/disclaimer, /privacy-policy and
// /terms-and-conditions). Not `new Date()` — routes with no known real
// update date simply omit `lastModified` rather than claiming "today".
const LEGAL_UPDATED = new Date("2026-07-20");

function url(pathname: string) {
  return `${SITE.domain}${pathname}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: url("/") },
    { url: url("/about") },
    { url: url("/contact") },
    { url: url("/products") },
    { url: url("/market-area") },
    { url: url("/blog") },
    { url: url("/sitemap") },
    { url: url("/disclaimer"), lastModified: LEGAL_UPDATED },
    { url: url("/terms-and-conditions"), lastModified: LEGAL_UPDATED },
    { url: url("/privacy-policy"), lastModified: LEGAL_UPDATED },
  ];

  const productRoutes: MetadataRoute.Sitemap = productCategories.map((category) => ({
    url: url(`/products/${category.slug}`),
  }));

  const cityRoutes: MetadataRoute.Sitemap = marketCities.map((city) => ({
    url: url(`/market-area/${city.slug}`),
  }));

  // Blog posts carry a real per-post publish date, so lastModified is genuine here.
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.dateModified ?? post.datePublished),
  }));

  return [...staticRoutes, ...productRoutes, ...cityRoutes, ...blogRoutes];
}
