import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import CtaBanner from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { collectionPageSchema } from "@/lib/schema/builders";
import { SITE } from "@/lib/site-config";
import { productCategories } from "@/lib/content/products";

const title = "Gym Equipment Manufacturer in Delhi — Full Product Range";
const description =
  "Arth Fitness manufactures dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells from our own Delhi facility, supplying gyms, dealers, distributors and exporters with bulk-order capability pan-India.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: { title, description, url: "/products" },
  twitter: { title, description },
};

export default function ProductsHubPage() {
  const items = productCategories.map((c) => ({
    name: c.name,
    url: `${SITE.domain}/products/${c.slug}`,
  }));

  return (
    <>
      <JsonLd
        data={collectionPageSchema({
          name: title,
          description,
          url: `${SITE.domain}/products`,
          items,
        })}
      />
      <Breadcrumbs items={[{ label: "Products" }]} />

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
              Our Full Range
            </span>
            <h1 className="mt-5 font-heading text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
              Gym Equipment Manufacturer in Delhi
            </h1>
            <p className="mt-5 text-lg text-white/70">
              Five product categories, built at our own facility since 1984
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              Arth Fitness Private Limited has manufactured strength-training equipment from our own
              facility in Naresh Park Extn. Industrial Area, New Delhi since 1984. Every dumbbell,
              weight plate, rubber mat and kettlebell that leaves our floor is built in-house, under
              ISO 9001:2008 certified quality control, which gives us direct oversight over materials,
              tolerances and finish from raw stock to the finished product. Across the five product
              categories below — dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells —
              we manufacture under multiple brand tiers to serve everything from home-gym budgets to
              premium commercial installations. We supply gyms, fitness centres, equipment dealers,
              distributors and exporters across India and internationally, and we regularly fulfil bulk
              and OEM orders with consistent batch-to-batch quality and pan-India dispatch from our
              Delhi facility. Browse the full range below, or get in touch for a bulk quote on any
              category.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((category, i) => (
              <RevealOnScroll key={category.slug} delay={Math.min(i * 0.06, 0.3)}>
                <Link
                  href={`/products/${category.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-border transition-all duration-300 hover:-translate-y-1 hover:border-flame-500 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] bg-white">
                    <Image
                      src={category.lines[0].image}
                      alt={`${category.name} manufactured by Arth Fitness`}
                      fill
                      className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="p-7">
                    <h2 className="font-heading text-lg font-semibold uppercase tracking-wide text-ink">
                      {category.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{category.heroSubtitle}</p>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold uppercase tracking-wide text-flame-600">
                      Explore {category.name} range →
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Looking to place a bulk order?"
        description="Talk to our team for pricing, customisation and pan-India delivery timelines across any product category."
      />
    </>
  );
}
