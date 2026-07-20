import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import ContactInfoBlock from "@/components/shared/ContactInfoBlock";
import { marketCities } from "@/lib/content/market-cities";

export const metadata: Metadata = {
  title: "Market Area",
  description: "Arth Fitness supplies dumbbells, weight plates, kettlebells and mats across 21+ cities and regions in India and beyond.",
};

export default function MarketAreaPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Market Area" }]} />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Pan-India Reach" title="Market Area Locations" />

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
