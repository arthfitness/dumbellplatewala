import Image from "next/image";
import Link from "next/link";
import type { ProductCategory } from "@/lib/content/products";
import { getProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function RelatedEquipment({ category }: { category: ProductCategory }) {
  const related = category.relatedProducts
    .map((r) => ({ ...r, target: getProductCategory(r.slug) }))
    .filter((r): r is typeof r & { target: ProductCategory } => Boolean(r.target));

  if (related.length === 0) return null;

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Explore More" title="Related Equipment" />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {related.map((item, i) => (
            <RevealOnScroll key={item.slug} delay={i * 0.08}>
              <Link
                href={`/products/${item.target.slug}`}
                className="group relative block aspect-[21/9] overflow-hidden rounded-2xl bg-ink"
              >
                <Image
                  src={item.target.lines[0].image}
                  alt={`${item.target.name} manufactured by Arth Fitness`}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent transition-opacity duration-300 group-hover:from-ink/90" />
                <span className="absolute bottom-4 left-4 right-4 font-heading text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
                  {item.anchor}
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
