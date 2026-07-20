import Image from "next/image";
import Link from "next/link";
import { showcaseProducts } from "@/lib/content/home";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export default function ProductShowcaseGrid() {
  return (
    <section className="bg-surface-alt py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {showcaseProducts.map((product, i) => (
            <RevealOnScroll key={product.slug} delay={i * 0.08}>
              <Link
                href={`/products/${product.slug}`}
                className="group relative block aspect-square overflow-hidden rounded-2xl bg-ink"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent transition-opacity duration-300 group-hover:from-ink/90" />
                <span className="absolute bottom-4 left-4 font-heading text-sm font-semibold uppercase tracking-wide text-white sm:text-base">
                  {product.name}
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
