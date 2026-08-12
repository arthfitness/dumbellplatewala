import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import ContactInfoBlock from "@/components/shared/ContactInfoBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { collectionPageSchema } from "@/lib/schema/builders";
import { SITE } from "@/lib/site-config";
import { marketCities } from "@/lib/content/market-cities";

const title = "Gym Equipment Supplier Across India — 10+ Cities";
const description =
  "Arth Fitness supplies dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells to gyms, dealers and distributors across 10+ major Indian cities from our New Delhi facility.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/market-area" },
  openGraph: { title, description, url: "/market-area" },
  twitter: { title, description },
};

export default function MarketAreaPage() {
  const items = marketCities.map((city) => ({
    name: city.name,
    url: `${SITE.domain}/market-area/${city.slug}`,
  }));

  return (
    <>
      <JsonLd
        data={collectionPageSchema({
          name: title,
          description,
          url: `${SITE.domain}/market-area`,
          items,
        })}
      />
      <Breadcrumbs items={[{ label: "Market Area" }]} />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading as="h1" eyebrow="Pan-India Reach" title="Fitness Equipment Supplier Across India" />

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {marketCities.map((city, i) => (
              <RevealOnScroll key={city.slug} delay={Math.min(i * 0.03, 0.4)}>
                <Link
                  href={`/market-area/${city.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-alt px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-flame-500 hover:bg-flame-50"
                >
                  <span className="flex items-center gap-3">
                    <MapPin size={18} className="shrink-0 text-flame-500" />
                    <span className="text-sm font-medium text-ink">{city.name}</span>
                  </span>
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-flame-500 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-alt py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Reach Us" title="ARTH FITNESS PVT. LTD." />
          <div className="mt-10">
            <ContactInfoBlock />
          </div>
        </div>
      </section>
    </>
  );
}
