import type { NextConfig } from "next";

// Task 8: cities retired from generateStaticParams (doorway-page
// consolidation) — kept here so the redirect list and the removal from
// lib/content/market-cities.ts stay in sync at a glance.
const RETIRED_CITY_SLUGS = [
  "chandigarh",
  "patna",
  "surat",
  "kochi",
  "indore",
  "bhubaneswar",
  "guwahati",
  "jammu-and-kashmir",
  "raipur",
  "ranchi",
  "bhopal",
];

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Non-www -> www. Requires both dumbbellplatewala.in and
      // www.dumbbellplatewala.in to be attached to this deployment at the
      // host/DNS layer; this rule only fires once traffic reaches Next.js.
      {
        source: "/:path*",
        has: [{ type: "host", value: "dumbbellplatewala.in" }],
        destination: "https://www.dumbbellplatewala.in/:path*",
        permanent: true,
      },
      ...RETIRED_CITY_SLUGS.map((slug) => ({
        source: `/market-area/${slug}`,
        destination: "/market-area",
        statusCode: 301,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
