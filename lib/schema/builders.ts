import { SITE } from "@/lib/site-config";

const ORG_ID = `${SITE.domain}/#organization`;
const LOCAL_BUSINESS_ID = `${SITE.domain}/#localbusiness`;

const postalAddress = {
  "@type": "PostalAddress" as const,
  streetAddress: SITE.address.street,
  addressLocality: SITE.address.locality,
  addressRegion: SITE.address.region,
  postalCode: SITE.address.postalCode,
  addressCountry: SITE.address.country,
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.domain,
    logo: {
      "@type": "ImageObject",
      url: `${SITE.domain}/images/hero/arthfitness-logo.png`,
      width: 992,
      height: 812,
    },
    foundingDate: SITE.founded,
    address: postalAddress,
    telephone: SITE.phone,
    email: SITE.email,
    sameAs: [...SITE.social],
    taxID: SITE.gst,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.phone,
      contactType: "sales",
      email: SITE.email,
      availableLanguage: ["en", "hi"],
      areaServed: "IN",
    },
  };
}

export function localBusinessSchema() {
  const hasGeo = SITE.geo.lat !== null && SITE.geo.lng !== null;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": LOCAL_BUSINESS_ID,
    parentOrganization: { "@id": ORG_ID },
    name: SITE.name,
    url: SITE.domain,
    image: `${SITE.domain}/images/hero/arthfitness-logo.png`,
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "₹₹",
    address: postalAddress,
    // TODO: openingHoursSpecification — confirm real hours before adding; not fabricated here.
    ...(hasGeo
      ? { geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } }
      : {}),
    hasMap: SITE.googleMapsUrl,
  };
}

export function breadcrumbSchema(items: readonly { name: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: `${SITE.domain}${item.href}` } : {}),
    })),
  };
}

type ProductVariant = {
  name: string;
  sku: string;
  /** Omit when the variant doesn't actually vary by weight (e.g. mat thickness in mm). */
  weightKg?: number;
  price: number;
  url: string;
  image: string;
  material?: string;
};

function priceValidUntil(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
}

/**
 * Task 6d / 11B hard block: the `offers` sub-property is gated behind
 * SITE.PRICES_VERIFIED (currently false — no manifest/human price
 * verification exists in this repo). Everything else in the ProductGroup
 * ships regardless. Flip the flag once prices are confirmed.
 */
export function productGroupSchema(args: {
  name: string;
  description: string;
  brand: string;
  image: string;
  variants: readonly ProductVariant[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: args.name,
    description: args.description,
    brand: { "@type": "Brand", name: args.brand },
    manufacturer: { "@id": ORG_ID },
    variesBy: [`https://schema.org/${args.variants.every((v) => v.weightKg !== undefined) ? "weight" : "size"}`],
    image: args.image,
    hasVariant: args.variants.map((v) => ({
      "@type": "Product",
      name: v.name,
      sku: v.sku,
      image: v.image,
      ...(v.weightKg !== undefined
        ? { weight: { "@type": "QuantitativeValue", value: v.weightKg, unitCode: "KGM" } }
        : {}),
      ...(v.material ? { material: v.material } : {}),
      ...(SITE.PRICES_VERIFIED
        ? {
            offers: {
              "@type": "Offer",
              price: v.price,
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              itemCondition: "https://schema.org/NewCondition",
              priceValidUntil: priceValidUntil(),
              seller: { "@id": ORG_ID },
              url: v.url,
            },
          }
        : {}),
    })),
  };
}

export function articleSchema(args: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: args.headline,
    description: args.description,
    image: [args.image],
    datePublished: args.datePublished,
    dateModified: args.dateModified ?? args.datePublished,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": args.url },
    url: args.url,
  };
}

/**
 * Note on FAQPage: Google restricted FAQ rich results to government and
 * health-authority sites in August 2023, so this will NOT produce a rich
 * result for this site. It is emitted because it is valid, accurate and
 * machine-readable for other consumers — not because it earns SERP real
 * estate. Only attach it to blocks that are genuinely Q&A on the page.
 */
export function faqSchema(questions: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

export function videoSchema(args: {
  name: string;
  description: string;
  thumbnailUrl: string;
  embedUrl: string;
  contentUrl: string;
  uploadDate?: string;
  duration?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: args.name,
    description: args.description,
    thumbnailUrl: [args.thumbnailUrl],
    embedUrl: args.embedUrl,
    contentUrl: args.contentUrl,
    // uploadDate/duration deliberately omitted when unknown rather than guessed.
    ...(args.uploadDate ? { uploadDate: args.uploadDate } : {}),
    ...(args.duration ? { duration: args.duration } : {}),
  };
}

export function collectionPageSchema(args: {
  name: string;
  description: string;
  url: string;
  items: readonly { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: args.name,
    description: args.description,
    url: args.url,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: args.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };
}

// Task 6h — deliberately NOT implemented:
// - Review / AggregateRating: no reviews have been collected. Marking up
//   ratings that don't exist is a manual-action risk.
//   TODO: add AggregateRating once real reviews are collected.
// - WebSite + SearchAction: there is no site search endpoint on this site.
//   Add only if/when on-site search is built.
