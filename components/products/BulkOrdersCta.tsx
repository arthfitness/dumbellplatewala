"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { WhatsappIcon } from "@/components/shared/SocialIcons";
import { SITE } from "@/lib/site-config";
import { marketCities } from "@/lib/content/market-cities";
import { analytics } from "@/lib/analytics";

const FEATURED_CITY_SLUGS = ["delhi-ncr", "mumbai", "bangalore", "hyderabad"];

export default function BulkOrdersCta({ category }: { category: ProductCategory }) {
  const message = encodeURIComponent(`Hi, I'd like a quote for ${category.name}`);
  const whatsappHref = `https://wa.me/${SITE.whatsapp}?text=${message}`;

  const featuredCities = FEATURED_CITY_SLUGS.map((slug) => marketCities.find((c) => c.slug === slug)).filter(
    (c): c is NonNullable<typeof c> => Boolean(c),
  );
  const otherCitiesCount = marketCities.length - featuredCities.length;

  return (
    <section className="bg-gradient-to-br from-flame-600 via-flame-500 to-flame-600 py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            Bulk Orders, MOQ &amp; Lead Times
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Talk to our team about {category.name.toLowerCase()} minimum order quantities, pricing tiers
            and dispatch timelines for your business.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.whatsappClick(`product_bulk_cta_${category.slug}`)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-flame-600 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
            >
              <WhatsappIcon size={16} />
              WhatsApp Us
            </a>
            <a
              href={`tel:${SITE.phone}`}
              onClick={() => analytics.phoneClick(`product_bulk_cta_${category.slug}`)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
            >
              <Phone size={16} />
              {SITE.phoneDisplay}
            </a>
          </div>
          {featuredCities.length > 0 && (
            <p className="mx-auto mt-8 max-w-2xl text-sm text-white/80">
              Supplying {category.name.toLowerCase()} to gyms in{" "}
              {featuredCities.map((city, i) => (
                <span key={city.slug}>
                  <Link href={`/market-area/${city.slug}`} className="font-semibold underline underline-offset-2 hover:text-white">
                    {city.name}
                  </Link>
                  {i < featuredCities.length - 1 ? ", " : " "}
                </span>
              ))}
              {otherCitiesCount > 0 && (
                <>
                  and{" "}
                  <Link href="/market-area" className="font-semibold underline underline-offset-2 hover:text-white">
                    {otherCitiesCount} other cities
                  </Link>
                  .
                </>
              )}
            </p>
          )}
          <p className="mt-6 text-xs text-white/70">
            Manufacturing since {SITE.founded} · GST {SITE.gst} · Pan-India dispatch · Bulk orders welcome
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
