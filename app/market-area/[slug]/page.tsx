import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Factory, Gem, Globe2, Handshake } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import ContactInfoBlock from "@/components/shared/ContactInfoBlock";
import CtaBanner from "@/components/shared/CtaBanner";
import { getMarketCity, marketCities } from "@/lib/content/market-cities";
import { productCategories } from "@/lib/content/products";

const whyChooseUs = [
  {
    title: "Specialized Manufacturing Expertise",
    description: "Decades of focused experience building strength-training equipment.",
    icon: Factory,
  },
  {
    title: "Premium-Grade Materials",
    description: "Sourced and tested inputs that hold up to years of heavy use.",
    icon: Gem,
  },
  {
    title: "Reliable Regional Logistics",
    description: "Consistent dispatch and delivery timelines to this region from our Delhi facility.",
    icon: Globe2,
  },
  {
    title: "Customer-Centric Approach",
    description: "Personalised service, fast lead times, and support after the sale.",
    icon: Handshake,
  },
];

export function generateStaticParams() {
  return marketCities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = getMarketCity(slug);
  if (!city) return {};
  return {
    title: `Fitness Equipment Supplier in ${city.name}`,
    description: `Arth Fitness supplies dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells to gyms, dealers and distributors in ${city.name}.`,
  };
}

export default async function MarketCityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getMarketCity(slug);
  if (!city) notFound();

  return (
    <>
      <Breadcrumbs items={[{ label: "Market Area", href: "/market-area" }, { label: city.name }]} />

      <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 16px)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealOnScroll>
            <span className="section-heading-eyebrow inline-block rounded-full border border-flame-500/40 bg-flame-500/10 px-4 py-1.5 text-xs font-semibold uppercase text-flame-400">
              Market Area
            </span>
            <h1 className="mt-5 font-heading text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
              Fitness Equipment Supplier in {city.name}
            </h1>
            <p className="mt-5 text-lg text-white/70">
              Dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells, manufactured in
              New Delhi, delivered to {city.name}.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealOnScroll>
            <p className="text-base leading-relaxed text-muted">
              Arth Fitness is a trusted manufacturer serving gyms, fitness centres, dealers and
              distributors across {city.name}. Every product is built at our own facility in Naresh
              Park Extn. Industrial Area, New Delhi, then shipped directly to your location with
              consistent quality and reliable lead times, whether you need a single bulk order or
              ongoing supply.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface-alt py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Range" title={`Products Available in ${city.name}`} />

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {productCategories.map((category, i) => (
              <RevealOnScroll key={category.slug} delay={Math.min(i * 0.06, 0.3)}>
                <Link
                  href={`/products/${category.slug}`}
                  className="group relative block aspect-square overflow-hidden rounded-2xl bg-ink"
                >
                  <Image
                    src={category.lines[0].image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="(min-width: 1024px) 18vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent transition-opacity duration-300 group-hover:from-ink/90" />
                  <span className="absolute bottom-3 left-3 right-3 font-heading text-xs font-semibold uppercase tracking-wide text-white sm:text-sm">
                    {category.name}
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why Arth Fitness" title={`Why Buyers in ${city.name} Choose Us`} />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.1}>
                <div className="group h-full rounded-2xl border border-border bg-surface-alt p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-flame-500 hover:shadow-lg">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-flame-50 text-flame-600 transition-colors duration-300 group-hover:bg-flame-500 group-hover:text-white">
                    <item.icon size={24} />
                  </div>
                  <h3 className="mt-5 font-heading text-sm font-semibold uppercase tracking-wide text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
                </div>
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

      <CtaBanner
        title={`Ready to order for ${city.name}?`}
        description="Talk to our team for pricing, customisation and delivery timelines to your location."
      />

      <section className="bg-surface py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/market-area"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-flame-600 hover:text-flame-700"
          >
            <ArrowRight size={14} className="rotate-180" />
            Back to all market areas
          </Link>
        </div>
      </section>
    </>
  );
}
